// Strings and fixtures for the `ima` article's figures.
//
// UI: every label is verbatim from aift-web messages/{en,hu,de}.json, keyed by
// its message key. Keys with parameters are stored already formatted with the
// fixture's numbers (the parameters are in the comment block below), so a
// plural reads the way next-intl renders it. GENERATED from the message files
// (origin/main, 2026-12-31): when a label changes in the app, regenerate or
// edit the value under the same key.
//
//   settings.ima.connected_since            {date: 2026-11-03}
//   settings.ima.readiness_missing          {count: 2}
//   settings.ima.readiness_gla              {ready: 40, total: 42}
//   settings.ima.readiness_vat              {ready: 6, total: 6}
//   settings.ima.partners_read              {count: 128, time: 2026-12-14 09:12}
//   settings.ima.readiness_partners_created {count: 2}
//   ima_export.group_count#2 / #1           {count: 2} / {count: 1}
//   ima_export.send_button, confirm_send    {count: 5}
//   ima_export.new_partners                 {count: 1}
//   ima_bank.send_button                    {count: 2}
//   ima_bank.unfinished_note                {count: 2}
//   The last five keys of each locale are templates the figure fills itself
//   ({number}, {name}, {hint}, and the <d> tags of confirm_date_range).
//
// DATA is fictional: Slatebridge Kft. is the client company, its suppliers are
// names the help site already uses, amounts and dates are invented.

import type { Locale } from '@/lib/i18n'

