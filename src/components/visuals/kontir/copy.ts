// Strings for the two Kontír.NET figures: what the app RENDERS for the fixture.
// Copied by script from aift-web messages/{en,hu,de}.json (origin/main,
// 2027-01-01), so every label is verbatim and keyed by its message key. The
// page reads its generic strings from profit_export and its own from
// kontir_export, as the components do. The Hungarian app strings address the
// user informally; they are the app's, not the help centre's voice. Fixture
// data is fictional.
//
// Rebuilt 1:1 from aift-web (origin/main):
//   src/app/(app)/workspaces/[workspaceId]/exports/kontir/page.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/kontir/_components/KontirAccountsCard.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/kontir/_components/KontirSplitsCard.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/kontir/_components/KontirBankAccountsCard.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/kontir/_components/KontirExportControls.tsx
import type { Locale } from '@/lib/i18n'

// ── The fixture ─────────────────────────────────────────────────────────────
//
// One office, November 2026, first handover. The collection code of
// non-deductible VAT is set (45, an invented two-digit code), its GL number is
// not, so the field shows its placeholder. Two custom category lists exist;
// one fills the cost centre, the other the work number. Two bank accounts; the
// EUR one has no GL number yet, so its 12 movements hold the package back
// (bank_gl_missing, an account-level blocker: transform.ts bankBlockedCount
// counts the movements). 42 invoices, none blocked; 63 bank movements, 51 of
// them on the HUF account.

/** KontirAccountsCard summary: the seven defaults (KONTIR_GL_DEFAULTS). */
export const KONTIR_GL_SUMMARY = '311 · 317 · 4541 · 4542 · 467 · 4661 · 4794'
/** KontirSplitsCard: the saved collection code. */
export const KONTIR_VAT_CODE = '45'

/** KontirExportControls: the readiness answer's numbers. */
export const KONTIR_NUMBERS = {
  exportable: 42,
  bankExportable: 51,
  stateNew: 105,
  stateDone: 0,
  stateAll: 105,
  blocked: 12,
}

/** date-range-filter.tsx period label for `month:2026-11` (formatted by the app). */
const period: Record<Locale, string> = { en: 'November 2026', hu: '2026. november', de: 'November 2026' }

/** The office's own custom category lists (fictional): [cost centre list, work number list]. */
const lists: Record<Locale, [string, string]> = {
  en: ['Cost centres', 'Projects'],
  hu: ['Költséghelyek', 'Projektek'],
  de: ['Kostenstellen', 'Projekte'],
}

const alt: Record<Locale, { settings: string; export: string }> = {
  en: {
    settings:
      'The top of the Kontír.NET page: the collapsed GL accounts card, the VAT split and cost centre card open with the collection code 45 and two custom category lists chosen, and the collapsed Bank accounts card.',
    export:
      'The Generate export card for November 2026: 42 exportable invoices, 51 of 63 bank movements, one blocker (a bank account without a GL number, 12 movements) and the Generate file button switched off.',
  },
  hu: {
    settings:
      'A Kontír.NET oldal teteje: a főkönyvi számok csukott kártyája, az Áfabontás és költséghely kártya nyitva a 45-ös gyűjtőkóddal és két kiválasztott egyéni kategórialistával, alatta a bankszámlák csukott kártyája.',
    export:
      'Az Export készítése kártya 2026 novemberére: 42 exportálható számla, a 63 banki tételből 51, egy akadály (bankszámla főkönyvi szám nélkül, 12 tétel), a Fájl előállítása gomb nem nyomható.',
  },
  de: {
    settings:
      'Der obere Teil der Kontír.NET-Seite: die eingeklappte Karte für Sachkonten, die Karte USt.-Aufteilung und Kostenstelle geöffnet mit dem Sammelcode 45 und zwei gewählten Listen eigener Kategorien, darunter die eingeklappte Karte für Bankkonten.',
    export:
      'Die Karte Export erstellen für November 2026: 42 exportierbare Rechnungen, 51 von 63 Bankbewegungen, ein Hindernis (ein Bankkonto ohne Sachkontonummer, 12 Bewegungen) und die ausgeschaltete Schaltfläche Datei erstellen.',
  },
}

