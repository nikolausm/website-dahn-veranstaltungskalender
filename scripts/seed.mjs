// Seed-Skript: legt die Datenbank an, importiert die Veranstaltungen 2026
// aus dem gedruckten Kalender und erstellt (optional) einen Admin-Account.
//
// Verwendung:
//   node scripts/seed.mjs
//   SEED_ADMIN_EMAIL=a@b.de SEED_ADMIN_PASSWORD=geheim123 node scripts/seed.mjs
//
// Das Skript ist idempotent für Events (löscht & importiert die 2026er Termine
// neu) und legt einen Admin nur an, wenn noch keiner existiert.

import Database from 'better-sqlite3'
import bcrypt from 'bcryptjs'
import path from 'node:path'
import fs from 'node:fs'

const DATA_DIR = path.join(process.cwd(), 'data')
const DB_PATH = process.env.DATABASE_PATH || path.join(DATA_DIR, 'calendar.db')
fs.mkdirSync(DATA_DIR, { recursive: true })

const db = new Database(DB_PATH)
db.pragma('journal_mode = WAL')
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    name TEXT,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    organizer TEXT,
    description TEXT,
    location TEXT,
    start_date TEXT NOT NULL,
    end_date TEXT,
    start_time TEXT,
    end_time TEXT,
    all_day INTEGER NOT NULL DEFAULT 1,
    url TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_events_start ON events(start_date);
