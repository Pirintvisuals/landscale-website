"""Builds public/letoltes/ajanlatkoveto-2027.xlsx, the free download of the article
"Mennyibe kerül egy ingyenes árajánlat?".

Run: python -X utf8 scripts/make_ajanlatkoveto.py
The three sample rows are marked "PÉLDA" and are invented examples, not client data.
"""
from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parents[1] / "public" / "letoltes" / "ajanlatkoveto-2027.xlsx"
LAST = 303  # last prepared row on the "Ajánlatok" sheet (300 quotes)

GOLD, DARK, INPUT, CALC = "D4AF37", "1A1A1A", "FFF8E1", "F3F3F3"
thin = Side(style="thin", color="DDDDDD")
# Conditional-format fills need bgColor, unlike normal cell fills.
cf = lambda c: PatternFill(bgColor=c)
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
fill = lambda c: PatternFill("solid", fgColor=c)
HUF, PCT, NUM = '#,##0" Ft"', "0%", "#,##0.0"

SOURCES = ["Ajánlás", "Régi ügyfél", "Google / weboldal", "Facebook", "Hirdetés", "Szakiportál", "Egyéb"]
STATES = ["Elküldve", "Megnyert", "Elveszett", "Nem válaszol", "Nem adtam rá"]

wb = Workbook()


def title(ws, text, sub):
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=16, color=DARK)
    ws["A2"] = sub
    ws["A2"].font = Font(size=10, color="666666")
    ws.row_dimensions[1].height = 26
    ws.sheet_view.showGridLines = False


def head(ws, row, labels, col=1):
    for i, t in enumerate(labels):
        c = ws.cell(row, col + i, t)
        c.font = Font(bold=True, color="FFFFFF")
        c.fill = fill(DARK)
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BOX


# ── 1. Összesítő ────────────────────────────────────────────────
s = wb.active
s.title = "Összesítő"
title(s, "Ajánlatkövető 2027", "Sárga mező: ezt te írod be. Szürke mező: magától számol az „Ajánlatok” lap alapján.")
s.column_dimensions["A"].width = 46
for c, w in zip("BCDEF", (18, 14, 14, 16, 18)):
    s.column_dimensions[c].width = w

A = lambda col: f"Ajánlatok!${col}$4:${col}${LAST}"
rows = [
    ("Egy munkaórád költsége (bér, járulék, rezsi)", 8000, HUF, True),
    ("Átlagosan ennyi hasznod van egy munkán", 500000, HUF, True),
    None,
    ("Kiadott ajánlatok száma", f'=COUNTIF({A("H")},"Elküldve")+B8+B9+B10', "0", False),
    ("  ebből megnyert", f'=COUNTIF({A("H")},"Megnyert")', "0", False),
    ("  ebből elveszett", f'=COUNTIF({A("H")},"Elveszett")', "0", False),
    ("  ebből nem válaszol", f'=COUNTIF({A("H")},"Nem válaszol")', "0", False),
    ("Nyerési arány (a lezárt ajánlatokból)", '=IF(B8+B9+B10=0,"–",B8/(B8+B9+B10))', PCT, False),
    ("Ajánlatadásra ment órák összesen", f'=SUM({A("F")})', NUM, False),
    ("  ebből elveszett vagy válasz nélküli munkára", f'=SUMIF({A("H")},"Elveszett",{A("F")})+SUMIF({A("H")},"Nem válaszol",{A("F")})', NUM, False),
    ("Ajánlatadás költsége összesen", f'=SUM({A("I")})', HUF, False),
    ("Egy megnyert munkára ennyi ajánlatköltség jut", '=IF(B8=0,"–",B14/B8)', HUF, False),
    ("Egy ajánlat átlagos költsége", '=IF(B7=0,"–",B14/B7)', HUF, False),
    ("Legalább ekkora nyerési arány kell, hogy ne fizess rá", '=IF(OR(B5=0,B7=0),"–",B16/B5)', PCT, False),
]
for i, r in enumerate(rows):
    row = 4 + i
    if r is None:
        head(s, row, ["Így állsz most", "Érték"])
        continue
    label, val, fmt, is_input = r
    a, b = s.cell(row, 1, label), s.cell(row, 2, val)
    b.number_format = fmt
    b.fill = fill(INPUT if is_input else CALC)
    b.font = Font(bold=True)
    b.alignment = Alignment(horizontal="right")
    a.border = b.border = BOX
