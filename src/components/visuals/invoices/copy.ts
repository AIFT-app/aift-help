// Text and data for the invoice illustrations (invoices).
//
// `ui` holds the app's own labels, copied VERBATIM from
// aift-web/messages/<locale>.json and keyed by their message key (plural-free
// messages only; placeholders are filled with `fill`). Hungarian ones are
// tegező because the app is. `help` holds the article's own words (diagram
// labels, alt text), magázó in Hungarian like every aift-help article.
//
// The data is FICTIONAL: the same international company names as the other
// illustrations, each checked against a web search on 2026-09-21. Never real
// data.

import type { Locale } from '@/lib/i18n'
import type { Tone } from '../kit'

export const UI_KEYS = [
  'list_view.col_date',
  'list_view.col_id',
  'list_view.copy_id',
  'list_view.col_counterparty',
  'list_view.col_invoice_number',
  'list_view.col_labels',
  'list_view.col_amount',
  'invoices.labels.overflow_more',
  'invoices.labels.source_nav',
  'invoices.labels.source_document',
  'invoices.labels.source_both',
  'invoices.labels.source_nav_only',
  'invoices.labels.source_document_only',
  'invoices.labels.todo_extraction',
  'invoices.labels.todo_extraction_review',
  'invoices.labels.todo_entity',
  'invoices.labels.pick_direction',
  'invoices.labels.todo_fx',
  'invoices.labels.duplicate',
  'invoices.labels.todo_partner',
  'invoices.labels.todo_vat',
  'invoices.labels.storno_cancelled',
  'invoices.labels.todo_payment',
  'invoices.labels.approved',
  'invoices.labels.archived',
  'invoices.matching.status_paid',
  'document_kind.invoice',
  'recategorize.selectRow',
  'recategorize.selectAll',
  'invoices.list.row_actions',
  'invoices.list.attach_pdf_title',
  // The "other" branch of the plural message (the figure shows 2).
  'invoices.list.attachment_count',
] as const

export type UiKey = (typeof UI_KEYS)[number]

export type LabelKey =
  | 'todo_extraction'
  | 'todo_extraction_review'
  | 'todo_entity'
  | 'pick_direction'
  | 'todo_fx'
  | 'duplicate'
  | 'todo_partner'
  | 'todo_vat'
  | 'storno_cancelled'
  | 'todo_payment'
  | 'approved'
  | 'archived'

// aift-web invoices/_components/invoice-row.ts resolveInvoiceLabels tones. The
// to-dos are the catalogue's (todo_<family>, amber): the list page always
// passes the workspace's workflow, so the fromCatalogue path draws them.
export const LABEL_TONE: Record<LabelKey, Tone> = {
  todo_extraction: 'amber',
  todo_extraction_review: 'amber',
  todo_entity: 'amber',
  pick_direction: 'blue',
  todo_fx: 'amber',
  duplicate: 'amber',
  todo_partner: 'amber',
  todo_vat: 'amber',
  storno_cancelled: 'zinc',
  todo_payment: 'amber',
  approved: 'emerald',
  archived: 'zinc',
}

/** One row of the invoice list (aift-web InvoiceRow, the parts shown). */
export type ListRow = {
  issueDate: string
  /** AI Finance Team's friendly ID, shown under the date. */
  internalId: string
  partner: string
  invoiceNumber: string
  /** invoice-source-mark: the source mark before the labels (is_nav, has_document). */
  sources: { nav: boolean; document: boolean }
  /** invoice-attach-ux-review: the count at the end of the row (attachment_count). */
  attachments?: number
  /** In resolveInvoiceLabels order. */
  labels: LabelKey[]
  direction: 'income' | 'expense'
  amount: number
  currency: string
}

type Copy = {
  ui: Record<UiKey, string>
  rows: ListRow[]
  help: {
    lifecycle: {
      arrives: string
      arrivesDetail: string
      extraction: string
      extractionDetail: string
      duplicates: string
      duplicatesDetail: string
      company: string
      companyDetail: string
      coding: string
      codingDetail: string
      approval: string
      approvalDetail: string
      paid: string
      paidDetail: string
      footnote: string
    }
    alt: { lifecycle: string; list: string }
  }
}