export const imaUi = {
  en: {
    "nav.exports.ima": "IMA",
    "exports_hub.settings_link": "Settings",
    "ima_export_tabs.invoices": "Invoices",
    "ima_export_tabs.bank": "Bank",
    "date_filter.basis_short_delivery": "Fulfillment",
    "date_filter.all_time": "All time",
    "settings.ima.connection_title": "Connection",
    "settings.ima.state_connected": "Connected",
    "settings.ima.connected_since": "since 2026-11-03",
    "settings.ima.api_key_label": "API key",
    "settings.ima.api_key_help": "The API key you get from IMA. It is not the licence key entered in the IMA program: IMA support sends it to the licence's contact person on request. AIFT stores it encrypted and does not show it again.",
    "settings.ima.api_key_placeholder_stored": "A key is stored",
    "settings.ima.api_user_label": "IMA user name",
    "settings.ima.api_user_help": "The user AIFT works as. A separate user for this company only is recommended.",
    "settings.ima.company_code_label": "Company code",
    "settings.ima.company_code_help": "The code on the company's row in IMA's Cégek menu.",
    "settings.ima.company_name_label": "Company name in IMA",
    "settings.ima.company_name_help": "Optional. Shown only here, so you can see which company you are connected to.",
    "settings.ima.test_and_save": "Test and save connection",
    "settings.ima.cancel": "Cancel",
    "settings.ima.readiness_title": "Readiness",
    "settings.ima.readiness_description": "An invoice can be sent when its category and its VAT code carry a code the company's IMA knows.",
    "settings.ima.gla_title": "GL numbers",
    "settings.ima.vat_title": "VAT keys",
    "settings.ima.readiness_ok": "OK",
    "settings.ima.readiness_missing": "2 missing",
    "settings.ima.readiness_gla": "40 / 42 expense categories have a Code that is in the company's IMA chart of accounts.",
    "settings.ima.readiness_vat": "6 / 6 purchase VAT codes in use have an IMA VAT key.",
    "settings.ima.readiness_missing_categories": "Missing categories",
    "settings.ima.readiness_income_title": "Customer invoices",
    "settings.ima.readiness_partners_label": "Partners",
    "settings.ima.partners_read": "128 supplier partners read: 2026-12-14 09:12.",
    "settings.ima.readiness_partners_created": "Partner cards created by AIFT (2)",
    "ima_export.page_subtitle": "Ready invoices go to IMA with the partner, a GL number and an IMA VAT key on every line, and the invoice document. You check and post them in IMA.",
    "ima_export.send_title": "Supplier invoices",
    "ima_export.dir_label": "Direction",
    "ima_export.dir_expense": "Purchase",
    "ima_export.dir_income": "Sales",
    "ima_export.tab_ready": "Ready",
    "ima_export.tab_blocked": "To fix",
    "ima_export.tab_stuck": "Stuck",
    "ima_export.tab_sent": "Sent",
    "ima_export.group_line_no_ledger_number_invoice": "Line without a category",
    "ima_export.group_count#2": "2 invoices",
    "ima_export.group_count#1": "1 invoice",
    "ima_export.fix_uncoded": "Fix",
    "ima_export.group_invoices": "Invoices",
    "ima_export.blocker_line_wrong_side": "A line's category or VAT code belongs to the other direction",
    "ima_export.group_line_wrong_side_help": "Open the invoice and pick a category or VAT code that fits the direction on the Lines & VAT tab. If the line is like this on purpose, accept the to-do on the invoice's Accept to-dos card.",
    "ima_export.send_button": "Send to IMA (5)",
    "ima_export.new_partners": "1 supplier has no partner card in IMA yet. AIFT creates it before the send.",
    "ima_export.select_all": "Select every invoice that can be sent",
    "ima_export.col_invoice": "Invoice",
    "ima_export.col_date": "Issued",
    "ima_export.col_gross": "Gross",
    "ima_export.col_notes": "Note",
    "ima_export.badge_new_partner": "New partner in IMA",
    "ima_export.confirm_title": "Send to IMA",
    "ima_export.confirm_invoices": "Invoices",
    "ima_export.confirm_gross": "Gross total",
    "ima_export.confirm_dates": "Invoice dates",
    "ima_export.confirm_new_partners": "New partners in IMA",
    "ima_export.confirm_warning": "AIFT cannot delete or withdraw an invoice from IMA. The invoices wait in IMA unposted. Check them there.",
    "ima_export.confirm_cancel": "Cancel",
    "ima_export.confirm_send": "Send (5)",
    "ima_bank.page_subtitle": "Bank lines go into IMA’s waiting bank imports. Process and post them in IMA.",
    "ima_bank.send_title": "Bank lines",
    "ima_bank.tab_ready": "Ready",
    "ima_bank.tab_blocked": "To fix",
    "ima_bank.tab_sent": "Sent",
    "ima_bank.send_button": "Send to IMA (2)",
    "ima_bank.unfinished_note": "2 lines have no invoice or category in AIFT yet. They are not ticked. You can tick them by hand.",
    "ima_bank.select_all": "Select every ready line",
    "ima_bank.col_date": "Booking date",
    "ima_bank.col_partner": "Partner and remittance",
    "ima_bank.col_hint": "AIFT note",
    "ima_bank.col_amount": "Amount",
    "ima_bank.hint_none": "none",
    "ima_export.select_one": "Select {number}",
    "ima_export.lines_toggle": "Lines of {number}",
    "ima_export.confirm_date_range": "<d>{from}</d> to <d>{to}</d>",
    "ima_bank.select_one": "Select {name}",
    "ima_bank.hint_labelled": "AIFT note: {hint}",
  },
  hu: {
    "nav.exports.ima": "IMA",
    "exports_hub.settings_link": "Beállítások",
    "ima_export_tabs.invoices": "Számlák",
    "ima_export_tabs.bank": "Bank",
    "date_filter.basis_short_delivery": "Teljesítés",
    "date_filter.all_time": "Teljes időszak",
    "settings.ima.connection_title": "Kapcsolat",
    "settings.ima.state_connected": "Kapcsolódva",
    "settings.ima.connected_since": "2026-11-03 óta",
    "settings.ima.api_key_label": "API-kulcs",
    "settings.ima.api_key_help": "Az IMA-tól kapott API-kulcs. Nem azonos az IMA programban megadott licenckulccsal: az IMA ügyfélszolgálata küldi meg a licenc kapcsolattartójának, kérésre. Az AIFT titkosítva tárolja, és nem jeleníti meg újra.",
    "settings.ima.api_key_placeholder_stored": "A kulcs el van mentve",
    "settings.ima.api_user_label": "IMA felhasználónév",
    "settings.ima.api_user_help": "Az a felhasználó, akinek a nevében az AIFT dolgozik. Javasolt külön felhasználó, csak ehhez a céghez.",
    "settings.ima.company_code_label": "Cégkód",
    "settings.ima.company_code_help": "Az IMA Cégek menüjében a cég sorában látható kód.",
    "settings.ima.company_name_label": "Cég neve az IMA-ban",
    "settings.ima.company_name_help": "Nem kötelező. Csak itt látszik, hogy tudd, melyik céghez kapcsolódsz.",
    "settings.ima.test_and_save": "Kapcsolat tesztelése és mentése",
    "settings.ima.cancel": "Mégsem",
    "settings.ima.readiness_title": "Felkészültség",
    "settings.ima.readiness_description": "Egy számla akkor küldhető, ha a kategóriájának és az ÁFA-kódjának olyan kódja van, amelyet a cég IMA-ja ismer.",
    "settings.ima.gla_title": "Főkönyvi számok",
    "settings.ima.vat_title": "ÁFA kulcsok",
    "settings.ima.readiness_ok": "Rendben",
    "settings.ima.readiness_missing": "2 hiányzik",
    "settings.ima.readiness_gla": "40 / 42 költségkategória Kódja szerepel a cég IMA számlatükrében.",
    "settings.ima.readiness_vat": "6 / 6 használt bejövő ÁFA-kódnak van IMA ÁFA kulcsa.",
    "settings.ima.readiness_missing_categories": "Hiányzó kategóriák",
    "settings.ima.readiness_income_title": "Kimenő számlák",
    "settings.ima.readiness_partners_label": "Partnerek",
    "settings.ima.partners_read": "128 szállító partner beolvasva: 2026-12-14 09:12.",
    "settings.ima.readiness_partners_created": "Az AIFT által létrehozott partnerkártyák (2)",
    "ima_export.page_subtitle": "A kész számlák az IMA-ba mennek: partnerrel, soronként főkönyvi számmal és IMA ÁFA kulccsal, a számla dokumentumával. Ellenőrizni és könyvelni az IMA-ban kell.",
    "ima_export.send_title": "Bejövő számlák",
    "ima_export.dir_label": "Irány",
    "ima_export.dir_expense": "Bejövő",
    "ima_export.dir_income": "Kimenő",
    "ima_export.tab_ready": "Küldhető",
    "ima_export.tab_blocked": "Javítandó",
    "ima_export.tab_stuck": "Elakadt",
    "ima_export.tab_sent": "Elküldve",
    "ima_export.group_line_no_ledger_number_invoice": "Tételsor kategória nélkül",
    "ima_export.group_count#2": "2 számla",
    "ima_export.group_count#1": "1 számla",
    "ima_export.fix_uncoded": "Javítás",
    "ima_export.group_invoices": "Számlák",
    "ima_export.blocker_line_wrong_side": "Tételsor kategóriája vagy ÁFA-kódja a másik irányhoz tartozik",
    "ima_export.group_line_wrong_side_help": "Nyisd meg a számlát, és a Tételek & ÁFA fülön válassz az irányhoz illő kategóriát vagy ÁFA-kódot. Ha a sor szándékosan ilyen, fogadd el a teendőt a számla Teendők elfogadása kártyáján.",
    "ima_export.send_button": "Feladás az IMA-ba (5)",
    "ima_export.new_partners": "1 szállítónak még nincs partnerkártyája az IMA-ban. Az AIFT a feladás előtt létrehozza.",
    "ima_export.select_all": "Minden küldhető számla kijelölése",
    "ima_export.col_invoice": "Számla",
    "ima_export.col_date": "Kelt",
    "ima_export.col_gross": "Bruttó",
    "ima_export.col_notes": "Megjegyzés",
    "ima_export.badge_new_partner": "Új partner az IMA-ban",
    "ima_export.confirm_title": "Feladás az IMA-ba",
    "ima_export.confirm_invoices": "Számlák",
    "ima_export.confirm_gross": "Bruttó összesen",
    "ima_export.confirm_dates": "Számlák kelte",
    "ima_export.confirm_new_partners": "Új partner az IMA-ban",
    "ima_export.confirm_warning": "Az AIFT nem tud számlát törölni vagy visszavonni az IMA-ból. A számlák az IMA-ban könyveletlenül várnak, ott ellenőrizd őket.",
    "ima_export.confirm_cancel": "Mégsem",
    "ima_export.confirm_send": "Feladás (5)",
    "ima_bank.page_subtitle": "A banki tételek az IMA várakozó bankimportjai közé kerülnek. Feldolgozni és könyvelni az IMA-ban kell őket.",
    "ima_bank.send_title": "Banki tételek",
    "ima_bank.tab_ready": "Küldhető",
    "ima_bank.tab_blocked": "Javítandó",
    "ima_bank.tab_sent": "Elküldve",
    "ima_bank.send_button": "Feladás az IMA-ba (2)",
    "ima_bank.unfinished_note": "2 tételhez az AIFT-ben még nincs számla vagy kategória. Ezek nincsenek kijelölve, kézzel kijelölheted őket.",
    "ima_bank.select_all": "Minden küldhető tétel kijelölése",
    "ima_bank.col_date": "Könyvelés napja",
    "ima_bank.col_partner": "Partner és közlemény",
    "ima_bank.col_hint": "AIFT megjegyzés",
    "ima_bank.col_amount": "Összeg",
    "ima_bank.hint_none": "nincs",
    "ima_export.select_one": "{number} kijelölése",
    "ima_export.lines_toggle": "{number} tételsorai",
    "ima_export.confirm_date_range": "<d>{from}</d> és <d>{to}</d> között",
    "ima_bank.select_one": "{name} kijelölése",
    "ima_bank.hint_labelled": "AIFT megjegyzés: {hint}",
  },
  de: {
    "nav.exports.ima": "IMA",
    "exports_hub.settings_link": "Einstellungen",
    "ima_export_tabs.invoices": "Rechnungen",
    "ima_export_tabs.bank": "Bank",
    "date_filter.basis_short_delivery": "Leistung",
    "date_filter.all_time": "Gesamter Zeitraum",
    "settings.ima.connection_title": "Verbindung",
    "settings.ima.state_connected": "Verbunden",
    "settings.ima.connected_since": "seit 2026-11-03",
    "settings.ima.api_key_label": "API-Schlüssel",
    "settings.ima.api_key_help": "Der API-Schlüssel, den Sie von IMA erhalten. Er ist nicht der Lizenzschlüssel, der im IMA-Programm eingetragen ist: Der IMA-Support schickt ihn auf Anfrage an die Kontaktperson der Lizenz. AIFT speichert ihn verschlüsselt und zeigt ihn nicht wieder an.",
    "settings.ima.api_key_placeholder_stored": "Ein Schlüssel ist gespeichert",
    "settings.ima.api_user_label": "IMA-Benutzername",
    "settings.ima.api_user_help": "Der Benutzer, in dessen Namen AIFT arbeitet. Empfohlen wird ein eigener Benutzer nur für dieses Unternehmen.",
    "settings.ima.company_code_label": "Firmencode",
    "settings.ima.company_code_help": "Der Code in der Zeile des Unternehmens im IMA-Menü Cégek.",
    "settings.ima.company_name_label": "Name des Unternehmens in IMA",
    "settings.ima.company_name_help": "Optional. Wird nur hier angezeigt, damit Sie sehen, mit welchem Unternehmen Sie verbunden sind.",
    "settings.ima.test_and_save": "Verbindung testen und speichern",
    "settings.ima.cancel": "Abbrechen",
    "settings.ima.readiness_title": "Bereitschaft",
    "settings.ima.readiness_description": "Eine Rechnung kann übergeben werden, wenn ihre Kategorie und ihr USt.-Code einen Code tragen, den das IMA des Unternehmens kennt.",
    "settings.ima.gla_title": "Sachkonten",
    "settings.ima.vat_title": "Steuerschlüssel",
    "settings.ima.readiness_ok": "In Ordnung",
    "settings.ima.readiness_missing": "2 fehlen",
    "settings.ima.readiness_gla": "40 / 42 Aufwandskategorien haben einen Code, der im IMA-Kontenplan des Unternehmens steht.",
    "settings.ima.readiness_vat": "6 / 6 verwendete Eingangs-USt.-Codes haben einen IMA-Steuerschlüssel.",
    "settings.ima.readiness_missing_categories": "Fehlende Kategorien",
    "settings.ima.readiness_income_title": "Ausgangsrechnungen",
    "settings.ima.readiness_partners_label": "Partner",
    "settings.ima.partners_read": "128 Lieferantenpartner eingelesen: 2026-12-14 09:12.",
    "settings.ima.readiness_partners_created": "Von AIFT angelegte Partnerkarten (2)",
    "ima_export.page_subtitle": "Fertige Rechnungen gehen an IMA: mit Partner, Sachkonto und IMA-Steuerschlüssel je Position und dem Rechnungsdokument. Geprüft und gebucht wird in IMA.",
    "ima_export.send_title": "Eingangsrechnungen",
    "ima_export.dir_label": "Richtung",
    "ima_export.dir_expense": "Eingang",
    "ima_export.dir_income": "Ausgang",
    "ima_export.tab_ready": "Übergabebereit",
    "ima_export.tab_blocked": "Zu korrigieren",
    "ima_export.tab_stuck": "Hängt",
    "ima_export.tab_sent": "Übergeben",
    "ima_export.group_line_no_ledger_number_invoice": "Position ohne Kategorie",
    "ima_export.group_count#2": "2 Rechnungen",
    "ima_export.group_count#1": "1 Rechnung",
    "ima_export.fix_uncoded": "Korrigieren",
    "ima_export.group_invoices": "Rechnungen",
    "ima_export.blocker_line_wrong_side": "Kategorie oder USt-Code einer Position gehört zur anderen Richtung",
    "ima_export.group_line_wrong_side_help": "Öffnen Sie die Rechnung und wählen Sie auf dem Reiter Positionen & USt. eine Kategorie oder einen USt-Code, der zur Richtung passt. Ist die Position absichtlich so, akzeptieren Sie die Aufgabe auf der Karte Aufgaben akzeptieren der Rechnung.",
    "ima_export.send_button": "An IMA übergeben (5)",
    "ima_export.new_partners": "1 Lieferant hat in IMA noch keine Partnerkarte. AIFT legt sie vor der Übergabe an.",
    "ima_export.select_all": "Alle übergebbaren Rechnungen auswählen",
    "ima_export.col_invoice": "Rechnung",
    "ima_export.col_date": "Datum",
    "ima_export.col_gross": "Brutto",
    "ima_export.col_notes": "Hinweis",
    "ima_export.badge_new_partner": "Neuer Partner in IMA",
    "ima_export.confirm_title": "An IMA übergeben",
    "ima_export.confirm_invoices": "Rechnungen",
    "ima_export.confirm_gross": "Brutto gesamt",
    "ima_export.confirm_dates": "Rechnungsdaten",
    "ima_export.confirm_new_partners": "Neue Partner in IMA",
    "ima_export.confirm_warning": "AIFT kann keine Rechnung aus IMA löschen oder zurückziehen. Die Rechnungen warten in IMA ungebucht. Prüfen Sie sie dort.",
    "ima_export.confirm_cancel": "Abbrechen",
    "ima_export.confirm_send": "Übergeben (5)",
    "ima_bank.page_subtitle": "Die Bankbuchungen gehen in die wartenden Bankimporte von IMA. Verarbeiten und buchen Sie sie in IMA.",
    "ima_bank.send_title": "Bankbuchungen",
    "ima_bank.tab_ready": "Übergabebereit",
    "ima_bank.tab_blocked": "Zu korrigieren",
    "ima_bank.tab_sent": "Übergeben",
    "ima_bank.send_button": "An IMA übergeben (2)",
    "ima_bank.unfinished_note": "2 Buchungen haben in AIFT noch keine Rechnung und keine Kategorie. Sie sind nicht ausgewählt. Sie können sie von Hand auswählen.",
    "ima_bank.select_all": "Alle übergabebereiten Buchungen auswählen",
    "ima_bank.col_date": "Buchungstag",
    "ima_bank.col_partner": "Partner und Verwendungszweck",
    "ima_bank.col_hint": "AIFT-Hinweis",
    "ima_bank.col_amount": "Betrag",
    "ima_bank.hint_none": "keiner",
    "ima_export.select_one": "{number} auswählen",
    "ima_export.lines_toggle": "Positionen von {number}",
    "ima_export.confirm_date_range": "<d>{from}</d> bis <d>{to}</d>",
    "ima_bank.select_one": "{name} auswählen",
    "ima_bank.hint_labelled": "AIFT-Hinweis: {hint}",
  },
} as const satisfies Record<Locale, Record<string, string>>