// ── The app's strings ───────────────────────────────────────────────────────
//
// `ui` holds the app's messages RAW (placeholders and all), keyed by aift-web
// message key, which is the shape aift-ops/scripts/help-figure-copy-drift.py
// checks against messages/<locale>.json. NAMES says which message each screen
// string is and which arguments the fixture gives it; `build` fills them in.
// These messages use plain `{name}` placeholders only (no ICU plural).

type Own = { period: string; lists: [string, string]; alt: { settings: string; export: string } }
type Copy = { ui: Record<string, string> } & Own

const OWN: Record<Locale, Own> = {
  en: { period: period.en, lists: lists.en, alt: alt.en },
  hu: { period: period.hu, lists: lists.hu, alt: alt.hu },
  de: { period: period.de, lists: lists.de, alt: alt.de },
}

const en: Copy = {
  ui: {
    'nav.exports.kontir': 'Kontír.NET',
    'kontir_export.page_subtitle': 'Hand supplier and customer invoices and bank movements to Infotéka Kontír.NET: XML állomány betöltése, one file per journal.',
    'rlb_export.gl_accounts_title': 'Set up GL accounts',
    'kontir_export.splits_title': 'VAT split and cost centre',
    'kontir_export.splits_vat_hint': 'With a VAT collection code for non-deductible VAT, a purchase line whose VAT is partly deductible goes in the file as two postings: the deductible part with the line’s own code, the non-deductible part with this code. Without a GL number, the non-deductible part goes on the line’s cost account at its gross amount, with 0 VAT on the input VAT account. With a GL number, the non-deductible VAT goes on that account. Without a code, nothing is split.',
    'kontir_export.splits_vat_code': 'VAT collection code of non-deductible VAT',
    'kontir_export.splits_vat_account': 'GL number of non-deductible VAT',
    'kontir_export.splits_vat_account_placeholder': 'The line’s GL number',
    'kontir_export.splits_dims_hint': 'The chosen custom category list fills the cost centre, cost bearer and work number split of Kontír.NET. The identifier is the category Code, or its name when it has none.',
    'kontir_export.splits_cost_centre_dimension_id': 'Cost centre (Költséghely)',
    'kontir_export.splits_cost_bearer_dimension_id': 'Cost bearer (Költségviselő)',
    'kontir_export.splits_work_number_dimension_id': 'Work number (Munkaszám)',
    'kontir_export.splits_dim_none': 'None',
    'kontir_export.splits_summary_vat': 'Non-deductible VAT: {code}',
    'kontir_export.splits_save': 'Save settings',
    'profit_export.bank_title': 'Bank accounts',
    'kontir_export.bank_summary': '{set} / {total} bank accounts have a GL number',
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
    'kontir_export.state_hint_new': 'Only items you have not handed over yet go in the package.',
    'profit_export.blockers_title': 'What blocks the rest',
    'kontir_export.reason_bank_gl_missing': 'Bank account without a GL number',
    'profit_export.fix_here': 'Fix it here',
    'profit_export.generate': 'Generate file',
    'profit_export.blocked_reason_items': '{count} item(s) block the file; fix them in the list.',
  },
  ...OWN.en,
}