// Sorted like the list's default: issue date, newest first. The base currency
// is HUF in en and hu, EUR in de, so the one invoice waiting for an exchange
// rate is in the other currency.
function rows(amounts: [number, number, number, number], currency: string, foreign: string): ListRow[] {
  return [
    {
      issueDate: '2026-09-14',
      internalId: 'DEMO-INV-2026-0214',
      partner: 'Reamwell Office Supplies Ltd.',
      invoiceNumber: 'RW-2026-1204',
      sources: { nav: true, document: true },
      labels: ['todo_payment'],
      direction: 'expense',
      amount: amounts[0],
      currency,
    },
    {
      issueDate: '2026-09-12',
      internalId: 'DEMO-INV-2026-0209',
      partner: 'Slatebridge Roofing Ltd.',
      invoiceNumber: 'SBR/2026/0342',
      sources: { nav: true, document: false },
      labels: ['todo_partner', 'todo_vat', 'approved'],
      direction: 'expense',
      amount: amounts[1],
      currency,
    },
    {
      issueDate: '2026-09-10',
      internalId: 'DEMO-INV-2026-0203',
      partner: 'Quillmoor Software Ltd.',
      invoiceNumber: 'HT-2026-0217',
      sources: { nav: false, document: true },
      attachments: 2,
      labels: [],
      direction: 'income',
      amount: amounts[2],
      currency,
    },
    {
      issueDate: '2026-09-08',
      internalId: 'DEMO-INV-2026-0198',
      partner: 'Gearmont Fleet Services Ltd.',
      invoiceNumber: 'GFS-26-00931',
      sources: { nav: false, document: true },
      labels: ['todo_extraction_review', 'todo_fx'],
      direction: 'expense',
      amount: amounts[3],
      currency: foreign,
    },
  ]
}

// ── English ─────────────────────────────────────────────────────────────────

const en: Copy = {
  ui: {
    'list_view.col_date': 'Date',
    'list_view.col_id': 'ID',
    'list_view.copy_id': 'Copy {id}',
    'list_view.col_counterparty': 'Partner',
    'list_view.col_invoice_number': 'Invoice #',
    'list_view.col_labels': 'Labels',
    'list_view.col_amount': 'Amount',
    'invoices.labels.overflow_more': '+{count}',
    'invoices.labels.source_nav': 'NAV',
    'invoices.labels.source_document': 'PDF',
    'invoices.labels.source_both': 'NAV data and PDF',
    'invoices.labels.source_nav_only': 'NAV data only',
    'invoices.labels.source_document_only': 'PDF only',
    'invoices.labels.todo_extraction': 'Reading failed',
    'invoices.labels.todo_extraction_review': 'Check the extracted data',
    'invoices.labels.todo_entity': 'Company needed',
    'invoices.labels.pick_direction': 'Pick direction',
    'invoices.labels.todo_fx': 'Exchange rate missing',
    'invoices.labels.duplicate': 'Duplicate',
    'invoices.labels.todo_partner': 'Unverified partner',
    'invoices.labels.todo_vat': 'VAT codes incomplete',
    'invoices.labels.storno_cancelled': 'Cancelled',
    'invoices.labels.todo_payment': 'Awaiting payment approval',
    'invoices.labels.approved': 'Approved',
    'invoices.labels.archived': 'Archived',
    'invoices.matching.status_paid': 'Paid',
    'document_kind.invoice': 'Invoice',
    'recategorize.selectRow': 'Select row',
    'recategorize.selectAll': 'Select all',
    'invoices.list.row_actions': 'More actions: {invoice}',
    'invoices.list.attach_pdf_title': 'Attach the invoice PDF to {invoice}',
    'invoices.list.attachment_count': '{count} attachments',
  },
  rows: rows([186690, 152400, 245000, 1240], 'HUF', 'EUR'),
  help: {
    lifecycle: {
      arrives: 'Arrives',
      arrivesDetail: 'Uploaded, forwarded by email, or reported to NAV Online Számla, which arrives without a PDF.',
      extraction: 'Extraction',
      extractionDetail: 'Claude reads the header, the parties, the amounts and the line items. Below 80% completeness, or a failed read, the invoice needs review.',
      duplicates: 'Duplicate check',
      duplicatesDetail: 'An identical file is caught on upload and not read again. After extraction, the same number, issue date, gross amount and currency as another invoice also makes it a duplicate, hidden under the original.',
      company: 'Company and direction',
      companyDetail: 'Your company as the seller makes it income, as the buyer an expense.',
      coding: 'Partner, categories and VAT codes',
      codingDetail: 'Suggested once the direction is known.',
      approval: 'Payment approval',
      approvalDetail: 'Supplier invoices, where payment approvals are switched on.',
      paid: 'Matched to the bank',
      paidDetail: 'The bank transaction is matched to the invoice.',
      footnote: 'At any step an invoice can be archived, when it does not belong in the books, for example because it is not for any of your companies, or cancelled by a storno invoice.',
    },
    alt: {
      lifecycle:
        'Diagram of an invoice in seven steps: it arrives by upload, email or from NAV; it is extracted; it is checked for duplicates; the company and the direction are found; the partner, categories and VAT codes are suggested; a supplier invoice goes through payment approval; the bank transaction is matched and the invoice is paid. Each step shows the labels the app gives an invoice there.',
      list:
        'The invoice list with four invoices, newest first: the date with the AI Finance Team ID under it, the partner with the invoice number, the NAV and PDF source mark followed by label pills with the ones that need action first, and the amount, red with a down arrow for expenses and green with an up arrow for income, followed by the attachment count and a menu button. One row without a document has a dashed attach button in place of PDF. Three rows have an amber left edge. Numbered markers point to the parts described in the list below.',
    },
  },
}

