# Veranstaltungskalender Dahn

Interaktiver Veranstaltungskalender für Dahn und das Dahner Felsenland.
Besucher sehen alle Termine der Vereine in einer Monats- und Listenansicht,
können einzelne Veranstaltungen teilen, als `.ics` herunterladen oder den
kompletten Kalender abonnieren. Angemeldete Admins legen Termine an und
bearbeiten sie.

## Funktionen

- **Interaktiver Kalender** – Monats- und Listenansicht, Detail-Modal je Termin,
  farbige Markierung nach Verein.
- **Admin-Bereich** (`/admin`) – Anmeldung mit E-Mail/Passwort, Veranstaltungen
  anlegen, bearbeiten und löschen.
- **iCal-Export** – jede Veranstaltung als `.ics` (`/api/events/<id>/ics`).
- **Teilen** – Web-Share-API bzw. Link-Kopieren je Veranstaltung (`/?event=<id>`).
- **Abo** – kompletter Kalender-Feed unter `/api/calendar.ics`
  (auch per `webcal://` und Google Kalender abonnierbar).

## Stack

- Next.js 15 (App Router, **Server-Build** mit API-Routen)
- React 19
- SQLite via `better-sqlite3`
- Auth: Passwort-Hashing mit `bcryptjs`, signierte Session-Cookies (JWT, `jose`)
- TypeScript

## Entwicklung

```bash
npm install

# AUTH_SECRET setzen (Pflicht – signiert die Admin-Session)
cp .env.example .env.local
# In .env.local einen langen Zufallswert für AUTH_SECRET eintragen,
# z. B. mit:  openssl rand -base64 48

# Datenbank befüllen: importiert die Termine 2026 und legt optional einen Admin an
SEED_ADMIN_EMAIL=admin@example.com SEED_ADMIN_PASSWORD=einSicheresPasswort npm run seed

npm run dev
```

Ohne `SEED_ADMIN_*` wird kein Konto angelegt – dann kann der erste Admin
direkt unter `/admin` eingerichtet werden (Setup-Bildschirm erscheint, solange
noch kein Benutzer existiert).

## Umgebungsvariablen

| Variable          | Pflicht | Beschreibung                                              |
| ----------------- | ------- | -------------------------------------------------------- |
| `AUTH_SECRET`     | ja      | Geheimer Schlüssel (>= 32 Zeichen) zum Signieren der Session |
| `DATABASE_PATH`   | nein    | Pfad zur SQLite-Datei (Standard: `./data/calendar.db`)   |
| `SEED_ADMIN_*`    | nein    | Nur fürs Seed-Skript (E-Mail/Passwort/Name)              |

## Daten & Persistenz

Die Veranstaltungen und Admin-Konten liegen in einer SQLite-Datenbank unter
`./data/calendar.db` (gitignored). Für dauerhaften Betrieb muss dieses
Verzeichnis auf persistentem Speicher liegen (`DATABASE_PATH`).

## Deployment

> **Wichtig:** Diese App ist **kein** statischer Export mehr. Sie braucht eine
> Node-Laufzeitumgebung mit API-Routen und persistentem Dateisystem für die
> SQLite-Datenbank (z. B. ein Node-Server, ein Container, Fly.io, Railway,
> Render o. ä.). Der bisherige reine Cloudflare-Pages-Static-Deploy reicht
> dafür nicht aus.

Build & Start:

```bash
npm run build
AUTH_SECRET=... npm run start
```

Der bestehende Workflow `.github/workflows/deploy.yml` (Cloudflare Pages,
statisch) muss daher angepasst werden, bevor produktiv deployt wird.
`.github/workflows/ci.yml` baut die App bei jedem Push/PR zur Sicherheit.