`)

// [start, end|null, organizer|null, title]
const EVENTS_2026 = [
  // Januar
  ['2026-01-01', null, null, 'Neujahr'],
  ['2026-01-06', null, null, 'Heilige Drei Könige'],
  ['2026-01-17', null, 'KVE', '1. Prunksitzung'],
  ['2026-01-18', null, 'JF', 'Jazz Matinee'],
  ['2026-01-24', null, 'KVE', '2. Prunksitzung'],
  ['2026-01-25', null, 'KVE', 'Kinderprunksitzung'],
  ['2026-01-27', null, 'FLW', 'Konzert'],
  // Februar
  ['2026-02-01', null, 'KV', 'Vernissage VHS'],
  ['2026-02-03', null, 'KV', 'Vortreffen Fastenwoche'],
  ['2026-02-05', null, 'KV', 'Beginn Fastenwoche'],
  ['2026-02-10', null, 'KFD', 'Seniorenkaffee'],
  ['2026-02-12', null, 'FC', 'Altweiberfasching'],
  ['2026-02-14', null, 'KVE', 'Guggemusik'],
  ['2026-02-15', null, 'KVE', 'Umzug'],
  ['2026-02-16', null, null, 'Rosenmontag'],
  ['2026-02-17', '2026-02-18', 'PWV', 'Heringsessen'],
  ['2026-02-22', null, 'JF', 'Jazz Matinee'],
  ['2026-02-27', null, 'FLW', 'Vortrag'],
  // März
  ['2026-03-01', null, 'KV', 'Vernissage B. Pfeifer'],
  ['2026-03-06', null, 'KFD', 'Weltgebetstag'],
  ['2026-03-07', null, 'FK', 'Tag der offenen Tür'],
  ['2026-03-07', null, 'OGV', 'Workshop'],
  ['2026-03-08', null, null, 'Int. Frauentag'],
  ['2026-03-10', null, 'KFD', 'Seniorenkaffee'],
  ['2026-03-11', null, 'KV', 'Ende Fastenwoche'],
  ['2026-03-20', null, 'DSSP', 'Rock trifft Klassik'],
  ['2026-03-21', null, 'GC', 'Konzert'],
  ['2026-03-22', null, 'JF', 'Jazz Matinee'],
  ['2026-03-22', null, 'KFD', 'Fastenessen'],
  ['2026-03-22', null, 'OGV', 'Obstbaumschnittkurs'],
  ['2026-03-23', null, 'KFD', 'Vortrag Demenz'],
  ['2026-03-27', null, 'OWG', 'Abi Feier'],
  ['2026-03-28', null, 'KF', 'Bus Tagesfahrt Ingbert Naab'],
  ['2026-03-29', null, 'KF', 'Chawwerusch Theater'],
  // April
  ['2026-04-03', null, null, 'Karfreitag'],
  ['2026-04-03', null, 'PWV', 'Heringsessen'],
  ['2026-04-04', '2026-04-05', 'BG', 'Osterschiessen'],
  ['2026-04-05', null, 'TSC', 'Gedenktunier'],
  ['2026-04-06', null, null, 'Ostermontag'],
  ['2026-04-06', null, 'TSC', 'Gedenktunier'],
  ['2026-04-10', null, 'VG', 'Buchvortrag'],
  ['2026-04-13', null, 'KFD', 'Seniorenkaffee'],
  ['2026-04-18', null, 'JF', 'Jazz Soiree'],
  ['2026-04-19', null, 'PK', 'Gemeindefest'],
  ['2026-04-19', null, 'DSSP', 'Junge Klassik'],
  ['2026-04-19', null, 'KV', 'Vernissage F. Pfirrmann'],
  ['2026-04-25', null, 'DSSP', 'Amjad Comedy'],
  ['2026-04-26', null, 'SD', 'Maifest'],
  // Mai
  ['2026-05-01', null, 'OGV', 'Maifest'],
  ['2026-05-02', '2026-05-03', 'TV', 'Elwetritsche Pokal'],
  ['2026-05-10', null, 'JF', 'Offene Bühne'],
  ['2026-05-10', null, null, 'Muttertag'],
  ['2026-05-12', null, 'KFD', 'Seniorenkaffee'],
  ['2026-05-13', null, 'DSSP', 'Hannelore Bähr'],
  ['2026-05-13', null, 'DLRG', 'Schwimmabzeichen-Woche'],
  ['2026-05-14', null, null, 'Christi Himmelfahrt'],
  ['2026-05-14', null, 'KV', 'Vernissage W. Dechant'],
  ['2026-05-22', '2026-05-25', 'SD', 'Pfingstfest'],
  ['2026-05-25', null, 'DSSP', 'Orgelkonzert'],
  ['2026-05-30', null, 'PWV', 'Rock uff de Hütt'],
  ['2026-05-30', null, 'KSF', 'Eyberglauf'],
  ['2026-05-31', null, 'FW', 'Tag der offenen Tür'],
  // Juni
  ['2026-06-04', null, null, 'Fronleichnam'],
  ['2026-06-05', null, 'DSSP', 'Poetry Slam'],
  ['2026-06-09', null, 'KFD', 'Seniorenkaffee'],
  ['2026-06-12', null, 'GV', 'Sommernachtsfest'],
  ['2026-06-14', null, 'KV', 'Vernissage W. Dechant'],
  ['2026-06-19', null, 'DSSP', 'Anonyme Giddarischde'],
  ['2026-06-27', null, 'KV', 'Jubiläumsfeier'],
  // Juli
  ['2026-07-05', null, 'DSSP', 'Picknick im Park'],
  ['2026-07-14', null, 'KFD', 'Seniorenkaffee'],
  ['2026-07-24', null, 'PWV', 'Rock uff de Hütt'],
  // August
  ['2026-08-02', null, 'KV', 'Vernissage M. Schwarz'],
  ['2026-08-02', null, 'PWV', 'Waldfest / Beginn Wanderwoche'],
  ['2026-08-08', null, 'FW', 'Feuerlöscherprüfung'],
  ['2026-08-09', null, 'IV', 'Honigtag'],
  ['2026-08-11', null, 'KFD', 'Seniorenkaffee'],
  ['2026-08-12', null, 'DSSP', 'Moving Shadows'],
  ['2026-08-14', '2026-08-16', 'SD', 'Dahn feiert'],
  ['2026-08-21', null, 'DSSP', 'Chawwerusch'],
  ['2026-08-22', null, 'DLRG', 'Jubiläum'],
  ['2026-08-29', null, 'DSSP', 'Blech Pur'],
  // September
  ['2026-09-08', null, 'KFD', 'Seniorenkaffee'],
  ['2026-09-13', null, 'KFD', 'Seniorenkaffee'],
  ['2026-09-20', null, 'KV', 'Vernissage C. Tebben'],
  ['2026-09-22', null, 'KFD', 'Sommer/Winter'],
  ['2026-09-25', null, 'FC', 'Oktoberfest'],
  ['2026-09-27', null, 'OGV', 'Erntedankfest'],
  // Oktober
  ['2026-10-03', null, null, 'Tag d. dt. Einheit'],
  ['2026-10-11', null, 'KFD', 'Suppentag'],
  ['2026-10-13', null, 'KFD', 'Seniorenkaffee'],
  ['2026-10-17', null, 'DSSP', 'Kindertheater'],
  ['2026-10-31', null, 'PT', 'Halloweenparty'],
  // November
  ['2026-11-01', null, null, 'Allerheiligen'],
  ['2026-11-07', null, 'PWV', 'Fackelwanderung'],
  ['2026-11-08', null, 'KV', 'Beginn Mitgliederausstellung'],
  ['2026-11-08', null, 'SD', 'Martini Markt'],
  ['2026-11-10', null, 'KFD', 'Seniorenkaffee'],
  ['2026-11-11', null, 'KVE', 'Rathausstürmung'],
  ['2026-11-13', null, 'PK', 'Konzert'],
  ['2026-11-15', null, 'SD', 'Volkstrauertag'],
  ['2026-11-18', null, null, 'Buß- und Bettag'],
  ['2026-11-20', null, 'JF', 'Jazz-Soiree'],
  ['2026-11-21', null, 'KVE', 'Eröffnung'],
  ['2026-11-21', null, 'DSSP', 'Pfalztheater'],
  ['2026-11-22', null, 'KFD', 'Adventsbasar'],
  // Dezember
  ['2026-12-04', null, 'SD', '1000 Lichter'],
  ['2026-12-05', null, 'KSF', 'Weihnachtssingen'],
  ['2026-12-06', null, null, 'Nikolaus'],
  ['2026-12-08', null, 'KFD', 'Seniorenkaffee'],
  ['2026-12-13', null, 'PWV', 'Nikolauswanderung'],
  ['2026-12-24', null, null, 'Heiligabend'],
  ['2026-12-25', null, null, '1. Weihnachtstag'],
  ['2026-12-26', null, null, '2. Weihnachtstag'],
  ['2026-12-31', null, null, 'Silvester'],
]

const insert = db.prepare(
  `INSERT INTO events (title, organizer, start_date, end_date, all_day)
   VALUES (?, ?, ?, ?, 1)`
)

const importEvents = db.transaction(() => {
  // 2026er Termine sauber neu importieren.
  db.prepare("DELETE FROM events WHERE start_date >= '2026-01-01' AND start_date <= '2026-12-31'").run()
  for (const [start, end, org, title] of EVENTS_2026) {
    insert.run(title, org, start, end)
  }
})
importEvents()
console.log(`✓ ${EVENTS_2026.length} Veranstaltungen für 2026 importiert.`)

// Optional: Admin anlegen.
const email = process.env.SEED_ADMIN_EMAIL
const password = process.env.SEED_ADMIN_PASSWORD
if (email && password) {
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase())
  if (existing) {
    console.log(`• Admin ${email} existiert bereits – übersprungen.`)
  } else {
    const hash = bcrypt.hashSync(password, 10)
    db.prepare('INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, ?)').run(
      email.toLowerCase(),
      process.env.SEED_ADMIN_NAME || null,
      hash,
      'admin'
    )
    console.log(`✓ Admin-Account ${email} angelegt.`)
  }
} else {
  console.log('• Kein Admin angelegt. Setze SEED_ADMIN_EMAIL und SEED_ADMIN_PASSWORD, oder richte den ersten Account unter /admin ein.')
}

db.close()
