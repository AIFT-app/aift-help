// Labels for the invoice Attachments tab figure, keyed by aift-web message key
// so a drift check can compare them to messages/<locale>.json directly.
//
// Rebuilt 1:1 from aift-web (origin/main, 2026-12-07):
//   src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/attachments/page.tsx
//   src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/_components/InvoiceDetailTabs.tsx
//   src/components/attachments/*.tsx
import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'invoices.detail.tabs.overview',
  'invoices.detail.tabs.lines',
  'invoices.detail.tabs.payments',
  'invoices.detail.tabs.document',
  'invoices.detail.tabs.document_pop_out',
  'invoices.detail.tabs.attachments',
  'invoices.detail.tabs.notes',
  'invoices.detail.tabs.messages',
  'invoices.detail.tabs.history',
  'attachments.preview_section',
  'attachments.intro',
  'attachments.upload.drop_hint',
  'attachments.upload.browse',
  'attachments.upload.formats',
  'attachments.type_label',
  'attachments.ai_badge',
  'attachments.confirm_type',
  'attachments.uploaded_by',
  'attachments.uploaded_at',
  'attachments.from_email',
  'attachments.also_linked_to',
  'attachments.linked_automatically',
  'attachments.more_actions',
  'attachments.preview',
  'attachments.download',
  'attachments.archived_section',
  'attachments.archived_line',
  'attachments.restore',
  'attachments.types.performance_certificate',
  'attachments.types.timesheet',
  'attachments.types.delivery_note',
  'attachments.types.handover_record',
  'attachments.types.pos_slip',
  'attachments.types.proforma',
  'attachments.types.other',
] as const

export type UiKey = (typeof UI_KEYS)[number]

/** InvoiceDetailTabs.tsx TABS, in order (all eight: not an own-only viewer). */
export const TABS = ['overview', 'lines', 'payments', 'document', 'attachments', 'notes', 'messages', 'history'] as const

/** attachments.ts ATTACHMENT_TYPES, in the select's order. */
export const ATTACHMENT_TYPES = [
  'performance_certificate',
  'timesheet',
  'delivery_note',
  'handover_record',
  'pos_slip',
  'proforma',
  'other',
] as const

export type AttachmentType = (typeof ATTACHMENT_TYPES)[number]

/** The tab badges: 3 lines, 1 match, a document (pop-out icon), 3 attachments. */
export const BADGES = { lineCount: 3, matchCount: 1, attachmentCount: 3 }

/** How many archived attachments the collapsed row counts. */
export const ARCHIVED_COUNT = 1

/**
 * The three attachments. Every state is one the code produces:
 * 1. an uploaded PDF the AI typed and nobody confirmed yet (source 'ai': the
 *    AI badge and Confirm), previewable, so Preview and Download;
 * 2. a delivery note linked from the invoice's own email (link_origin
 *    'same_email'), no uploader, so "Added", and its type since confirmed;
 * 3. an Excel timesheet, typed by hand (no AI suggestion for office files),
 *    linked to a second invoice too, download only.
 */
export type Row = {
  id: string
  type: AttachmentType
  ai: boolean
  sameEmail: boolean
  uploader: string | null
  previewable: boolean
  alsoLinkedTo: string | null
  internalId: string
}

export const ROWS: Row[] = [
  { id: 'cert', type: 'performance_certificate', ai: true, sameEmail: false, uploader: 'Anna Berg', previewable: true, alsoLinkedTo: null, internalId: 'RMW-DOC-2026-0231' },
  { id: 'note', type: 'delivery_note', ai: false, sameEmail: true, uploader: null, previewable: true, alsoLinkedTo: null, internalId: 'RMW-DOC-2026-0229' },
  { id: 'sheet', type: 'timesheet', ai: false, sameEmail: false, uploader: 'Rowan Vance', previewable: false, alsoLinkedTo: 'SLB-2026-1142', internalId: 'RMW-DOC-2026-0234' },
]

