// Labels for the two figures of the `exports` article, keyed by aift-web message
// key (origin/main, 2027-01-01). The `ui` blocks are GENERATED from
// aift-web/messages/<locale>.json, never typed: aift-ops
// scripts/help-figure-copy-drift.py compares them with the app's files.
//
// Rebuilt 1:1 from aift-web:
//   src/app/(app)/workspaces/[workspaceId]/exports/page.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/_components/ExportTiles.tsx
//   src/components/ProgramSettingsLink.tsx
//   src/components/list-view/filter-bar.tsx (the sheet and its sections)
//   src/components/list-view/filter-sheet.tsx
//   src/components/list-view/filter-sheet-section.tsx
//   src/components/list-view/multi-select-chip-dropdown.tsx (OptionList)
//   src/app/(app)/workspaces/[workspaceId]/invoices/page.tsx (which filters, which values)
import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'exports_hub.title',
  'exports_hub.subtitle',
  'exports_hub.other_programs',
  'exports_hub.own_program',
  'exports_hub.last_handover',
  'exports_hub.no_handover',
  'exports_hub.ask_us',
  'exports_hub.set_as_own_first',
  'exports_hub.set_program_link',
  'exports_hub.settings_link',
  'exports_hub.desc_ledger',
  'exports_hub.desc_business_central',
  'exports_hub.desc_hessyn',
  'exports_hub.desc_ima',
  'exports_hub.desc_kontir',
  'exports_hub.desc_profit',
  'exports_hub.desc_rlb',
  'exports_hub.desc_smartbooks',
  'nav.exports.ledger',
  'nav.exports.business_central',
  'nav.exports.hessyn',
  'nav.exports.ima',
  'nav.exports.kontir',
  'nav.exports.profit',
  'nav.exports.rlb',
  'nav.exports.smartbooks',
  'list_view_filter.sheet.default_title',
  'list_view_filter.sheet.aria_label',
  'list_view_filter.sheet.close',
  'list_view_filter.sheet.clear_all',
  'list_view_filter.sheet.done',
  'list_view_filter.multi_dropdown.clear',
  'invoices.list.filter_workflow',
  'invoices.list.filter_wf_group_export',
  'invoices.list.filter_wf_export_pending',
  'invoices.list.filter_wf_export_exported',
  'invoices.list.filter_wf_export_changed',
  'invoices.list.filter_wf_export_confirmed',
  'invoices.list.filter_payment',
  'invoices.list.filter_document',
  'invoices.list.filter_partner',
  'invoices.list.filter_source',
  'invoices.list.filter_record',
  'invoices.list.filter_processing',
] as const

export type UiKey = (typeof UI_KEYS)[number]

type Copy = {
  ui: Record<UiKey, string>
  /** What a screen reader hears instead of each picture (help text, not app text). */
  alt: { tiles: string; filter: string }
}

/**
 * The fixture, fictional: a workspace whose Könyvelőprogram is RLB, with the
 * Business Central switch on (every workspace since export-hub) but no working
 * connection, SMARTBooks sending not switched on, and one RLB handover so far.
 */
export const LAST_RLB_HANDOVER = '2026-12-04T09:12:00Z'

const en: Copy = {
  ui: {
    'exports_hub.title': 'Exports',
    'exports_hub.subtitle': 'Choose where the accounting data goes next.',
    'exports_hub.other_programs': 'Other accounting software',
    'exports_hub.own_program': 'This workspace\'s accounting software',
    'exports_hub.last_handover': 'Last handover: {date}',
    'exports_hub.no_handover': 'Nothing handed over from here yet',
    'exports_hub.ask_us': 'Ask us to switch the sending on.',
    'exports_hub.set_as_own_first': 'Available when it is this workspace\'s accounting software.',
    'exports_hub.set_program_link': 'Set the accounting software',
    'exports_hub.settings_link': 'Settings',
    'exports_hub.desc_ledger': 'Invoices, lines and bank transactions in one table, as an XLSX or CSV file.',
    'exports_hub.desc_business_central': 'Supplier invoices and bank lines, over a direct connection.',
    'exports_hub.desc_hessyn': 'Sales invoices, in a CSV file.',
    'exports_hub.desc_ima': 'Supplier invoices with their documents, over a direct connection.',
    'exports_hub.desc_kontir': 'Supplier and sales invoices and bank lines, in an XML file.',
    'exports_hub.desc_profit': 'Supplier and sales invoices and bank lines, in a DBF package.',
    'exports_hub.desc_rlb': 'Invoices and bank settlements, in a CSV file.',
    'exports_hub.desc_smartbooks': 'Finished invoices and bank statements, with the SMARTBooks helper.',
    'nav.exports.ledger': 'Ledger',
    'nav.exports.business_central': 'Business Central',
    'nav.exports.hessyn': 'HessynKettős',
    'nav.exports.ima': 'IMA',
    'nav.exports.kontir': 'Kontír.NET',
    'nav.exports.profit': 'Profit',
    'nav.exports.rlb': 'RLB',
    'nav.exports.smartbooks': 'SMARTBooks',
    'list_view_filter.sheet.default_title': 'More filters',
    'list_view_filter.sheet.aria_label': 'Filters',
    'list_view_filter.sheet.close': 'Close',
    'list_view_filter.sheet.clear_all': 'Clear all',
    'list_view_filter.sheet.done': 'Done',
    'list_view_filter.multi_dropdown.clear': 'Clear',
    'invoices.list.filter_workflow': 'Workflow',
    'invoices.list.filter_wf_group_export': 'Handover',
    'invoices.list.filter_wf_export_pending': 'To hand over',
    'invoices.list.filter_wf_export_exported': 'Handed over',
    'invoices.list.filter_wf_export_changed': 'Changed after the handover',
    'invoices.list.filter_wf_export_confirmed': 'Confirmed by the program',
    'invoices.list.filter_payment': 'Payment',
    'invoices.list.filter_document': 'Document',
    'invoices.list.filter_partner': 'Partner',
    'invoices.list.filter_source': 'Source',
    'invoices.list.filter_record': 'Record state',
    'invoices.list.filter_processing': 'Processing',
  },
  alt: {
    tiles: 'The Exports page of a workspace whose accounting software is RLB: the RLB tile with its last handover and Settings link, the Ledger tile, and six more program tiles, two of them waiting for a setup step.',
    filter: 'The More filters panel of the invoice list with the Workflow filter open: the Handover group with its four values, To hand over ticked.',
  },
}

