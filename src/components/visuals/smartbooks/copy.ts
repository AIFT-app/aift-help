// Strings for the four SMARTBooks figures. GENERATED from aift-web
// messages/<locale>.json (origin/main, 2027-01-01) by a throwaway script, so
// nothing here was retyped: `ui` holds the app's labels verbatim, keyed by
// message key (aift-ops/scripts/help-figure-copy-drift.py checks them), and
// `rendered` holds what the app prints for this fixture (ICU messages filled
// in, amounts and month names through the same Intl calls as aift-web
// src/lib/format.ts). The rendered strings were also compared with a throwaway
// aift-web page showing the real components with the same fixture.
// ⚠️ Amounts carry U+00A0 / U+202F from Intl: never retype them.
//
// The fixture is fictional. Workspace prefix HPK; companies Gearmont Kft. and
// Quillmoor Kft.; partners Halvorn Trading Kft., Slatebridge Kft., Quillmoor
// Software Kft., Tarnhollow Feed Ltd.; bank Slatebridge Bank Zrt.; the person
// Anna Kovács. All of them are names the help site already uses.
// The helper's title and description are the SMARTBooks helper skill's own
// (aift-ops customer-skills/smartbooks/SKILL.md), which the app shows in
// Hungarian in every language because they come from the database.
import type { Locale } from '@/lib/i18n'

/** Beállítások ▸ SMARTBooks: one running company (sales invoices on) and one stopped. */
export const COMPANIES = { running: 'Gearmont Kft.', stopped: 'Quillmoor Kft.' }

export const SKILL = {
  title: 'AIFT SMARTBooks segéd',
  description:
    'AIFT SMARTBooks segéd: a feladott számlák főkönyvi számát és áfakódját beírja a SMARTBooksba (Chrome), Új állapotban menti, és jelenti az AIFT-nek az AIFT csatolón át. Soha nem könyvel.',
  size: '57 kB',
}

export type RowStatus = 'ready' | 'blocked' | 'waiting' | 'filled' | 'posted'

/**
 * The Invoices card, November 2026, purchase invoices. `status` is what
 * view.ts rowStatus() answers for the row (the reference page ran the real
 * function on the same rows): sendable, no state = ready; a blocker =
 * blocked; state waiting = waiting; state new, not posted = filled; posted =
 * posted. Both blockers are in view.ts BLOCKER_KEYS and in the article's
 * "What stops an invoice" table. summaryCounts() of these rows: 2 ready,
 * 2 blocked, 1 waiting, 2 sent. The two ready rows are ticked, so the header
 * checkbox is ticked and the button says 2.
 */
export const ROWS: { number: string; partner: string; date: string; status: RowStatus; blocker?: 'line_no_vat_code' | 'no_huf_rate'; registration?: boolean }[] = [
  { number: 'HT-2026-1187', partner: 'Halvorn Trading Kft.', date: '2026-11-04', status: 'ready' },
  { number: 'SB/2026/0912', partner: 'Slatebridge Kft.', date: '2026-11-06', status: 'ready' },
  { number: 'QS-2026-0341', partner: 'Quillmoor Software Kft.', date: '2026-11-10', status: 'blocked', blocker: 'line_no_vat_code' },
  { number: 'TF-10482', partner: 'Tarnhollow Feed Ltd.', date: '2026-11-12', status: 'blocked', blocker: 'no_huf_rate' },
  { number: 'QS-2026-0355', partner: 'Quillmoor Software Kft.', date: '2026-11-17', status: 'waiting' },
  { number: 'HT-2026-1203', partner: 'Halvorn Trading Kft.', date: '2026-11-19', status: 'filled' },
  { number: 'SB/2026/0958', partner: 'Slatebridge Kft.', date: '2026-11-24', status: 'posted', registration: true },
]

/**
 * The Bank statements card right after Send: the month waits for the helper
 * (so Send is off and Withdraw shows), and the card says how the lines were
 * paired. 2,450,000.00 opening + 386,540.00 lines = 2,836,540.00 closing.
 */
export const BANK = { placeholder: '2026/11', stateTime: '2026-12-14 09:20' }

/** Previous sends, Invoices tab: four Send presses on two days. */
export const RUN_DAYS: { day: string; times: string[] }[] = [
  { day: '2026-12-14', times: ['09:20', '09:05'] },
  { day: '2026-12-07', times: ['16:41', '16:38'] },
]
export const PERSON: Record<Locale, string> = { en: 'Anna Kovács', hu: 'Kovács Anna', de: 'Anna Kovács' }

