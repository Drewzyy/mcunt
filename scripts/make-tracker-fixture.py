# Generates tests/fixtures/q-tracker.xlsx: a synthetic tracker with the same shape as the user's sheet (no personal data).
# Covers: Question Review as a non-first sheet, sparse cells, rich text, '&', carried-forward date/source,
# two UWorld blocks on one date (Q# restart), a blank-result row, G and Y-with-miss rows, h:m times, Exam Strats.
import datetime, sys
from openpyxl import Workbook
from openpyxl.cell.rich_text import CellRichText, TextBlock
from openpyxl.cell.text import InlineFont
wb = Workbook(); wb.active.title = 'Read Me'; wb['Read Me']['B2'] = 'Synthetic fixture'
ws = wb.create_sheet('Question Review')
ws.append(['#', 'DATE', 'SOURCE', 'SECTION', 'Q #', 'SUBJECT', 'TOPIC / CHAPTER', 'CORRECT?\n(Y/G/N)', 'TIME', 'MY LOGIC', 'AAMC / UW LOGIC', 'MISS CATEGORY', 'SPECIFIC ERROR', 'ACTION / FIX', 'EffSource', 'EffSection'])
d1, d2 = datetime.datetime(2026, 10, 1), datetime.datetime(2026, 10, 2)
rows = [
  [1, d1, 'BP DIAG', 'CP', 1, 'P', 'Electricity and Magnetism', 'N', datetime.time(1, 42), 'mixed up series & parallel', 'parallel adds conductance', 'Content', 'forgot 1/R sum', 'redo circuits', 'BP DIAG', 'CP'],
  [2, None, None, None, 2, 'BC', 'Enzyme Kinetics', 'G', None, None, None, None, None, None, 'BP DIAG', 'CP'],
  [3, None, None, 'PS', 3, 'PS', 'Memory', 'Y', datetime.time(0, 50), None, None, 'Time', None, None, 'BP DIAG', 'PS'],
  [4, d2, 'UWORLD', None, 1, 'B', 'endocrine System', 'N', None, 'thought ADH lowers water', None, 'Logic', None, None, 'UWORLD', None],
  [5, None, None, None, 2, 'B', 'ENdocrine System', 'Y', None, None, None, None, None, None, 'UWORLD', None],
  [6, None, None, None, 1, 'GC', 'Biochemistry Basics', 'N', None, None, None, 'Careless/Silly Error', None, None, 'UWORLD', None],
  [7, None, None, None, 2, 'GC', 'Lipids', None, None, None, None, None, None, None, 'UWORLD', None],
]
for r in rows: ws.append(r)
ws['J6'] = CellRichText([TextBlock(InlineFont(b=True), 'rich '), 'text & more'])  # row 6 = #5, rich text in MY LOGIC
ws['E9'] = None  # sparse: a blank cell in the middle of a row
st = wb.create_sheet('Exam Strats')
st['A1'] = 'CARS'; st['A2'] = 'Read the question stem first.'; st['B3'] = 'Example: tone words & stance'
wb.save(sys.argv[1])
