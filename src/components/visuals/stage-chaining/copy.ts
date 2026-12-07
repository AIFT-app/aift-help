// Text for the checkpoint chaining diagram (filing-and-bookkeeping-approval).
//
// Two kinds of text live here, and they follow different rules:
//
//   ui       The app's own labels, copied VERBATIM from aift-web
//            (origin/main, 2026-12-07) messages/<locale>.json and keyed by
//            their message key, so the diagram says exactly what the settings
//            page and the queues say. Hungarian ones are the app's (tegező
//            where it matters; these labels carry no register).
//   help     Words that belong to the help article, not the app: alt text and
//            the diagram's own small print. Hungarian here is magázó, German
//            Sie, like every other aift-help article.

import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'approvals.stage.title_filing',
  'approvals.stage.title_bookkeeping',
  'approvals.stage.title_payment',
  'approvals.stage_settings.gates_payment',
  'approvals.stage_settings.gates_bookkeeping',
  'approvals.stage_settings.bookkeeping_gates_payment',
  'approvals.slip.waiting_filing',
  'approvals.slip.waiting_bookkeeping',
] as const

export type UiKey = (typeof UI_KEYS)[number]

type Copy = {
  ui: Record<UiKey, string>
  help: {
    alt: string
    defaultOn: string
    defaultOff: string
    /** In front of the amber note a held-back card shows. */
    cardShows: string
  }
}

const en: Copy = {
  ui: {
    'approvals.stage.title_filing': 'Filing',
    'approvals.stage.title_bookkeeping': 'Bookkeeping',
    'approvals.stage.title_payment': 'Payment',
    'approvals.stage_settings.gates_payment': 'Filing before payment',
    'approvals.stage_settings.gates_bookkeeping': 'Filing before bookkeeping',
    'approvals.stage_settings.bookkeeping_gates_payment': 'Bookkeeping before payment',
    'approvals.slip.waiting_filing': 'Waiting for filing',
    'approvals.slip.waiting_bookkeeping': 'Waiting for bookkeeping',
  },
  help: {
    alt: 'Diagram of the three checkpoints, Filing, Bookkeeping and Payment, with the three switches between them. Filing before bookkeeping sits between Filing and Bookkeeping and is on by default; the bookkeeping card then shows Waiting for filing. Bookkeeping before payment sits between Bookkeeping and Payment and is off by default; when on, the payment card shows Waiting for bookkeeping. Filing before payment links Filing straight to Payment and is on by default; the payment card then shows Waiting for filing.',
    defaultOn: 'On by default',
    defaultOff: 'Off by default',
    cardShows: 'The card shows:',
  },
}

const hu: Copy = {
  ui: {
    'approvals.stage.title_filing': 'Iktatás',
    'approvals.stage.title_bookkeeping': 'Könyvelés',
    'approvals.stage.title_payment': 'Kifizetés',
    'approvals.stage_settings.gates_payment': 'Iktatás a kifizetés előtt',
    'approvals.stage_settings.gates_bookkeeping': 'Iktatás a könyvelés előtt',
    'approvals.stage_settings.bookkeeping_gates_payment': 'Könyvelés a kifizetés előtt',
    'approvals.slip.waiting_filing': 'Iktatásra vár',
    'approvals.slip.waiting_bookkeeping': 'Könyvelésre vár',
  },
  help: {
    alt: 'Ábra a három jóváhagyási lépésről (Iktatás, Könyvelés, Kifizetés) és a köztük lévő három kapcsolóról. Az Iktatás a könyvelés előtt az Iktatás és a Könyvelés között áll, alapból be van kapcsolva; a könyvelési kártyán ilyenkor Iktatásra vár látható. A Könyvelés a kifizetés előtt a Könyvelés és a Kifizetés között áll, alapból ki van kapcsolva; bekapcsolva a kifizetési kártyán Könyvelésre vár látható. Az Iktatás a kifizetés előtt az Iktatást közvetlenül a Kifizetéshez köti, alapból be van kapcsolva; a kifizetési kártyán ilyenkor Iktatásra vár látható.',
    defaultOn: 'Alapból bekapcsolva',
    defaultOff: 'Alapból kikapcsolva',
    cardShows: 'A kártyán:',
  },
}

const de: Copy = {
  ui: {
    'approvals.stage.title_filing': 'Erfassung',
    'approvals.stage.title_bookkeeping': 'Buchung',
    'approvals.stage.title_payment': 'Zahlung',
    'approvals.stage_settings.gates_payment': 'Erfassung vor Zahlung',
    'approvals.stage_settings.gates_bookkeeping': 'Erfassung vor Buchung',
    'approvals.stage_settings.bookkeeping_gates_payment': 'Buchung vor Zahlung',
    'approvals.slip.waiting_filing': 'Wartet auf Erfassung',
    'approvals.slip.waiting_bookkeeping': 'Wartet auf Buchung',
  },
  help: {
    alt: 'Diagramm der drei Prüfschritte Erfassung, Buchung und Zahlung mit den drei Schaltern dazwischen. Erfassung vor Buchung steht zwischen Erfassung und Buchung und ist standardmäßig ein; die Buchungskarte zeigt dann Wartet auf Erfassung. Buchung vor Zahlung steht zwischen Buchung und Zahlung und ist standardmäßig aus; eingeschaltet zeigt die Zahlungskarte Wartet auf Buchung. Erfassung vor Zahlung verbindet die Erfassung direkt mit der Zahlung und ist standardmäßig ein; die Zahlungskarte zeigt dann Wartet auf Erfassung.',
    defaultOn: 'Standardmäßig ein',
    defaultOff: 'Standardmäßig aus',
    cardShows: 'Auf der Karte:',
  },
}

export const stageChainingCopy: Record<Locale, Copy> = { en, hu, de }