export type ImaUiKey = keyof (typeof imaUi)['en']

// ── Settings ▸ IMA ──────────────────────────────────────────────────────────

/** get_ima_connection, as the page shows it: the key itself is never read back. */
export const CONNECTION = { apiUser: 'aift.slatebridge', companyCode: '0042', companyName: 'Slatebridge Kft.' } as const

// ── Exports ▸ IMA, invoices ─────────────────────────────────────────────────

export type InvoiceRow = {
  number: string
  partner: string
  date: string
  gross: number
  currency: 'HUF' | 'EUR'
  /** IMA has no partner card for the supplier yet (badge_new_partner). */
  partnerNew?: boolean
}

/** Tab counts of the To fix figure: tabCounts() over the period's rows. */
export const TAB_COUNTS = { ready: 14, blocked: 3, stuck: 1, sent: 37 } as const

/**
 * The To fix tab, as blockerGroups() orders it (most invoices first, then by
 * key): a line with no category (fixed on the page) and a line on the other
 * side of its invoice (fixed on the invoice).
 */
export const BLOCKED = {
  uncoded: [
    { number: 'QM-2026/1184', partner: 'Quillmoor Kft.', date: '2026-11-18', gross: 254000, currency: 'HUF' },
    { number: 'RW-118/2026', partner: 'Reamwell Kft.', date: '2026-11-25', gross: 96520, currency: 'HUF' },
  ],
  wrongSide: [{ number: 'GM-2026-0457', partner: 'Gearmont Kft.', date: '2026-12-02', gross: 412750, currency: 'HUF' }],
} as const satisfies Record<string, readonly InvoiceRow[]>