const hu: Copy = {
  ui: {
    'exports_hub.title': 'Exportok',
    'exports_hub.subtitle': 'Válaszd ki, hová viszed tovább a könyvelési adatokat.',
    'exports_hub.other_programs': 'További könyvelőprogramok',
    'exports_hub.own_program': 'A munkaterület könyvelőprogramja',
    'exports_hub.last_handover': 'Utolsó átadás: {date}',
    'exports_hub.no_handover': 'Innen még nem volt átadás',
    'exports_hub.ask_us': 'A feladás bekapcsolását tőlünk kérheted.',
    'exports_hub.set_as_own_first': 'Akkor használható, ha ez a munkaterület könyvelőprogramja.',
    'exports_hub.set_program_link': 'Könyvelőprogram beállítása',
    'exports_hub.settings_link': 'Beállítások',
    'exports_hub.desc_ledger': 'Számlák, tételek és banki tranzakciók egy táblázatban, letölthető XLSX- vagy CSV-fájlban.',
    'exports_hub.desc_business_central': 'Bejövő számlák és banki tételek, közvetlen kapcsolaton.',
    'exports_hub.desc_hessyn': 'Kimenő számlák, CSV-fájlban.',
    'exports_hub.desc_ima': 'Bejövő számlák a dokumentummal együtt, közvetlen kapcsolaton.',
    'exports_hub.desc_kontir': 'Bejövő és kimenő számlák, banki tételek, XML-fájlban.',
    'exports_hub.desc_profit': 'Bejövő és kimenő számlák, banki tételek, DBF-csomagban.',
    'exports_hub.desc_rlb': 'Számlák és banki kiegyenlítések, CSV-fájlban.',
    'exports_hub.desc_smartbooks': 'Kész számlák és bankkivonatok, a SMARTBooks segéddel.',
    'nav.exports.ledger': 'Főkönyv',
    'nav.exports.business_central': 'Business Central',
    'nav.exports.hessyn': 'HessynKettős',
    'nav.exports.ima': 'IMA',
    'nav.exports.kontir': 'Kontír.NET',
    'nav.exports.profit': 'Profit',
    'nav.exports.rlb': 'RLB',
    'nav.exports.smartbooks': 'SMARTBooks',
    'list_view_filter.sheet.default_title': 'További szűrők',
    'list_view_filter.sheet.aria_label': 'Szűrők',
    'list_view_filter.sheet.close': 'Bezárás',
    'list_view_filter.sheet.clear_all': 'Összes törlése',
    'list_view_filter.sheet.done': 'Kész',
    'list_view_filter.multi_dropdown.clear': 'Törlés',
    'invoices.list.filter_workflow': 'Munkafolyamat',
    'invoices.list.filter_wf_group_export': 'Átadás',
    'invoices.list.filter_wf_export_pending': 'Átadandó',
    'invoices.list.filter_wf_export_exported': 'Átadva',
    'invoices.list.filter_wf_export_changed': 'Átadás után módosult',
    'invoices.list.filter_wf_export_confirmed': 'Visszaigazolva',
    'invoices.list.filter_payment': 'Fizetés',
    'invoices.list.filter_document': 'Dokumentum',
    'invoices.list.filter_partner': 'Partner',
    'invoices.list.filter_source': 'Forrás',
    'invoices.list.filter_record': 'Rekord állapota',
    'invoices.list.filter_processing': 'Feldolgozás',
  },
  alt: {
    tiles: 'Egy olyan munkaterület Exportok oldala, amelynek könyvelőprogramja az RLB: az RLB csempe az utolsó átadással és a Beállítások hivatkozással, a Főkönyv csempe, és további hat program csempéje, közülük kettő egy beállítási lépésre vár.',
    filter: 'A számlalista További szűrők panelje nyitott Munkafolyamat szűrővel: az Átadás csoport a négy értékével, az Átadandó bejelölve.',
  },
}

