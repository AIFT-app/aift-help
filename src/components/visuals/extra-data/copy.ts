// Labels and fictional data for the extra-data figure: the invoice Overview
// tab's "References and other details" card (ReferenceNumbersCard). `ui` is
// keyed by aift-web message key, so aift-ops scripts/help-figure-copy-drift.py
// compares it to messages/<locale>.json directly. The `ui` values were copied
// from aift-web origin/main (b93a614b and later, 2026-12-16) by script, never
// retyped.
//
// The invoice is a fictional electricity bill for Reamwell's warehouse, one of
// the help centre's fictional companies (feedback: help visuals use the same
// international names in every locale). Codes and numbers are the same in
// every locale; the place, the printed "other" label and its value, and the
// custom category list and value are the workspace's or the supplier's own
// words, so they are translated like the article.
import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'invoices.detail.section_references',
  'invoices.detail.reference_contract',
  'invoices.extra_data.keys.consumption_place',
  'invoices.extra_data.keys.consumption_place_id',
  'invoices.extra_data.keys.meter_number',
  'invoices.extra_data.source_nav',
  'invoices.extra_data.source_nav_title',
  'invoices.extra_data.source_pdf',
  'invoices.extra_data.source_pdf_title',
  'invoices.extra_data.source_person',
  'invoices.extra_data.source_person_title',
  'invoices.extra_data.original_value',
  'invoices.extra_data.on_lines',
  'invoices.extra_data.led_to',
  'invoices.extra_data.led_to_title',
] as const
export type UiKey = (typeof UI_KEYS)[number]

/** ReferenceNumber['type'] values this fixture uses. */
export type ReferenceType = 'contract'
/** ExtraDataKey values this fixture uses (aift-web src/lib/invoice-extra-data.ts). */
export type ExtraKey = 'consumption_place' | 'consumption_place_id' | 'meter_number' | 'other'
export type ExtraSource = 'nav' | 'pdf' | 'person'

/** The contract number, printed on the bill and sent to NAV. */
export const CONTRACT_NUMBER = 'ESZ-31004417'

/**
 * The card's extra details, in the order groupExtraData() returns them (the
 * fixed keys in EXTRA_DATA_KEYS order, then `other`), each a state the card
 * renders from rows the app stores:
 *
 *   place    a NAV row and a PDF row with the same key and value_norm, so ONE
 *            entry with both tags, NAV first (groupExtraData sorts nav, pdf,
 *            person). Invoice level (line_number NULL), so no "Line:" row. The
 *            AI set the custom category value from it: a tag with source 'ai'
 *            whose evidence names one of its row ids, so ledToByDetail() gives
 *            the "-> {list}: {value}" link.
 *   placeId  a PDF row, invoice level, nothing else.
 *   meter    a PDF reading of line 1 a person corrected in the editor: source
 *            'person' with original_value, so the "Manual" tag and the muted
 *            "PDF: {value}" line. A corrected reading keeps its line
 *            (extraDataEditKind 'pdf' changes the value only), so "Line: 1".
 *   tariff   key `other` with its printed label, read from the PDF on lines 1
 *            and 2 (two rows, one entry), so "Line: 1, 2".
 *
 * Nothing here is a NAV detail a person changed (save_invoice_extra_data
 * refuses it) or a led-to line on a corrected detail.
 */
export type Entry = {
  id: 'place' | 'placeId' | 'meter' | 'tariff'
  key: ExtraKey
  sources: ExtraSource[]
  lines: number[]
  /** The PDF reading a person corrected. */
  original?: string
  /** The AI set the list's value from this detail. */
  ledTo?: boolean
}

export const ENTRIES: Entry[] = [
  { id: 'place', key: 'consumption_place', sources: ['nav', 'pdf'], lines: [], ledTo: true },
  { id: 'placeId', key: 'consumption_place_id', sources: ['pdf'], lines: [] },
  { id: 'meter', key: 'meter_number', sources: ['person'], lines: [1], original: '11-000117' },
  { id: 'tariff', key: 'other', sources: ['pdf'], lines: [1, 2] },
]

/** Values that are codes, the same in every locale. */
export const CODES = { placeId: 'FH-0042117', meter: '11-000111' } as const

type Copy = {
  ui: Record<UiKey, string>
  /** The worded values: the place, the printed label and value of the tariff. */
  values: { place: string; tariffLabel: string; tariff: string }
  /** The custom category list and the value the AI set from the place. */
  list: string
  listValue: string
  help: { alt: string }
}

