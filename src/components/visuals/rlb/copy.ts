// Labels for the two RLB figures, keyed by aift-web message key, verbatim from
// aift-web messages/<locale>.json (origin/main, 2027-01-01). GENERATED from the
// message files; patch a drifted string from the file, never by hand
// (aift-ops/scripts/help-figure-copy-drift.py checks the `ui` blocks).
//
// `rendered` holds what the app prints for the fixture where the message is an
// ICU plural: rlb_export.bank_trigger_summary (2 accounts, 2 GL numbers),
// ledger_explorer.export_readiness_fix (4) and rlb_export.return_lines.notice (1),
// read off the real components on a throwaway aift-web page.
import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'settings.rlb.bank_rows_title',
  'settings.rlb.partner_name_label',
  'settings.rlb.partner_name_help',
  'settings.rlb.accounts_title',
  'settings.rlb.accounts_desc',
  'settings.rlb.group_partners',
  'settings.rlb.group_money',
  'settings.rlb.group_vat',
  'settings.rlb.group_fx',
  'settings.rlb.save',
  'rlb_export.gl_customer',
  'rlb_export.gl_supplier',
  'rlb_export.gl_bank_default',
  'rlb_export.gl_cash',
  'rlb_export.gl_sales_vat',
  'rlb_export.gl_purchase_vat',
  'rlb_export.gl_reverse_charge',
  'rlb_export.gl_fx_loss',
  'rlb_export.gl_fx_gain',
  'nav.exports.rlb',
  'rlb_export.page_subtitle',
  'exports_hub.settings_link',
  'rlb_export.export_button',
  'rlb_export.export_mode_label',
  'rlb_export.export_mode_mixed',
  'rlb_export.export_mode_bank_only',
  'rlb_export.export_mode_invoice_only',
  'rlb_export.import_order_notice',
  'ledger_explorer.review_and_fix',
  'rlb_export.return_lines.notice_open',
] as const

export type UiKey = (typeof UI_KEYS)[number]

type Copy = {
  ui: Record<UiKey, string>
  rendered: { bankTrigger: string; readinessFix: string; returnLineNotice: string }
  alt: { settings: string; exportPage: string }
}

/**
 * The counter accounts the app seeds (RlbGlAccountsForm defaults and the
 * get_rlb_gl_accounts seed): the numbers the article lists.
 */
export const GL_VALUES = {
  customer_account: '311',
  supplier_account: '4541',
  cash_account: '3811',
  sales_vat_account: '467',
  purchase_vat_account: '466',
  reverse_charge_account: '369',
  fx_loss_account: '8762',
  fx_gain_account: '9762',
} as const

const en: Copy = {
  ui: {
    'settings.rlb.bank_rows_title': "Bank rows",
    'settings.rlb.partner_name_label': "Partner name on “No invoice needed” bank rows",
    'settings.rlb.partner_name_help': "On: the RLB file carries the partner name on these rows too, and RLB can add it as a new partner. Off: the name is empty. Rows booked on a customer or supplier account (31, 45) always keep the name.",
    'settings.rlb.accounts_title': "GL accounts",
    'settings.rlb.accounts_desc': "The counter accounts of the RLB file. The income and expense account comes from the category's Code.",
    'settings.rlb.group_partners': "Partners",
    'settings.rlb.group_money': "Bank and cash",
    'settings.rlb.group_vat': "VAT",
    'settings.rlb.group_fx': "Exchange differences",
    'settings.rlb.save': "Save",
    'rlb_export.gl_customer': "Customer (receivable)",
    'rlb_export.gl_supplier': "Supplier (payable)",
    'rlb_export.gl_bank_default': "Bank account (default)",
    'rlb_export.gl_cash': "Cash",
    'rlb_export.gl_sales_vat': "Sales VAT (output)",
    'rlb_export.gl_purchase_vat': "Purchase VAT (input)",
    'rlb_export.gl_reverse_charge': "Reverse-charge clearing account",
    'rlb_export.gl_fx_loss': "Exchange loss",
    'rlb_export.gl_fx_gain': "Exchange gain",
    'nav.exports.rlb': "RLB",
    'rlb_export.page_subtitle': "Export invoices and bank settlements for the office to book in RLB.",
    'exports_hub.settings_link': "Settings",
    'rlb_export.export_button': "Export",
    'rlb_export.export_mode_label': "Export",
    'rlb_export.export_mode_mixed': "Mixed (bank + invoices)",
    'rlb_export.export_mode_bank_only': "Bank only",
    'rlb_export.export_mode_invoice_only': "Invoice only",
    'rlb_export.import_order_notice': "Load two files into RLB, for the same period: first the <b>{invoices}</b> file, then, once RLB has booked the invoices, the <b>{bank}</b> file. If you load the mixed file twice, RLB can book the invoices of new partners twice.",
    'ledger_explorer.review_and_fix': "Review & fix",
    'rlb_export.return_lines.notice_open': "View",
  },
  rendered: {"bankTrigger":"2 accounts · 2 GL numbers","readinessFix":"4 items to fix before export","returnLineNotice":"1 VAT code has a wrong return line"},
  alt: {"settings":"The Bank rows and GL accounts parts of the RLB settings page: the partner name switch, switched on, and nine GL account fields in four groups, each part with its own Save button. Six numbered markers.","exportPage":"The top of the RLB export page with the Export menu open: Mixed (bank + invoices), Bank only and Invoice only. Below it the notice about the order of the two files and the amber line with four items to fix. Six numbered markers."},
}

