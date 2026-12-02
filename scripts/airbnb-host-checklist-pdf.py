# One off printable A4: Airbnb host checklist and welcome book template.
# Run from the repo root: python3 scripts/airbnb-host-checklist-pdf.py
# Needs reportlab locally. Not part of npm run build, and not a production dependency.
# Modelled on scripts/airbnb-turnover-checklist-pdf.py. Checklist text comes from
# data/airbnb-host-guide.js so the page and the PDF say the same thing. No prices.
import json, os, subprocess
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image, Flowable, PageBreak, KeepTogether

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw = subprocess.check_output([
    'node', '-e',
    "const g=require('./data/airbnb-host-guide');"
    "process.stdout.write(JSON.stringify({path:g.PATH,pdf:g.PDF_PATH,calc:g.CALCULATOR_PATH,"
    "checklist:g.hostChecklist(),redFlags:g.redFlags}))"
], cwd=root)
data = json.loads(raw)
sections = data['checklist']
if not sections or not all(s['items'] for s in sections):
    raise SystemExit('host checklist has an empty section')
for s in sections:
    for t in s['items'] + [s['name']]:
        if '£' in t:
            raise SystemExit('checklist text must not contain a price: ' + t)
for flag in data['redFlags']:
    if '£' in flag:
        raise SystemExit('red flag text must not contain a price')

TITLE = 'Airbnb host checklist and welcome book template'
out = os.path.join(root, 'public', 'downloads', 'sn-cleaning-airbnb-host-checklist-and-welcome-book.pdf')
if '/downloads/' + os.path.basename(out) != data['pdf']:
    raise SystemExit('PDF name does not match PDF_PATH in data/airbnb-host-guide.js')
os.makedirs(os.path.dirname(out), exist_ok=True)

ink = colors.HexColor('#14302c')
teal = colors.HexColor('#1f6b66')
sand = colors.HexColor('#f4f1eb')
line = colors.HexColor('#e2ddd3')
muted = colors.HexColor('#55635f')
white = colors.white

ss = getSampleStyleSheet()
title_style = ParagraphStyle('title', parent=ss['Title'], fontName='Times-Bold', textColor=ink, fontSize=16, leading=19, alignment=0, spaceAfter=2)
part_style = ParagraphStyle('part', parent=title_style, fontSize=14, leading=17, spaceAfter=2)
byline = ParagraphStyle('byline', parent=ss['BodyText'], fontName='Times-Italic', textColor=muted, fontSize=9, leading=12, spaceAfter=6)
body = ParagraphStyle('body', parent=ss['BodyText'], fontName='Times-Roman', textColor=ink, fontSize=9, leading=12, spaceAfter=4)
section_style = ParagraphStyle('section', parent=ss['Heading2'], fontName='Times-Bold', textColor=ink, fontSize=11, leading=14, spaceBefore=0, spaceAfter=0)
task_style = ParagraphStyle('task', parent=ss['BodyText'], fontName='Times-Roman', textColor=ink, fontSize=8.5, leading=11)
label_style = ParagraphStyle('label', parent=task_style, fontName='Times-Bold', fontSize=8.5, textColor=ink)
head_style = ParagraphStyle('head', parent=task_style, fontName='Times-Bold', fontSize=8, textColor=teal)
example_style = ParagraphStyle('example', parent=task_style, fontName='Times-Italic', textColor=muted, fontSize=8)
footer_style_size = 7.5

class CheckBox(Flowable):
    def __init__(self, size=3.4 * mm):
        super().__init__()
        self.size = size
    def wrap(self, aw, ah):
        return (self.size, self.size)
    def draw(self):
        self.canv.setStrokeColor(ink)
        self.canv.setLineWidth(0.7)
        self.canv.rect(0, 0, self.size, self.size)

class QrBox(Flowable):
    # An empty square for the host to stick or draw a QR code in.
    def __init__(self, size=15 * mm, text=''):
        super().__init__()
        self.size = size
        self.text = text
    def wrap(self, aw, ah):
        return (self.size, self.size)
    def draw(self):
        c = self.canv
        c.setStrokeColor(muted)
        c.setDash(2, 2)
        c.setLineWidth(0.6)
        c.rect(0, 0, self.size, self.size)
        c.setDash()
        if self.text:
            c.setFillColor(muted)
            c.setFont('Times-Italic', 6.5)
            c.drawCentredString(self.size / 2, self.size / 2 - 2, self.text)

