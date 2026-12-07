// Labels for the Missing receipts figure, keyed by aift-web message key so a
// drift check can compare them to messages/<locale>.json directly, plus the
// strings the app RENDERS from them for this fixture (the ICU plurals of
// `waiting_days` and `count_waiting`), written out as the app outputs them.
//
// Rebuilt 1:1 from aift-web (origin/main, 2026-12-07):
//   src/app/(app)/workspaces/[workspaceId]/documents-needed/page.tsx
//   src/app/(app)/workspaces/[workspaceId]/documents-needed/DocumentsNeededList.tsx
// The partners are the help centre's fictional set; ids, numbers, dates and
// amounts are invented.
import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'documents_needed.title',
  'documents_needed.subtitle',
  'documents_needed.waiting_title',
  'documents_needed.count_waiting',
  'documents_needed.upload',
  'documents_needed.uploaded',
  'documents_needed.no_invoice',
  'documents_needed.waiting_days',
  'documents_needed.from_nav',
  'documents_needed.nav_hint',
  'documents_needed.note_label',
  'documents_needed.uploaded_hint',
] as const

export type UiKey = (typeof UI_KEYS)[number]

/**
 * The client's view (isAccountant = false) of five open requests, oldest
 * first as `list_document_requests` orders them (shown_at ASC), every one
 * asked (`last_nudged_at` set), so every card carries the amber rail.
 *
 * 1  A NAV invoice with no document that was never a payment: blue From NAV
 *    badge, the invoice number with NO date (booking_date comes from the bank
 *    leg, which it has none of), the NAV line, the amount unsigned, and no
 *    "No invoice exists" button (the client button is transaction_invoice only).
 * 2  A payment out: transaction id + booking date, amount SIGNED (minus),
 *    amber day count, Upload + No invoice exists.
 * 3  A payment out the accountant added a note to: "Your accountant added:".
 * 4  A payment out whose file has arrived (upload_received_at set): the button
 *    is replaced by "Uploaded, processing." and the hint line appears; the
 *    No invoice exists button is hidden (`!uploaded`).
 * 5  A payment out asked today: days_waiting 0 renders "asked today" in the
 *    grey pill instead of the amber day count.
 */
export type Card = {
  id: string
  kind: 'transaction_invoice' | 'invoice_document'
  party: string
  /** transaction internal_id, or the invoice number for a NAV card. */
  ref: string
  bookingDate: string | null
  days: number
  /** Signed for a payment (bank_transactions.amount), plain for an invoice. */
  amount: { huf: number; eur: number }
  note?: boolean
  uploaded?: boolean
}

export const CARDS: Card[] = [
  { id: 'c1', kind: 'invoice_document', party: 'Slatebridge Roofing Ltd.', ref: 'SR-2026/0871', bookingDate: null, days: 14, amount: { huf: 254000, eur: 812 } },
  { id: 'c2', kind: 'transaction_invoice', party: 'Reamwell Office Supplies Ltd.', ref: 'GRM-TXN-2026-0388', bookingDate: '2026-11-24', days: 9, amount: { huf: -48260, eur: -154.9 } },
  { id: 'c3', kind: 'transaction_invoice', party: 'Gearmont Fleet Services Ltd.', ref: 'GRM-TXN-2026-0401', bookingDate: '2026-11-27', days: 6, amount: { huf: -12700, eur: -41.3 }, note: true },
  { id: 'c4', kind: 'transaction_invoice', party: 'Reamwell Office Supplies Ltd.', ref: 'GRM-TXN-2026-0417', bookingDate: '2026-12-01', days: 2, amount: { huf: -86360, eur: -238 }, uploaded: true },
  { id: 'c5', kind: 'transaction_invoice', party: 'Gearmont Fleet Services Ltd.', ref: 'GRM-TXN-2026-0426', bookingDate: '2026-12-04', days: 0, amount: { huf: -5990, eur: -19.99 } },
]

/** en and hu show forints, de shows euros, as the other help figures do. */
export const CURRENCY: Record<Locale, 'HUF' | 'EUR'> = { en: 'HUF', hu: 'HUF', de: 'EUR' }

type Copy = {
  ui: Record<UiKey, string>
  rendered: {
    /** count_waiting for the five cards. */
    count: string
    /** waiting_days per days value used above. */
    days: Record<number, string>
  }
  help: { alt: string; note: string }
}