const hu: Copy = {
  ui: {
    'settings.rlb.bank_rows_title': "Banki sorok",
    'settings.rlb.partner_name_label': "Partnernév a „Nem kell számla” banki sorokon",
    'settings.rlb.partner_name_help': "Bekapcsolva az RLB-fájlban ezeknél is szerepel a partner neve, és az RLB új partnerként veheti fel. Kikapcsolva a név üres. A vevő- és szállítószámlára (31, 45) könyvelt sorokon a név mindig megmarad.",
    'settings.rlb.accounts_title': "Főkönyvi számok",
    'settings.rlb.accounts_desc': "Az RLB-fájl ellenszámlái. A bevétel és a ráfordítás száma a kategória Kódjából jön.",
    'settings.rlb.group_partners': "Partnerek",
    'settings.rlb.group_money': "Pénzeszközök",
    'settings.rlb.group_vat': "Áfa",
    'settings.rlb.group_fx': "Árfolyam-különbözet",
    'settings.rlb.save': "Mentés",
    'rlb_export.gl_customer': "Vevő (követelés)",
    'rlb_export.gl_supplier': "Szállító (kötelezettség)",
    'rlb_export.gl_bank_default': "Bankszámla (alapértelmezett)",
    'rlb_export.gl_cash': "Pénztár",
    'rlb_export.gl_sales_vat': "Fizetendő áfa",
    'rlb_export.gl_purchase_vat': "Előzetes áfa",
    'rlb_export.gl_reverse_charge': "Fordított áfa technikai számla",
    'rlb_export.gl_fx_loss': "Árfolyamveszteség",
    'rlb_export.gl_fx_gain': "Árfolyamnyereség",
    'nav.exports.rlb': "RLB",
    'rlb_export.page_subtitle': "Exportáld a számlákat és a banki kiegyenlítéseket, hogy az iroda lekönyvelje őket az RLB-ben.",
    'exports_hub.settings_link': "Beállítások",
    'rlb_export.export_button': "Exportálás",
    'rlb_export.export_mode_label': "Exportálás",
    'rlb_export.export_mode_mixed': "Vegyes (bank + számlák)",
    'rlb_export.export_mode_bank_only': "Csak bank",
    'rlb_export.export_mode_invoice_only': "Csak számlák",
    'rlb_export.import_order_notice': "Az RLB-be két fájlt tölts be, ugyanarra az időszakra: előbb a <b>{invoices}</b> fájlt, és ha az RLB lekönyvelte a számlákat, utána a <b>{bank}</b> fájlt. Ha a vegyes fájlt kétszer töltöd be, az RLB az új partnerek számláit kétszer könyvelheti le.",
    'ledger_explorer.review_and_fix': "Áttekintés és javítás",
    'rlb_export.return_lines.notice_open': "Megnézem",
  },
  rendered: {"bankTrigger":"2 számla · 2 főkönyvi szám","readinessFix":"4 javítandó tétel az exportálás előtt","returnLineNotice":"1 ÁFA-kódnál nem jó a bevallási sor"},
  alt: {"settings":"Az RLB beállítások oldal Banki sorok és Főkönyvi számok része: a partnernév kapcsolója bekapcsolva, és kilenc főkönyvi szám négy csoportban, mindkét rész saját Mentés gombbal. Hat számozott jelölő.","exportPage":"Az RLB export oldal teteje a megnyitott Exportálás menüvel: Vegyes (bank + számlák), Csak bank és Csak számlák. Alatta a két fájl sorrendjéről szóló jelzés és a sárga sor négy javítandó tétellel. Hat számozott jelölő."},
}