const HELP: Record<Locale, { settings: string; invoices: string; bank: string; history: string }> = {
  en: {
    settings:
      'The Settings, SMARTBooks page. Under Companies, Gearmont Kft. with a green Running badge, since 2026-11-03, a Stop button, the Send sales invoices too switch turned on and the SMARTBooks gets no invoices from NAV switch turned off. Below it Quillmoor Kft. with an amber Stopped badge, since 2026-12-02, and a Restart button. At the bottom the SMARTBooks helper section with the helper, its version 2026-12-30 and a Download button.',
    invoices:
      'The Invoices card of the SMARTBooks page for November 2026, purchase invoices. The summary line says 2 ready, 2 incomplete, 1 waiting for the helper, 2 already with SMARTBooks. The Send (2) and Refresh buttons. Seven invoices in the list: two ticked with a Ready badge, two Incomplete with the reasons Line without a SMARTBooks VAT code and No HUF exchange rate, one Waiting for the helper, one In SMARTBooks, not booked, and one Booked with its registration number.',
    bank:
      'The Bank statements card. Bank account HUF, Slatebridge Bank Zrt., month November 2026. Opening balance 2,450,000.00 from the closing balance sent for October, closing balance 2,836,540.00 from the bank balance of 2026-12-01, and an empty Statement number showing 2026/11. The check: sum of the lines HUF 386,540.00, and Matches the closing balance in green. The Send button is off, Download (xlsx) is on. Below: November 2026, Waiting for the helper, 2026-12-14 09:20, a Withdraw button, and the line 42 lines: 31 matched to an invoice, 8 to a ledger account, 2 paying several invoices, 1 without a match.',
    history:
      'The Previous sends page on the Invoices tab. Two days, two sends each, all by Anna Kovács. 2026-12-14 09:20, 12 purchase invoices: 9 in SMARTBooks, 2 waiting for the helper, 1 rejected. 09:05, 3 sales invoices: 3 waiting for the helper. 2026-12-07 16:41, 25 purchase invoices: 24 in SMARTBooks, 1 voided or deleted. 16:38, 4 purchase invoices: 3 in SMARTBooks, 1 unknown whether it went in.',
  },
  hu: {
    settings:
      'A Beállítások, SMARTBooks oldal. A Cégek alatt a Gearmont Kft. zöld Fut címkével, 2026-11-03 óta, Leállítás gombbal, a bekapcsolt Kimenő számlák feladása is kapcsolóval és a kikapcsolt A SMARTBooks nem kap számlát a NAV-tól kapcsolóval. Alatta a Quillmoor Kft. sárga Leállítva címkével, 2026-12-02 óta, Újraindítás gombbal. Az oldal alján a SMARTBooks segéd rész a segéddel, a 2026-12-30-as verzióval és a Letöltés gombbal.',
    invoices:
      'A SMARTBooks oldal Számlák kártyája 2026 novemberére, bejövő számlákkal. Az összesítő sor: 2 feladható, 2 hiányos, 1 vár a segédre, 2 már a SMARTBooksnál. A Feladás (2) és a Frissítés gomb. A listában hét számla: kettő kijelölve, Feladható címkével, kettő Hiányos a Tételsor SMARTBooks ÁFA-kód nélkül és a Nincs forint árfolyam okkal, egy Vár a segédre, egy Bekerült, könyvelésre vár, és egy Könyvelve az iktatószámával.',
    bank:
      'A Bankkivonatok kártya. Bankszámla: HUF, Slatebridge Bank Zrt., hónap: 2026. november. A nyitó egyenleg 2 450 000,00 az októberre feladott záró egyenlegből, a záró egyenleg 2 836 540,00 a bank 2026-12-01-i egyenlegéből, a Kivonat száma üres, halványan 2026/11 látszik benne. Az ellenőrzés: a tételek összege 386 540,00 Ft, és zölddel Egyezik a záró egyenleggel. A Feladás gomb nem nyomható, a Letöltés (xlsx) igen. Alatta: 2026. november, Vár a segédre, 2026-12-14 09:20, Visszavonás gomb, és a sor: 42 tétel: 31 számlához párosítva, 8 főkönyvi számra, 2 több számlát fizet, 1 párosítás nélkül.',
    history:
      'Az Előző feladások oldal a Számlák fülön. Két nap, napi két feladás, mindet Kovács Anna adta fel. 2026-12-14 09:20, 12 bejövő számla: 9 a SMARTBooksban, 2 vár a segédre, 1 elutasítva. 09:05, 3 kimenő számla: 3 vár a segédre. 2026-12-07 16:41, 25 bejövő számla: 24 a SMARTBooksban, 1 érvénytelenítve vagy törölve. 16:38, 4 bejövő számla: 3 a SMARTBooksban, 1 nem tudjuk, bekerült-e.',
  },
  de: {
    settings:
      'Die Seite Einstellungen, SMARTBooks. Unter Unternehmen die Gearmont Kft. mit grünem Abzeichen Läuft, seit 2026-11-03, der Schaltfläche Stoppen, dem eingeschalteten Schalter Auch Ausgangsrechnungen übergeben und dem ausgeschalteten Schalter SMARTBooks erhält keine Rechnungen von der NAV. Darunter die Quillmoor Kft. mit gelbem Abzeichen Gestoppt, seit 2026-12-02, und der Schaltfläche Neu starten. Unten der Abschnitt SMARTBooks-Assistent mit dem Assistenten, seiner Version 2026-12-30 und der Schaltfläche Herunterladen.',
    invoices:
      'Die Karte Rechnungen der SMARTBooks-Seite für November 2026, Eingangsrechnungen. Die Zusammenfassung: 2 übergabebereit, 2 unvollständig, 1 in der Warteschlange des Assistenten, 2 bereits bei SMARTBooks. Die Schaltflächen Übergeben (2) und Aktualisieren. Sieben Rechnungen in der Liste: zwei angehakt mit dem Abzeichen Übergabebereit, zwei Unvollständig mit den Gründen Position ohne SMARTBooks-Steuercode und Kein HUF-Wechselkurs, eine Wartet auf den Assistenten, eine In SMARTBooks, nicht gebucht, und eine Gebucht mit ihrer Registriernummer.',
    bank:
      'Die Karte Kontoauszüge. Bankkonto HUF, Slatebridge Bank Zrt., Monat November 2026. Anfangssaldo 2.450.000,00 aus dem für Oktober übergebenen Endsaldo, Endsaldo 2.836.540,00 aus dem Saldo der Bank am 2026-12-01, die Auszugsnummer ist leer und zeigt blass 2026/11. Die Prüfung: Summe der Buchungen 386.540,00 HUF und in Grün Stimmt mit dem Endsaldo überein. Die Schaltfläche Übergeben ist aus, Herunterladen (xlsx) ist an. Darunter: November 2026, Wartet auf den Assistenten, 2026-12-14 09:20, die Schaltfläche Zurückziehen und die Zeile 42 Buchungen: 31 einer Rechnung zugeordnet, 8 auf ein Sachkonto, 2 bezahlen mehrere Rechnungen, 1 ohne Zuordnung.',
    history:
      'Die Seite Frühere Übergaben im Reiter Rechnungen. Zwei Tage mit je zwei Übergaben, alle von Anna Kovács. 2026-12-14 09:20, 12 Eingangsrechnungen: 9 in SMARTBooks, 2 warten auf den Assistenten, 1 abgelehnt. 09:05, 3 Ausgangsrechnungen: 3 warten auf den Assistenten. 2026-12-07 16:41, 25 Eingangsrechnungen: 24 in SMARTBooks, 1 storniert oder gelöscht. 16:38, 4 Eingangsrechnungen: 3 in SMARTBooks, 1 unklar, ob angekommen.',
  },
}

