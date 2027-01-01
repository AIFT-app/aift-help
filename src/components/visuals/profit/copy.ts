// Strings for the two Profit figures: what the app RENDERS for the fixture.
// Copied by script from aift-web messages/{en,hu,de}.json (origin/main,
// 2027-01-01), so every label is verbatim and keyed by its message key. The
// Hungarian app strings address the user informally; they are the app's, not
// the help centre's voice.
// Fixture data is fictional.
//
// Rebuilt 1:1 from aift-web (origin/main):
//   src/app/(app)/workspaces/[workspaceId]/exports/profit/page.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/profit/_components/ProfitConfigCard.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/profit/_components/ProfitGlAccountsCard.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/profit/_components/ProfitBankAccountsCard.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/profit/_components/ProfitExportControls.tsx
import type { Locale } from '@/lib/i18n'

// ── The fixture ─────────────────────────────────────────────────────────────
//
// One office, November 2026, first handover. Two bank accounts; the EUR one has
// no Profit journal yet, so its 12 movements hold the file back
// (bank_naplo_missing, an account-level blocker: transform.ts bankBlockedCount
// counts the movements). 42 invoices, none blocked; 63 bank movements, 51 of
// them on the HUF account.

/** ProfitConfigCard: the saved settings. The fiscal year is left empty. */
export const PROFIT_CONFIG = {
  naploKimeno: 'KB',
  naploBejovo: 'EB',
  ownBank: '10300002-20391548',
  cardCode: '7',
}
/** ProfitGlAccountsCard summary: the four defaults. */
export const PROFIT_GL_SUMMARY = '311 · 4541 · 467 · 466'

/** ProfitExportControls: the readiness answer's numbers. */
export const PROFIT_NUMBERS = {
  exportable: 42,
  bankExportable: 51,
  stateNew: 105,
  stateDone: 0,
  stateAll: 105,
  blocked: 12,
}

/** date-range-filter.tsx period label for `month:2026-11` (formatted by the app). */
const period: Record<Locale, string> = { en: 'November 2026', hu: '2026. november', de: 'November 2026' }

const alt: Record<Locale, { settings: string; export: string }> = {
  en: {
    settings:
      'The top of the Profit page: the Profit settings card open with the journal codes KB and EB, the own bank account and the card payment code 7, and under it the collapsed GL accounts and Bank accounts cards.',
    export:
      'The Generate export card for November 2026: 42 exportable invoices, 51 of 63 bank movements, one blocker (a bank account without a Profit journal, 12 movements) and the Generate file button switched off.',
  },
  hu: {
    settings:
      'A Profit oldal teteje: a Profit beállítások kártya nyitva a KB és EB naplókóddal, a saját bankszámlával és a 7-es kártyakóddal, alatta a főkönyvi számok és a bankszámlák csukott kártyája.',
    export:
      'Az Export készítése kártya 2026 novemberére: 42 exportálható számla, a 63 banki tételből 51, egy akadály (bankszámla Profit napló nélkül, 12 tétel), a Fájl előállítása gomb nem nyomható.',
  },
  de: {
    settings:
      'Der obere Teil der Profit-Seite: die Karte Profit-Einstellungen geöffnet mit den Journalcodes KB und EB, dem eigenen Bankkonto und dem Kartencode 7, darunter die eingeklappten Karten für Sachkonten und Bankkonten.',
    export:
      'Die Karte Export erstellen für November 2026: 42 exportierbare Rechnungen, 51 von 63 Bankbewegungen, ein Hindernis (ein Bankkonto ohne Profit-Journal, 12 Bewegungen) und die ausgeschaltete Schaltfläche Datei erstellen.',
  },
}

// ── The app's strings ───────────────────────────────────────────────────────
//
// `ui` holds the app's messages RAW (placeholders and all), keyed by aift-web
// message key, which is the shape aift-ops/scripts/help-figure-copy-drift.py
// checks against messages/<locale>.json. NAMES says which message each screen
// string is and which arguments the fixture gives it; `build` fills them in.
// These messages use plain `{name}` placeholders only (no ICU plural).

type Own = { period: string; alt: { settings: string; export: string } }
type Copy = { ui: Record<string, string> } & Own