/** Tab counts of the send dialog figure: the five ready rows below are the whole Ready tab. */
export const SEND_TAB_COUNTS = { ready: 5, blocked: 3, stuck: 1, sent: 37 } as const

/** The Ready tab behind the dialog. Every row is ticked, as on a fresh page. */
export const READY: readonly InvoiceRow[] = [
  { number: 'QM-2026/1207', partner: 'Quillmoor Kft.', date: '2026-12-01', gross: 317500, currency: 'HUF' },
  { number: 'RW-131/2026', partner: 'Reamwell Kft.', date: '2026-12-03', gross: 88900, currency: 'HUF' },
  { number: 'GM-2026-0471', partner: 'Gearmont Kft.', date: '2026-12-08', gross: 1143000, currency: 'HUF' },
  { number: 'HT-2026-00958', partner: 'Halvorn Trading Kft.', date: '2026-12-10', gross: 2480, currency: 'EUR', partnerNew: true },
  { number: 'QM-2026/1231', partner: 'Quillmoor Kft.', date: '2026-12-15', gross: 63500, currency: 'HUF' },
]

/** sendSummary() of the five rows: HUF first, then by code; first and last issue date; one new partner. */
export const SEND_SUMMARY = {
  count: 5,
  totals: [
    { currency: 'HUF', gross: 1612900 },
    { currency: 'EUR', gross: 2480 },
  ],
  from: '2026-12-01',
  to: '2026-12-15',
  newPartners: 1,
} as const

