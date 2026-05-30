// Vereine / Organisatoren des Dahner Veranstaltungskalenders.
// Abkürzung -> { name, color }. Die Farben orientieren sich grob an der
// gedruckten Vorlage und werden für die Badges/Markierungen im Kalender genutzt.

export interface Organizer {
  abbr: string
  name: string
  color: string
}

export const ORGANIZERS: Organizer[] = [
  { abbr: 'DSSP', name: 'Dahner Sommerspiele', color: '#d9261c' },
  { abbr: 'JF', name: 'Jazz Freunde Dahn', color: '#1f7a3d' },
  { abbr: 'SD', name: 'Stadt Dahn', color: '#1d6fb8' },
  { abbr: 'FW', name: 'Feuerwehr Dahn', color: '#d9261c' },
  { abbr: 'KV', name: 'Kunstverein Dahn', color: '#7a4fb8' },
  { abbr: 'KSF', name: 'Kultur- und Sportförderung Dahner Felsenland e.V.', color: '#b8881d' },
  { abbr: 'TSC', name: 'Tischtennisclub', color: '#7a4fb8' },
  { abbr: 'FC', name: 'Fussballclub Dahn', color: '#1d6fb8' },
  { abbr: 'KVE', name: 'Karnevalsverein Dahn', color: '#1d6fb8' },
  { abbr: 'BG', name: 'Bogenschützen', color: '#3a3a3a' },
  { abbr: 'TV', name: 'Turnverein Dahn', color: '#c97a1d' },
  { abbr: 'KNV', name: 'Kneipp Verein Dahn', color: '#1f7a3d' },
  { abbr: 'DLRG', name: 'Deutsche Lebens-Rettungs-Gesellschaft', color: '#d9261c' },
  { abbr: 'OGV', name: 'Obst- & Gartenbauverein', color: '#1f7a3d' },
  { abbr: 'GV', name: 'Geselligkeitsverein', color: '#d9261c' },
  { abbr: 'KF', name: 'Kolpingfamilie', color: '#3a3a3a' },
  { abbr: 'KFD', name: 'Kath. Frauengemeinschaft', color: '#e07aa0' },
  { abbr: 'GC', name: 'Generationenchor', color: '#7a4fb8' },
  { abbr: 'IV', name: 'Imkerverein', color: '#b8881d' },
  { abbr: 'PT', name: 'Partyteam Dahner Felsenland', color: '#d9261c' },
  { abbr: 'FLW', name: 'Förderverein Landjudentum im Wasgau e.V.', color: '#c97a1d' },
  { abbr: 'PWV', name: 'Pfälzerwald-Verein Dahn e.V.', color: '#1f7a3d' },
  { abbr: 'VG', name: 'Verbandsgemeinde Dahner Felsenland', color: '#1d6fb8' },
  { abbr: 'KS', name: 'Kultur Sportfreunde', color: '#7a4fb8' },
  { abbr: 'OWG', name: 'Otfried von Weissenburg Gymnasium', color: '#3a3a3a' },
  { abbr: 'FK', name: 'Förderverein Kita St. Franziskus', color: '#c97a1d' },
  { abbr: 'PK', name: 'Prot. Kirchengemeinde', color: '#1d6fb8' },
  { abbr: 'SONST', name: 'Sonstige / Feiertag', color: '#6B5B52' },
]

const ORGANIZER_MAP: Record<string, Organizer> = Object.fromEntries(
  ORGANIZERS.map((o) => [o.abbr, o])
)

export function getOrganizer(abbr: string | null | undefined): Organizer {
  if (abbr && ORGANIZER_MAP[abbr]) return ORGANIZER_MAP[abbr]
  return { abbr: abbr || 'SONST', name: abbr || 'Sonstige', color: '#6B5B52' }
}

export function organizerColor(abbr: string | null | undefined): string {
  return getOrganizer(abbr).color
}