# The formulas above use fixed rows; fail loudly if someone shifts them.
assert s["A7"].value.startswith("Kiadott") and s["A14"].value.startswith("Ajánlatadás költsége")

r0 = 20
s.cell(r0, 1, "Honnan jönnek a jó munkák?").font = Font(bold=True, size=13)
head(s, r0 + 1, ["Forrás", "Ajánlat", "Megnyert", "Nyerési arány", "Ráfordított óra", "Megnyert összeg"])
for i, src in enumerate(SOURCES):
    r = r0 + 2 + i
    s.cell(r, 1, src)
    s.cell(r, 2, f'=COUNTIF({A("C")},A{r})-COUNTIFS({A("C")},A{r},{A("H")},"Nem adtam rá")')
    s.cell(r, 3, f'=COUNTIFS({A("C")},A{r},{A("H")},"Megnyert")')
    s.cell(r, 4, f'=IF(B{r}=0,"–",C{r}/B{r})').number_format = PCT
    s.cell(r, 5, f'=SUMIF({A("C")},A{r},{A("F")})').number_format = NUM
    s.cell(r, 6, f'=SUMIFS({A("E")},{A("C")},A{r},{A("H")},"Megnyert")').number_format = HUF
    for c in range(1, 7):
        s.cell(r, c).border = BOX
        if c > 1:
            s.cell(r, c).fill = fill(CALC)
            s.cell(r, c).alignment = Alignment(horizontal="right")
s.cell(r0 + 10, 1, "Készítette: Landscale · landscale.agency/hu/tudastar").font = Font(size=9, color="888888")

# ── 2. Ajánlatok ────────────────────────────────────────────────
w = wb.create_sheet("Ajánlatok")
title(w, "Ajánlatok", "Egy sor = egy ajánlatkérés. A három PÉLDA sort töröld ki, mielőtt elkezded.")
cols = [("Dátum", 12), ("Munka rövid neve", 30), ("Honnan jött?", 18), ("Munka típusa", 18), ("Ajánlati összeg (nettó)", 18),
        ("Ráfordított óra", 12), ("Egyéb költség (út, anyag)", 14), ("Állapot", 15), ("Ajánlat költsége", 15), ("Következő lépés", 13), ("Miért nyertél / vesztettél?", 34)]
head(w, 3, [c[0] for c in cols])
w.row_dimensions[3].height = 32
for i, (_, width) in enumerate(cols):
    w.column_dimensions["ABCDEFGHIJK"[i]].width = width
samples = [
    (date(2027, 1, 11), "PÉLDA: tetőcsere", "Ajánlás", "Tető", 4200000, 7, 6000, "Megnyert", None, "Gyorsan válaszoltam"),
    (date(2027, 1, 14), "PÉLDA: családi ház, szerkezetkész", "Google / weboldal", "Családi ház", 38000000, 22, 9000, "Elveszett", None, "Volt olcsóbb"),
    (date(2027, 1, 20), "PÉLDA: fürdőszoba", "Facebook", "Felújítás", 2600000, 5, 4000, "Elküldve", date(2027, 1, 27), ""),
]
for r in range(4, LAST + 1):
    if r - 4 < len(samples):
        d = samples[r - 4]
        for c, v in zip((1, 2, 3, 4, 5, 6, 7, 8, 10, 11), d):
            w.cell(r, c, v)
    w.cell(r, 9, f'=IF(AND(F{r}="",G{r}=""),"",F{r}*Összesítő!$B$4+G{r})')
    for c in range(1, 12):
        x = w.cell(r, c)
        x.border = BOX
        x.fill = fill(CALC if c == 9 else "FFFFFF")
    for c in (1, 10):
        w.cell(r, c).number_format = "yyyy.mm.dd"
    for c in (5, 7, 9):
        w.cell(r, c).number_format = HUF
    w.cell(r, 6).number_format = NUM
