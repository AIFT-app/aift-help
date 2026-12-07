// Text for the VAT code composition diagram (vat-master-data).
//
//   ui       The app's own labels, copied VERBATIM from aift-web
//            (origin/main, 2026-12-07) messages/<locale>.json, keyed by
//            message key: the VAT master-data tabs (nav.master_data.*), the
//            VAT codes table's column headers (master_data.vat_codes.table.*)
//            and the expense direction (master_data.vat_common.*).
//   values   Example element values. The four seeded ones are the names a new
//            workspace ships with (aift-web messages/<locale>.json `defaults.*`,
//            keys DOMESTIC, SERVICE, HU_27, NORMAL); the two codes and the
//            date are made up.
//   help     Words that belong to the article: alt text and small print.
//            Hungarian magázó, German Sie.
//
// Resolution rule drawn here: aift-db public.resolve_vat_code (latest body in
// 20260921174033): a code matches when all five elements match AND the line's
// VAT date falls in the code's validity period.

import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'nav.master_data.partner_vat_groups',
  'nav.master_data.product_service_vat_groups',
  'nav.master_data.vat_rates',
  'nav.master_data.calculation_methods',
  'nav.master_data.vat_codes',
  'master_data.vat_codes.table.partner_group',
  'master_data.vat_codes.table.product_group',
  'master_data.vat_codes.table.rate',
  'master_data.vat_codes.table.direction',
  'master_data.vat_codes.table.method',
  'master_data.vat_codes.table.effective',
  'master_data.vat_codes.table.aift_code',
  'master_data.vat_codes.table.accounting_code',
  'master_data.vat_common.direction_expense',
] as const

export type UiKey = (typeof UI_KEYS)[number]

type Copy = {
  ui: Record<UiKey, string>
  values: { partner: string; product: string; rate: string; method: string; aiftCode: string; accountingCode: string }
  help: {
    alt: string
    tab: string
    fromInvoice: string
    resolvesTo: string
    vatDate: string
    effectiveFrom: string
    within: string
  }
}

const en: Copy = {
  ui: {
    'nav.master_data.partner_vat_groups': 'Partner VAT Groups',
    'nav.master_data.product_service_vat_groups': 'Product / Service VAT Groups',
    'nav.master_data.vat_rates': 'VAT Rates',
    'nav.master_data.calculation_methods': 'Calculation Methods',
    'nav.master_data.vat_codes': 'VAT Codes',
    'master_data.vat_codes.table.partner_group': 'Partner group',
    'master_data.vat_codes.table.product_group': 'Product / Service',
    'master_data.vat_codes.table.rate': 'Rate',
    'master_data.vat_codes.table.direction': 'Direction',
    'master_data.vat_codes.table.method': 'Method',
    'master_data.vat_codes.table.effective': 'Effective',
    'master_data.vat_codes.table.aift_code': 'AIFT code',
    'master_data.vat_codes.table.accounting_code': 'Accounting code',
    'master_data.vat_common.direction_expense': 'Expense / Purchase',
  },
  values: { partner: 'Domestic', product: 'Services', rate: 'Hungary 27%', method: 'Normal', aiftCode: 'B27-SZ', accountingCode: '466' },
  help: {
    alt: 'Diagram: five elements of an invoice line, Partner group (Domestic, from the Partner VAT Groups tab), Product / Service (Services, from the Product / Service VAT Groups tab), Rate (Hungary 27%, from the VAT Rates tab), Direction (Expense / Purchase, taken from the invoice, no tab) and Method (Normal, from the Calculation Methods tab), all point to one row of the VAT Codes tab that has the same five values. The row is used because the invoice VAT date, 2026-11-14, falls in its validity period, which starts on 2026-01-01. Its AIFT code is B27-SZ and its accounting code 466.',
    tab: 'Tab:',
    fromInvoice: 'From the invoice, no tab',
    resolvesTo: 'All five match one row on the VAT Codes tab',
    vatDate: 'VAT date of the invoice',
    effectiveFrom: 'from',
    within: "falls in the row's validity period",
  },
}