// ── Exports ▸ IMA ▸ Bank ────────────────────────────────────────────────────

export const BANK_TAB_COUNTS = { ready: 4, blocked: 2, sent: 41 } as const

export type BankRow = {
  date: string
  amount: number
  partner: string
  /** The bank's own text. */
  text: string
  /**
   * What AIFT knows, as get_ima_bank_rows words it: "számla <numbers>" for a
   * matched invoice, "<ledger number> <category name>" for a category. The
   * database writes it, so it reads the same in every language. null: nothing
   * yet, and the line is not ticked (defaultPicked).
   */
  hint: string | null
}

export const BANK_ACCOUNT = 'Slatebridge Bank HUF'

export const BANK_ROWS: readonly BankRow[] = [
  { date: '2026-12-02', amount: -254000, partner: 'Quillmoor Kft.', text: 'QM-2026/1184', hint: 'számla QM-2026/1184' },
  { date: '2026-12-03', amount: -4850, partner: 'Slatebridge Bank Zrt.', text: 'Számlavezetési díj 2026/11', hint: '5320 Bankköltség' },
  { date: '2026-12-05', amount: 381000, partner: 'Gearmont Kft.', text: 'GM 2026/12', hint: null },
  { date: '2026-12-11', amount: -18000, partner: 'Halvorn Trading Kft.', text: 'HT 12/11', hint: null },
]