for col, opts in (("C", SOURCES), ("H", STATES)):
    dv = DataValidation(type="list", formula1='"' + ",".join(opts) + '"', allow_blank=True)
    w.add_data_validation(dv)
    dv.add(f"{col}4:{col}{LAST}")
rng = f"A4:K{LAST}"
w.conditional_formatting.add(rng, FormulaRule(formula=['$H4="Megnyert"'], fill=cf("E3F4E1")))
w.conditional_formatting.add(rng, FormulaRule(formula=['OR($H4="Elveszett",$H4="Nem válaszol")'], fill=cf("F8E3E1")))
w.conditional_formatting.add(f"J4:J{LAST}", FormulaRule(formula=['AND($J4<>"",$J4<=TODAY(),$H4="Elküldve")'], fill=cf("FFD966"), font=Font(bold=True)))
w.freeze_panes = "C4"
w.auto_filter.ref = f"A3:K{LAST}"

# ── 3. Adjak-e ajánlatot? ───────────────────────────────────────
q = wb.create_sheet("Adjak-e rá")
title(q, "Adjak-e rá ajánlatot?", "Írj a B oszlopba I-t vagy N-t. Két perc, mielőtt órákat töltesz vele.")
q.column_dimensions["A"].width = 62
q.column_dimensions["B"].width = 14
q.column_dimensions["C"].width = 60
head(q, 3, ["Kérdés", "I / N", "Miért számít?"])
QS = [
    ("Olyan munka, amiben jók vagyunk, és most is ilyet keresünk?", "A nem neked való munkán a legnehezebb nyerni és keresni."),
    ("Belefér az időnkbe, amikor az ügyfél kéri?", "Ha nem, az ajánlat udvariassági kör."),
    ("Van tervünk, felmérésünk vagy legalább pontos leírásunk?", "Hiányos anyagból tippelni lehet, árazni nem."),
    ("Tudjuk, ki dönt, és nagyjából mikor?", "Döntéshozó és dátum nélkül csak érdeklődő van."),
    ("Az ügyfél tudja, milyen nagyságrendű összegről van szó?", "Itt derül ki telefonon, amit később egy teljes ajánlat árán tudnál meg."),
    ("Van okunk azt hinni, hogy nem csak az ár dönt?", "Ajánlás, korábbi közös munka, szakmai kérdések."),
    ("Legfeljebb három-négy céget kérdeznek meg?", "Minél többen vagytok, annál drágább minden megnyert munka."),
]
for i, (a, why) in enumerate(QS):
    r = 4 + i
    q.cell(r, 1, a)
    q.cell(r, 2).fill = fill(INPUT)
    q.cell(r, 2).alignment = Alignment(horizontal="center")
    q.cell(r, 3, why).font = Font(color="666666")
    for c in (1, 2, 3):
        q.cell(r, c).border = BOX
        if c != 2:
            q.cell(r, c).alignment = Alignment(wrap_text=True, vertical="center")
    q.row_dimensions[r].height = 32
dv = DataValidation(type="list", formula1='"I,N"', allow_blank=True)
q.add_data_validation(dv)
dv.add("B4:B10")
q["A12"], q["B12"] = "Igen válaszok", '=COUNTIF(B4:B10,"I")'
q["A13"] = "Javaslat"
q["B13"] = '=IF(COUNTA(B4:B10)<7,"Válaszolj mind a hétre",IF(B12>=5,"Adj rá teljes ajánlatot",IF(B12>=3,"Előbb telefon és nagyságrendi ár","Köszönd meg, és mondd le")))'
for r in (12, 13):
    q.cell(r, 1).font = q.cell(r, 2).font = Font(bold=True)
q["A15"] = "A ponthatárok kiindulópontok, a saját tapasztalatod szerint írd át őket."
q["A15"].font = Font(size=9, color="888888")

for ws in wb:
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 1, 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
s.sheet_properties.tabColor = GOLD

OUT.parent.mkdir(parents=True, exist_ok=True)
wb.properties.creator = "Landscale"
wb.save(OUT)
print("saved", OUT)
