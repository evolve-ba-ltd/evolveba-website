// Weekly link check for evolveba.co.uk.
//
// Checks, using the files in this repository:
// - every outside link (https://...) on every page, including the lists of
//   tools and links that the pages build with JavaScript
// - every link between pages, including #section links
// - every download file the pages offer (templates, modules, zips)
//
// Writes a Markdown report (REPORT, default link-report.md), adds it to the
// GitHub job summary, and sets the step output "broken" to the number of
// broken links. The workflow uses that to open, update or close an issue.
// Needs Node 18 or later; no packages.

import { readFileSync, existsSync, readdirSync, appendFileSync, writeFileSync } from 'node:fs';
import { join, posix } from 'node:path';

const ROOT = process.cwd();
const REPORT = process.env.REPORT || 'link-report.md';

// Addresses in the pages that are not links for visitors.
const SKIP = new Set([
  'http://www.w3.org/2000/svg',
  'https://api.web3forms.com/submit', // the contact form sends to this; it only accepts POST
  'https://fonts.googleapis.com', // preconnect hints, not pages
  'https://fonts.gstatic.com',
]);

const pages = readdirSync(ROOT).filter(f => f.endsWith('.html')).sort();
const sources = [...pages, 'js/site.js']; // site.js builds the menu and footer on every page
const text = Object.fromEntries(sources.map(f => [f, readFileSync(join(ROOT, f), 'utf8')]));
const label = f => (f === 'js/site.js' ? 'every page (menu or footer)' : f);

const broken = []; // { link, where, problem }
const manual = [];
const moved = [];
const add = (list, link, where, problem) => {
  const hit = list.find(x => x.link === link && x.problem === problem);
  if (hit) { if (!hit.where.includes(where)) hit.where.push(where); }
  else list.push({ link, where: [where], problem });
};

// ---------- Links between pages and #sections ----------
const hasId = (file, id) => {
  const t = text[file] ?? (existsSync(join(ROOT, file)) ? readFileSync(join(ROOT, file), 'utf8') : '');
  if (new RegExp(`id=["']${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`).test(t)) return true;
  // ids made by code, such as id="stage-${i + 1}" for #stage-3
  const m = id.match(/^(.*-)\d+$/);
  return !!m && t.includes(`id="${m[1]}\${`);
};

for (const f of sources) {
  for (const m of text[f].matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
    const raw = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(raw) || raw.includes('${')) continue;
    const [path, anchor] = raw.split('#');
    const target = path ? posix.normalize(path.split('?')[0]) : (f === 'js/site.js' ? null : f);
    if (path && !existsSync(join(ROOT, target))) { add(broken, raw, label(f), 'File or page not found on the site'); continue; }
    if (anchor && target && target.endsWith('.html') && !hasId(target, anchor)) add(broken, raw, label(f), `Section #${anchor} not found on ${target}`);
  }
}

// ---------- Download files built by code ----------
const findDownload = name => {
  for (const dir of ['downloads', 'downloads/templates', 'downloads/modules']) if (existsSync(join(ROOT, dir, name))) return true;
  return false;
};
for (const f of pages) {
  const t = text[f];
  const names = new Set();
  for (const m of t.matchAll(/["'`]([a-z0-9][a-z0-9.-]*\.(?:pdf|docx|xlsx|zip))["'`]/gi)) names.add(m[1].split('/').pop());
  // templates page: { ..., f: 'file-stem', x: 'docx' } gives file-stem.docx and file-stem.pdf
  for (const m of t.matchAll(/\bf:\s*'([^']+)',\s*x:\s*'([^']+)'/g)) { names.add(`${m[1]}.${m[2]}`); names.add(`${m[1]}.pdf`); }
  for (const n of names) if (!findDownload(n)) add(broken, n, f, 'Download file not found in the downloads folder');
}

// ---------- Outside links ----------
const urls = new Map(); // url -> [pages]
for (const f of sources) {
  for (const m of text[f].matchAll(/https?:\/\/[^\s'"<>`)\\]+/g)) {
    const u = m[0].replace(/[.,;]+$/, '');
    if (SKIP.has(u) || u.includes('${')) continue;
    if (!urls.has(u)) urls.set(u, []);
    if (!urls.get(u).includes(label(f))) urls.get(u).push(label(f));
  }
}

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const HEADERS = { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml,*/*;q=0.8', 'Accept-Language': 'en-GB,en;q=0.9' };
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function once(url, method) {
  const res = await fetch(url, { method, headers: HEADERS, redirect: 'follow', signal: AbortSignal.timeout(25000) });
  if (method === 'GET') res.body?.cancel().catch(() => {});
  return { status: res.status, final: res.url };
}

async function check(url) {
  let last;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await sleep(attempt * 8000);
    try {
      let r = await once(url, 'HEAD');
      if (r.status >= 400) r = await once(url, 'GET'); // some sites refuse HEAD
      last = r;
      if (r.status < 400 || r.status === 404 || r.status === 410) return r;
    } catch (e) {
      const code = e.cause?.code || e.name || 'error';
      last = { error: code };
      if (['ENOTFOUND', 'EAI_AGAIN'].includes(code) && attempt === 1) return last; // DNS: no need for a third try
    }
  }
  return last;
}

// Compare sites, ignoring www. and page paths (co.uk-style endings counted as one part)
const site = u => {
  const parts = new URL(u).hostname.replace(/^www\./, '').split('.');
  const n = /^(co|org|ac|gov|net|com)$/.test(parts.at(-2)) && parts.at(-1).length === 2 ? 3 : 2;
  return parts.slice(-n).join('.');
};

const list = [...urls.keys()];
let next = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (next < list.length) {
    const url = list[next++];
    const r = await check(url);
    for (const where of urls.get(url)) {
      if (r.error) {
        if (['ENOTFOUND', 'ECONNREFUSED', 'CERT_HAS_EXPIRED', 'ERR_TLS_CERT_ALTNAME_INVALID', 'DEPTH_ZERO_SELF_SIGNED_CERT'].includes(r.error)) add(broken, url, where, `Site not reachable (${r.error})`);
        else add(manual, url, where, `No reply (${r.error})`);
      } else if (r.status === 404 || r.status === 410) add(broken, url, where, `Page not found (${r.status})`);
      else if (r.status >= 400) add(manual, url, where, `The site refused the automated check (${r.status}); it may still work in a browser`);
      else if (site(r.final) !== site(url)) add(moved, url, where, `Now redirects to ${r.final}`);
    }
  }
}));

// ---------- Report ----------
const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
const esc = s => s.replace(/\|/g, '\\|');
const table = rows => ['| Link | Where | Problem |', '|---|---|---|', ...rows.map(r => `| ${esc(r.link)} | ${esc(r.where.join(', '))} | ${esc(r.problem)} |`)].join('\n');
const out = [
  `## Link check, ${date}`,
  '',
  `Checked ${list.length} outside links, the links between pages, and the download files.`,
  '',
];
if (broken.length) out.push(`### Broken (${broken.length})`, '', 'These need fixing: update or remove the link, or put the missing file back.', '', table(broken), '');
else out.push('No broken links found.', '');
if (manual.length) out.push(`### Please check by hand (${manual.length})`, '', 'These sites did not answer the automated check. Open each one in your browser: if it works, there is nothing to do.', '', table(manual), '');
if (moved.length) out.push(`### Worth updating (${moved.length})`, '', 'These still work but now send visitors to a different website. Consider changing the link to the new address.', '', table(moved), '');

const md = out.join('\n');
writeFileSync(REPORT, md);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md + '\n');
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `broken=${broken.length}\n`);
console.log(md);