def esc(text):
    return (text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;'))

usable = A4[0] - 32 * mm
CANON = 'https://sncleaningservices.co.uk' + data['path']
CONTACT = '020 3835 5033 · info@sncleaningservices.co.uk · 15A Shenfield Road, Brentwood, Essex CM15 8AG'
FOOT_NOTE = 'Free to print and use. Turnovers by our own trained, insured, DBS checked team in London and Essex.'

story = []
logo_path = os.path.join(root, 'public', 'images', 'logo-mark.png')
if not os.path.exists(logo_path):
    raise SystemExit('missing logo: ' + logo_path)
logo = Image(logo_path, width=14 * mm, height=14 * mm)
logo.hAlign = 'LEFT'
brand = Paragraph('<font color="#1f6b66"><b>SN Cleaning Services</b></font><br/>London &amp; Essex', byline)
banner = Table([[logo, brand]], colWidths=[16 * mm, usable - 16 * mm])
banner.setStyle(TableStyle([
    ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ('BACKGROUND', (0, 0), (-1, -1), sand),
    ('LEFTPADDING', (0, 0), (-1, -1), 0),
    ('LEFTPADDING', (0, 0), (0, 0), 3 * mm),
    ('RIGHTPADDING', (0, 0), (-1, -1), 3 * mm),
    ('TOPPADDING', (0, 0), (-1, -1), 2.5 * mm),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5 * mm),
]))
story.append(banner)
story.append(Spacer(1, 4 * mm))

# Part 1: host checklist.
story.append(Paragraph(esc(TITLE), title_style))
story.append(Paragraph('By Silvia Nedeva, SN Cleaning Services', byline))
story.append(Paragraph(
    'Location brings guests to your listing. The cleaning, the presentation and the welcome decide most of your reviews. '
    'Tick each line before the next check in. The full guide is at ' + esc(CANON) + '.',
    body))

done_w = 18 * mm
task_w = usable - done_w

def checklist_table(name, items):
    rows = [[Paragraph(esc(name), section_style), Paragraph('Done', head_style)]]
    for text in items:
        rows.append([Paragraph(esc(text), task_style), CheckBox()])
    table = Table(rows, colWidths=[task_w, done_w], repeatRows=1)
    table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), sand),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('ALIGN', (1, 0), (1, -1), 'CENTER'),
        ('LEFTPADDING', (0, 0), (-1, -1), 2.2 * mm),
        ('RIGHTPADDING', (0, 0), (-1, -1), 1.5 * mm),
        ('TOPPADDING', (0, 0), (-1, -1), 1.1 * mm),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 1.1 * mm),
        ('LINEBELOW', (0, 0), (-1, -2), 0.3, line),
        ('LINEBELOW', (0, -1), (-1, -1), 0.6, teal),
        ('BACKGROUND', (0, 1), (-1, -1), white),
    ]))
    return table

for section in sections:
    story.append(Spacer(1, 1.6 * mm))
    story.append(checklist_table(section['name'], section['items']))

flags = [[Paragraph('Red flags when choosing a cleaner', section_style)]]
for flag in data['redFlags']:
    flags.append([Paragraph('&#8226; ' + esc(flag), task_style)])
flag_table = Table(flags, colWidths=[usable])
flag_table.setStyle(TableStyle([
    ('BACKGROUND', (0, 0), (-1, 0), sand),
    ('BACKGROUND', (0, 1), (-1, -1), colors.HexColor('#fffaf6')),
    ('LEFTPADDING', (0, 0), (-1, -1), 2.2 * mm),
    ('TOPPADDING', (0, 0), (-1, -1), 1.1 * mm),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 1.1 * mm),
    ('LINEBELOW', (0, -1), (-1, -1), 0.6, teal),
]))
story.append(Spacer(1, 1.6 * mm))
story.append(KeepTogether(flag_table))

# Part 2: welcome book template.
story.append(PageBreak())
story.append(Paragraph('Welcome book template', part_style))
story.append(Paragraph('Fill this in by hand, print it, and keep it in a folder in the property where guests will find it.', byline))
story.append(Paragraph('Welcome to', label_style))
story.append(Table([['']], colWidths=[usable], rowHeights=[8 * mm], style=TableStyle([
    ('BOX', (0, 0), (-1, -1), 0.6, line), ('BACKGROUND', (0, 0), (-1, -1), white)])))
story.append(Spacer(1, 2 * mm))

details = [
    ('Wifi name and password', 2),
    ('Heating and hot water: where the controls are, how to turn them on and off', 3),
    ('Appliances: oven, hob, washing machine, dishwasher, TV', 2),
    ('Fuse box and water stopcock: where to find them', 2),
    ('Bins and recycling: what goes where, collection day', 2),
    ('Check in and check out: times, keys, what to do before you leave', 3),
    ('Parking and getting here', 2),
    ('House rules', 3),
    ('Emergency numbers', 2),
    ('Your host and how to reach us', 2),
]
for label_text, lines_n in details:
    box = Table(
        [[Paragraph(esc(label_text), label_style)]] + [['']] * lines_n,
        colWidths=[usable],
        rowHeights=[None] + [5.8 * mm] * lines_n,
    )
    box.setStyle(TableStyle([
        ('BOX', (0, 0), (-1, -1), 0.6, line),
        ('BACKGROUND', (0, 0), (-1, 0), sand),
        ('LINEBELOW', (0, 1), (-1, -2), 0.3, line),
        ('LEFTPADDING', (0, 0), (-1, -1), 2.2 * mm),
        ('TOPPADDING', (0, 0), (-1, 0), 1.2 * mm),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 1.2 * mm),
    ]))
    story.append(KeepTogether([box, Spacer(1, 1.8 * mm)]))