const hu: Copy = {
  ui: {
    'nav.master_data.partner_vat_groups': 'Partner ÁFA-csoportok',
    'nav.master_data.product_service_vat_groups': 'Termék / Szolgáltatás ÁFA-csoportok',
    'nav.master_data.vat_rates': 'ÁFA-kulcsok',
    'nav.master_data.calculation_methods': 'Számítási módok',
    'nav.master_data.vat_codes': 'ÁFA-kódok',
    'master_data.vat_codes.table.partner_group': 'Partnercsoport',
    'master_data.vat_codes.table.product_group': 'Termék / Szolgáltatás',
    'master_data.vat_codes.table.rate': 'Kulcs',
    'master_data.vat_codes.table.direction': 'Irány',
    'master_data.vat_codes.table.method': 'Mód',
    'master_data.vat_codes.table.effective': 'Érvényesség',
    'master_data.vat_codes.table.aift_code': 'AIFT kód',
    'master_data.vat_codes.table.accounting_code': 'Könyvelési kód',
    'master_data.vat_common.direction_expense': 'Kiadás / Beszerzés',
  },
  values: { partner: 'Belföldi', product: 'Szolgáltatások', rate: 'Magyarország 27%', method: 'Normál', aiftCode: 'B27-SZ', accountingCode: '466' },
  help: {
    alt: 'Ábra: egy számlasor öt eleme, a Partnercsoport (Belföldi, a Partner ÁFA-csoportok fülről), a Termék / Szolgáltatás (Szolgáltatások, a Termék / Szolgáltatás ÁFA-csoportok fülről), a Kulcs (Magyarország 27%, az ÁFA-kulcsok fülről), az Irány (Kiadás / Beszerzés, a számlából, fül nélkül) és a Mód (Normál, a Számítási módok fülről) mind az ÁFA-kódok fül egyetlen sorára mutat, amelyben ugyanez az öt érték áll. A sort azért kapja meg, mert a számla ÁFA-dátuma, 2026-11-14, beleesik az érvényességébe, amely 2026-01-01-jén kezdődik. AIFT kódja B27-SZ, könyvelési kódja 466.',
    tab: 'Fül:',
    fromInvoice: 'A számlából, nincs saját füle',
    resolvesTo: 'Az öt elem együtt az ÁFA-kódok fül egy sorát adja',
    vatDate: 'A számla ÁFA-dátuma',
    effectiveFrom: 'ettől:',
    within: 'beleesik a sor érvényességi időszakába',
  },
}

const de: Copy = {
  ui: {
    'nav.master_data.partner_vat_groups': 'Partner-USt-Gruppen',
    'nav.master_data.product_service_vat_groups': 'Produkt-/Leistungs-USt-Gruppen',
    'nav.master_data.vat_rates': 'USt-Sätze',
    'nav.master_data.calculation_methods': 'Berechnungsmethoden',
    'nav.master_data.vat_codes': 'USt-Codes',
    'master_data.vat_codes.table.partner_group': 'Partnergruppe',
    'master_data.vat_codes.table.product_group': 'Produkt / Leistung',
    'master_data.vat_codes.table.rate': 'Satz',
    'master_data.vat_codes.table.direction': 'Richtung',
    'master_data.vat_codes.table.method': 'Methode',
    'master_data.vat_codes.table.effective': 'Gültigkeit',
    'master_data.vat_codes.table.aift_code': 'AIFT-Code',
    'master_data.vat_codes.table.accounting_code': 'Buchhaltungscode',
    'master_data.vat_common.direction_expense': 'Ausgabe / Einkauf',
  },
  values: { partner: 'Inländisch', product: 'Dienstleistungen', rate: 'Ungarn 27%', method: 'Normal', aiftCode: 'B27-SZ', accountingCode: '466' },
  help: {
    alt: 'Diagramm: Fünf Elemente einer Rechnungszeile, Partnergruppe (Inländisch, vom Tab Partner-USt-Gruppen), Produkt / Leistung (Dienstleistungen, vom Tab Produkt-/Leistungs-USt-Gruppen), Satz (Ungarn 27%, vom Tab USt-Sätze), Richtung (Ausgabe / Einkauf, aus der Rechnung, ohne Tab) und Methode (Normal, vom Tab Berechnungsmethoden), zeigen auf eine Zeile des Tabs USt-Codes mit denselben fünf Werten. Die Zeile gilt, weil das USt-Datum der Rechnung, 2026-11-14, in ihren Gültigkeitszeitraum fällt, der am 2026-01-01 beginnt. Ihr AIFT-Code ist B27-SZ, ihr Buchhaltungscode 466.',
    tab: 'Tab:',
    fromInvoice: 'Aus der Rechnung, kein Tab',
    resolvesTo: 'Alle fünf treffen eine Zeile auf dem Tab USt-Codes',
    vatDate: 'USt-Datum der Rechnung',
    effectiveFrom: 'ab',
    within: 'liegt im Gültigkeitszeitraum der Zeile',
  },
}

export const vatCompositionCopy: Record<Locale, Copy> = { en, hu, de }