const de: Copy = {
  ui: {
    'settings.rlb.bank_rows_title': "Bankzeilen",
    'settings.rlb.partner_name_label': "Partnername bei Bankzeilen „Keine Rechnung nötig“",
    'settings.rlb.partner_name_help': "Ein: Die RLB-Datei enthält auch bei diesen Zeilen den Partnernamen, und RLB kann ihn als neuen Partner anlegen. Aus: Der Name bleibt leer. Zeilen auf einem Kunden- oder Lieferantenkonto (31, 45) behalten den Namen immer.",
    'settings.rlb.accounts_title': "Sachkonten",
    'settings.rlb.accounts_desc': "Die Gegenkonten der RLB-Datei. Das Ertrags- und Aufwandskonto stammt aus dem Code der Kategorie.",
    'settings.rlb.group_partners': "Partner",
    'settings.rlb.group_money': "Bank und Kasse",
    'settings.rlb.group_vat': "USt.",
    'settings.rlb.group_fx': "Kursdifferenzen",
    'settings.rlb.save': "Speichern",
    'rlb_export.gl_customer': "Kunde (Forderung)",
    'rlb_export.gl_supplier': "Lieferant (Verbindlichkeit)",
    'rlb_export.gl_bank_default': "Bankkonto (Standard)",
    'rlb_export.gl_cash': "Kasse",
    'rlb_export.gl_sales_vat': "USt. (Ausgang)",
    'rlb_export.gl_purchase_vat': "Vorsteuer (Eingang)",
    'rlb_export.gl_reverse_charge': "Verrechnungskonto Reverse Charge",
    'rlb_export.gl_fx_loss': "Kursverlust",
    'rlb_export.gl_fx_gain': "Kursgewinn",
    'nav.exports.rlb': "RLB",
    'rlb_export.page_subtitle': "Exportieren Sie Rechnungen und Bankausgleiche, damit das Büro sie in RLB bucht.",
    'exports_hub.settings_link': "Einstellungen",
    'rlb_export.export_button': "Exportieren",
    'rlb_export.export_mode_label': "Exportieren",
    'rlb_export.export_mode_mixed': "Gemischt (Bank + Rechnungen)",
    'rlb_export.export_mode_bank_only': "Nur Bank",
    'rlb_export.export_mode_invoice_only': "Nur Rechnungen",
    'rlb_export.import_order_notice': "Laden Sie zwei Dateien für denselben Zeitraum in RLB: zuerst die Datei <b>{invoices}</b> und, sobald RLB die Rechnungen gebucht hat, die Datei <b>{bank}</b>. Wenn Sie die gemischte Datei zweimal laden, kann RLB die Rechnungen neuer Partner doppelt buchen.",
    'ledger_explorer.review_and_fix': "Prüfen & beheben",
    'rlb_export.return_lines.notice_open': "Ansehen",
  },
  rendered: {"bankTrigger":"2 Konten · 2 Sachkonten","readinessFix":"4 Einträge vor dem Export zu beheben","returnLineNotice":"1 USt-Code hat eine falsche Erklärungszeile"},
  alt: {"settings":"Die Teile Bankzeilen und Sachkonten der RLB-Einstellungen: der Schalter für den Partnernamen, eingeschaltet, und neun Sachkontofelder in vier Gruppen, jeder Teil mit eigener Schaltfläche Speichern. Sechs nummerierte Markierungen.","exportPage":"Der obere Teil der RLB-Exportseite mit geöffnetem Menü Exportieren: Gemischt (Bank + Rechnungen), Nur Bank und Nur Rechnungen. Darunter der Hinweis zur Reihenfolge der beiden Dateien und die gelbe Zeile mit vier zu behebenden Einträgen. Sechs nummerierte Markierungen."},
}

export const rlbCopy: Record<Locale, Copy> = { en, hu, de }