# Nearby table.
story.append(PageBreak())
story.append(Paragraph('Nearby', part_style))
story.append(Paragraph(
    'Restaurants, pubs, shops, bars and things to see that you would recommend to a friend. Add the postcode, '
    'one line on why you like it, and a QR code that opens directions on a phone. The first row is a made up example.',
    byline))
cols = [32 * mm, 22 * mm, 22 * mm, usable - 32 * mm - 22 * mm - 22 * mm - 21 * mm, 21 * mm]
rows = [[Paragraph(h, head_style) for h in ['Place', 'Type', 'Postcode', 'Why we like it', 'QR code']]]
rows.append([
    Paragraph('Example: The Corner Kitchen', example_style),
    Paragraph('Restaurant', example_style),
    Paragraph('Postcode here', example_style),
    Paragraph('A made up example. Write the dish you would order, and the time it is quietest.', example_style),
    QrBox(text='QR'),
])
for _ in range(8):
    rows.append(['', '', '', '', QrBox()])
nearby = Table(rows, colWidths=cols, rowHeights=[None] + [18 * mm] * 9, repeatRows=1)
nearby.setStyle(TableStyle([
    ('BACKGROUND', (0, 0), (-1, 0), sand),
    ('BACKGROUND', (0, 1), (-1, 1), colors.HexColor('#f8f6f1')),
    ('GRID', (0, 0), (-1, -1), 0.4, line),
    ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ('ALIGN', (4, 1), (4, -1), 'CENTER'),
    ('LEFTPADDING', (0, 0), (-1, -1), 2 * mm),
    ('RIGHTPADDING', (0, 0), (-1, -1), 2 * mm),
]))
story.append(nearby)

def wrap_words(text, canvas, font, size, width):
    words = text.split()
    out_lines, current = [], ''
    for word in words:
        trial = word if not current else current + ' ' + word
        if canvas.stringWidth(trial, font, size) <= width:
            current = trial
        else:
            if current:
                out_lines.append(current)
            current = word
    if current:
        out_lines.append(current)
    return out_lines

def draw_footer(canvas, doc, later=False):
    canvas.saveState()
    if later:
        canvas.setFillColor(ink)
        canvas.setFont('Times-Bold', 9)
        canvas.drawString(16 * mm, A4[1] - 10 * mm, TITLE)
        canvas.setStrokeColor(teal)
        canvas.setLineWidth(0.6)
        canvas.line(16 * mm, A4[1] - 12 * mm, A4[0] - 16 * mm, A4[1] - 12 * mm)
    canvas.setFillColor(sand)
    canvas.rect(0, 0, A4[0], 26 * mm, fill=1, stroke=0)
    canvas.setFillColor(teal)
    canvas.rect(0, 26 * mm, A4[0], 1.2, fill=1, stroke=0)
    canvas.setFillColor(ink)
    canvas.setFont('Times-Roman', footer_style_size)
    canvas.drawString(16 * mm, 20.2 * mm, CANON)
    canvas.setFillColor(muted)
    canvas.setFont('Times-Roman', 7)
    canvas.drawString(16 * mm, 16.4 * mm, CONTACT)
    canvas.setFillColor(teal)
    canvas.setFont('Times-Roman', 6.5)
    y = 12.2 * mm
    for line_text in wrap_words(FOOT_NOTE, canvas, 'Times-Roman', 6.5, A4[0] - 32 * mm)[:2]:
        canvas.drawString(16 * mm, y, line_text)
        y -= 2.8 * mm
    canvas.setFillColor(ink)
    canvas.setFont('Times-Roman', 8)
    canvas.drawRightString(A4[0] - 16 * mm, 20.2 * mm, '%d' % canvas.getPageNumber())
    canvas.restoreState()

doc = SimpleDocTemplate(
    out, pagesize=A4,
    leftMargin=16 * mm, rightMargin=16 * mm,
    topMargin=16 * mm, bottomMargin=30 * mm,
    title=TITLE,
    author='Silvia Nedeva',
    subject='Airbnb host checklist and a welcome book template with a nearby places table. No prices.',
    creator='SN Cleaning Services'
)
doc.build(story, onFirstPage=lambda c, d: draw_footer(c, d, False), onLaterPages=lambda c, d: draw_footer(c, d, True))
if not os.path.exists(out) or os.path.getsize(out) < 1000:
    raise SystemExit('PDF missing or empty')
with open(out, 'rb') as handle:
    if handle.read(5) != b'%PDF-':
        raise SystemExit('PDF header is not valid')
print('wrote', out, os.path.getsize(out))
