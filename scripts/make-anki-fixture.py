#!/usr/bin/env python3
"""Generates the Anki fixtures used by tests/ankifile.test.js. Synthetic content only (no real cards).

  tests/fixtures/anki-old.apkg         zip: collection.anki2 (schema 11: decks/models JSON in `col`) + media
  tests/fixtures/anki-new.sqlite       raw collection in the newer schema 18 (decks/notetypes/fields tables, `unicase` collation);
                                       the test zstd-compresses it into collection.anki21b when this Node supports zstd
  tests/fixtures/anki-export.txt       "Notes in Plain Text" export with #separator:tab / #html / column headers
Run: python3 scripts/make-anki-fixture.py
"""
import json, os, sqlite3, zipfile, unicodedata

OUT = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures')
SEP = '\x1f'

# (card id, note id, deck id, ord, type, queue, due, ivl, factor, reps, lapses)
NOTES = [
    (1700000001000, 'g1', 1001, 'Competitive inhibitor effect on Km?' + SEP + '<b>Increases</b> apparent Km;&nbsp;Vmax unchanged', ' mcat biochem '),
    (1700000002000, 'g2', 1001, 'Speed of light in vacuum' + SEP + '<style>.x{color:red}</style>3.0 x 10^8 m/s', ' mcat physics '),
    (1700000003000, 'g3', 1002, 'The {{c1::mitochondrion}} makes {{c2::ATP}} by oxidative phosphorylation.' + SEP + 'extra', ' mcat cloze '),
]
CARDS = [  # id, nid, did, ord, type, queue, due, ivl, factor, reps, lapses
    (1700000011000, 1700000001000, 2000, 0, 2, 2, 120, 35, 2500, 9, 1),
    (1700000012000, 1700000002000, 2001, 0, 2, 2, 130, 12, 2300, 5, 0),
    (1700000013000, 1700000003000, 2000, 0, 0, 0, 7, 0, 0, 0, 0),
    (1700000014000, 1700000003000, 2000, 1, 1, 1, 1764700000, 0, 2500, 1, 0),
]
REVLOG = [  # id(ms), cid, usn, ease, ivl, lastIvl, factor, time, type
    (1764500000000, 1700000011000, -1, 3, 35, 14, 2500, 8200, 1),
    (1764400000000, 1700000011000, -1, 1, 1, 14, 2300, 15000, 1),
    (1764300000000, 1700000011000, -1, 3, 14, 6, 2500, 7000, 1),
    (1764500100000, 1700000012000, -1, 3, 12, 5, 2300, 6000, 1),
    (1764500200000, 1700000014000, -1, 3, -600, 0, 0, 5000, 0),
    (1764500300000, 999999999999, -1, 3, 5, 1, 2500, 4000, 1),   # orphan: card no longer exists
]
MODELS = {'1': {'id': 1, 'name': 'Basic', 'type': 0, 'flds': [{'name': 'Front', 'ord': 0}, {'name': 'Back', 'ord': 1}]},
          '2': {'id': 2, 'name': 'Cloze', 'type': 1, 'flds': [{'name': 'Text', 'ord': 0}, {'name': 'Back Extra', 'ord': 1}]}}
MID = {1001: 1, 1002: 2}

def common(db):
    db.executescript('''
    CREATE TABLE notes (id integer PRIMARY KEY, guid text NOT NULL, mid integer NOT NULL, mod integer NOT NULL, usn integer NOT NULL, tags text NOT NULL, flds text NOT NULL, sfld integer NOT NULL, csum integer NOT NULL, flags integer NOT NULL, data text NOT NULL);
    CREATE TABLE cards (id integer PRIMARY KEY, nid integer NOT NULL, did integer NOT NULL, ord integer NOT NULL, mod integer NOT NULL, usn integer NOT NULL, type integer NOT NULL, queue integer NOT NULL, due integer NOT NULL, ivl integer NOT NULL, factor integer NOT NULL, reps integer NOT NULL, lapses integer NOT NULL, left integer NOT NULL, odue integer NOT NULL, odid integer NOT NULL, flags integer NOT NULL, data text NOT NULL);
    CREATE TABLE revlog (id integer PRIMARY KEY, cid integer NOT NULL, usn integer NOT NULL, ease integer NOT NULL, ivl integer NOT NULL, lastIvl integer NOT NULL, factor integer NOT NULL, time integer NOT NULL, type integer NOT NULL);
    CREATE INDEX ix_cards_nid ON cards (nid); CREATE INDEX ix_revlog_cid ON revlog (cid);
    ''')
    for nid, guid, mid, flds, tags in NOTES:
        db.execute('INSERT INTO notes VALUES (?,?,?,?,?,?,?,?,?,?,?)', (nid, guid, MID[mid], 1764000000, -1, tags, flds, 0, 0, 0, ''))
    for c in CARDS:
        db.execute('INSERT INTO cards VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', (c[0], c[1], c[2], c[3], 1764000000, -1, c[4], c[5], c[6], c[7], c[8], c[9], c[10], 0, 0, 0, 0, ''))
    db.executemany('INSERT INTO revlog VALUES (?,?,?,?,?,?,?,?,?)', REVLOG)