const hu: Copy = {
  ui: {
    'nav.exports.kontir': 'Kontír.NET',
    'kontir_export.page_subtitle': 'Bejövő és kimenő számlák, valamint banki tételek feladása az Infotéka Kontír.NET programnak: XML állomány betöltése, naplónként egy fájl.',
    'rlb_export.gl_accounts_title': 'Főkönyvi számok beállítása',
    'kontir_export.splits_title': 'Áfabontás és költséghely',
    'kontir_export.splits_vat_hint': 'Ha megadod a nem levonható áfa gyűjtőkódját, a részben levonható áfájú beszerzési sor két kontírozásként kerül a fájlba: a levonható rész a sor saját gyűjtőkódjával, a nem levonható rész ezzel a kóddal. Főkönyvi szám nélkül a nem levonható rész bruttó összege a sor költségszámlájára kerül, és a levonható áfa számláján 0 Ft áfával jelenik meg. Ha megadsz főkönyvi számot, a nem levonható áfa arra a számlára kerül. Kód nélkül nincs bontás.',
    'kontir_export.splits_vat_code': 'Nem levonható áfa gyűjtőkódja',
    'kontir_export.splits_vat_account': 'Nem levonható áfa főkönyvi száma',
    'kontir_export.splits_vat_account_placeholder': 'A sor főkönyvi száma',
    'kontir_export.splits_dims_hint': 'A Kontír.NET költséghely, költségviselő és munkaszám bontását a kiválasztott egyéni kategórialista adja. Az azonosító a kategória Kódja, kód nélkül a neve.',
    'kontir_export.splits_cost_centre_dimension_id': 'Költséghely',
    'kontir_export.splits_cost_bearer_dimension_id': 'Költségviselő',
    'kontir_export.splits_work_number_dimension_id': 'Munkaszám',
    'kontir_export.splits_dim_none': 'Nincs',
    'kontir_export.splits_summary_vat': 'Nem levonható áfa: {code}',
    'kontir_export.splits_save': 'Beállítások mentése',
    'profit_export.bank_title': 'Bankszámlák',
    'kontir_export.bank_summary': '{set} / {total} bankszámlának van főkönyvi száma',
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
    'kontir_export.state_hint_new': 'A csomagba csak azok a tételek kerülnek, amelyeket még nem adtál át.',
    'profit_export.blockers_title': 'Mi akadályozza a többit',
    'kontir_export.reason_bank_gl_missing': 'Bankszámla főkönyvi szám nélkül',
    'profit_export.fix_here': 'Javítás itt',
    'profit_export.generate': 'Fájl előállítása',
    'profit_export.blocked_reason_items': '{count} tétel akadályoz, javítsd őket a listában.',
  },
  ...OWN.hu,
}

const de: Copy = {
  ui: {
    'nav.exports.kontir': 'Kontír.NET',
    'kontir_export.page_subtitle': 'Eingangs- und Ausgangsrechnungen sowie Bankbewegungen an Infotéka Kontír.NET übergeben: XML állomány betöltése, eine Datei pro Journal.',
    'rlb_export.gl_accounts_title': 'Sachkonten einrichten',
    'kontir_export.splits_title': 'USt.-Aufteilung und Kostenstelle',
    'kontir_export.splits_vat_hint': 'Mit einem USt.-Sammelcode für nicht abzugsfähige USt. kommt eine Einkaufszeile mit teilweise abzugsfähiger USt. als zwei Kontierungen in die Datei: der abzugsfähige Teil mit dem Code der Zeile, der nicht abzugsfähige Teil mit diesem Code. Ohne Sachkonto geht der nicht abzugsfähige Teil mit seinem Bruttobetrag auf das Aufwandskonto der Zeile, mit 0 USt. auf dem Vorsteuerkonto. Mit Sachkonto geht die nicht abzugsfähige USt. auf dieses Konto. Ohne Code wird nichts aufgeteilt.',
    'kontir_export.splits_vat_code': 'USt.-Sammelcode der nicht abzugsfähigen USt.',
    'kontir_export.splits_vat_account': 'Sachkonto der nicht abzugsfähigen USt.',
    'kontir_export.splits_vat_account_placeholder': 'Sachkonto der Zeile',
    'kontir_export.splits_dims_hint': 'Die gewählte Liste eigener Kategorien füllt die Aufteilung nach Kostenstelle, Kostenträger und Arbeitsnummer in Kontír.NET. Die Kennung ist der Code der Kategorie, ohne Code ihr Name.',
    'kontir_export.splits_cost_centre_dimension_id': 'Kostenstelle (Költséghely)',
    'kontir_export.splits_cost_bearer_dimension_id': 'Kostenträger (Költségviselő)',
    'kontir_export.splits_work_number_dimension_id': 'Arbeitsnummer (Munkaszám)',
    'kontir_export.splits_dim_none': 'Keine',
    'kontir_export.splits_summary_vat': 'Nicht abzugsfähige USt.: {code}',
    'kontir_export.splits_save': 'Einstellungen speichern',
    'profit_export.bank_title': 'Bankkonten',
    'kontir_export.bank_summary': '{set} / {total} Bankkonten haben eine Sachkontonummer',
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
    'kontir_export.state_hint_new': 'In das Paket kommen nur Positionen, die Sie noch nicht übergeben haben.',
    'profit_export.blockers_title': 'Was die übrigen aufhält',
    'kontir_export.reason_bank_gl_missing': 'Bankkonto ohne Sachkontonummer',
    'profit_export.fix_here': 'Hier beheben',
    'profit_export.generate': 'Datei erstellen',
    'profit_export.blocked_reason_items': '{count} Position(en) blockieren die Datei. Bitte beheben Sie sie in der Liste.',
  },
  ...OWN.de,
}

