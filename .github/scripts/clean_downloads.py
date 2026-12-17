"""Clean the free downloads and rebuild the download-all zips.

Runs on GitHub whenever a file in downloads/templates or downloads/modules changes.
- Word and Excel files: author and "last modified by" become EvolveBA;
  company/manager are cleared; any link to a template on the author's PC is removed.
- PDFs: author becomes EvolveBA and any embedded XMP metadata is removed.
- downloads/evolveba-ba-templates.zip and downloads/evolveba-ba-training-modules.zip are
  rebuilt from their folders.
Files are only rewritten when something actually changes.
"""
import io
import os
import re
import sys
import zipfile

import pikepdf

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# (folder, zip file, page whose download buttons point at the folder)
SETS = [
    ("templates", "evolveba-ba-templates.zip", "templates.html"),
    ("modules", "evolveba-ba-training-modules.zip", "training.html"),
]
OWNER = "EvolveBA"
FIXED_TIME = (2025, 1, 1, 0, 0, 0)  # stable timestamps so the zip only changes when content does


def clean_core(xml):
    for tag in ("dc:creator", "cp:lastModifiedBy"):
        xml = re.sub(rf"<{tag}>[^<]*</{tag}>", f"<{tag}>{OWNER}</{tag}>", xml)
        xml = re.sub(rf"<{tag}\s*/>", f"<{tag}>{OWNER}</{tag}>", xml)
    return xml


def clean_app(xml):
    for tag in ("Company", "Manager"):
        xml = re.sub(rf"<{tag}>[^<]*</{tag}>", f"<{tag}></{tag}>", xml)
    return xml


def clean_office(path):
    with zipfile.ZipFile(path) as zin:
        items = [(i, zin.read(i.filename)) for i in zin.infolist()]
    changed = False
    rels_name = "word/_rels/settings.xml.rels"
    rid = None
    for info, data in items:
        if info.filename == rels_name:
            m = re.search(rb'<Relationship [^>]*Id="([^"]+)"[^>]*attachedTemplate[^>]*/>', data) or \
                re.search(rb'<Relationship [^>]*attachedTemplate[^>]*Id="([^"]+)"[^>]*/>', data)
            if m:
                rid = m.group(1).decode()
    out = []
    for info, data in items:
        new = data
        name = info.filename
        if name == "docProps/core.xml":
            new = clean_core(data.decode("utf-8")).encode("utf-8")
        elif name == "docProps/app.xml":
            new = clean_app(data.decode("utf-8")).encode("utf-8")
        elif rid and name == rels_name:
            new = re.sub(rb'<Relationship [^>]*attachedTemplate[^>]*/>', b"", data)
        elif rid and name == "word/settings.xml":
            new = re.sub(rb'<w:attachedTemplate [^>]*r:id="' + rid.encode() + rb'"[^>]*/>', b"", data)
        if new != data:
            changed = True
        out.append((info, new))
    if changed:
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zout:
            for info, data in out:
                zout.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED)
        with open(path, "wb") as f:
            f.write(buf.getvalue())
    return changed


def clean_pdf(path):
    with pikepdf.open(path, allow_overwriting_input=True) as pdf:
        changed = False
        if str(pdf.docinfo.get("/Author", "")) != OWNER:
            pdf.docinfo["/Author"] = OWNER
            changed = True
        if "/Metadata" in pdf.Root:
            del pdf.Root["/Metadata"]
            changed = True
        if changed:
            pdf.save(path)
    return changed


def build_zip(folder, zip_path):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        for name in sorted(os.listdir(folder)):
            full = os.path.join(folder, name)
            if not os.path.isfile(full) or name.startswith("."):
                continue
            info = zipfile.ZipInfo(name, FIXED_TIME)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            with open(full, "rb") as f:
                z.writestr(info, f.read())
    new = buf.getvalue()
    old = open(zip_path, "rb").read() if os.path.exists(zip_path) else b""
    if new != old:
        with open(zip_path, "wb") as f:
            f.write(new)
        return True
    return False


def main():
    for sub, zip_name, page_name in SETS:
        folder = os.path.join(ROOT, "downloads", sub)
        if not os.path.isdir(folder):
            continue
        page = open(os.path.join(ROOT, page_name), encoding="utf-8").read()
        for name in sorted(os.listdir(folder)):
            full = os.path.join(folder, name)
            ext = name.rsplit(".", 1)[-1].lower()
            if ext in ("docx", "xlsx"):
                changed = clean_office(full)
            elif ext == "pdf":
                changed = clean_pdf(full)
            else:
                continue
            print(f"{sub}/{name}: {'cleaned' if changed else 'already clean'}")
            stem = name.rsplit(".", 1)[0]
            if name not in page and f"'{stem}'" not in page:
                # GitHub shows this as a warning on the run: the site has no button for this file
                print(f"::warning file=downloads/{sub}/{name}::{name} is not linked from {page_name}. "
                      "Check the file name matches the one on the site exactly.")
        print(f"{zip_name}:", "rebuilt" if build_zip(folder, os.path.join(ROOT, "downloads", zip_name)) else "unchanged")


if __name__ == "__main__":
    sys.exit(main())
