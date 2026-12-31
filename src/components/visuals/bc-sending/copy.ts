// Labels and data for the Business Central send figures (bc-sending), keyed by
// aift-web message key so a drift check can compare them with
// messages/<locale>.json directly.
//
// Rebuilt from aift-web origin/main, 2026-12-07:
//   src/app/(app)/workspaces/[workspaceId]/exports/business-central/page.tsx
//   .../business-central/_components/ReadinessShell.tsx
//   .../business-central/_components/SendPanel.tsx (SendPanel, RunBlock, RunItem)
//   .../business-central/_components/BcPushAllButton.tsx
//   .../business-central/_components/BcExportTabs.tsx
//
// UI holds the messages exactly as the app stores them, ICU plurals and rich
// tags included; ./index.tsx renders them with `icu()` below, the way
// next-intl would for these simple shapes. Every company, partner, invoice and
// person is fictional (the names other figures already use).
import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  "bc_export_readiness.page_title",
  "bc_export_readiness.page_subtitle",
  "bc_export_readiness.all_companies",
  "bc_export_readiness.company_filter",
  "bc_export_readiness.sendable_label",
  "bc_export_readiness.total_label",
  "bc_export_readiness.total_split_label",
  "bc_export_readiness.blockers_title",
  "bc_export_readiness.fix_here",
  "bc_export_readiness.col_invoice",
  "bc_export_readiness.col_partner",
  "bc_export_readiness.col_company",
  "bc_export_readiness.col_date",
  "bc_export_readiness.col_amount",
  "bc_export_readiness.blocker.no_entity",
  "bc_export_readiness.blocker.no_partner",
  "bc_export_readiness.blocker.no_vendor_card",
  "bc_export_readiness.blocker.bookkeeping_not_approved",
  "bc_export_readiness.blocker.credit_note",
  "bc_export_readiness.blocker_help.bookkeeping_not_approved",
  "bc_export_tabs.invoices",
  "bc_export_tabs.bank",
  "exports_hub.settings_link",
  "bc_push_menu.button",
  "bc_push_menu.all_count",
  "bc_export_fix.fix_button",
  "bc_push_history.title",
  "bc_invoice_push.title",
  "bc_invoice_push.draft_only",
  "bc_invoice_push.picked_summary",
  "bc_invoice_push.pm_none",
  "bc_invoice_push.pm_without",
  "bc_invoice_push.run.show_all",
  "bc_invoice_push.send_n",
  "bc_invoice_push.pd_label",
  "bc_invoice_push.ld_label",
  "bc_invoice_push.ld_single",
  "bc_invoice_push.ld_many",
  "bc_invoice_push.ld_units",
  "bc_invoice_push.debug_group_repair",
  "bc_invoice_push.resolve_check",
  "bc_invoice_push.cleanup_check",
  "bc_invoice_push.debug_title",
  "bc_invoice_push.debug_summary",
  "bc_invoice_push.unresolved",
  "bc_invoice_push.run.title_done",
  "bc_invoice_push.run.progress",
  "bc_invoice_push.run.resend_below",
  "bc_invoice_push.run.state.created",
  "bc_invoice_push.run.state.failed",
  "bc_invoice_push.run.state.unresolved",
  "bc_invoice_push.run.state.draft_incomplete",
  "bc_invoice_push.run.tally.created",
  "bc_invoice_push.run.tally.failed",
  "bc_invoice_push.run.tally.unresolved",
  "bc_invoice_push.run.tally.draft_incomplete",
  "bc_invoice_push.run.tally.pdf_failed",
  "bc_invoice_push.run.reason.line_refused",
  "bc_invoice_push.vat_setup_gap",
  "bc_invoice_push.attachment.file",
  "bc_invoice_push.attachment.no_file",
  "bc_invoice_push.attachment.failed",
  "bc_invoice_push.attachment.retry",
  "bc_invoice_push.attachment.sent",
  "date_filter.all_time",
] as const

export type UiKey = (typeof UI_KEYS)[number]