export const UI_KEYS = [
  'nav.workspace.settings',
  'nav.exports.smartbooks',
  'settings.smartbooks.title',
  'settings.smartbooks.description',
  'settings.smartbooks.companies_title',
  'settings.smartbooks.companies_desc',
  'settings.smartbooks.state_running',
  'settings.smartbooks.state_stopped',
  'settings.smartbooks.since_running',
  'settings.smartbooks.since_stopped',
  'settings.smartbooks.stop',
  'settings.smartbooks.restart',
  'settings.smartbooks.creates_all_label',
  'settings.smartbooks.creates_all_hint',
  'settings.smartbooks.skill_title',
  'settings.smartbooks.skill_desc',
  'settings.ai_data.skills_version',
  'settings.ai_data.skills_download',
  'settings.ai_data.skills_help_link',
  'date_filter.basis_short_delivery',
  'smartbooks_export.customer_label',
  'smartbooks_export.customer_hint',
  'smartbooks_export.send_title',
  'smartbooks_export.history_link',
  'smartbooks_export.dir_expense',
  'smartbooks_export.dir_income',
  'smartbooks_export.summary',
  'smartbooks_export.send_button',
  'smartbooks_export.refresh',
  'smartbooks_export.last_refreshed',
  'smartbooks_export.col_invoice',
  'smartbooks_export.col_date',
  'smartbooks_export.col_gross',
  'smartbooks_export.col_status',
  'smartbooks_export.status_ready',
  'smartbooks_export.status_blocked',
  'smartbooks_export.status_waiting',
  'smartbooks_export.status_filled',
  'smartbooks_export.status_posted',
  'smartbooks_export.registration',
  'smartbooks_export.blocker_line_no_vat_code',
  'smartbooks_export.blocker_no_huf_rate',
  'smartbooks_export.vat_codes_hint',
  'smartbooks_export.bank_title',
  'smartbooks_export.bank_account',
  'smartbooks_export.bank_account_option',
  'smartbooks_export.bank_month',
  'smartbooks_export.bank_opening',
  'smartbooks_export.bank_closing',
  'smartbooks_export.bank_number',
  'smartbooks_export.bank_src_opening_previous',
  'smartbooks_export.bank_src_closing_bank',
  'smartbooks_export.bank_check_lines',
  'smartbooks_export.bank_check_expected',
  'smartbooks_export.bank_check_ok',
  'smartbooks_export.bank_handover',
  'smartbooks_export.bank_download',
  'smartbooks_export.bank_status_waiting',
  'smartbooks_export.bank_cancel',
  'smartbooks_export.bank_done',
  'smartbooks_export.bank_split_hint',
  'smartbooks_export.history_title',
  'smartbooks_export.history_tab_invoices',
  'smartbooks_export.history_tab_bank',
  'smartbooks_export.history_invoices_supplier',
  'smartbooks_export.history_invoices_customer',
  'smartbooks_export.history_count_in_smartbooks',
  'smartbooks_export.history_count_waiting',
  'smartbooks_export.history_count_rejected',
  'smartbooks_export.history_count_unknown',
  'smartbooks_export.history_count_gone',
] as const

export type UiKey = (typeof UI_KEYS)[number]
export type RunCount = 'in_smartbooks' | 'waiting' | 'rejected' | 'unknown' | 'gone'