type Copy = {
  ui: Record<UiKey, string>
  /** Strings the app builds at runtime (file names, ICU patterns rendered out). */
  rendered: {
    formats: string
    /** The closed archived row (never visible; kept for DOM parity). */
    archivedLine: string
    rows: Record<string, { fileName: string; meta: string; size: string; email?: string }>
  }
  help: { alt: string }
}

const en: Copy = {
  ui: {
    'invoices.detail.tabs.overview': 'Overview',
    'invoices.detail.tabs.lines': 'Lines & VAT',
    'invoices.detail.tabs.payments': 'Matching & payment',
    'invoices.detail.tabs.document': 'Document',
    'invoices.detail.tabs.document_pop_out': 'Open the document in a separate window',
    'invoices.detail.tabs.attachments': 'Attachments',
    'invoices.detail.tabs.notes': 'Notes',
    'invoices.detail.tabs.messages': 'Messages',
    'invoices.detail.tabs.history': 'History',
    'attachments.preview_section': 'Attachments',
    'attachments.intro': 'Supporting documents for this invoice, such as performance certificates, timesheets and delivery notes.',
    'attachments.upload.drop_hint': 'Drag files here or',
    'attachments.upload.browse': 'choose files',
    'attachments.upload.formats': 'PDF, images, Excel, CSV or Word, up to {mb} MB each',
    'attachments.type_label': 'Type',
    'attachments.ai_badge': 'AI',
    'attachments.confirm_type': 'Confirm',
    'attachments.uploaded_by': 'Uploaded by {name}, {when}',
    'attachments.uploaded_at': 'Added {when}',
    'attachments.from_email': 'Email from {from}: {subject}',
    'attachments.also_linked_to': 'Also linked to:',
    'attachments.linked_automatically': 'Linked automatically',
    'attachments.more_actions': 'More actions',
    'attachments.preview': 'Preview',
    'attachments.download': 'Download',
    'attachments.archived_section': 'Archived attachments',
    'attachments.archived_line': 'Archived {when} · {name}',
    'attachments.restore': 'Restore',
    'attachments.types.performance_certificate': 'Performance certificate',
    'attachments.types.timesheet': 'Timesheet',
    'attachments.types.delivery_note': 'Delivery note',
    'attachments.types.handover_record': 'Handover record',
    'attachments.types.pos_slip': 'Card-terminal slip',
    'attachments.types.proforma': 'Proforma invoice',
    'attachments.types.other': 'Other',
  },
  rendered: {
    formats: 'PDF, images, Excel, CSV or Word, up to 50 MB each',
    archivedLine: 'Archived 2026-12-01 11:00 · Anna Berg',
    rows: {
      cert: { fileName: 'performance-certificate-november.pdf', meta: 'Uploaded by Anna Berg, 2026-12-02 10:41', size: '1.2 MB' },
      note: {
        fileName: 'delivery-note-4471.pdf',
        meta: 'Added 2026-11-28 09:14',
        size: '96 KB',
        email: 'Email from billing@slatebridge.example: Invoice SLB-2026-1187 and delivery note',
      },
      sheet: { fileName: 'timesheet-2026-11.xlsx', meta: 'Uploaded by Rowan Vance, 2026-12-03 15:02', size: '48 KB' },
    },
  },
  help: {
    alt: 'The Attachments tab of an invoice. The tab bar shows Attachments open with the count 3. Below it, an upload area for dragging or choosing files, then three attachments: a performance certificate PDF with its type marked AI and a Confirm button, a delivery note marked Linked automatically with the email it came in, and an Excel timesheet that is also linked to another invoice and can only be downloaded. Each row has a more actions menu. A collapsed Archived attachments row with the count 1 closes the list.',
  },
}