// ── Hungarian ───────────────────────────────────────────────────────────────

const hu: Copy = {
  ui: {
    'list_view.col_date': 'Dátum',
    'list_view.col_id': 'Azonosító',
    'list_view.copy_id': '{id} másolása',
    'list_view.col_counterparty': 'Partner',
    'list_view.col_invoice_number': 'Számlaszám',
    'list_view.col_labels': 'Címkék',
    'list_view.col_amount': 'Összeg',
    'invoices.labels.overflow_more': '+{count}',
    'invoices.labels.source_nav': 'NAV',
    'invoices.labels.source_document': 'PDF',
    'invoices.labels.source_both': 'NAV adat és PDF',
    'invoices.labels.source_nav_only': 'Csak NAV adat',
    'invoices.labels.source_document_only': 'Csak PDF',
    'invoices.labels.todo_extraction': 'Sikertelen feldolgozás',
    'invoices.labels.todo_extraction_review': 'Ellenőrizd a kinyert adatokat',
    'invoices.labels.todo_entity': 'Cég szükséges',
    'invoices.labels.pick_direction': 'Válassz irányt',
    'invoices.labels.todo_fx': 'Hiányzó árfolyam',
    'invoices.labels.duplicate': 'Duplikáció',
    'invoices.labels.todo_partner': 'Ellenőrizetlen partner',
    'invoices.labels.todo_vat': 'Hiányos ÁFA-kódok',
    'invoices.labels.storno_cancelled': 'Sztornózva',
    'invoices.labels.todo_payment': 'Kifizetési jóváhagyásra vár',
    'invoices.labels.approved': 'Jóváhagyva',
    'invoices.labels.archived': 'Archivált',
    'invoices.matching.status_paid': 'Fizetve',
    'document_kind.invoice': 'Számla',
    'recategorize.selectRow': 'Sor kijelölése',
    'recategorize.selectAll': 'Összes kijelölése',
    'invoices.list.row_actions': 'További műveletek: {invoice}',
    'invoices.list.attach_pdf_title': 'Számla PDF csatolása: {invoice}',
    'invoices.list.attachment_count': '{count} melléklet',
  },
  rows: rows([186690, 152400, 245000, 1240], 'HUF', 'EUR'),
  help: {
    lifecycle: {
      arrives: 'Beérkezés',
      arrivesDetail: 'Feltöltéssel, e-mailes továbbítással, vagy a NAV Online Számlából, amely PDF nélkül érkezik.',
      extraction: 'Adatkinyerés',
      extractionDetail: 'Claude kiolvassa a fejlécet, a feleket, az összegeket és a tételeket. 80% alatti teljességnél vagy sikertelen olvasásnál a számla ellenőrzést igényel.',
      duplicates: 'Duplikáció-ellenőrzés',
      duplicatesDetail: 'Az azonos fájlt már feltöltéskor kiszűrjük, és nem olvassuk be újra. Kinyerés után a másik számlával azonos szám, kiállítási dátum, bruttó összeg és pénznem is duplikációt jelent, amelyet az eredeti alá rejtünk.',
      company: 'Cég és irány',
      companyDetail: 'Ha az Ön cége az eladó, a számla bevétel, ha a vevő, kiadás.',
      coding: 'Partner, kategóriák és ÁFA-kódok',
      codingDetail: 'Az irány ismeretében javasoljuk őket.',
      approval: 'Kifizetési jóváhagyás',
      approvalDetail: 'Szállítói számláknál, ahol a kifizetési jóváhagyás be van kapcsolva.',
      paid: 'Párosítás a bankkal',
      paidDetail: 'A banki tranzakciót párosítjuk a számlához.',
      footnote: 'Bármelyik lépésnél archiválható a számla, ha nem tartozik a könyvekbe, például mert egyik cégéhez sem tartozik, vagy sztornózhatja egy sztornószámla.',
    },
    alt: {
      lifecycle:
        'Ábra egy számla hét lépéséről: feltöltéssel, e-mailben vagy a NAV-ból érkezik; kinyerjük az adatait; ellenőrizzük, nem duplikáció-e; megállapítjuk a céget és az irányt; javasoljuk a partnert, a kategóriákat és az ÁFA-kódokat; a szállítói számla kifizetési jóváhagyáson megy át; a banki tranzakció párosításával a számla kifizetett lesz. Minden lépésnél látszanak a címkék, amelyeket az alkalmazás ott ad a számlának.',
      list:
        'A számlalista négy számlával, a legújabb elöl: a dátum alatta az AI Finance Team azonosítóval, a partner a számlaszámmal, a NAV és PDF forrásjelölés, utána a címkék elöl a teendőt jelzőkkel, és az összeg, kiadásnál piros, lefelé mutató nyíllal, bevételnél zöld, felfelé mutató nyíllal, mögötte a mellékletek száma és egy menügomb. Az egyik dokumentum nélküli sorban a PDF helyén szaggatott keretes csatolás gomb áll. Három sor bal szélén borostyánsárga szegély van. A számozott jelölők az alábbi listában leírt részekre mutatnak.',
    },
  },
}