/** The app's messages, verbatim from aift-web messages/<locale>.json (origin/main, 2026-12-07). */
export const UI: Record<Locale, Record<UiKey, string>> = {

  en: {
    "bc_export_readiness.page_title": "Business Central export",
    "bc_export_readiness.page_subtitle": "Shows how many supplier invoices can go to Business Central now, and what holds the rest back.",
    "bc_export_readiness.all_companies": "All companies",
    "bc_export_readiness.company_filter": "Company",
    "bc_export_readiness.sendable_label": "Invoices ready to send",
    "bc_export_readiness.total_label": "Invoices in the period",
    "bc_export_readiness.total_split_label": "{sent} of these are already in Business Central, <open>{count} not to be booked</open>.",
    "bc_export_readiness.blockers_title": "What stops the rest",
    "bc_export_readiness.fix_here": "Fix it here",
    "bc_export_readiness.col_invoice": "Invoice number",
    "bc_export_readiness.col_partner": "Partner",
    "bc_export_readiness.col_company": "Company",
    "bc_export_readiness.col_date": "Issue date",
    "bc_export_readiness.col_amount": "Gross",
    "bc_export_readiness.blocker.no_entity": "No company on the invoice",
    "bc_export_readiness.blocker.no_partner": "The partner is not verified",
    "bc_export_readiness.blocker.no_vendor_card": "The partner has no vendor card in that company",
    "bc_export_readiness.blocker.bookkeeping_not_approved": "Bookkeeping approval is missing",
    "bc_export_readiness.blocker.credit_note": "Credit note (cannot be sent to Business Central yet)",
    "bc_export_readiness.blocker_help.bookkeeping_not_approved": "The invoice is waiting for bookkeeping approval, or was sent back. Cancelled, archived and duplicate invoices are not sent either.",
    "bc_export_tabs.invoices": "Invoices",
    "bc_export_tabs.bank": "Bank lines",
    "exports_hub.settings_link": "Settings",
    "bc_push_menu.button": "Send everything",
    "bc_push_menu.all_count": "{invoices, plural, one {# invoice} other {# invoices}}, {lines, plural, one {# bank line} other {# bank lines}}",
    "bc_export_fix.fix_button": "Fix",
    "bc_push_history.title": "Previous sends",
    "bc_invoice_push.title": "Send to Business Central",
    "bc_invoice_push.draft_only": "Every invoice sent becomes a DRAFT purchase invoice in Business Central. Nothing is posted; that happens there.",
    "bc_invoice_push.picked_summary": "{count} selected of {total} invoices",
    "bc_invoice_push.pm_none": "no code",
    "bc_invoice_push.pm_without": "{count, plural, one {# invoice goes without a payment method code} other {# invoices go without a payment method code}}. That is not a blocker.",
    "bc_invoice_push.run.show_all": "Show all {count}",
    "bc_invoice_push.send_n": "Send ({count})",
    "bc_invoice_push.pd_label": "Posting description:",
    "bc_invoice_push.ld_label": "Lines:",
    "bc_invoice_push.ld_single": "{quantity} × {price}",
    "bc_invoice_push.ld_many": "{real} of {total} with their own quantity and unit price, the rest as 1 × the net amount",
    "bc_invoice_push.ld_units": "{count} with a unit of measure",
    "bc_invoice_push.debug_group_repair": "Resolve",
    "bc_invoice_push.resolve_check": "Resolve interrupted sends",
    "bc_invoice_push.cleanup_check": "Look for drafts left behind",
    "bc_invoice_push.debug_title": "Troubleshooting:",
    "bc_invoice_push.debug_summary": "check the Business Central connection.",
    "bc_invoice_push.unresolved": "WE DO NOT KNOW whether it was created. Check in Business Central before sending again.",
    "bc_invoice_push.run.title_done": "Send finished",
    "bc_invoice_push.run.progress": "{done} of {total} done",
    "bc_invoice_push.run.resend_below": "{count, plural, one {# invoice} other {# invoices}} can be sent again from the list below.",
    "bc_invoice_push.run.state.created": "Created",
    "bc_invoice_push.run.state.failed": "Failed",
    "bc_invoice_push.run.state.unresolved": "We do not know",
    "bc_invoice_push.run.state.draft_incomplete": "Incomplete draft",
    "bc_invoice_push.run.tally.created": "{count} created",
    "bc_invoice_push.run.tally.failed": "{count} failed",
    "bc_invoice_push.run.tally.unresolved": "{count} we do not know",
    "bc_invoice_push.run.tally.draft_incomplete": "{count, plural, one {# incomplete draft} other {# incomplete drafts}}",
    "bc_invoice_push.run.tally.pdf_failed": "{count, plural, one {# PDF} other {# PDFs}} did not upload",
    "bc_invoice_push.run.reason.line_refused": "Business Central created the draft ({number}) but refused line {line} of the invoice, so the draft holds {found} of the invoice's {expected} lines. Nothing was recorded as sent, and the send stays pending. What to do, in this order: 1. correct the error below in Business Central; 2. delete the draft (there by hand, or here under the list with “{cleanup}”); 3. press “{resolve}”; 4. send the invoice again.",
    "bc_invoice_push.vat_setup_gap": "The cause: in {company}, the VAT Posting Setup in Business Central has no row for the VAT business posting group {group} with an empty VAT product posting group. The fix: on the VAT Posting Setup page, add such a row and mark it Blocked. <help>Details in the help centre</help>",
    "bc_invoice_push.attachment.file": "PDF",
    "bc_invoice_push.attachment.no_file": "No PDF",
    "bc_invoice_push.attachment.failed": "The PDF did not upload.",
    "bc_invoice_push.attachment.retry": "Send the PDF again",
    "bc_invoice_push.attachment.sent": "PDF attached",
    "date_filter.all_time": "All time",
  },

  hu: {
    "bc_export_readiness.page_title": "Business Central feladás",
    "bc_export_readiness.page_subtitle": "Megmutatja, hány bejövő számla mehet most a Business Centralba, és mi akasztja meg a többit.",
    "bc_export_readiness.all_companies": "Minden cég",
    "bc_export_readiness.company_filter": "Cég",
    "bc_export_readiness.sendable_label": "Feladható számla",
    "bc_export_readiness.total_label": "Számla az időszakban",
    "bc_export_readiness.total_split_label": "Ebből {sent} már bent van a Business Centralban, <open>{count} nem könyvelendő</open>.",
    "bc_export_readiness.blockers_title": "Mi akasztja meg a többit",
    "bc_export_readiness.fix_here": "Javítás itt",
    "bc_export_readiness.col_invoice": "Számlaszám",
    "bc_export_readiness.col_partner": "Partner",
    "bc_export_readiness.col_company": "Cég",
    "bc_export_readiness.col_date": "Számla kelte",
    "bc_export_readiness.col_amount": "Bruttó",
    "bc_export_readiness.blocker.no_entity": "Nincs cég a számlán",
    "bc_export_readiness.blocker.no_partner": "A partner nincs ellenőrizve",
    "bc_export_readiness.blocker.no_vendor_card": "A partnernek nincs szállítókartonja abban a cégben",
    "bc_export_readiness.blocker.bookkeeping_not_approved": "A könyvelési jóváhagyás nincs meg",
    "bc_export_readiness.blocker.credit_note": "Jóváíró számla (még nem küldhető a Business Centralba)",
    "bc_export_readiness.blocker_help.bookkeeping_not_approved": "A számla a könyvelési jóváhagyásra vár, vagy vissza lett küldve. A sztornó, az archivált és a duplikált számla sem megy fel.",
    "bc_export_tabs.invoices": "Számlák",
    "bc_export_tabs.bank": "Banki tételek",
    "exports_hub.settings_link": "Beállítások",
    "bc_push_menu.button": "Minden feladása",
    "bc_push_menu.all_count": "{invoices} számla, {lines} banki tétel",
    "bc_export_fix.fix_button": "Javítás",
    "bc_push_history.title": "Előző feladások",
    "bc_invoice_push.title": "Feladás a Business Centralba",
    "bc_invoice_push.draft_only": "Minden feladott számla PISZKOZAT bejövő számla lesz a Business Centralban. Könyvelni nem könyvelünk, azt ott kell megtenni.",
    "bc_invoice_push.picked_summary": "{count} kijelölve a(z) {total} számlából",
    "bc_invoice_push.pm_none": "nincs kód",
    "bc_invoice_push.pm_without": "{count} számla fizetési mód kód nélkül megy. Ez nem akadály.",
    "bc_invoice_push.run.show_all": "Mind a(z) {count} mutatása",
    "bc_invoice_push.send_n": "Feladás ({count})",
    "bc_invoice_push.pd_label": "Könyvelési szöveg:",
    "bc_invoice_push.ld_label": "Sorok:",
    "bc_invoice_push.ld_single": "{quantity} × {price}",
    "bc_invoice_push.ld_many": "{total} sorból {real} saját mennyiséggel és egységárral, a többi 1 × nettóval",
    "bc_invoice_push.ld_units": "{count} mértékegységgel",
    "bc_invoice_push.debug_group_repair": "Rendezés",
    "bc_invoice_push.resolve_check": "Félbemaradt küldések rendezése",
    "bc_invoice_push.cleanup_check": "Bent maradt piszkozatok keresése",
    "bc_invoice_push.debug_title": "Hibakeresés:",
    "bc_invoice_push.debug_summary": "a Business Central kapcsolat ellenőrzése.",
    "bc_invoice_push.unresolved": "NEM TUDJUK, létrejött-e. Nézd meg a Business Centralban, mielőtt újra küldöd.",
    "bc_invoice_push.run.title_done": "Feladás kész",
    "bc_invoice_push.run.progress": "{done} / {total} kész",
    "bc_invoice_push.run.resend_below": "{count} számla újra feladható: lent, a feladható számlák között találod.",
    "bc_invoice_push.run.state.created": "Létrejött",
    "bc_invoice_push.run.state.failed": "Nem sikerült",
    "bc_invoice_push.run.state.unresolved": "Nem tudjuk",
    "bc_invoice_push.run.state.draft_incomplete": "Hiányos piszkozat",
    "bc_invoice_push.run.tally.created": "{count} létrejött",
    "bc_invoice_push.run.tally.failed": "{count} nem sikerült",
    "bc_invoice_push.run.tally.unresolved": "{count} nem tudjuk",
    "bc_invoice_push.run.tally.draft_incomplete": "{count} hiányos piszkozat",
    "bc_invoice_push.run.tally.pdf_failed": "{count} PDF nem ment fel",
    "bc_invoice_push.run.reason.line_refused": "A Business Central létrehozta a piszkozatot ({number}), de a számla {line}. sorát elutasította, így a számla {expected} sorából {found} van rajta. Semmit nem jegyeztünk fel elküldöttként, a küldés függőben marad. Teendő, ebben a sorrendben: 1. javítsd a lenti hibát a Business Centralban; 2. töröld a piszkozatot (ott kézzel, vagy itt a lista alatt a „{cleanup}” gombbal); 3. nyomd meg a „{resolve}” gombot; 4. add fel újra a számlát.",
    "bc_invoice_push.vat_setup_gap": "Az ok: a(z) {company} cégben a Business Central áfakönyvelési mátrixában nincs sor a(z) {group} áfa-ügyletkönyvelési csoporthoz üres áfa-termékkönyvelési csoporttal. A megoldás: az Áfakönyvelési mátrix beállítása (VAT Posting Setup) oldalon vegyél fel egy ilyen sort, és jelöld Zárolva. <help>Részletek a súgóban</help>",
    "bc_invoice_push.attachment.file": "PDF",
    "bc_invoice_push.attachment.no_file": "Nincs PDF",
    "bc_invoice_push.attachment.failed": "A PDF nem ment fel.",
    "bc_invoice_push.attachment.retry": "Újraküldöm a PDF-et",
    "bc_invoice_push.attachment.sent": "PDF csatolva",
    "date_filter.all_time": "Teljes időszak",
  },

  de: {
    "bc_export_readiness.page_title": "Business Central: Übergabe",
    "bc_export_readiness.page_subtitle": "Zeigt, wie viele Eingangsrechnungen jetzt nach Business Central gehen können und was die übrigen aufhält.",
    "bc_export_readiness.all_companies": "Alle Firmen",
    "bc_export_readiness.company_filter": "Firma",
    "bc_export_readiness.sendable_label": "Übergabebereite Rechnungen",
    "bc_export_readiness.total_label": "Rechnungen im Zeitraum",
    "bc_export_readiness.total_split_label": "Davon sind {sent} bereits in Business Central, <open>{count} nicht zu buchen</open>.",
    "bc_export_readiness.blockers_title": "Was die übrigen aufhält",
    "bc_export_readiness.fix_here": "Hier beheben",
    "bc_export_readiness.col_invoice": "Rechnungsnummer",
    "bc_export_readiness.col_partner": "Partner",
    "bc_export_readiness.col_company": "Firma",
    "bc_export_readiness.col_date": "Rechnungsdatum",
    "bc_export_readiness.col_amount": "Brutto",
    "bc_export_readiness.blocker.no_entity": "Keine Firma auf der Rechnung",
    "bc_export_readiness.blocker.no_partner": "Der Partner ist nicht geprüft",
    "bc_export_readiness.blocker.no_vendor_card": "Der Partner hat in dieser Firma keine Kreditorenkarte",
    "bc_export_readiness.blocker.bookkeeping_not_approved": "Die Buchhaltungsfreigabe fehlt",
    "bc_export_readiness.blocker.credit_note": "Gutschrift (kann noch nicht an Business Central gesendet werden)",
    "bc_export_readiness.blocker_help.bookkeeping_not_approved": "Die Rechnung wartet auf die Buchhaltungsfreigabe oder wurde zurückgegeben. Stornierte, archivierte und doppelte Rechnungen gehen ebenfalls nicht.",
    "bc_export_tabs.invoices": "Rechnungen",
    "bc_export_tabs.bank": "Bankbuchungen",
    "exports_hub.settings_link": "Einstellungen",
    "bc_push_menu.button": "Alles übergeben",
    "bc_push_menu.all_count": "{invoices, plural, one {# Rechnung} other {# Rechnungen}}, {lines, plural, one {# Bankbuchung} other {# Bankbuchungen}}",
    "bc_export_fix.fix_button": "Korrigieren",
    "bc_push_history.title": "Frühere Übergaben",
    "bc_invoice_push.title": "An Business Central übergeben",
    "bc_invoice_push.draft_only": "Jede übergebene Rechnung wird in Business Central zu einer ENTWURFS-Einkaufsrechnung. Gebucht wird nichts; das geschieht dort.",
    "bc_invoice_push.picked_summary": "{count} von {total} Rechnungen ausgewählt",
    "bc_invoice_push.pm_none": "kein Code",
    "bc_invoice_push.pm_without": "{count, plural, one {# Rechnung geht ohne Zahlungsart-Code} other {# Rechnungen gehen ohne Zahlungsart-Code}}. Das ist kein Hindernis.",
    "bc_invoice_push.run.show_all": "Alle {count} anzeigen",
    "bc_invoice_push.send_n": "Übergeben ({count})",
    "bc_invoice_push.pd_label": "Buchungsbeschreibung:",
    "bc_invoice_push.ld_label": "Zeilen:",
    "bc_invoice_push.ld_single": "{quantity} × {price}",
    "bc_invoice_push.ld_many": "{real} von {total} mit eigener Menge und eigenem Einzelpreis, die übrigen als 1 × Nettobetrag",
    "bc_invoice_push.ld_units": "{count} mit Mengeneinheit",
    "bc_invoice_push.debug_group_repair": "Klären",
    "bc_invoice_push.resolve_check": "Abgebrochene Übergaben klären",
    "bc_invoice_push.cleanup_check": "Nach zurückgebliebenen Entwürfen suchen",
    "bc_invoice_push.debug_title": "Fehlersuche:",
    "bc_invoice_push.debug_summary": "die Business Central Verbindung prüfen.",
    "bc_invoice_push.unresolved": "WIR WISSEN NICHT, ob sie angelegt wurde. Prüfen Sie es in Business Central, bevor Sie erneut senden.",
    "bc_invoice_push.run.title_done": "Übergabe abgeschlossen",
    "bc_invoice_push.run.progress": "{done} von {total} erledigt",
    "bc_invoice_push.run.resend_below": "{count, plural, one {# Rechnung kann} other {# Rechnungen können}} über die Liste unten erneut übergeben werden.",
    "bc_invoice_push.run.state.created": "Angelegt",
    "bc_invoice_push.run.state.failed": "Fehlgeschlagen",
    "bc_invoice_push.run.state.unresolved": "Wir wissen es nicht",
    "bc_invoice_push.run.state.draft_incomplete": "Unvollständiger Entwurf",
    "bc_invoice_push.run.tally.created": "{count} angelegt",
    "bc_invoice_push.run.tally.failed": "{count} fehlgeschlagen",
    "bc_invoice_push.run.tally.unresolved": "{count} unklar",
    "bc_invoice_push.run.tally.draft_incomplete": "{count, plural, one {# unvollständiger Entwurf} other {# unvollständige Entwürfe}}",
    "bc_invoice_push.run.tally.pdf_failed": "{count, plural, one {# PDF wurde} other {# PDFs wurden}} nicht hochgeladen",
    "bc_invoice_push.run.reason.line_refused": "Business Central hat den Entwurf angelegt ({number}), aber Zeile {line} der Rechnung abgelehnt. Der Entwurf enthält deshalb {found} von {expected} Zeilen der Rechnung. Nichts wurde als übergeben erfasst, die Übergabe bleibt offen. So geht es weiter, in dieser Reihenfolge: 1. Beheben Sie den Fehler unten in Business Central; 2. löschen Sie den Entwurf (dort von Hand oder hier unter der Liste mit „{cleanup}“); 3. klicken Sie auf „{resolve}“; 4. übergeben Sie die Rechnung erneut.",
    "bc_invoice_push.vat_setup_gap": "Die Ursache: In {company} hat die MwSt.-Buchungsmatrix in Business Central keine Zeile für die MwSt.-Geschäftsbuchungsgruppe {group} mit leerer MwSt.-Produktbuchungsgruppe. Die Lösung: Legen Sie auf der Seite MwSt.-Buchungsmatrix (VAT Posting Setup) eine solche Zeile an und setzen Sie sie auf Gesperrt. <help>Details in der Hilfe</help>",
    "bc_invoice_push.attachment.file": "PDF",
    "bc_invoice_push.attachment.no_file": "Kein PDF",
    "bc_invoice_push.attachment.failed": "Das PDF wurde nicht hochgeladen.",
    "bc_invoice_push.attachment.retry": "PDF erneut senden",
    "bc_invoice_push.attachment.sent": "PDF angehängt",
    "date_filter.all_time": "Gesamter Zeitraum",
  },

}