const hu: Copy = {
  ui: {
    'invoices.detail.tabs.overview': 'Áttekintés',
    'invoices.detail.tabs.lines': 'Tételek & ÁFA',
    'invoices.detail.tabs.payments': 'Párosítás & fizetés',
    'invoices.detail.tabs.document': 'Dokumentum',
    'invoices.detail.tabs.document_pop_out': 'Dokumentum megnyitása külön ablakban',
    'invoices.detail.tabs.attachments': 'Mellékletek',
    'invoices.detail.tabs.notes': 'Megjegyzések',
    'invoices.detail.tabs.messages': 'Üzenetek',
    'invoices.detail.tabs.history': 'Előzmények',
    'attachments.preview_section': 'Mellékletek',
    'attachments.intro': 'A számlához tartozó alátámasztó dokumentumok, például teljesítésigazolások, munkaidő-kimutatások és szállítólevelek.',
    'attachments.upload.drop_hint': 'Húzd ide a fájlokat, vagy',
    'attachments.upload.browse': 'válaszd ki őket',
    'attachments.upload.formats': 'PDF, kép, Excel, CSV vagy Word, fájlonként legfeljebb {mb} MB',
    'attachments.type_label': 'Típus',
    'attachments.ai_badge': 'AI',
    'attachments.confirm_type': 'Jóváhagyás',
    'attachments.uploaded_by': 'Feltöltötte: {name}, {when}',
    'attachments.uploaded_at': 'Hozzáadva: {when}',
    'attachments.from_email': 'E-mail ({from}): {subject}',
    'attachments.also_linked_to': 'Ehhez is kapcsolva:',
    'attachments.linked_automatically': 'Automatikusan kapcsolva',
    'attachments.more_actions': 'További műveletek',
    'attachments.preview': 'Előnézet',
    'attachments.download': 'Letöltés',
    'attachments.archived_section': 'Archivált mellékletek',
    'attachments.archived_line': 'Archiválva {when} · {name}',
    'attachments.restore': 'Visszaállítás',
    'attachments.types.performance_certificate': 'Teljesítésigazolás',
    'attachments.types.timesheet': 'Munkaidő-kimutatás',
    'attachments.types.delivery_note': 'Szállítólevél',
    'attachments.types.handover_record': 'Átadás-átvételi jegyzőkönyv',
    'attachments.types.pos_slip': 'Kártyaterminál-bizonylat',
    'attachments.types.proforma': 'Díjbekérő',
    'attachments.types.other': 'Egyéb',
  },
  rendered: {
    formats: 'PDF, kép, Excel, CSV vagy Word, fájlonként legfeljebb 50 MB',
    archivedLine: 'Archiválva 2026-12-01 11:00 · Anna Berg',
    rows: {
      cert: { fileName: 'teljesitesigazolas-november.pdf', meta: 'Feltöltötte: Anna Berg, 2026-12-02 10:41', size: '1,2 MB' },
      note: {
        fileName: 'szallitolevel-4471.pdf',
        meta: 'Hozzáadva: 2026-11-28 09:14',
        size: '96 KB',
        email: 'E-mail (szamla@slatebridge.example): SLB-2026-1187 számla és szállítólevél',
      },
      sheet: { fileName: 'munkaido-2026-11.xlsx', meta: 'Feltöltötte: Rowan Vance, 2026-12-03 15:02', size: '48 KB' },
    },
  },
  help: {
    alt: 'Egy számla Mellékletek füle. A fülsoron a Mellékletek fül van megnyitva, 3-as számmal. Alatta a feltöltési terület fájlok behúzásához vagy kiválasztásához, majd három melléklet: egy teljesítésigazolás PDF, amelynek típusa AI jelölést és Jóváhagyás gombot kapott, egy Automatikusan kapcsolva jelölésű szállítólevél azzal az e-maillel, amelyben érkezett, és egy Excel munkaidő-kimutatás, amely egy másik számlához is kapcsolva van, és csak letölthető. Minden sor végén egy további műveletek menü áll. A listát egy összecsukott Archivált mellékletek sor zárja, 1-es számmal.',
  },
}