def old_collection(path):
    if os.path.exists(path): os.remove(path)
    db = sqlite3.connect(path)
    db.executescript('CREATE TABLE col (id integer PRIMARY KEY, crt integer NOT NULL, mod integer NOT NULL, scm integer NOT NULL, ver integer NOT NULL, dty integer NOT NULL, usn integer NOT NULL, ls integer NOT NULL, conf text NOT NULL, models text NOT NULL, decks text NOT NULL, dconf text NOT NULL, tags text NOT NULL);')
    decks = {'1': {'id': 1, 'name': 'Default'}, '2000': {'id': 2000, 'name': 'MCAT::Biochem'}, '2001': {'id': 2001, 'name': 'MCAT::Physics'}}
    db.execute('INSERT INTO col VALUES (1,1700000000,1764000000000,1764000000000,11,0,0,0,?,?,?,?,?)', ('{}', json.dumps(MODELS), json.dumps(decks), '{}', '{}'))
    common(db); db.commit(); db.close()

def new_collection(path):
    if os.path.exists(path): os.remove(path)
    db = sqlite3.connect(path)
    # Anki registers this collation in its own SQLite build; a generic reader does not have it.
    db.create_collation('unicase', lambda a, b: (unicodedata.normalize('NFC', a).casefold() > unicodedata.normalize('NFC', b).casefold()) - (unicodedata.normalize('NFC', a).casefold() < unicodedata.normalize('NFC', b).casefold()))
    db.executescript('''
    CREATE TABLE col (id integer PRIMARY KEY, crt integer NOT NULL, mod integer NOT NULL, scm integer NOT NULL, ver integer NOT NULL, dty integer NOT NULL, usn integer NOT NULL, ls integer NOT NULL, conf text NOT NULL, models text NOT NULL, decks text NOT NULL, dconf text NOT NULL, tags text NOT NULL);
    CREATE TABLE decks (id integer PRIMARY KEY NOT NULL, name text NOT NULL COLLATE unicase, mtime_secs integer NOT NULL, usn integer NOT NULL, common blob NOT NULL, kind blob NOT NULL);
    CREATE UNIQUE INDEX idx_decks_name ON decks (name);
    CREATE TABLE notetypes (id integer NOT NULL PRIMARY KEY, name text NOT NULL COLLATE unicase, mtime_secs integer NOT NULL, usn integer NOT NULL, config blob NOT NULL);
    CREATE UNIQUE INDEX idx_notetypes_name ON notetypes (name);
    CREATE TABLE fields (ntid integer NOT NULL, ord integer NOT NULL, name text NOT NULL COLLATE unicase, config blob NOT NULL, PRIMARY KEY (ntid, ord)) WITHOUT ROWID;
    ''')
    db.execute("INSERT INTO col VALUES (1,1700000000,1764000000000,1764000000000,18,0,0,0,'','','','','')")
    for did, name in [(1, 'Default'), (2000, 'MCAT' + SEP + 'Biochem'), (2001, 'MCAT' + SEP + 'Physics')]:
        db.execute('INSERT INTO decks VALUES (?,?,?,?,?,?)', (did, name, 1764000000, 0, b'', b''))
    db.execute('INSERT INTO notetypes VALUES (1,?,?,?,?)', ('Basic', 1764000000, 0, b'')); db.execute('INSERT INTO notetypes VALUES (2,?,?,?,?)', ('Cloze', 1764000000, 0, b'\x08\x01'))
    for nt, names in [(1, ['Front', 'Back']), (2, ['Text', 'Back Extra'])]:
        for i, n in enumerate(names): db.execute('INSERT INTO fields VALUES (?,?,?,?)', (nt, i, n, b''))
    common(db); db.commit(); db.close()

os.makedirs(OUT, exist_ok=True)
old = os.path.join(OUT, 'anki-old.collection.anki2'); old_collection(old)
with zipfile.ZipFile(os.path.join(OUT, 'anki-old.apkg'), 'w', zipfile.ZIP_DEFLATED) as z:
    z.write(old, 'collection.anki2'); z.writestr('media', '{}')
os.remove(old)
new_collection(os.path.join(OUT, 'anki-new.sqlite'))

with open(os.path.join(OUT, 'anki-export.txt'), 'w', encoding='utf-8', newline='\n') as f:
    f.write('#separator:tab\n#html:true\n#guid column:1\n#notetype column:2\n#deck column:3\n#tags column:6\n')
    rows = [('g-a', 'Basic', 'MCAT::Psych', 'Define classical conditioning', 'Learning by <b>association</b> of two stimuli', 'psych learning'),
            ('g-b', 'Basic', 'MCAT::Psych', 'Operant vs classical', 'Operant: consequences shape behavior', 'psych'),
            ('g-c', 'Basic', 'MCAT::Chem', 'pKa of acetic acid', '4.76', '')]
    for r in rows: f.write('\t'.join(r) + '\n')
print('wrote fixtures to', os.path.abspath(OUT))