const OWN: Record<Locale, Own> = {
  en: { period: period.en, alt: alt.en },
  hu: { period: period.hu, alt: alt.hu },
  de: { period: period.de, alt: alt.de },
}

const en: Copy = {
  ui: {
    'nav.exports.profit': 'Profit',
    'profit_export.page_subtitle': 'Hand supplier and customer invoices and bank movements to Eurosoft PROFIT: EDI receive, DBF package.',
    'profit_export.config_title': 'Profit settings',
    'profit_export.config_summary': '{kimeno} · {bejovo} · {ev}',
    'profit_export.config_year_auto': 'year of the period',
    'profit_export.config_hint': 'The codes of the office\'s Profit installation. The import refuses the whole file when a journal code or fiscal year does not exist in Profit.',
    'profit_export.naplo_kimeno': 'Customer invoice journal',
    'profit_export.naplo_bejovo': 'Supplier invoice journal',
    'profit_export.fiscal_year': 'Fiscal year (empty: year of the period)',
    'profit_export.own_bank': 'Own bank account (on customer invoices)',
    'profit_export.card_code': 'Card payment code',
    'profit_export.card_code_hint': 'The card code in the office\'s Profit payment type list, for example 7. Left empty, card-paid invoices cannot be exported.',
    'profit_export.include_lines': 'Invoice lines too (edi_ke.dbf)',
    'profit_export.include_lines_hint': 'Switch on only when the office\'s Profit has the K option set on EDI receive.',
    'profit_export.vat_coverage': '{covered} / {total} VAT codes carry a Profit category code.',
    'profit_export.vat_coverage_link': 'Open VAT codes',
    'profit_export.save': 'Save',
    'rlb_export.gl_accounts_title': 'Set up GL accounts',
    'profit_export.bank_title': 'Bank accounts',
    'profit_export.bank_summary': '{set} / {total} bank accounts have a Profit journal',
    'profit_export.export_title': 'Generate export',
    'date_filter.basis_short_delivery': 'Fulfillment',
    'profit_export.mode_label': 'What goes in the file',
    'profit_export.mode_invoices': 'Invoices',
    'profit_export.mode_bank': 'Bank',
    'profit_export.mode_both': 'Both',
    'profit_export.exportable_of': 'Exportable invoices, {total} in the period',
    'profit_export.bank_exportable_of': 'Exportable bank movements, {total} in the period',
    'profit_export.state_label': 'Handover state',
    'profit_export.state_new': 'New',
    'profit_export.state_done': 'Exported',
    'profit_export.state_all': 'All',
    'profit_export.state_hint_new': 'Only items that were never in Profit go in the file.',
    'profit_export.blockers_title': 'What blocks the rest',
    'profit_export.reason_bank_naplo_missing': 'Bank account without a Profit journal',
    'profit_export.fix_here': 'Fix it here',
    'profit_export.generate': 'Generate file',
    'profit_export.blocked_reason_items': '{count} item(s) block the file; fix them in the list.',
  },
  ...OWN.en,
}

