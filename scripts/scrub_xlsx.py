"""Removes the author name and local folder path that Excel writes into a saved .xlsx.

After make_ajanlatkoveto.py the file is opened and saved once in Excel, so phone previews
show calculated values. Then run: python -X utf8 scripts/scrub_xlsx.py public/letoltes/ajanlatkoveto-2027.xlsx
"""
import re
import shutil
import sys
import zipfile
from pathlib import Path

src = Path(sys.argv[1])
tmp = src.with_suffix(".tmp")
with zipfile.ZipFile(src) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        data = zin.read(item)
        if item.filename == "docProps/core.xml":
            data = re.sub(rb"(<cp:lastModifiedBy>)[^<]*", rb"\1Landscale", data)
        if item.filename == "xl/workbook.xml":
            data = re.sub(rb"<mc:AlternateContent.*?</mc:AlternateContent>", b"", data, flags=re.S)
        zout.writestr(item, data)
shutil.move(tmp, src)
print("scrubbed", src)
