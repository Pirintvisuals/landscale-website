"""Builds public/letoltes/ajanlat-osszehasonlito.xlsx, the free download of the article
"Miért tér el két ajánlat ugyanarra a házra?". The contractor gives it to the client.

Run: python -X utf8 scripts/make_ajanlat_osszehasonlito.py
The "Példa" sheet holds the article's invented example, not client data or market prices.
"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parents[1] / "public" / "letoltes" / "ajanlat-osszehasonlito.xlsx"
GOLD, DARK, INPUT, CALC = "D4AF37", "1A1A1A", "FFF8E1", "F3F3F3"
thin = Side(style="thin", color="DDDDDD")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
fill = lambda c: PatternFill("solid", fgColor=c)
HUF = '#,##0" Ft"'

ITEMS = [
    "Földmunka, a föld elszállítása", "Alapozás, lábazat és szigetelése", "Falazat, koszorú, áthidalók", "Födém",
    "Tetőszerkezet, fedés, bádogozás", "Nyílászárók (típus, üvegezés, beépítés)", "Homlokzati hőszigetelés és vakolat",
    "Homlokzati állvány", "Villanyszerelés", "Víz, csatorna, fűtés", "Belső vakolás, gipszkarton", "Aljzatbeton, padló szigetelése",
    "Burkolás: munkadíj", "Burkolás: anyag", "Festés", "Bontás, sitt elszállítása", "Szállítás, daruzás", "Mérések, átadási papírok", "", "",
]
TERMS = [
    "Hány m² homlokzattal, tetővel számolt?", "Melyik ár végleges, melyik becsült?", "Kezdés és befejezés dátuma", "Fizetési ütemek",
    "Garancia", "Mi van, ha csúszik?", "Meddig érvényes az ajánlat?", "Van érvényes felelősségbiztosítása?", "Mi az, ami biztosan nincs benne?",
]

wb = Workbook()


def sheet(ws, names, prices, marks, terms):
    ws.sheet_view.showGridLines = False
    ws["A1"] = "Ajánlatok összehasonlítása"
    ws["A1"].font = Font(bold=True, size=16, color=DARK)
    ws["A2"] = "Sárga mező: ezt írja be. Ha valami nincs benne az ajánlatban, válassza a „Nincs” szót, és írjon mellé egy becsült árat. A szürke mező magától számol."
    ws["A2"].font = Font(size=10, color="666666")
    ws["A2"].alignment = Alignment(wrap_text=True, vertical="top")
    ws.merge_cells("A2:G2")
    ws.row_dimensions[1].height, ws.row_dimensions[2].height = 26, 30
    ws.column_dimensions["A"].width = 42
    for c in "BCDEFG":
        ws.column_dimensions[c].width = 17

    def put(ref, v=None, bg=None, bold=False, color=DARK, fmt=None):
        c = ws[ref]
        if v is not None:
            c.value = v
        c.border = BOX
        c.font = Font(bold=bold, color=color)
        c.alignment = Alignment(wrap_text=True, vertical="center")
        if bg:
            c.fill = fill(bg)
        if fmt:
            c.number_format = fmt

    def wide(row, i, v=None, bg=INPUT, **k):
        a, b = "BDF"[i], "CEG"[i]
        put(f"{b}{row}", bg=bg)
        put(f"{a}{row}", v, bg, **k)
        ws.merge_cells(f"{a}{row}:{b}{row}")

    put("A4", "Ajánlattevő", DARK, True, "FFFFFF")
    put("A5", "Végösszeg, bruttó", bold=True)
    for i in range(3):
        wide(4, i, names[i], DARK, bold=True, color="FFFFFF")
        wide(5, i, prices[i], fmt=HUF)
    put("A7", "Benne van az árban?", DARK, True, "FFFFFF")
    for i in range(3):
        put(f"{'BDF'[i]}7", "Van / Nincs", DARK, True, "FFFFFF")
        put(f"{'CEG'[i]}7", "Ha nincs: becsült ára", DARK, True, "FFFFFF")
    first, last = 8, 7 + len(ITEMS)
    dv = DataValidation(type="list", formula1='"Van,Nincs,Nem kell"', allow_blank=True)
    ws.add_data_validation(dv)
    for r, item in enumerate(ITEMS, first):
        put(f"A{r}", item or None, None if item else INPUT)
        for i in range(3):
            state, price = marks.get((item, i), (None, None))
            put(f"{'BDF'[i]}{r}", state, INPUT)
            put(f"{'CEG'[i]}{r}", price, INPUT, fmt=HUF)
        for c in "BDF":
            dv.add(f"{c}{r}")
    for c in "BDF":
        ws.conditional_formatting.add(f"{c}{first}:{c}{last}", FormulaRule(formula=[f'{c}{first}="Nincs"'], fill=PatternFill(bgColor="F4C7C3")))
    t = last + 2
    put(f"A{t}", "Hiányzó tételek összesen", bold=True)
    put(f"A{t+1}", "Valódi, összehasonlítható ár", GOLD, True)
    put(f"A{t+2}", "Hány sor nincs még kitöltve?")
    for i in range(3):
        a, b = "BDF"[i], "CEG"[i]
        wide(t, i, f'=SUMIF({a}{first}:{a}{last},"Nincs",{b}{first}:{b}{last})', CALC, fmt=HUF)
        wide(t + 1, i, f'=IF({a}5="","",{a}5+{a}{t})', GOLD, bold=True, fmt=HUF)
        wide(t + 2, i, f'=IF({a}5="","",COUNTA($A{first}:$A{last})-COUNTIFS($A{first}:$A{last},"?*",{a}{first}:{a}{last},"?*"))', CALC)
    k = t + 4
    put(f"A{k}", "Amit még érdemes megkérdezni", DARK, True, "FFFFFF")
    for i in range(3):
        wide(k, i, f'={"BDF"[i]}4&""', DARK, bold=True, color="FFFFFF")
    for r, q in enumerate(TERMS, k + 1):
        put(f"A{r}", q)
        ws.row_dimensions[r].height = 30
        for i in range(3):
            wide(r, i, terms.get((q, i)))
    ws.freeze_panes = "B6"
    ws.page_setup.orientation, ws.page_setup.paperSize = "portrait", 9
    ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 1, 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True


s = wb.active
s.title = "Összehasonlítás"
sheet(s, ["A ajánlat", "B ajánlat", "C ajánlat"], [None] * 3, {}, {})

missing = {"Nyílászárók (típus, üvegezés, beépítés)": 1_600_000, "Homlokzati állvány": 1_200_000,
           "Földmunka, a föld elszállítása": 900_000, "Alapozás, lábazat és szigetelése": 700_000}
marks = {(it, i): ("Van", None) for it in ITEMS if it for i in (0, 1)}
marks.update({(it, 1): ("Nincs", p) for it, p in missing.items()})
p = wb.create_sheet("Példa (kitalált számok)")
sheet(p, ["A ajánlat", "B ajánlat", "C ajánlat"], [48_000_000, 41_500_000, None], marks,
      {("Melyik ár végleges, melyik becsült?", 0): "Minden végleges", ("Melyik ár végleges, melyik becsült?", 1): "A földmunka becsült"})

OUT.parent.mkdir(parents=True, exist_ok=True)
wb.save(OUT)
print(OUT)