const hu: Copy = {
  ui: {
    'nav.exports.profit': 'Profit',
    'profit_export.page_subtitle': 'Bejövő és kimenő számlák, valamint banki tételek feladása az Eurosoft PROFIT programnak: EDI fogadása, DBF csomag.',
    'profit_export.config_title': 'Profit beállítások',
    'profit_export.config_summary': '{kimeno} · {bejovo} · {ev}',
    'profit_export.config_year_auto': 'az időszak éve',
    'profit_export.config_hint': 'Az iroda Profit programjának kódjai. A fogadás a teljes fájlt visszautasítja, ha egy naplókód vagy gazdasági év nincs a Profitban.',
    'profit_export.naplo_kimeno': 'Kimenő számlák naplója',
    'profit_export.naplo_bejovo': 'Bejövő számlák naplója',
    'profit_export.fiscal_year': 'Gazdasági év (üres: az időszak éve)',
    'profit_export.own_bank': 'Saját bankszámla (a kimenő számlákra)',
    'profit_export.card_code': 'Kártyás fizetés kódja',
    'profit_export.card_code_hint': 'A kártya kódja az iroda Profit fizetési mód törzsében, például 7. Üresen a kártyás számla nem exportálható.',
    'profit_export.include_lines': 'Számlasorok is (edi_ke.dbf)',
    'profit_export.include_lines_hint': 'Csak akkor kapcsold be, ha az iroda Profitjában a fogadás K opciója be van állítva.',
    'profit_export.vat_coverage': '{covered} / {total} áfakód kapott Profit kategória kódot.',
    'profit_export.vat_coverage_link': 'ÁFA-kódok megnyitása',
    'profit_export.save': 'Mentés',
    'rlb_export.gl_accounts_title': 'Főkönyvi számok beállítása',
    'profit_export.bank_title': 'Bankszámlák',
    'profit_export.bank_summary': '{set} / {total} bankszámlának van Profit naplója',
    'profit_export.export_title': 'Export készítése',
    'date_filter.basis_short_delivery': 'Teljesítés',
    'profit_export.mode_label': 'Mi kerüljön a fájlba',
    'profit_export.mode_invoices': 'Számlák',
    'profit_export.mode_bank': 'Bank',
    'profit_export.mode_both': 'Mindkettő',
    'profit_export.exportable_of': 'Exportálható számla, {total} az időszakban',
    'profit_export.bank_exportable_of': 'Exportálható banki tétel, {total} az időszakban',
    'profit_export.state_label': 'Átadás állapota',
    'profit_export.state_new': 'Új',
    'profit_export.state_done': 'Exportálva',
    'profit_export.state_all': 'Mind',
    'profit_export.state_hint_new': 'A fájlba csak azok a tételek kerülnek, amelyek még nem voltak a Profitban.',
    'profit_export.blockers_title': 'Mi akadályozza a többit',
    'profit_export.reason_bank_naplo_missing': 'Bankszámla Profit napló nélkül',
    'profit_export.fix_here': 'Javítás itt',
    'profit_export.generate': 'Fájl előállítása',
    'profit_export.blocked_reason_items': '{count} tétel akadályoz, javítsd őket a listában.',
  },
  ...OWN.hu,
}

const de: Copy = {
  ui: {
    'nav.exports.profit': 'Profit',
    'profit_export.page_subtitle': 'Eingangs- und Ausgangsrechnungen sowie Bankbewegungen an Eurosoft PROFIT übergeben: EDI-Empfang, DBF-Paket.',
    'profit_export.config_title': 'Profit-Einstellungen',
    'profit_export.config_summary': '{kimeno} · {bejovo} · {ev}',
    'profit_export.config_year_auto': 'Jahr des Zeitraums',
    'profit_export.config_hint': 'Die Codes der Profit-Installation der Kanzlei. Der Import lehnt die ganze Datei ab, wenn ein Journalcode oder Geschäftsjahr in Profit fehlt.',
    'profit_export.naplo_kimeno': 'Journal der Ausgangsrechnungen',
    'profit_export.naplo_bejovo': 'Journal der Eingangsrechnungen',
    'profit_export.fiscal_year': 'Geschäftsjahr (leer: Jahr des Zeitraums)',
    'profit_export.own_bank': 'Eigenes Bankkonto (auf Ausgangsrechnungen)',
    'profit_export.card_code': 'Code für Kartenzahlung',
    'profit_export.card_code_hint': 'Der Code der Kartenzahlung in der Zahlungsartenliste von Profit, zum Beispiel 7. Leer lassen sich kartenbezahlte Rechnungen nicht exportieren.',
    'profit_export.include_lines': 'Auch Rechnungszeilen (edi_ke.dbf)',
    'profit_export.include_lines_hint': 'Nur einschalten, wenn im Profit der Kanzlei die Option K für den EDI-Empfang gesetzt ist.',
    'profit_export.vat_coverage': '{covered} / {total} USt.-Codes tragen einen Profit-Kategoriecode.',
    'profit_export.vat_coverage_link': 'USt.-Codes öffnen',
    'profit_export.save': 'Speichern',
    'rlb_export.gl_accounts_title': 'Sachkonten einrichten',
    'profit_export.bank_title': 'Bankkonten',
    'profit_export.bank_summary': '{set} / {total} Bankkonten haben ein Profit-Journal',
    'profit_export.export_title': 'Export erstellen',
    'date_filter.basis_short_delivery': 'Leistung',
    'profit_export.mode_label': 'Was in die Datei kommt',
    'profit_export.mode_invoices': 'Rechnungen',
    'profit_export.mode_bank': 'Bank',
    'profit_export.mode_both': 'Beides',
    'profit_export.exportable_of': 'Exportierbare Rechnungen, {total} im Zeitraum',
    'profit_export.bank_exportable_of': 'Exportierbare Bankbewegungen, {total} im Zeitraum',
    'profit_export.state_label': 'Übergabestatus',
    'profit_export.state_new': 'Neu',
    'profit_export.state_done': 'Exportiert',
    'profit_export.state_all': 'Alle',
    'profit_export.state_hint_new': 'In die Datei kommen nur Positionen, die noch nie in Profit waren.',
    'profit_export.blockers_title': 'Was die übrigen aufhält',
    'profit_export.reason_bank_naplo_missing': 'Bankkonto ohne Profit-Journal',
    'profit_export.fix_here': 'Hier beheben',
    'profit_export.generate': 'Datei erstellen',
    'profit_export.blocked_reason_items': '{count} Position(en) blockieren die Datei. Bitte beheben Sie sie in der Liste.',
  },
  ...OWN.de,
}