// ── Rendering the app's messages ────────────────────────────────────────────

const PLURAL_RULES: Record<Locale, Intl.PluralRules> = {
  en: new Intl.PluralRules('en'),
  hu: new Intl.PluralRules('hu'),
  de: new Intl.PluralRules('de'),
}

/**
 * An app message with its `{name}` arguments and `{n, plural, one {..} other {..}}`
 * blocks filled in, as next-intl renders them. Rich tags (`<open>..</open>`)
 * are left in place for the caller to split.
 */
export function icu(template: string, params: Record<string, string | number>, locale: Locale): string {
  let out = ''
  let i = 0
  while (i < template.length) {
    const ch = template[i]
    if (ch !== '{') {
      out += ch
      i++
      continue
    }
    // Find the matching close brace.
    let depth = 0
    let j = i
    for (; j < template.length; j++) {
      if (template[j] === '{') depth++
      else if (template[j] === '}' && --depth === 0) break
    }
    const body = template.slice(i + 1, j)
    i = j + 1
    const plural = /^(\w+),\s*plural,\s*([\s\S]*)$/.exec(body)
    if (!plural) {
      out += String(params[body.trim()] ?? `{${body}}`)
      continue
    }
    const n = Number(params[plural[1]])
    const cases: Record<string, string> = {}
    const re = /(=?\w+)\s*\{/g
    let rest = plural[2]
    let m: RegExpExecArray | null
    while ((m = re.exec(rest))) {
      let d = 1
      let k = re.lastIndex
      for (; k < rest.length && d > 0; k++) {
        if (rest[k] === '{') d++
        else if (rest[k] === '}') d--
      }
      cases[m[1]] = rest.slice(re.lastIndex, k - 1)
      rest = rest.slice(k)
      re.lastIndex = 0
    }
    const chosen = cases[`=${n}`] ?? cases[PLURAL_RULES[locale].select(n)] ?? cases.other ?? ''
    out += icu(chosen.replace(/#/g, String(n)), params, locale)
  }
  return out
}

/** Split a rendered message on one rich tag: [before, inside, after]. */
export function splitTag(text: string, tag: string): [string, string, string] {
  const open = text.indexOf(`<${tag}>`)
  const close = text.indexOf(`</${tag}>`)
  if (open < 0 || close < 0) return [text, '', '']
  return [text.slice(0, open), text.slice(open + tag.length + 2, close), text.slice(close + tag.length + 3)]
}

// ── Fixture ─────────────────────────────────────────────────────────────────
//
// The page figure (BcSendPageFigure). The figures add up the way the app's
// funnel does: sendable + already sent + the listed blockers + not booked =
// total, 2 + 146 + 48 + 18 = 214.

export const PAGE = {
  total: 214,
  sendable: 2,
  alreadySent: 146,
  notBooked: 18,
  /** Sendable bank lines, for the title-row note. */
  bankLines: 5,
  blockers: [
    { key: 'no_entity', count: 21 },
    { key: 'no_partner', count: 12 },
    { key: 'no_vendor_card', count: 10 },
    { key: 'bookkeeping_not_approved', count: 2 },
    { key: 'credit_note', count: 3 },
  ] as const,
  companies: ['Quillmoor Kft.', 'Slatebridge Kft.'],
}

export type SendRow = {
  number: string
  gross: number
  currency: string
  /** The Business Central payment method code, or null for "no code". */
  pmCode: string | null
  hasFile: boolean
  partner: string
  company: string
  issueDate: string
  /** Line details: one line with its own quantity, or a count of several. */
  lines: { single: { quantity: number; unitCode: string; unitCost: number } } | { real: number; total: number; withUnit: number }
}

export const SEND_ROWS: SendRow[] = [
  {
    number: 'RO-2026/1184',
    gross: 1943100,
    currency: 'HUF',
    pmCode: 'BANK',
    hasFile: true,
    partner: 'Reamwell Office Supplies Ltd.',
    company: 'Quillmoor Kft.',
    issueDate: '2026-11-04',
    lines: { single: { quantity: 102, unitCode: 'ÓRA', unitCost: 15000 } },
  },
  {
    number: 'GF-88213',
    gross: 86360,
    currency: 'HUF',
    pmCode: null,
    hasFile: false,
    partner: 'Gearmont Fleet Services Ltd.',
    company: 'Slatebridge Kft.',
    issueDate: '2026-11-07',
    lines: { real: 2, total: 3, withUnit: 2 },
  },
]

/** The posting description each row will carry (the invoice's own summary). */
export const POSTING_TEXT: Record<Locale, string[]> = {
  en: ['Consulting hours, October', 'Fleet servicing, three vehicles'],
  hu: ['Tanácsadói órák, október', 'Flottaszerviz, három gépjármű'],
  de: ['Beratungsstunden, Oktober', 'Flottenwartung, drei Fahrzeuge'],
}

/** The two invoices waiting for bookkeeping approval (the open blocker row). */
export const BLOCKED_ROWS = [
  { number: 'HT-2026-0371', partner: 'Halvorn Trading Ltd.', company: 'Quillmoor Kft.', issueDate: '2026-11-12', gross: 254000, currency: 'HUF' },
  { number: 'SR/2026/0912', partner: 'Slatebridge Roofing Ltd.', company: 'Slatebridge Kft.', issueDate: '2026-11-18', gross: 3810000, currency: 'HUF' },
]

// The run figure (BcSendRunFigure): a finished send of six invoices. Three
// went up with their PDF and are folded away; the three that need a person
// are listed. The failed one is sendable again, so it is in the list below.

export type RunRow = {
  number: string
  gross: number
  currency: string
  partner: string
  company: string
  state: 'created' | 'failed' | 'unresolved'
  code: string | null
  /** Business Central's own words, verbatim, in English as BC answers. */
  detail: string | null
  bcNumber: string | null
}

export const RUN = {
  createdAt: '2026-12-04T09:42:00Z',
  createdBy: 'Anna Berg',
  total: 6,
  created: 3,
  failed: 1,
  incomplete: 1,
  unknown: 1,
  /** The VAT business posting group BC named, read out of the refusal. */
  busGroup: 'BELFOLD',
}

export const RUN_ROWS: RunRow[] = [
  {
    number: 'HT-2026-0355',
    gross: 412750,
    currency: 'HUF',
    partner: 'Halvorn Trading Ltd.',
    company: 'Quillmoor Kft.',
    state: 'failed',
    code: null,
    detail: "Blocked must be equal to 'No'  in G/L Account: No.=529100. Current value is 'Yes'.",
    bcNumber: null,
  },
  {
    number: 'RO-2026/1162',
    gross: 1206500,
    currency: 'HUF',
    partner: 'Reamwell Office Supplies Ltd.',
    company: 'Slatebridge Kft.',
    state: 'unresolved',
    code: 'line_refused',
    detail:
      "line 2 of 3 failed; draft 107214 EXISTS with 1 line(s): The VAT Posting Setup does not exist. Identification fields and values: VAT Bus. Posting Group='BELFOLD',VAT Prod. Posting Group=''",
    bcNumber: '107214',
  },
  {
    number: 'GF-88197',
    gross: 98425,
    currency: 'HUF',
    partner: 'Gearmont Fleet Services Ltd.',
    company: 'Quillmoor Kft.',
    state: 'unresolved',
    code: null,
    detail: null,
    bcNumber: null,
  },
]

/** The invoice back in the sendable list under the result: the failed one. */
export const RESEND_ROW: SendRow = {
  number: 'HT-2026-0355',
  gross: 412750,
  currency: 'HUF',
  pmCode: 'BANK',
  hasFile: true,
  partner: 'Halvorn Trading Ltd.',
  company: 'Quillmoor Kft.',
  issueDate: '2026-11-21',
  lines: { real: 3, total: 3, withUnit: 3 },
}

export const RESEND_POSTING: Record<Locale, string> = {
  en: 'Office furniture, meeting room',
  hu: 'Irodabútor, tárgyaló',
  de: 'Büromöbel, Besprechungsraum',
}

// ── Help-only text: alt text (HU magázó, DE Sie) ────────────────────────────

export const ALT: Record<Locale, { page: string; run: string }> = {
  en: {
    page:
      'The Business Central export page on the Invoices tab: Send everything in the title row, the Invoices and Bank lines tabs, 2 invoices ready to send out of 214 in the period, the send box with two ticked invoices and the Resolve row, and the What stops the rest list with five reasons, one of them opened to its two invoices.',
    run:
      'The send box after a send of six invoices finished: three created, one failed, one incomplete draft, one we do not know, each of the last three with its reason, and the failed invoice back in the list below, ready to send again.',
  },
  hu: {
    page:
      'A Business Central feladás oldal Számlák füle: a címsorban a Minden feladása gomb, a Számlák és a Banki tételek fül, 214 időszaki számlából 2 feladható, a feladódoboz két kijelölt számlával és a Rendezés sorral, alatta a Mi akasztja meg a többit lista öt okkal, amelyek közül az egyik lenyitva mutatja a két számláját.',
    run:
      'A feladódoboz egy hat számlás feladás után: három létrejött, egy nem sikerült, egy hiányos piszkozat, egy nem tudjuk, az utóbbi hármon az okkal, a sikertelen számla pedig újra ott van lent a feladható számlák között.',
  },
  de: {
    page:
      'Die Seite Business Central: Übergabe im Reiter Rechnungen: Alles übergeben in der Titelzeile, die Reiter Rechnungen und Bankbuchungen, 2 übergabebereite von 214 Rechnungen im Zeitraum, das Übergabefeld mit zwei angehakten Rechnungen und der Zeile Klären, darunter die Liste Was die übrigen aufhält mit fünf Gründen, einer davon mit seinen zwei Rechnungen aufgeklappt.',
    run:
      'Das Übergabefeld nach einer Übergabe von sechs Rechnungen: drei angelegt, eine fehlgeschlagen, ein unvollständiger Entwurf, eine unklar, die letzten drei mit ihrem Grund, und die fehlgeschlagene Rechnung wieder in der Liste darunter, bereit zur erneuten Übergabe.',
  },
}
