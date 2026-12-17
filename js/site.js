/* Shared header and footer for every EvolveBA page.
   Edit the navigation or footer here once and every page updates. */
{
  const mark = (s, a, b, c) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="28" width="11" height="17" rx="2.5" fill="${a}"/><rect x="18.5" y="17" width="11" height="28" rx="2.5" fill="${b}"/><rect x="34" y="4" width="11" height="41" rx="2.5" fill="${c}"/></svg>`;
  window.evMark = mark;

  const pages = [
    ['index.html', 'Home'],
    ['templates.html', 'Templates'],
    ['training.html', 'Training'],
    ['prompts.html', 'AI prompts'],
    ['resources.html', 'BA tools & links']
  ];
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const top = document.getElementById('top');
  if (top) {
    top.className = 'top';
    top.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html" aria-label="EvolveBA home">${mark(34, '#FFFFFF', '#FFFFFF', '#3FC1C3')}<span class="wm">evolve<span>BA</span></span></a>
      <button class="menu" id="menuBtn" aria-expanded="false" aria-controls="mainNav">Menu</button>
      <nav class="nav" id="mainNav" aria-label="Main">${pages.map(([h, t]) =>
        `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    </div>`;
    const btn = document.getElementById('menuBtn'), nav = document.getElementById('mainNav');
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  const foot = document.getElementById('foot');
  if (foot) {
    foot.className = 'foot';
    foot.innerHTML = `<div class="wrap">
      <div class="cols">
        <div>
          <a class="brand" href="index.html" style="margin-bottom:12px">${mark(28, '#FFFFFF', '#FFFFFF', '#3FC1C3')}<span class="wm">evolve<span>BA</span></span></a>
          <p style="margin:12px 0 0">Evolve your analysis, step by step. Practical, plain-English resources for aspiring and junior business analysts.</p>
        </div>
        <div><h4>Explore</h4><ul>${pages.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
        <div><h4>Popular</h4><ul>
          <li><a href="prompts.html#context">AI context block</a></li>
          <li><a href="templates.html#techniques">Techniques cheat sheet</a></li>
          <li><a href="training.html#capstone">Capstone case study</a></li>
          <li><a href="licence.html">Licence and terms</a></li>
          <li><a href="contact.html">Contact us</a></li>
        </ul></div>
      </div>
      <div class="legal">
        <p style="margin:0 0 6px">© ${new Date().getFullYear()} Evolve BA Limited. Free to use under our <a href="licence.html">licence and terms</a>.</p>
        <p style="margin:0">Training material only; it doesn't replace professional advice. Content is aligned with widely used BA practice (such as BABOK and BCS syllabi) and is not endorsed by IIBA or BCS. External links go to independent sites we don't control.</p>
      </div>
    </div>`;
  }

  /* Label table cells for the phone "stack" layout */
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    let i = 0, p = c;
    while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }

  /* Copy buttons: any element with data-copy="#id" copies that element's text */
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const src = document.querySelector(b.dataset.copy);
    if (!src) return;
    try {
      await navigator.clipboard.writeText(src.textContent);
      const was = b.textContent;
      b.textContent = 'Copied';
      setTimeout(() => (b.textContent = was), 1600);
    } catch {
      b.textContent = 'Select and copy';
    }
  });
}