type Copy = {
  ui: Record<UiKey, string>
  rendered: {
    sinceRunning: string
    sinceStopped: string
    skillVersion: string
    period: string
    summary: string
    sendButton: string
    lastRefreshed: string
    registration: string
    /** One per ROWS entry, as formatAmount prints it. */
    amounts: string[]
    accountOption: string
    months: string[]
    opening: string
    closing: string
    openingSource: string
    closingSource: string
    linesTotal: string
    expected: string
    bankDone: string
    bankSplitHint: string
    /** One per Send press, in RUN_DAYS order. */
    runs: { what: string; counts: [string, string][] }[]
  }
  help: { settings: string; invoices: string; bank: string; history: string }
}

const en: Copy = {
  ui: {
    'nav.workspace.settings': 'Settings',
    'nav.exports.smartbooks': 'SMARTBooks',
    'settings.smartbooks.title': 'SMARTBooks',
    'settings.smartbooks.description': 'The companies\' SMARTBooks sending and the SMARTBooks helper.',
    'settings.smartbooks.companies_title': 'Companies',
    'settings.smartbooks.companies_desc': 'A company connects to the SMARTBooks helper with its first send.',
    'settings.smartbooks.state_running': 'Running',
    'settings.smartbooks.state_stopped': 'Stopped',
    'settings.smartbooks.since_running': 'since {date}',
    'settings.smartbooks.since_stopped': 'since {date}',
    'settings.smartbooks.stop': 'Stop',
    'settings.smartbooks.restart': 'Restart',
    'settings.smartbooks.creates_all_label': 'SMARTBooks gets no invoices from NAV',
    'settings.smartbooks.creates_all_hint': 'When on, the helper records every invoice you send as a new invoice in SMARTBooks, including credit notes, modifying invoices and the sales invoices you send. It does not record again one that is already there. Turn it on only if this company\'s NAV connection is off in SMARTBooks.',
    'settings.smartbooks.skill_title': 'SMARTBooks helper',
    'settings.smartbooks.skill_desc': 'The helper in Claude that loads the sent invoices and bank months into SMARTBooks.',
    'settings.ai_data.skills_version': 'Version: {date}',
    'settings.ai_data.skills_download': 'Download',
    'settings.ai_data.skills_help_link': 'Installation steps in the help centre',
    'date_filter.basis_short_delivery': 'Fulfillment',
    'smartbooks_export.customer_label': 'Send sales invoices too',
    'smartbooks_export.customer_hint': 'When on, sales invoices can be sent as well, separately from purchase invoices.',
    'smartbooks_export.send_title': 'Invoices',
    'smartbooks_export.history_link': 'Previous sends',
    'smartbooks_export.dir_expense': 'Purchase',
    'smartbooks_export.dir_income': 'Sales',
    'smartbooks_export.summary': '{ready} ready, {blocked} incomplete, {waiting} waiting for the helper, {sent} already with SMARTBooks.',
    'smartbooks_export.send_button': 'Send ({count})',
    'smartbooks_export.refresh': 'Refresh',
    'smartbooks_export.last_refreshed': 'Last refreshed: {time}',
    'smartbooks_export.col_invoice': 'Invoice',
    'smartbooks_export.col_date': 'Issued',
    'smartbooks_export.col_gross': 'Gross',
    'smartbooks_export.col_status': 'Status',
    'smartbooks_export.status_ready': 'Ready',
    'smartbooks_export.status_blocked': 'Incomplete',
    'smartbooks_export.status_waiting': 'Waiting for the helper',
    'smartbooks_export.status_filled': 'In SMARTBooks, not booked',
    'smartbooks_export.status_posted': 'Booked',
    'smartbooks_export.registration': 'Registration no.: {number}',
    'smartbooks_export.blocker_line_no_vat_code': 'Line without a SMARTBooks VAT code',
    'smartbooks_export.blocker_no_huf_rate': 'No HUF exchange rate',
    'smartbooks_export.vat_codes_hint': 'Enter the SMARTBooks VAT code on Master data → VAT codes, in the Accounting code field, exactly as SMARTBooks shows it (for example 27%).',
    'smartbooks_export.bank_title': 'Bank statements',
    'smartbooks_export.bank_account': 'Bank account',
    'smartbooks_export.bank_account_option': '{currency} · {name}',
    'smartbooks_export.bank_month': 'Month',
    'smartbooks_export.bank_opening': 'Opening balance',
    'smartbooks_export.bank_closing': 'Closing balance',
    'smartbooks_export.bank_number': 'Statement number',
    'smartbooks_export.bank_src_opening_previous': 'The closing balance sent for {month}.',
    'smartbooks_export.bank_src_closing_bank': 'The bank\'s balance on {date}{count, plural, =0 {} one {, worked back over # later line} other {, worked back over # later lines}}.',
    'smartbooks_export.bank_check_lines': 'Sum of the lines',
    'smartbooks_export.bank_check_expected': 'Opening balance and the lines',
    'smartbooks_export.bank_check_ok': 'Matches the closing balance',
    'smartbooks_export.bank_handover': 'Send',
    'smartbooks_export.bank_download': 'Download (xlsx)',
    'smartbooks_export.bank_status_waiting': 'Waiting for the helper',
    'smartbooks_export.bank_cancel': 'Withdraw',
    'smartbooks_export.bank_done': '{lines} lines: {invoice} matched to an invoice, {ledger} to a ledger account, {split} paying several invoices, {open} without a match.',
    'smartbooks_export.bank_split_hint': 'Pair the {count} lines that pay several invoices by hand in SMARTBooks.',
    'smartbooks_export.history_title': 'Previous sends',
    'smartbooks_export.history_tab_invoices': 'Invoices',
    'smartbooks_export.history_tab_bank': 'Bank statements',
    'smartbooks_export.history_invoices_supplier': '{count, plural, one {# purchase invoice} other {# purchase invoices}}',
    'smartbooks_export.history_invoices_customer': '{count, plural, one {# sales invoice} other {# sales invoices}}',
    'smartbooks_export.history_count_in_smartbooks': '{count} in SMARTBooks',
    'smartbooks_export.history_count_waiting': '{count} waiting for the helper',
    'smartbooks_export.history_count_rejected': '{count} rejected',
    'smartbooks_export.history_count_unknown': '{count} unknown whether it went in',
    'smartbooks_export.history_count_gone': '{count} voided or deleted',
  },
  rendered: {
    sinceRunning: 'since 2026-11-03',
    sinceStopped: 'since 2026-12-02',
    skillVersion: 'Version: 2026-12-30',
    period: 'November 2026',
    summary: '2 ready, 2 incomplete, 1 waiting for the helper, 2 already with SMARTBooks.',
    sendButton: 'Send (2)',
    lastRefreshed: 'Last refreshed: 2026-12-14 09:12',
    registration: 'Registration no.: SZ-2026/00412',
    amounts: ['HUF 254,000.00', 'HUF 88,900.00', 'HUF 127,000.00', '€1,240.00', 'HUF 63,500.00', 'HUF 412,750.00', 'HUF 19,990.00'],
    accountOption: 'HUF · Slatebridge Bank Zrt.',
    months: ['November 2026', 'October 2026', 'September 2026'],
    opening: '2,450,000.00',
    closing: '2,836,540.00',
    openingSource: 'The closing balance sent for October 2026.',
    closingSource: 'The bank\'s balance on 2026-12-01, worked back over 3 later lines.',
    linesTotal: 'HUF 386,540.00',
    expected: 'HUF 2,836,540.00',
    bankDone: '42 lines: 31 matched to an invoice, 8 to a ledger account, 2 paying several invoices, 1 without a match.',
    bankSplitHint: 'Pair the 2 lines that pay several invoices by hand in SMARTBooks.',
    runs: [
      { what: '12 purchase invoices', counts: [['in_smartbooks', '9 in SMARTBooks'], ['waiting', '2 waiting for the helper'], ['rejected', '1 rejected']] },
      { what: '3 sales invoices', counts: [['waiting', '3 waiting for the helper']] },
      { what: '25 purchase invoices', counts: [['in_smartbooks', '24 in SMARTBooks'], ['gone', '1 voided or deleted']] },
      { what: '4 purchase invoices', counts: [['in_smartbooks', '3 in SMARTBooks'], ['unknown', '1 unknown whether it went in']] },
    ],
  },
  help: HELP.en,
}