const en: Copy = {
  ui: {
    'documents_needed.title': 'Missing receipts',
    'documents_needed.subtitle': 'Your accountant needs these to keep the books current. A photo or PDF is fine.',
    'documents_needed.waiting_title': 'Waiting for you',
    'documents_needed.count_waiting': '{count} items',
    'documents_needed.upload': 'Upload',
    'documents_needed.uploaded': 'Uploaded, processing.',
    'documents_needed.no_invoice': 'No invoice exists',
    'documents_needed.waiting_days': '{days, plural, =0 {asked today} one {# day waiting} other {# days waiting}}',
    'documents_needed.from_nav': 'From NAV',
    'documents_needed.nav_hint': "We already have this invoice's data from NAV. The PDF is still needed for the records.",
    'documents_needed.note_label': 'Your accountant added:',
    'documents_needed.uploaded_hint': 'Your accountant will match it to this item.',
  },
  rendered: {
    count: '5 items',
    days: { 14: '14 days waiting', 9: '9 days waiting', 6: '6 days waiting', 2: '2 days waiting', 0: 'asked today' },
  },
  help: {
    alt: 'The Missing receipts page as a client sees it: five cards under Waiting for you, oldest first. A From NAV invoice card with no date, a payment with a minus amount and the Upload and No invoice exists buttons, a payment with a note from the accountant, a payment whose file is uploaded and processing, and a payment asked today.',
    note: 'The receipts are in the Quillmoor app.',
  },
}

const hu: Copy = {
  ui: {
    'documents_needed.title': 'Hiányzó bizonylatok',
    'documents_needed.subtitle': 'A könyvelődnek ezek a bizonylatok kellenek a naprakész könyveléshez. Fotó vagy PDF is jó.',
    'documents_needed.waiting_title': 'Rád vár',
    'documents_needed.count_waiting': '{count} tétel',
    'documents_needed.upload': 'Feltöltés',
    'documents_needed.uploaded': 'Feltöltve, feldolgozás alatt.',
    'documents_needed.no_invoice': 'Nincs hozzá számla',
    'documents_needed.waiting_days': '{days, plural, =0 {ma kértük} one {# napja várjuk} other {# napja várjuk}}',
    'documents_needed.from_nav': 'NAV-ból',
    'documents_needed.nav_hint': 'A számla adatai megvannak a NAV-ból. A PDF-et még várjuk az iratokhoz.',
    'documents_needed.note_label': 'A könyvelőd üzenete:',
    'documents_needed.uploaded_hint': 'A könyvelőd párosítja ehhez a tételhez.',
  },
  rendered: {
    count: '5 tétel',
    days: { 14: '14 napja várjuk', 9: '9 napja várjuk', 6: '6 napja várjuk', 2: '2 napja várjuk', 0: 'ma kértük' },
  },
  help: {
    alt: 'A Hiányzó bizonylatok oldal, ahogy az ügyfél látja: öt kártya a Rád vár alatt, a legrégebbivel kezdve. Egy dátum nélküli NAV-ból számlakártya, egy mínuszos összegű kifizetés a Feltöltés és a Nincs hozzá számla gombbal, egy kifizetés a könyvelő üzenetével, egy kifizetés, amelynek a fájlja feltöltve és feldolgozás alatt van, és egy ma kért kifizetés.',
    note: 'A blokkok a Quillmoor appban vannak.',
  },
}

const de: Copy = {
  ui: {
    'documents_needed.title': 'Fehlende Belege',
    'documents_needed.subtitle': 'Ihre Buchhaltung braucht diese Belege für aktuelle Bücher. Foto oder PDF genügt.',
    'documents_needed.waiting_title': 'Wartet auf Sie',
    'documents_needed.count_waiting': '{count} Posten',
    'documents_needed.upload': 'Hochladen',
    'documents_needed.uploaded': 'Hochgeladen, wird verarbeitet.',
    'documents_needed.no_invoice': 'Keine Rechnung vorhanden',
    'documents_needed.waiting_days': '{days, plural, =0 {heute angefragt} one {seit # Tag offen} other {seit # Tagen offen}}',
    'documents_needed.from_nav': 'Aus NAV',
    'documents_needed.nav_hint': 'Die Rechnungsdaten liegen aus NAV vor. Das PDF fehlt noch für die Unterlagen.',
    'documents_needed.note_label': 'Nachricht Ihrer Buchhaltung:',
    'documents_needed.uploaded_hint': 'Ihre Buchhaltung ordnet sie diesem Posten zu.',
  },
  rendered: {
    count: '5 Posten',
    days: { 14: 'seit 14 Tagen offen', 9: 'seit 9 Tagen offen', 6: 'seit 6 Tagen offen', 2: 'seit 2 Tagen offen', 0: 'heute angefragt' },
  },
  help: {
    alt: 'Die Seite Fehlende Belege aus Sicht des Mandanten: fünf Karten unter Wartet auf Sie, die älteste zuerst. Eine Rechnungskarte Aus NAV ohne Datum, eine Zahlung mit Minusbetrag und den Schaltflächen Hochladen und Keine Rechnung vorhanden, eine Zahlung mit einer Nachricht der Buchhaltung, eine Zahlung, deren Datei hochgeladen ist und verarbeitet wird, und eine heute angefragte Zahlung.',
    note: 'Die Quittungen sind in der Quillmoor-App.',
  },
}

export const documentsNeededCopy: Record<Locale, Copy> = { en, hu, de }