// ── German ──────────────────────────────────────────────────────────────────

const de: Copy = {
  ui: {
    'list_view.col_date': 'Datum',
    'list_view.col_id': 'ID',
    'list_view.copy_id': '{id} kopieren',
    'list_view.col_counterparty': 'Partner',
    'list_view.col_invoice_number': 'Rechnungsnr.',
    'list_view.col_labels': 'Labels',
    'list_view.col_amount': 'Betrag',
    'invoices.labels.overflow_more': '+{count}',
    'invoices.labels.source_nav': 'NAV',
    'invoices.labels.source_document': 'PDF',
    'invoices.labels.source_both': 'NAV-Daten und PDF',
    'invoices.labels.source_nav_only': 'Nur NAV-Daten',
    'invoices.labels.source_document_only': 'Nur PDF',
    'invoices.labels.todo_extraction': 'Auslesen fehlgeschlagen',
    'invoices.labels.todo_extraction_review': 'Ausgelesene Daten prüfen',
    'invoices.labels.todo_entity': 'Unternehmen benötigt',
    'invoices.labels.pick_direction': 'Richtung wählen',
    'invoices.labels.todo_fx': 'Wechselkurs fehlt',
    'invoices.labels.duplicate': 'Duplikat',
    'invoices.labels.todo_partner': 'Partner nicht verifiziert',
    'invoices.labels.todo_vat': 'USt-Codes unvollständig',
    'invoices.labels.storno_cancelled': 'Storniert',
    'invoices.labels.todo_payment': 'Zahlungsfreigabe ausstehend',
    'invoices.labels.approved': 'Freigegeben',
    'invoices.labels.archived': 'Archiviert',
    'invoices.matching.status_paid': 'Bezahlt',
    'document_kind.invoice': 'Rechnung',
    'recategorize.selectRow': 'Zeile auswählen',
    'recategorize.selectAll': 'Alle auswählen',
    'invoices.list.row_actions': 'Weitere Aktionen: {invoice}',
    'invoices.list.attach_pdf_title': 'Rechnungs-PDF an {invoice} anhängen',
    'invoices.list.attachment_count': '{count} Anhänge',
  },
  rows: rows([412.8, 6480, 5400, 94615], 'EUR', 'HUF'),
  help: {
    lifecycle: {
      arrives: 'Eingang',
      arrivesDetail: 'Hochgeladen, per E-Mail weitergeleitet oder aus NAV Online Számla, von dort ohne PDF.',
      extraction: 'Extraktion',
      extractionDetail: 'Claude liest Kopf, Parteien, Beträge und Positionen. Unter 80 % Vollständigkeit oder wenn das Lesen fehlschlägt, braucht die Rechnung eine Prüfung.',
      duplicates: 'Duplikatprüfung',
      duplicatesDetail: 'Eine identische Datei wird schon beim Hochladen erkannt und nicht erneut gelesen. Nach der Extraktion macht auch dieselbe Nummer, dasselbe Rechnungsdatum, derselbe Bruttobetrag und dieselbe Währung wie bei einer anderen Rechnung sie zum Duplikat, das unter dem Original ausgeblendet wird.',
      company: 'Unternehmen und Richtung',
      companyDetail: 'Ist Ihr Unternehmen der Verkäufer, ist die Rechnung eine Einnahme, ist es der Käufer, eine Ausgabe.',
      coding: 'Partner, Kategorien und USt-Codes',
      codingDetail: 'Werden vorgeschlagen, sobald die Richtung feststeht.',
      approval: 'Zahlungsfreigabe',
      approvalDetail: 'Lieferantenrechnungen, wo Zahlungsfreigaben eingeschaltet sind.',
      paid: 'Zuordnung zur Bank',
      paidDetail: 'Die Banktransaktion wird der Rechnung zugeordnet.',
      footnote: 'In jedem Schritt kann eine Rechnung archiviert werden, wenn sie nicht in die Bücher gehört, etwa weil sie zu keinem Ihrer Unternehmen gehört, oder durch eine Stornorechnung storniert werden.',
    },
    alt: {
      lifecycle:
        'Diagramm einer Rechnung in sieben Schritten: Sie trifft per Upload, E-Mail oder aus NAV ein; sie wird extrahiert; sie wird auf Duplikate geprüft; Unternehmen und Richtung werden ermittelt; Partner, Kategorien und USt-Codes werden vorgeschlagen; eine Lieferantenrechnung durchläuft die Zahlungsfreigabe; die Banktransaktion wird zugeordnet und die Rechnung ist bezahlt. Jeder Schritt zeigt die Labels, die die App einer Rechnung dort gibt.',
      list:
        'Die Rechnungsliste mit vier Rechnungen, die neueste zuerst: das Datum mit der AI-Finance-Team-ID darunter, der Partner mit der Rechnungsnummer, die Quellenmarke NAV und PDF, danach Labels mit denen zuerst, die eine Aktion brauchen, und der Betrag, rot mit Pfeil nach unten für Ausgaben und grün mit Pfeil nach oben für Einnahmen, dahinter die Zahl der Anhänge und eine Menüschaltfläche. In einer Zeile ohne Dokument steht statt PDF eine gestrichelte Schaltfläche zum Anhängen. Drei Zeilen haben einen gelben linken Rand. Nummerierte Markierungen zeigen auf die Teile, die in der Liste darunter beschrieben sind.',
    },
  },
}

export const invoicesCopy: Record<Locale, Copy> = { en, hu, de }