/** Screen string name: [message key, the arguments the fixture gives it]. "@key" is another message. */
const NAMES = {
  title: ['nav.exports.kontir'],
  subtitle: ['kontir_export.page_subtitle'],
  glTitle: ['rlb_export.gl_accounts_title'],
  splitsTitle: ['kontir_export.splits_title'],
  splitsVatHint: ['kontir_export.splits_vat_hint'],
  splitsVatCode: ['kontir_export.splits_vat_code'],
  splitsVatAccount: ['kontir_export.splits_vat_account'],
  splitsVatAccountPlaceholder: ['kontir_export.splits_vat_account_placeholder'],
  splitsDimsHint: ['kontir_export.splits_dims_hint'],
  costCentre: ['kontir_export.splits_cost_centre_dimension_id'],
  costBearer: ['kontir_export.splits_cost_bearer_dimension_id'],
  workNumber: ['kontir_export.splits_work_number_dimension_id'],
  dimNone: ['kontir_export.splits_dim_none'],
  splitsSummaryVat: ['kontir_export.splits_summary_vat', {code: '45'}],
  splitsSave: ['kontir_export.splits_save'],
  bankTitle: ['profit_export.bank_title'],
  bankSummary: ['kontir_export.bank_summary', {set: 1,total: 2}],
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
  stateHint: ['kontir_export.state_hint_new'],
  blockersTitle: ['profit_export.blockers_title'],
  blocker: ['kontir_export.reason_bank_gl_missing'],
  fixHere: ['profit_export.fix_here'],
  generate: ['profit_export.generate'],
  blockedReason: ['profit_export.blocked_reason_items', {count: 12}],
} as const satisfies Record<string, readonly [string, Record<string, string | number>?]>

export type KontirCopy = { [K in keyof typeof NAMES]: string } & Own

function build(c: Copy): KontirCopy {
  const out: Record<string, string> = {}
  for (const [name, [key, params]] of Object.entries(NAMES) as Array<[string, readonly [string, Record<string, string | number>?]]>) {
    let s = c.ui[key]
    for (const [p, v] of Object.entries(params ?? {})) {
      s = s.replaceAll(`{${p}}`, typeof v === 'string' && v.startsWith('@') ? c.ui[v.slice(1)] : String(v))
    }
    out[name] = s
  }
  return { ...(out as { [K in keyof typeof NAMES]: string }), period: c.period, alt: c.alt, lists: c.lists }
}

export const kontirCopy: Record<Locale, KontirCopy> = { en: build(en), hu: build(hu), de: build(de) }