// ── Alt texts ───────────────────────────────────────────────────────────────

export const imaAlt: Record<Locale, { settings: string; tabs: string; send: string; bank: string }> = {
  en: {
    settings:
      'Settings, IMA, on a connected workspace after Change details. Connection: the badge Connected since 2026-11-03, the empty API key field that says A key is stored, IMA user name aift.slatebridge, Company code 0042, Company name in IMA Slatebridge Kft., and the buttons Test and save connection and Cancel. Readiness, cut off after its first row: GL numbers, 2 missing, 40 of 42 expense categories have a Code IMA knows, with the folded list Missing categories.',
    tabs:
      'The IMA export page on its Invoices tab, with the period All time and the switch Purchase, Sales. Four tabs: Ready 14, To fix 3, Stuck 1, Sent 37. To fix is open and shows two cards. Line without a category, 2 invoices, with a Fix button and the two invoices listed. A line\'s category or VAT code belongs to the other direction, 1 invoice, listed under it.',
    send:
      'The Send to IMA dialog over the Ready tab with five ticked invoices. It states: Invoices 5, Gross total HUF 1,612,900.00 and 2,480.00 euros, Invoice dates 2026-12-01 to 2026-12-15, New partners in IMA 1. Below: AIFT cannot delete or withdraw an invoice from IMA. Buttons Cancel and Send (5).',
    bank:
      'The IMA export page on its Bank tab. Three tabs: Ready 4, To fix 2, Sent 41. The button Send to IMA (2) and the note that 2 lines have no invoice or category yet and are not ticked. A table of four bank lines with booking date, partner and remittance, AIFT note and amount. Two lines are ticked and carry the notes számla QM-2026/1184 and 5320 Bankköltség. Two lines are not ticked and their note says none.',
  },
  hu: {
    settings:
      'Beállítások, IMA, egy már összekapcsolt munkaterületen, az Adatok módosítása gomb után. Kapcsolat: a Kapcsolódva jelzés 2026-11-03 óta, az üres API-kulcs mező A kulcs el van mentve felirattal, IMA felhasználónév aift.slatebridge, Cégkód 0042, Cég neve az IMA-ban Slatebridge Kft., alatta a Kapcsolat tesztelése és mentése és a Mégsem gomb. A Felkészültség blokk az első sora után el van vágva: Főkönyvi számok, 2 hiányzik, 42 költségkategóriából 40 Kódja szerepel az IMA számlatükrében, alatta a becsukott Hiányzó kategóriák lista.',
    tabs:
      'Az IMA exportoldal Számlák füle, Teljes időszak, Bejövő és Kimenő kapcsolóval. Négy fül: Küldhető 14, Javítandó 3, Elakadt 1, Elküldve 37. A Javítandó fül van nyitva, két kártyával. Tételsor kategória nélkül, 2 számla, Javítás gombbal és a két számlával. Tételsor kategóriája vagy ÁFA-kódja a másik irányhoz tartozik, 1 számla, alatta a számla.',
    send:
      'A Feladás az IMA-ba ablak a Küldhető fül fölött, öt kijelölt számlával. Az ablak adatai: Számlák 5, Bruttó összesen 1 612 900,00 Ft és 2 480,00 euró, Számlák kelte 2026-12-01 és 2026-12-15 között, Új partner az IMA-ban 1. Alatta: az AIFT nem tud számlát törölni vagy visszavonni az IMA-ból. Gombok: Mégsem és Feladás (5).',
    bank:
      'Az IMA exportoldal Bank füle. Három fül: Küldhető 4, Javítandó 2, Elküldve 41. A Feladás az IMA-ba (2) gomb, alatta a megjegyzés, hogy 2 tételhez még nincs számla vagy kategória, ezért nincsenek kijelölve. Négy banki tétel táblázata: könyvelés napja, partner és közlemény, AIFT megjegyzés, összeg. Két tétel ki van jelölve, megjegyzésük számla QM-2026/1184 és 5320 Bankköltség. Két tétel nincs kijelölve, megjegyzésük: nincs.',
  },
  de: {
    settings:
      'Einstellungen, IMA, in einem bereits verbundenen Arbeitsbereich nach Daten ändern. Verbindung: die Anzeige Verbunden seit 2026-11-03, das leere Feld API-Schlüssel mit dem Hinweis Ein Schlüssel ist gespeichert, IMA-Benutzername aift.slatebridge, Firmencode 0042, Name des Unternehmens in IMA Slatebridge Kft., darunter die Schaltflächen Verbindung testen und speichern und Abbrechen. Der Block Bereitschaft ist nach seiner ersten Zeile abgeschnitten: Sachkonten, 2 fehlen, 40 von 42 Aufwandskategorien haben einen Code, den IMA kennt, darunter die eingeklappte Liste Fehlende Kategorien.',
    tabs:
      'Die IMA-Exportseite auf dem Reiter Rechnungen, mit Gesamter Zeitraum und dem Umschalter Eingang, Ausgang. Vier Reiter: Übergabebereit 14, Zu korrigieren 3, Hängt 1, Übergeben 37. Zu korrigieren ist geöffnet und zeigt zwei Karten. Position ohne Kategorie, 2 Rechnungen, mit der Schaltfläche Korrigieren und den beiden Rechnungen. Kategorie oder USt-Code einer Position gehört zur anderen Richtung, 1 Rechnung, darunter aufgeführt.',
    send:
      'Der Dialog An IMA übergeben über dem Reiter Übergabebereit mit fünf ausgewählten Rechnungen. Er nennt: Rechnungen 5, Brutto gesamt 1.612.900,00 HUF und 2.480,00 Euro, Rechnungsdaten 2026-12-01 bis 2026-12-15, Neue Partner in IMA 1. Darunter: AIFT kann eine Rechnung in IMA weder löschen noch zurückziehen. Schaltflächen Abbrechen und Übergeben (5).',
    bank:
      'Die IMA-Exportseite auf dem Reiter Bank. Drei Reiter: Übergabebereit 4, Zu korrigieren 2, Übergeben 41. Die Schaltfläche An IMA übergeben (2) und der Hinweis, dass 2 Buchungen noch keine Rechnung und keine Kategorie haben und nicht ausgewählt sind. Eine Tabelle mit vier Bankbuchungen: Buchungstag, Partner und Verwendungszweck, AIFT-Hinweis, Betrag. Zwei Buchungen sind ausgewählt und tragen die Hinweise számla QM-2026/1184 und 5320 Bankköltség. Zwei Buchungen sind nicht ausgewählt, ihr Hinweis lautet keiner.',
  },
}