const hu: Copy = {
  ui: {
    'nav.workspace.settings': 'Beállítások',
    'nav.exports.smartbooks': 'SMARTBooks',
    'settings.smartbooks.title': 'SMARTBooks',
    'settings.smartbooks.description': 'A cégek SMARTBooks feladása és a SMARTBooks segéd.',
    'settings.smartbooks.companies_title': 'Cégek',
    'settings.smartbooks.companies_desc': 'Egy cég az első Feladásakor kapcsolódik a SMARTBooks segédhez.',
    'settings.smartbooks.state_running': 'Fut',
    'settings.smartbooks.state_stopped': 'Leállítva',
    'settings.smartbooks.since_running': '{date} óta',
    'settings.smartbooks.since_stopped': '{date} óta',
    'settings.smartbooks.stop': 'Leállítás',
    'settings.smartbooks.restart': 'Újraindítás',
    'settings.smartbooks.creates_all_label': 'A SMARTBooks nem kap számlát a NAV-tól',
    'settings.smartbooks.creates_all_hint': 'Bekapcsolva a segéd minden feladott számlát új számlaként rögzít a SMARTBooksban, a sztornó és módosító számlákat és a feladott kimenő számlákat is. Amelyik már benn van, azt nem rögzíti újra. Csak akkor kapcsold be, ha ennél a cégnél a SMARTBooks NAV-kapcsolata ki van kapcsolva.',
    'settings.smartbooks.skill_title': 'SMARTBooks segéd',
    'settings.smartbooks.skill_desc': 'A Claude-ban futó segéd, amely a feladott számlákat és bankhónapokat betölti a SMARTBooksba.',
    'settings.ai_data.skills_version': 'Verzió: {date}',
    'settings.ai_data.skills_download': 'Letöltés',
    'settings.ai_data.skills_help_link': 'Telepítés lépései a súgóban',
    'date_filter.basis_short_delivery': 'Teljesítés',
    'smartbooks_export.customer_label': 'Kimenő számlák feladása is',
    'smartbooks_export.customer_hint': 'Bekapcsolva a kimenő számlák is feladhatók, a bejövőktől külön.',
    'smartbooks_export.send_title': 'Számlák',
    'smartbooks_export.history_link': 'Előző feladások',
    'smartbooks_export.dir_expense': 'Bejövő',
    'smartbooks_export.dir_income': 'Kimenő',
    'smartbooks_export.summary': '{ready} feladható, {blocked} hiányos, {waiting} vár a segédre, {sent} már a SMARTBooksnál.',
    'smartbooks_export.send_button': 'Feladás ({count})',
    'smartbooks_export.refresh': 'Frissítés',
    'smartbooks_export.last_refreshed': 'Utolsó frissítés: {time}',
    'smartbooks_export.col_invoice': 'Számla',
    'smartbooks_export.col_date': 'Kelt',
    'smartbooks_export.col_gross': 'Bruttó',
    'smartbooks_export.col_status': 'Állapot',
    'smartbooks_export.status_ready': 'Feladható',
    'smartbooks_export.status_blocked': 'Hiányos',
    'smartbooks_export.status_waiting': 'Vár a segédre',
    'smartbooks_export.status_filled': 'Bekerült, könyvelésre vár',
    'smartbooks_export.status_posted': 'Könyvelve',
    'smartbooks_export.registration': 'Iktatószám: {number}',
    'smartbooks_export.blocker_line_no_vat_code': 'Tételsor SMARTBooks ÁFA-kód nélkül',
    'smartbooks_export.blocker_no_huf_rate': 'Nincs forint árfolyam',
    'smartbooks_export.vat_codes_hint': 'A SMARTBooks ÁFA-kódot a Törzsadatok → ÁFA-kódok oldalon, a Könyvelési kód mezőben add meg, pontosan úgy, ahogy a SMARTBooksban szerepel (például 27%).',
    'smartbooks_export.bank_title': 'Bankkivonatok',
    'smartbooks_export.bank_account': 'Bankszámla',
    'smartbooks_export.bank_account_option': '{currency} · {name}',
    'smartbooks_export.bank_month': 'Hónap',
    'smartbooks_export.bank_opening': 'Nyitó egyenleg',
    'smartbooks_export.bank_closing': 'Záró egyenleg',
    'smartbooks_export.bank_number': 'Kivonat száma',
    'smartbooks_export.bank_src_opening_previous': 'A(z) {month} hónapra feladott záró egyenleg.',
    'smartbooks_export.bank_src_closing_bank': 'A bank egyenlege {date} napon{count, plural, =0 {} other {, # későbbi tétellel visszaszámolva}}.',
    'smartbooks_export.bank_check_lines': 'Tételek összege',
    'smartbooks_export.bank_check_expected': 'Nyitó egyenleg és a tételek',
    'smartbooks_export.bank_check_ok': 'Egyezik a záró egyenleggel',
    'smartbooks_export.bank_handover': 'Feladás',
    'smartbooks_export.bank_download': 'Letöltés (xlsx)',
    'smartbooks_export.bank_status_waiting': 'Vár a segédre',
    'smartbooks_export.bank_cancel': 'Visszavonás',
    'smartbooks_export.bank_done': '{lines} tétel: {invoice} számlához párosítva, {ledger} főkönyvi számra, {split} több számlát fizet, {open} párosítás nélkül.',
    'smartbooks_export.bank_split_hint': 'A több számlát fizető {count} tételt a SMARTBooksban kézzel párosítsd.',
    'smartbooks_export.history_title': 'Előző feladások',
    'smartbooks_export.history_tab_invoices': 'Számlák',
    'smartbooks_export.history_tab_bank': 'Bankkivonatok',
    'smartbooks_export.history_invoices_supplier': '{count, plural, other {# bejövő számla}}',
    'smartbooks_export.history_invoices_customer': '{count, plural, other {# kimenő számla}}',
    'smartbooks_export.history_count_in_smartbooks': '{count} a SMARTBooksban',
    'smartbooks_export.history_count_waiting': '{count} vár a segédre',
    'smartbooks_export.history_count_rejected': '{count} elutasítva',
    'smartbooks_export.history_count_unknown': '{count} nem tudjuk, bekerült-e',
    'smartbooks_export.history_count_gone': '{count} érvénytelenítve vagy törölve',
  },
  rendered: {
    sinceRunning: '2026-11-03 óta',
    sinceStopped: '2026-12-02 óta',
    skillVersion: 'Verzió: 2026-12-30',
    period: '2026. november',
    summary: '2 feladható, 2 hiányos, 1 vár a segédre, 2 már a SMARTBooksnál.',
    sendButton: 'Feladás (2)',
    lastRefreshed: 'Utolsó frissítés: 2026-12-14 09:12',
    registration: 'Iktatószám: SZ-2026/00412',
    amounts: ['254 000,00 Ft', '88 900,00 Ft', '127 000,00 Ft', '1 240,00 EUR', '63 500,00 Ft', '412 750,00 Ft', '19 990,00 Ft'],
    accountOption: 'HUF · Slatebridge Bank Zrt.',
    months: ['2026. november', '2026. október', '2026. szeptember'],
    opening: '2 450 000,00',
    closing: '2 836 540,00',
    openingSource: 'A(z) 2026. október hónapra feladott záró egyenleg.',
    closingSource: 'A bank egyenlege 2026-12-01 napon, 3 későbbi tétellel visszaszámolva.',
    linesTotal: '386 540,00 Ft',
    expected: '2 836 540,00 Ft',
    bankDone: '42 tétel: 31 számlához párosítva, 8 főkönyvi számra, 2 több számlát fizet, 1 párosítás nélkül.',
    bankSplitHint: 'A több számlát fizető 2 tételt a SMARTBooksban kézzel párosítsd.',
    runs: [
      { what: '12 bejövő számla', counts: [['in_smartbooks', '9 a SMARTBooksban'], ['waiting', '2 vár a segédre'], ['rejected', '1 elutasítva']] },
      { what: '3 kimenő számla', counts: [['waiting', '3 vár a segédre']] },
      { what: '25 bejövő számla', counts: [['in_smartbooks', '24 a SMARTBooksban'], ['gone', '1 érvénytelenítve vagy törölve']] },
      { what: '4 bejövő számla', counts: [['in_smartbooks', '3 a SMARTBooksban'], ['unknown', '1 nem tudjuk, bekerült-e']] },
    ],
  },
  help: HELP.hu,
}