const de: Copy = {
  ui: {
    'exports_hub.title': 'Exporte',
    'exports_hub.subtitle': 'Wählen Sie, wohin die Buchhaltungsdaten gehen.',
    'exports_hub.other_programs': 'Weitere Buchhaltungssoftware',
    'exports_hub.own_program': 'Buchhaltungssoftware dieses Arbeitsbereichs',
    'exports_hub.last_handover': 'Letzte Übergabe: {date}',
    'exports_hub.no_handover': 'Von hier noch keine Übergabe',
    'exports_hub.ask_us': 'Das Senden schalten wir auf Anfrage frei.',
    'exports_hub.set_as_own_first': 'Verfügbar, wenn es die Buchhaltungssoftware dieses Arbeitsbereichs ist.',
    'exports_hub.set_program_link': 'Buchhaltungssoftware festlegen',
    'exports_hub.settings_link': 'Einstellungen',
    'exports_hub.desc_ledger': 'Rechnungen, Positionen und Banktransaktionen in einer Tabelle, als XLSX- oder CSV-Datei.',
    'exports_hub.desc_business_central': 'Eingangsrechnungen und Bankpositionen über eine direkte Verbindung.',
    'exports_hub.desc_hessyn': 'Ausgangsrechnungen in einer CSV-Datei.',
    'exports_hub.desc_ima': 'Eingangsrechnungen samt Beleg über eine direkte Verbindung.',
    'exports_hub.desc_kontir': 'Eingangs- und Ausgangsrechnungen sowie Bankpositionen in einer XML-Datei.',
    'exports_hub.desc_profit': 'Eingangs- und Ausgangsrechnungen sowie Bankpositionen in einem DBF-Paket.',
    'exports_hub.desc_rlb': 'Rechnungen und Bankausgleiche in einer CSV-Datei.',
    'exports_hub.desc_smartbooks': 'Fertige Rechnungen und Kontoauszüge mit dem SMARTBooks-Helfer.',
    'nav.exports.ledger': 'Hauptbuch',
    'nav.exports.business_central': 'Business Central',
    'nav.exports.hessyn': 'HessynKettős',
    'nav.exports.ima': 'IMA',
    'nav.exports.kontir': 'Kontír.NET',
    'nav.exports.profit': 'Profit',
    'nav.exports.rlb': 'RLB',
    'nav.exports.smartbooks': 'SMARTBooks',
    'list_view_filter.sheet.default_title': 'Weitere Filter',
    'list_view_filter.sheet.aria_label': 'Filter',
    'list_view_filter.sheet.close': 'Schließen',
    'list_view_filter.sheet.clear_all': 'Alle löschen',
    'list_view_filter.sheet.done': 'Fertig',
    'list_view_filter.multi_dropdown.clear': 'Löschen',
    'invoices.list.filter_workflow': 'Workflow',
    'invoices.list.filter_wf_group_export': 'Übergabe',
    'invoices.list.filter_wf_export_pending': 'Zu übergeben',
    'invoices.list.filter_wf_export_exported': 'Übergeben',
    'invoices.list.filter_wf_export_changed': 'Nach der Übergabe geändert',
    'invoices.list.filter_wf_export_confirmed': 'Vom Programm bestätigt',
    'invoices.list.filter_payment': 'Zahlung',
    'invoices.list.filter_document': 'Dokument',
    'invoices.list.filter_partner': 'Partner',
    'invoices.list.filter_source': 'Quelle',
    'invoices.list.filter_record': 'Datensatzstatus',
    'invoices.list.filter_processing': 'Verarbeitung',
  },
  alt: {
    tiles: 'Die Seite Exporte eines Arbeitsbereichs mit RLB als Buchhaltungssoftware: die RLB-Kachel mit der letzten Übergabe und dem Link Einstellungen, die Hauptbuch-Kachel und sechs weitere Programmkacheln, zwei davon warten auf einen Einrichtungsschritt.',
    filter: 'Das Panel Weitere Filter der Rechnungsliste mit geöffnetem Filter Workflow: die Gruppe Übergabe mit ihren vier Werten, Zu übergeben angehakt.',
  },
}

export const copy: Record<Locale, Copy> = { en, hu, de }