const en: Copy = {
  ui: {
    'invoices.detail.section_references': 'References and other details',
    'invoices.detail.reference_contract': 'Contract number',
    'invoices.extra_data.keys.consumption_place': 'Consumption place',
    'invoices.extra_data.keys.consumption_place_id': 'Consumption place ID',
    'invoices.extra_data.keys.meter_number': 'Meter number',
    'invoices.extra_data.source_nav': 'NAV data',
    'invoices.extra_data.source_nav_title': 'The supplier sent this to NAV.',
    'invoices.extra_data.source_pdf': 'PDF',
    'invoices.extra_data.source_pdf_title': 'Read from the invoice PDF.',
    'invoices.extra_data.source_person': 'Manual',
    'invoices.extra_data.source_person_title': 'Corrected or added by hand.',
    'invoices.extra_data.original_value': 'PDF: {value}',
    'invoices.extra_data.on_lines': 'Line: {lines}',
    'invoices.extra_data.led_to': '→ {list}: {value}',
    'invoices.extra_data.led_to_title': 'The AI set this value from this detail.',
  },
  values: { place: 'Reamwell warehouse, Industrial Park 7', tariffLabel: 'Tariff', tariff: 'A1 general' },
  list: 'Business line',
  listValue: 'Logistics',
  help: {
    alt: 'The References and other details card of an electricity bill. Contract number ESZ-31004417. Consumption place, tagged NAV data and PDF: Reamwell warehouse, Industrial Park 7, and under it the link "→ Business line: Logistics". Consumption place ID, tagged PDF: FH-0042117. Meter number, tagged Manual: 11-000111, with "PDF: 11-000117" muted under it and "Line: 1". Tariff, tagged PDF: A1 general, on "Line: 1, 2".',
  },
}

const hu: Copy = {
  ui: {
    'invoices.detail.section_references': 'Hivatkozások és egyéb adatok',
    'invoices.detail.reference_contract': 'Szerződésszám',
    'invoices.extra_data.keys.consumption_place': 'Felhasználási hely',
    'invoices.extra_data.keys.consumption_place_id': 'Felhasználási hely azonosító',
    'invoices.extra_data.keys.meter_number': 'Mérőóra száma',
    'invoices.extra_data.source_nav': 'NAV adat',
    'invoices.extra_data.source_nav_title': 'A szállító a NAV-nak küldte.',
    'invoices.extra_data.source_pdf': 'PDF',
    'invoices.extra_data.source_pdf_title': 'A számla PDF-jéről olvastuk le.',
    'invoices.extra_data.source_person': 'Kézzel',
    'invoices.extra_data.source_person_title': 'Kézzel javítva vagy hozzáadva.',
    'invoices.extra_data.original_value': 'PDF: {value}',
    'invoices.extra_data.on_lines': 'Sor: {lines}',
    'invoices.extra_data.led_to': '→ {list}: {value}',
    'invoices.extra_data.led_to_title': 'Az AI ebből az adatból állította be ezt az értéket.',
  },
  values: { place: 'Reamwell raktár, Ipari park 7.', tariffLabel: 'Tarifa', tariff: 'A1 általános' },
  list: 'Üzletág',
  listValue: 'Logisztika',
  help: {
    alt: 'Egy áramszámla Hivatkozások és egyéb adatok kártyája. Szerződésszám: ESZ-31004417. Felhasználási hely, NAV adat és PDF jelzéssel: Reamwell raktár, Ipari park 7., alatta a „→ Üzletág: Logisztika” hivatkozás. Felhasználási hely azonosító, PDF jelzéssel: FH-0042117. Mérőóra száma, Kézzel jelzéssel: 11-000111, alatta halványan „PDF: 11-000117” és „Sor: 1”. Tarifa, PDF jelzéssel: A1 általános, „Sor: 1, 2”.',
  },
}

const de: Copy = {
  ui: {
    'invoices.detail.section_references': 'Referenzen und weitere Angaben',
    'invoices.detail.reference_contract': 'Vertragsnummer',
    'invoices.extra_data.keys.consumption_place': 'Verbrauchsstelle',
    'invoices.extra_data.keys.consumption_place_id': 'Verbrauchsstellen-ID',
    'invoices.extra_data.keys.meter_number': 'Zählernummer',
    'invoices.extra_data.source_nav': 'NAV-Daten',
    'invoices.extra_data.source_nav_title': 'Der Lieferant hat dies an die NAV gemeldet.',
    'invoices.extra_data.source_pdf': 'PDF',
    'invoices.extra_data.source_pdf_title': 'Aus dem PDF der Rechnung gelesen.',
    'invoices.extra_data.source_person': 'Manuell',
    'invoices.extra_data.source_person_title': 'Von Hand korrigiert oder hinzugefügt.',
    'invoices.extra_data.original_value': 'PDF: {value}',
    'invoices.extra_data.on_lines': 'Zeile: {lines}',
    'invoices.extra_data.led_to': '→ {list}: {value}',
    'invoices.extra_data.led_to_title': 'Die AI hat diesen Wert aus dieser Angabe gesetzt.',
  },
  values: { place: 'Reamwell Lager, Gewerbepark 7', tariffLabel: 'Tarif', tariff: 'A1 allgemein' },
  list: 'Geschäftsbereich',
  listValue: 'Logistik',
  help: {
    alt: 'Die Karte Referenzen und weitere Angaben einer Stromrechnung. Vertragsnummer ESZ-31004417. Verbrauchsstelle, markiert mit NAV-Daten und PDF: Reamwell Lager, Gewerbepark 7, darunter der Link „→ Geschäftsbereich: Logistik“. Verbrauchsstellen-ID, markiert mit PDF: FH-0042117. Zählernummer, markiert mit Manuell: 11-000111, darunter blass „PDF: 11-000117“ und „Zeile: 1“. Tarif, markiert mit PDF: A1 allgemein, auf „Zeile: 1, 2“.',
  },
}

export const extraDataCopy: Record<Locale, Copy> = { en, hu, de }