const de: Copy = {
  ui: {
    'nav.workspace.settings': 'Einstellungen',
    'nav.exports.smartbooks': 'SMARTBooks',
    'settings.smartbooks.title': 'SMARTBooks',
    'settings.smartbooks.description': 'Die SMARTBooks-Übergabe der Unternehmen und der SMARTBooks-Assistent.',
    'settings.smartbooks.companies_title': 'Unternehmen',
    'settings.smartbooks.companies_desc': 'Ein Unternehmen verbindet sich mit der ersten Übergabe mit dem SMARTBooks-Assistenten.',
    'settings.smartbooks.state_running': 'Läuft',
    'settings.smartbooks.state_stopped': 'Gestoppt',
    'settings.smartbooks.since_running': 'seit {date}',
    'settings.smartbooks.since_stopped': 'seit {date}',
    'settings.smartbooks.stop': 'Stoppen',
    'settings.smartbooks.restart': 'Neu starten',
    'settings.smartbooks.creates_all_label': 'SMARTBooks erhält keine Rechnungen von der NAV',
    'settings.smartbooks.creates_all_hint': 'Eingeschaltet erfasst der Assistent jede übergebene Rechnung als neue Rechnung in SMARTBooks, auch Storno- und Änderungsrechnungen und die übergebenen Ausgangsrechnungen. Eine Rechnung, die schon dort ist, erfasst er nicht noch einmal. Schalte es nur ein, wenn die NAV-Verbindung dieses Unternehmens in SMARTBooks aus ist.',
    'settings.smartbooks.skill_title': 'SMARTBooks-Assistent',
    'settings.smartbooks.skill_desc': 'Der Assistent in Claude, der übergebene Rechnungen und Bankmonate in SMARTBooks lädt.',
    'settings.ai_data.skills_version': 'Version: {date}',
    'settings.ai_data.skills_download': 'Herunterladen',
    'settings.ai_data.skills_help_link': 'Installationsschritte im Hilfe-Center',
    'date_filter.basis_short_delivery': 'Leistung',
    'smartbooks_export.customer_label': 'Auch Ausgangsrechnungen übergeben',
    'smartbooks_export.customer_hint': 'Eingeschaltet können auch Ausgangsrechnungen übergeben werden, getrennt von den Eingangsrechnungen.',
    'smartbooks_export.send_title': 'Rechnungen',
    'smartbooks_export.history_link': 'Frühere Übergaben',
    'smartbooks_export.dir_expense': 'Eingang',
    'smartbooks_export.dir_income': 'Ausgang',
    'smartbooks_export.summary': '{ready} übergabebereit, {blocked} unvollständig, {waiting} in der Warteschlange des Assistenten, {sent} bereits bei SMARTBooks.',
    'smartbooks_export.send_button': 'Übergeben ({count})',
    'smartbooks_export.refresh': 'Aktualisieren',
    'smartbooks_export.last_refreshed': 'Zuletzt aktualisiert: {time}',
    'smartbooks_export.col_invoice': 'Rechnung',
    'smartbooks_export.col_date': 'Datum',
    'smartbooks_export.col_gross': 'Brutto',
    'smartbooks_export.col_status': 'Status',
    'smartbooks_export.status_ready': 'Übergabebereit',
    'smartbooks_export.status_blocked': 'Unvollständig',
    'smartbooks_export.status_waiting': 'Wartet auf den Assistenten',
    'smartbooks_export.status_filled': 'In SMARTBooks, nicht gebucht',
    'smartbooks_export.status_posted': 'Gebucht',
    'smartbooks_export.registration': 'Registriernummer: {number}',
    'smartbooks_export.blocker_line_no_vat_code': 'Position ohne SMARTBooks-Steuercode',
    'smartbooks_export.blocker_no_huf_rate': 'Kein HUF-Wechselkurs',
    'smartbooks_export.vat_codes_hint': 'Tragen Sie den SMARTBooks-Steuercode unter Stammdaten → USt.-Codes im Feld Buchhaltungscode ein, genau wie in SMARTBooks (zum Beispiel 27%).',
    'smartbooks_export.bank_title': 'Kontoauszüge',
    'smartbooks_export.bank_account': 'Bankkonto',
    'smartbooks_export.bank_account_option': '{currency} · {name}',
    'smartbooks_export.bank_month': 'Monat',
    'smartbooks_export.bank_opening': 'Anfangssaldo',
    'smartbooks_export.bank_closing': 'Endsaldo',
    'smartbooks_export.bank_number': 'Auszugsnummer',
    'smartbooks_export.bank_src_opening_previous': 'Der für {month} übergebene Endsaldo.',
    'smartbooks_export.bank_src_closing_bank': 'Der Saldo der Bank am {date}{count, plural, =0 {} one {, um # spätere Buchung zurückgerechnet} other {, um # spätere Buchungen zurückgerechnet}}.',
    'smartbooks_export.bank_check_lines': 'Summe der Buchungen',
    'smartbooks_export.bank_check_expected': 'Anfangssaldo und Buchungen',
    'smartbooks_export.bank_check_ok': 'Stimmt mit dem Endsaldo überein',
    'smartbooks_export.bank_handover': 'Übergeben',
    'smartbooks_export.bank_download': 'Herunterladen (xlsx)',
    'smartbooks_export.bank_status_waiting': 'Wartet auf den Assistenten',
    'smartbooks_export.bank_cancel': 'Zurückziehen',
    'smartbooks_export.bank_done': '{lines} Buchungen: {invoice} einer Rechnung zugeordnet, {ledger} auf ein Sachkonto, {split} bezahlen mehrere Rechnungen, {open} ohne Zuordnung.',
    'smartbooks_export.bank_split_hint': 'Ordnen Sie die {count} Buchungen, die mehrere Rechnungen bezahlen, in SMARTBooks von Hand zu.',
    'smartbooks_export.history_title': 'Frühere Übergaben',
    'smartbooks_export.history_tab_invoices': 'Rechnungen',
    'smartbooks_export.history_tab_bank': 'Kontoauszüge',
    'smartbooks_export.history_invoices_supplier': '{count, plural, one {# Eingangsrechnung} other {# Eingangsrechnungen}}',
    'smartbooks_export.history_invoices_customer': '{count, plural, one {# Ausgangsrechnung} other {# Ausgangsrechnungen}}',
    'smartbooks_export.history_count_in_smartbooks': '{count} in SMARTBooks',
    'smartbooks_export.history_count_waiting': '{count} warten auf den Assistenten',
    'smartbooks_export.history_count_rejected': '{count} abgelehnt',
    'smartbooks_export.history_count_unknown': '{count} unklar, ob angekommen',
    'smartbooks_export.history_count_gone': '{count} storniert oder gelöscht',
  },
  rendered: {
    sinceRunning: 'seit 2026-11-03',
    sinceStopped: 'seit 2026-12-02',
    skillVersion: 'Version: 2026-12-30',
    period: 'November 2026',
    summary: '2 übergabebereit, 2 unvollständig, 1 in der Warteschlange des Assistenten, 2 bereits bei SMARTBooks.',
    sendButton: 'Übergeben (2)',
    lastRefreshed: 'Zuletzt aktualisiert: 2026-12-14 09:12',
    registration: 'Registriernummer: SZ-2026/00412',
    amounts: ['254.000,00 HUF', '88.900,00 HUF', '127.000,00 HUF', '1.240,00 €', '63.500,00 HUF', '412.750,00 HUF', '19.990,00 HUF'],
    accountOption: 'HUF · Slatebridge Bank Zrt.',
    months: ['November 2026', 'Oktober 2026', 'September 2026'],
    opening: '2.450.000,00',
    closing: '2.836.540,00',
    openingSource: 'Der für Oktober 2026 übergebene Endsaldo.',
    closingSource: 'Der Saldo der Bank am 2026-12-01, um 3 spätere Buchungen zurückgerechnet.',
    linesTotal: '386.540,00 HUF',
    expected: '2.836.540,00 HUF',
    bankDone: '42 Buchungen: 31 einer Rechnung zugeordnet, 8 auf ein Sachkonto, 2 bezahlen mehrere Rechnungen, 1 ohne Zuordnung.',
    bankSplitHint: 'Ordnen Sie die 2 Buchungen, die mehrere Rechnungen bezahlen, in SMARTBooks von Hand zu.',
    runs: [
      { what: '12 Eingangsrechnungen', counts: [['in_smartbooks', '9 in SMARTBooks'], ['waiting', '2 warten auf den Assistenten'], ['rejected', '1 abgelehnt']] },
      { what: '3 Ausgangsrechnungen', counts: [['waiting', '3 warten auf den Assistenten']] },
      { what: '25 Eingangsrechnungen', counts: [['in_smartbooks', '24 in SMARTBooks'], ['gone', '1 storniert oder gelöscht']] },
      { what: '4 Eingangsrechnungen', counts: [['in_smartbooks', '3 in SMARTBooks'], ['unknown', '1 unklar, ob angekommen']] },
    ],
  },
  help: HELP.de,
}

export const smartbooksCopy: Record<Locale, Copy> = { en, hu, de }