const de: Copy = {
  ui: {
    'invoices.detail.tabs.overview': 'Übersicht',
    'invoices.detail.tabs.lines': 'Positionen & USt.',
    'invoices.detail.tabs.payments': 'Zuordnung & Zahlung',
    'invoices.detail.tabs.document': 'Dokument',
    'invoices.detail.tabs.document_pop_out': 'Dokument in einem eigenen Fenster öffnen',
    'invoices.detail.tabs.attachments': 'Anhänge',
    'invoices.detail.tabs.notes': 'Notizen',
    'invoices.detail.tabs.messages': 'Nachrichten',
    'invoices.detail.tabs.history': 'Verlauf',
    'attachments.preview_section': 'Anhänge',
    'attachments.intro': 'Belege zu dieser Rechnung, etwa Leistungsnachweise, Stundenzettel und Lieferscheine.',
    'attachments.upload.drop_hint': 'Dateien hierher ziehen oder',
    'attachments.upload.browse': 'Dateien auswählen',
    'attachments.upload.formats': 'PDF, Bilder, Excel, CSV oder Word, je bis zu {mb} MB',
    'attachments.type_label': 'Typ',
    'attachments.ai_badge': 'KI',
    'attachments.confirm_type': 'Bestätigen',
    'attachments.uploaded_by': 'Hochgeladen von {name}, {when}',
    'attachments.uploaded_at': 'Hinzugefügt {when}',
    'attachments.from_email': 'E-Mail von {from}: {subject}',
    'attachments.also_linked_to': 'Auch verknüpft mit:',
    'attachments.linked_automatically': 'Automatisch verknüpft',
    'attachments.more_actions': 'Weitere Aktionen',
    'attachments.preview': 'Vorschau',
    'attachments.download': 'Herunterladen',
    'attachments.archived_section': 'Archivierte Anhänge',
    'attachments.archived_line': 'Archiviert am {when} · {name}',
    'attachments.restore': 'Wiederherstellen',
    'attachments.types.performance_certificate': 'Leistungsnachweis',
    'attachments.types.timesheet': 'Stundenzettel',
    'attachments.types.delivery_note': 'Lieferschein',
    'attachments.types.handover_record': 'Abnahmeprotokoll',
    'attachments.types.pos_slip': 'Kartenterminal-Beleg',
    'attachments.types.proforma': 'Proformarechnung',
    'attachments.types.other': 'Sonstiges',
  },
  rendered: {
    formats: 'PDF, Bilder, Excel, CSV oder Word, je bis zu 50 MB',
    archivedLine: 'Archiviert am 2026-12-01 11:00 · Anna Berg',
    rows: {
      cert: { fileName: 'leistungsnachweis-november.pdf', meta: 'Hochgeladen von Anna Berg, 2026-12-02 10:41', size: '1,2 MB' },
      note: {
        fileName: 'lieferschein-4471.pdf',
        meta: 'Hinzugefügt 2026-11-28 09:14',
        size: '96 KB',
        email: 'E-Mail von rechnung@slatebridge.example: Rechnung SLB-2026-1187 und Lieferschein',
      },
      sheet: { fileName: 'stundenzettel-2026-11.xlsx', meta: 'Hochgeladen von Rowan Vance, 2026-12-03 15:02', size: '48 KB' },
    },
  },
  help: {
    alt: 'Der Reiter Anhänge einer Rechnung. In der Reiterleiste ist Anhänge geöffnet, mit der Zahl 3. Darunter ein Upload-Bereich zum Hineinziehen oder Auswählen von Dateien, dann drei Anhänge: ein Leistungsnachweis als PDF, dessen Typ mit KI markiert ist und eine Schaltfläche Bestätigen hat, ein Lieferschein mit der Markierung Automatisch verknüpft und der E-Mail, mit der er kam, und ein Stundenzettel als Excel-Datei, der auch mit einer anderen Rechnung verknüpft ist und nur heruntergeladen werden kann. Jede Zeile hat ein Menü Weitere Aktionen. Eine zugeklappte Zeile Archivierte Anhänge mit der Zahl 1 schließt die Liste ab.',
  },
}

export const attachmentsCopy: Record<Locale, Copy> = { en, hu, de }