/** Screen string name: [message key, the arguments the fixture gives it]. "@key" is another message. */
const NAMES = {
  title: ['nav.exports.profit'],
  subtitle: ['profit_export.page_subtitle'],
  configTitle: ['profit_export.config_title'],
  configSummary: ['profit_export.config_summary', {kimeno: 'KB',bejovo: 'EB',ev: '@profit_export.config_year_auto'}],
  configHint: ['profit_export.config_hint'],
  naploKimeno: ['profit_export.naplo_kimeno'],
  naploBejovo: ['profit_export.naplo_bejovo'],
  fiscalYear: ['profit_export.fiscal_year'],
  yearAuto: ['profit_export.config_year_auto'],
  ownBank: ['profit_export.own_bank'],
  cardCode: ['profit_export.card_code'],
  cardCodeHint: ['profit_export.card_code_hint'],
  includeLines: ['profit_export.include_lines'],
  includeLinesHint: ['profit_export.include_lines_hint'],
  vatCoverage: ['profit_export.vat_coverage', {covered: 9,total: 9}],
  vatCoverageLink: ['profit_export.vat_coverage_link'],
  save: ['profit_export.save'],
  glTitle: ['rlb_export.gl_accounts_title'],
  bankTitle: ['profit_export.bank_title'],
  bankSummary: ['profit_export.bank_summary', {set: 1,total: 2}],
  exportTitle: ['profit_export.export_title'],
  basis: ['date_filter.basis_short_delivery'],
  modeLabel: ['profit_export.mode_label'],
  modeInvoices: ['profit_export.mode_invoices'],
  modeBank: ['profit_export.mode_bank'],
  modeBoth: ['profit_export.mode_both'],
  exportableOf: ['profit_export.exportable_of', {total: 42}],
  bankExportableOf: ['profit_export.bank_exportable_of', {total: 63}],
  stateLabel: ['profit_export.state_label'],
  stateNew: ['profit_export.state_new'],
  stateDone: ['profit_export.state_done'],
  stateAll: ['profit_export.state_all'],
  stateHint: ['profit_export.state_hint_new'],
  blockersTitle: ['profit_export.blockers_title'],
  blocker: ['profit_export.reason_bank_naplo_missing'],
  fixHere: ['profit_export.fix_here'],
  generate: ['profit_export.generate'],
  blockedReason: ['profit_export.blocked_reason_items', {count: 12}],
} as const satisfies Record<string, readonly [string, Record<string, string | number>?]>

export type ProfitCopy = { [K in keyof typeof NAMES]: string } & Own

function build(c: Copy): ProfitCopy {
  const out: Record<string, string> = {}
  for (const [name, [key, params]] of Object.entries(NAMES) as Array<[string, readonly [string, Record<string, string | number>?]]>) {
    let s = c.ui[key]
    for (const [p, v] of Object.entries(params ?? {})) {
      s = s.replaceAll(`{${p}}`, typeof v === 'string' && v.startsWith('@') ? c.ui[v.slice(1)] : String(v))
    }
    out[name] = s
  }
  return { ...(out as { [K in keyof typeof NAMES]: string }), period: c.period, alt: c.alt }
}

export const profitCopy: Record<Locale, ProfitCopy> = { en: build(en), hu: build(hu), de: build(de) }
