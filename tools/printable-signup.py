"""Add a first-party QR and a clickable, human-readable trial link to WellNest's A4 templates.

Print the original HTML first (tools/printable-templates.mjs), then run
python3 tools/printable-signup.py <printed-pdf-directory> <destination-directory>
with reportlab 4 and pypdf 6. No network needed. Leaves the printable guide,
its existing links and its safety wording intact. Never run on patient reports.
"""
import sys
from io import BytesIO
from pathlib import Path

from pypdf import PdfReader, PdfWriter, Transformation
from pypdf.generic import NameObject, RectangleObject, TextStringObject
from pypdf.annotations import Link
from reportlab.graphics.barcode import qrencoder
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas

SIGNUP = "https://wellnest.services/signup?from_url=%2Fdashboard&free=1"
LABEL = "wellnest.services/signup"
TEMPLATES = {
    "pain-scale-chart-0-10": "Keep a pain diary on your phone",
    "seven-day-pain-diary": "Track your pain beyond this week",
    "symptom-diary-template": "Keep a daily symptom diary",
    "seizure-log-template": "Keep a digital seizure diary",
    "peak-flow-chart": "Track peak flow between visits",
}


def qr(canvas, x, y, size):
    code = qrencoder.QRCode(None, qrencoder.QRErrorCorrectLevel.M)
    code.addData(SIGNUP)
    code.make()
    n = code.getModuleCount()
    cell = size / (n + 8)
    canvas.setFillColorRGB(1, 1, 1)
    canvas.roundRect(x, y, size, size, 5, fill=1, stroke=0)
    canvas.setFillColor(HexColor("#07241d"))
    # Merge runs of adjacent modules. Keep four white modules on every edge.
    for i, row in enumerate(code.modules):
        first = None
        for j, dark in enumerate([*row, False]):
            if dark and first is None:
                first = j
            if not dark and first is not None:
                canvas.rect(x + (first+4)*cell, y + (n-i+3)*cell,
                            (j-first)*cell + .018, cell + .018, fill=1, stroke=0)
                first = None


def banner(w, h, left, bottom, title):
    buf = BytesIO()
    c = canvas.Canvas(buf, pagesize=(w, h), invariant=1)
    width = w - 2*left
    c.setFillColor(HexColor("#e2f4ec"))
    c.roundRect(left, bottom, width, 73, 11, fill=1, stroke=0)
    c.setFillColor(HexColor("#0f382d"))
    x = left + 14
    c.setFont("Helvetica-Bold", 14)
    c.drawString(x, bottom+49, title)
    c.setFont("Helvetica", 10.2)
    c.drawString(x, bottom+33, "Try WellNest Premium free for 30 days. No card needed.")
    c.setFont("Helvetica-Bold", 10.5)
    c.drawString(x, bottom+13, "Scan or tap to start")
    tx = x + c.stringWidth("Scan or tap to start", "Helvetica-Bold", 10.5) + 11
    c.setFillColor(HexColor("#125947"))
    c.drawString(tx, bottom+13, LABEL)
    c.setStrokeColor(HexColor("#125947"))
    c.setLineWidth(.65)
    c.line(tx, bottom+11, tx + c.stringWidth(LABEL, "Helvetica-Bold", 10.5), bottom+11)
    qr(c, w-left-70, bottom+3, 67)
    c.showPage()
    c.save()
    buf.seek(0)
    return PdfReader(buf).pages[0]


def add_invitation(src, dest, title):
    reader = PdfReader(src)
    if reader.is_encrypted or len(reader.pages) != 1 or reader.get_fields():
        raise ValueError(f"Expected one unfilled public sheet: {src}")
    source = reader.pages[0]
    w, h = map(float, (source.mediabox.width, source.mediabox.height))
    if source.rotation or abs(min(w,h)-595) > 2 or abs(max(w,h)-842) > 2:
        raise ValueError(f"Review page layout before exporting {src}")
    writer = PdfWriter(clone_from=reader)
    page = writer.pages[0]
    # The template has a 10 mm top margin and an 8 mm bottom margin.
    # Fit it proportionally above the invitation. Preserve A4 and all rows.
    bottom = 16
    top = 17
    gap = 8
    offset = bottom + 73 + gap
    scale = (h - top - offset) / (h - 51)
    dx, dy = (w - w*scale)/2, offset - 22.6*scale
    for ref in page.get("/Annots", []):
        a = ref.get_object()
        if a.get("/Subtype") != "/Link" or a.get("/A", {}).get("/URI") == SIGNUP or "/QuadPoints" in a:
            raise ValueError(f"Review annotations or start from a fresh print: {src}")
        a[NameObject("/Rect")] = RectangleObject(
            [float(v)*scale + (dx if i%2 == 0 else dy) for i,v in enumerate(a["/Rect"])])
    page.add_transformation(Transformation().scale(scale).translate(dx, dy))
    left = dx + 31.2*scale
    page.merge_page(banner(w, h, left, bottom, title))
    page.compress_content_streams()
    link = Link(rect=(left, bottom, w-left, bottom+73), url=SIGNUP)
    link[NameObject("/Contents")] = TextStringObject("Create a free WellNest account. 30 days of Premium included. No card needed.")
    writer.add_annotation(page_number=0, annotation=link)
    with dest.open("wb") as f:
        writer.write(f)
    check = PdfReader(dest)
    assert len(check.pages) == 1
    assert check.metadata.title == reader.metadata.title
    urls = [r.get_object()["/A"]["/URI"] for r in check.pages[0]["/Annots"]]
    old_urls = [r.get_object()["/A"]["/URI"] for r in source.get("/Annots", [])]
    assert urls == old_urls + [SIGNUP]
    text = check.pages[0].extract_text()
    assert LABEL in text
    assert "".join(source.extract_text().split()) in "".join(text.split())


if __name__ == "__main__":
    source, destination = map(Path, sys.argv[1:])
    if source.resolve() == destination.resolve():
        raise ValueError("Use a separate output folder")
    destination.mkdir(parents=True, exist_ok=True)
    for slug, heading in TEMPLATES.items():
        add_invitation(source / (slug + ".pdf"), destination / (slug + ".pdf"), heading)
