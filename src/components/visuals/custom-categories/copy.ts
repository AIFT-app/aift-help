// Labels and fictional data for the custom-categories figures: the value
// drawer (Suggested description and the narrowing choice) and the invoice
// Lines & VAT tab with narrowed lines. `ui` is keyed by aift-web message key,
// so aift-ops scripts/help-figure-copy-drift.py compares it to
// messages/<locale>.json directly. The `ui` values were copied from aift-web
// (origin/staging plus the "Bármelyik kategória" rename, PR #2584, commit
// f0186718) by script, never retyped. `rendered` holds strings the app builds
// from an ICU pattern, read off the real components rendered with this
// fixture.
//
// The workspace is a fictional farm group: two companies (Quillmoor Kft.,
// Reamwell Kft.) whose custom category list "Business line" has the value
// "Livestock". Its allowed set is the five categories whose names end in
// "Livestock". Category names, the list and the value are the workspace's
// own words, so they are translated like the article; company and supplier
// names are the same in every locale (web-checked 2026-12-16: Tarnhollow and
// Velbridge match no business).
import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'common.edit_drawer.close',
  'master_data.custom_categories.value_form.title_edit',
  'master_data.custom_categories.value_form.field.code.label',
  'master_data.custom_categories.value_form.field.code.helper',
  'master_data.custom_categories.value_form.field.code.placeholder',
  'master_data.custom_categories.value_form.field.name.label',
  'master_data.custom_categories.value_form.field.name.placeholder',
  'master_data.custom_categories.value_form.field.description.label',
  'master_data.custom_categories.value_form.field.description.helper',
  'master_data.custom_categories.value_form.field.description.placeholder',
  'master_data.custom_categories.value_form.field.active.label',
  'master_data.custom_categories.value_form.field.active.description',
  'master_data.custom_categories.value_form.suggest.button',
  'master_data.custom_categories.value_form.suggest.insert',
  'master_data.custom_categories.value_form.suggest.dismiss',
  'master_data.custom_categories.value_form.rule.heading',
  'master_data.custom_categories.value_form.rule.help',
  'master_data.custom_categories.value_form.rule.mode_label',
  'master_data.custom_categories.value_form.rule.mode_none',
  'master_data.custom_categories.value_form.rule.mode_none_help',
  'master_data.custom_categories.value_form.rule.mode_fixed',
  'master_data.custom_categories.value_form.rule.mode_fixed_help',
  'master_data.custom_categories.value_form.rule.mode_narrow',
  'master_data.custom_categories.value_form.rule.mode_narrow_help',
  'master_data.custom_categories.value_form.rule.set_helpers',
  'master_data.custom_categories.value_form.rule.set_suffix',
  'master_data.custom_categories.value_form.rule.set_suffix_placeholder',
  'master_data.custom_categories.value_form.rule.set_prefix',
  'master_data.custom_categories.value_form.rule.set_prefix_placeholder',
  'master_data.custom_categories.value_form.rule.set_apply',
  'master_data.custom_categories.value_form.rule.set_apply_suffix',
  'master_data.custom_categories.value_form.rule.set_search',
  'master_data.custom_categories.value_form.rule.set_list_label',
  'master_data.custom_categories.lines.fill_empty',
  'master_data.custom_categories.lines.edit',
  'invoices.line_items_table.line_number',
  'invoices.line_items_table.description',
  'invoices.line_items_table.gross',
  'invoices.line_items_table.category',
  'invoices.line_items_table.vat',
  'invoices.line_items_table.confidence_high',
  'invoices.line_items_table.verified',
  'invoices.line_items_table.override_category',
  'invoices.line_items_table.scope_badge',
  'invoices.line_items_table.scope_tooltip',
  'invoices.detail.lines.col_vat_elements',
  'invoices.detail.lines.col_vat_code',
  'invoices.detail.lines.elements_collapsed',
  'invoices.vat_panel.advanced',
  'invoices.extra_data.scope_suggestion_line',
  'invoices.extra_data.scope_review_line',
  'invoices.extra_data.value_suggestion_line',
  'invoices.extra_data.accept',
  'invoices.extra_data.dismiss',
  'invoices.extra_data.ok',
] as const
export type UiKey = (typeof UI_KEYS)[number]

/** The active invoice categories the drawer offers, by ledger number (sortByCodeAsc). */
export type Category = { id: string; code: string; ticked: boolean }

/**
 * 13 categories; the five "Livestock" ones are the value's saved set. The
 * checklist puts the ticked ones first (its order basis is the selection the
 * drawer opened with), each group by ledger number.
 */
export const CATEGORIES: Category[] = [
  { id: 'c01', code: '5121001', ticked: true },
  { id: 'c02', code: '5121002', ticked: true },
  { id: 'c03', code: '5121003', ticked: true },
  { id: 'c04', code: '5121004', ticked: true },
  { id: 'c05', code: '5291001', ticked: true },
  { id: 'c06', code: '5110001', ticked: false },
  { id: 'c07', code: '5130007', ticked: false },
  { id: 'c08', code: '5130008', ticked: false },
  { id: 'c09', code: '5131001', ticked: false },
  { id: 'c10', code: '5131002', ticked: false },
  { id: 'c11', code: '5132005', ticked: false },
  { id: 'c12', code: '5220001', ticked: false },
  { id: 'c13', code: '5290001', ticked: false },
]

export const VAT_CODE = 'DOM-27'
export const CURRENCY = 'HUF'
/** The invoice's friendly id: a line number's hover title is `<id>/<nn>`. */
export const INVOICE_ID = 'TRH-INV-2026-0187'
/** When a person verified lines 2 and 3, as the badge's title shows it (Budapest time). */
export const VERIFIED_AT = '2026-12-10T09:00:00Z'

/**
 * Four lines, one per state the article's "What happens to the line" list
 * names. Every line carries a resolved VAT code, so the VAT columns stay
 * quiet. Each state is one MergedLinesVatGrid renders from these inputs:
 *
 *   1 in the set      scope_state.in_set, not rerun_pending: the purple
 *                     "Narrowed: Livestock" badge beside the AI's High badge
 *   2 set suggestion  a person set "Fuel - Crop farming" (categorized_by, so
 *                     "Verified"), outside the set; the set holds "Fuel -
 *                     Livestock" (the same name, another ending), so the
 *                     value_scope suggestion has a category: kind scope_set,
 *                     Accept and Dismiss
 *   3 review          a person set "Rent", outside the set, with no same-name
 *                     category in it: kind scope_review, OK only
 *   4 value suggestion the AI's value was under 0.85 on a list with a
 *                     narrowing value, so the value is empty (the band shows
 *                     the empty marker) and a value_scope suggestion with
 *                     list_values asks: kind value. Nothing narrows the line
 *                     (scope_state null), so it keeps the AI's category.
 */
export type Line = {
  n: number
  net: number
  gross: number
  cat: string
  byPerson: boolean
  inSet: boolean
  hasValue: boolean
  note: null | { kind: 'scope_set'; cat: string } | { kind: 'scope_review' } | { kind: 'value' }
}

export const LINES: Line[] = [
  { n: 1, net: 41000, gross: 52070, cat: 'c01', byPerson: false, inSet: true, hasValue: true, note: null },
  { n: 2, net: 64000, gross: 81280, cat: 'c11', byPerson: true, inSet: false, hasValue: true, note: { kind: 'scope_set', cat: 'c04' } },
  { n: 3, net: 78000, gross: 99060, cat: 'c12', byPerson: true, inSet: false, hasValue: true, note: { kind: 'scope_review' } },
  { n: 4, net: 22400, gross: 28448, cat: 'c13', byPerson: false, inSet: false, hasValue: false, note: { kind: 'value' } },
]

type Copy = {
  ui: Record<UiKey, string>
  /** Category names by id: the workspace's own words. */
  categories: Record<string, string>
  list: string
  value: { code: string; name: string; description: string }
  descriptions: Record<number, string>
  /** Strings the app builds from an ICU pattern, read off the real components. */
  rendered: {
    proposal: string
    source: string
    count: string
    summary: string
    netHeader: string
    verifiedTitle: string
    fillAria: string
  }
  help: { alt: { description: string; narrowing: string; lines: string } }
}

const en: Copy = {
  ui: {
    'common.edit_drawer.close': '← Close',
    'master_data.custom_categories.value_form.title_edit': 'Edit category',
    'master_data.custom_categories.value_form.field.code.label': 'Code',
    'master_data.custom_categories.value_form.field.code.helper': 'Your own short code (e.g. CC-100). Unique within the list.',
    'master_data.custom_categories.value_form.field.code.placeholder': 'CC-100',
    'master_data.custom_categories.value_form.field.name.label': 'Name',
    'master_data.custom_categories.value_form.field.name.placeholder': 'e.g. Central administration',
    'master_data.custom_categories.value_form.field.description.label': 'Description',
    'master_data.custom_categories.value_form.field.description.helper': 'Tells AI when this category applies. Describe what the invoice shows in that case: site, identifier, note.',
    'master_data.custom_categories.value_form.field.description.placeholder': 'What belongs here?',
    'master_data.custom_categories.value_form.field.active.label': 'Active',
    'master_data.custom_categories.value_form.field.active.description': 'Inactive categories are hidden from AI and from pickers.',
    'master_data.custom_categories.value_form.suggest.button': 'Suggested description',
    'master_data.custom_categories.value_form.suggest.insert': 'Insert',
    'master_data.custom_categories.value_form.suggest.dismiss': 'Dismiss',
    'master_data.custom_categories.value_form.rule.heading': 'Booking when a line gets this value',
    'master_data.custom_categories.value_form.rule.help': 'A line set by hand only gets a suggestion.',
    'master_data.custom_categories.value_form.rule.mode_label': 'What the line gets',
    'master_data.custom_categories.value_form.rule.mode_none': 'Any category',
    'master_data.custom_categories.value_form.rule.mode_none_help': 'The AI chooses the line\'s category as usual.',
    'master_data.custom_categories.value_form.rule.mode_fixed': 'One invoice category',
    'master_data.custom_categories.value_form.rule.mode_fixed_help': 'The line gets this invoice category and VAT code.',
    'master_data.custom_categories.value_form.rule.mode_narrow': 'Only from these categories',
    'master_data.custom_categories.value_form.rule.mode_narrow_help': 'If the line\'s category is not among them, AI chooses again, only from these.',
    'master_data.custom_categories.value_form.rule.set_helpers': 'Select several at once',
    'master_data.custom_categories.value_form.rule.set_suffix': 'Name contains',
    'master_data.custom_categories.value_form.rule.set_suffix_placeholder': 'e.g. Livestock',
    'master_data.custom_categories.value_form.rule.set_prefix': 'Ledger number starts with',
    'master_data.custom_categories.value_form.rule.set_prefix_placeholder': 'e.g. 52',
    'master_data.custom_categories.value_form.rule.set_apply': 'Select',
    'master_data.custom_categories.value_form.rule.set_apply_suffix': 'Select the categories with {value} in the name',
    'master_data.custom_categories.value_form.rule.set_search': 'Search',
    'master_data.custom_categories.value_form.rule.set_list_label': 'Invoice categories',
    'master_data.custom_categories.lines.fill_empty': 'Set for the empty lines',
    'master_data.custom_categories.lines.edit': 'Change {list}',
    'invoices.line_items_table.line_number': '#',
    'invoices.line_items_table.description': 'Description',
    'invoices.line_items_table.gross': 'Gross',
    'invoices.line_items_table.category': 'Category',
    'invoices.line_items_table.vat': 'VAT',
    'invoices.line_items_table.confidence_high': 'High',
    'invoices.line_items_table.verified': 'Verified',
    'invoices.line_items_table.override_category': 'Override category',
    'invoices.line_items_table.scope_badge': 'Narrowed: {name}',
    'invoices.line_items_table.scope_tooltip': 'The custom category value {name} narrows which invoice categories this line can get. Change it on the list\'s page.',
    'invoices.detail.lines.col_vat_elements': 'P/S · Rate · Method',
    'invoices.detail.lines.col_vat_code': 'VAT code',
    'invoices.detail.lines.elements_collapsed': 'Resolved: see Advanced',
    'invoices.vat_panel.advanced': 'Advanced',
    'invoices.extra_data.scope_suggestion_line': 'Suggestion: {category} · only from the categories of {value}',
    'invoices.extra_data.scope_review_line': 'Review: the category is not among the categories of {value}',
    'invoices.extra_data.value_suggestion_line': 'Suggestion: {value} · medium confidence',
    'invoices.extra_data.accept': 'Accept',
    'invoices.extra_data.dismiss': 'Dismiss',
    'invoices.extra_data.ok': 'OK',
  },
  categories: {
    c01: 'Feed - Livestock',
    c02: 'Veterinary medicines - Livestock',
    c03: 'Bedding - Livestock',
    c04: 'Fuel - Livestock',
    c05: 'Veterinary fees - Livestock',
    c06: 'Office supplies',
    c07: 'Electricity - Crop farming',
    c08: 'Water - Crop farming',
    c09: 'Fertiliser - Crop farming',
    c10: 'Seed - Crop farming',
    c11: 'Fuel - Crop farming',
    c12: 'Rent',
    c13: 'Transport costs',
  },
  list: 'Business line',
  value: { code: 'LIV', name: 'Livestock', description: 'Costs of the pig farm and the dairy.' },
  descriptions: { 1: 'Pig starter feed, 25 kg bag', 2: 'Diesel, 200 l', 3: 'Barn rent, December', 4: 'Delivery fee' },
  rendered: {
    proposal: 'Receiving companies: Quillmoor Kft., Reamwell Kft. Typical suppliers: Tarnhollow Feed Ltd., Velbridge Animal Health Ltd.',
    source: 'From 42 invoices of the last 150 days booked to these categories.',
    count: '5 of 13 categories selected',
    summary: '4 lines · all VAT codes set',
    netHeader: 'Net (HUF)',
    verifiedTitle: 'Verified: 2026-12-10 10:00',
    fillAria: 'Business line: set a value for 1 empty line',
  },
  help: {
    alt: {
      description:
        'The Edit category drawer of the value Livestock: Code LIV, Name Livestock, and the Description field with a Suggested description button beside its label. Under the field a grey box proposes "Receiving companies: Quillmoor Kft., Reamwell Kft. Typical suppliers: Tarnhollow Feed Ltd., Velbridge Animal Health Ltd.", says it comes from 42 invoices of the last 150 days booked to these categories, and has Insert and Dismiss buttons.',
      narrowing:
        'The Booking when a line gets this value section of the drawer, with three choices: Any category, One invoice category, and the selected Only from these categories. Below it, under Select several at once, Name contains holds Livestock and Ledger number starts with is empty, each with a Select button. A box headed "5 of 13 categories selected" with a search field lists the invoice categories with ticks and ledger numbers: the five Livestock categories ticked at the top, the others unticked below.',
      lines:
        'The Lines & VAT tab of an invoice with four lines and the Business line value under each. Line 1, Feed - Livestock, has a High badge and a purple Narrowed: Livestock badge. Line 2, set by a person to Fuel - Crop farming, is Verified and shows "Suggestion: 5121004 Fuel - Livestock · only from the categories of Livestock" with Accept and Dismiss. Line 3, set by a person to Rent, shows "Review: the category is not among the categories of Livestock" with OK. Line 4 has no Business line value and shows "Suggestion: Business line: Livestock · medium confidence" with Accept and Dismiss.',
    },
  },
}

const hu: Copy = {
  ui: {
    'common.edit_drawer.close': '← Bezárás',
    'master_data.custom_categories.value_form.title_edit': 'Kategória szerkesztése',
    'master_data.custom_categories.value_form.field.code.label': 'Kód',
    'master_data.custom_categories.value_form.field.code.helper': 'Saját rövid kód (pl. CC-100). A listán belül egyedi.',
    'master_data.custom_categories.value_form.field.code.placeholder': 'CC-100',
    'master_data.custom_categories.value_form.field.name.label': 'Név',
    'master_data.custom_categories.value_form.field.name.placeholder': 'pl. Központi adminisztráció',
    'master_data.custom_categories.value_form.field.description.label': 'Leírás',
    'master_data.custom_categories.value_form.field.description.helper': 'Ebből tudja az AI, mikor illik ez a kategória. Írd le, mi áll ilyenkor a számlán: telephely, azonosító, megjegyzés.',
    'master_data.custom_categories.value_form.field.description.placeholder': 'Mi tartozik ide?',
    'master_data.custom_categories.value_form.field.active.label': 'Aktív',
    'master_data.custom_categories.value_form.field.active.description': 'Az inaktív kategóriákat az AI és a választók nem látják.',
    'master_data.custom_categories.value_form.suggest.button': 'Javasolt leírás',
    'master_data.custom_categories.value_form.suggest.insert': 'Beillesztés',
    'master_data.custom_categories.value_form.suggest.dismiss': 'Elvetés',
    'master_data.custom_categories.value_form.rule.heading': 'Könyvelés, ha egy számlasor ezt kapja',
    'master_data.custom_categories.value_form.rule.help': 'A kézzel beállított sor csak javaslatot kap.',
    'master_data.custom_categories.value_form.rule.mode_label': 'Mit kap a sor',
    'master_data.custom_categories.value_form.rule.mode_none': 'Bármelyik kategória',
    'master_data.custom_categories.value_form.rule.mode_none_help': 'A sor kategóriáját a szokásos módon választja az AI.',
    'master_data.custom_categories.value_form.rule.mode_fixed': 'Egy számlakategória',
    'master_data.custom_categories.value_form.rule.mode_fixed_help': 'A sor ezt a számlakategóriát és ÁFA-kódot kapja.',
    'master_data.custom_categories.value_form.rule.mode_narrow': 'Csak ezek közül a kategóriák közül',
    'master_data.custom_categories.value_form.rule.mode_narrow_help': 'Ha a sor kategóriája nincs köztük, az AI újra választ, csak ezek közül.',
    'master_data.custom_categories.value_form.rule.set_helpers': 'Több kategória kijelölése egyszerre',
    'master_data.custom_categories.value_form.rule.set_suffix': 'Név tartalmazza',
    'master_data.custom_categories.value_form.rule.set_suffix_placeholder': 'pl. Állattenyésztés',
    'master_data.custom_categories.value_form.rule.set_prefix': 'Főkönyvi szám így kezdődik',
    'master_data.custom_categories.value_form.rule.set_prefix_placeholder': 'pl. 52',
    'master_data.custom_categories.value_form.rule.set_apply': 'Kijelölés',
    'master_data.custom_categories.value_form.rule.set_apply_suffix': 'A nevükben a következőt tartalmazó kategóriák kijelölése: {value}',
    'master_data.custom_categories.value_form.rule.set_search': 'Keresés',
    'master_data.custom_categories.value_form.rule.set_list_label': 'Számlakategóriák',
    'master_data.custom_categories.lines.fill_empty': 'Beállítás az üres sorokra',
    'master_data.custom_categories.lines.edit': '{list} módosítása',
    'invoices.line_items_table.line_number': '#',
    'invoices.line_items_table.description': 'Leírás',
    'invoices.line_items_table.gross': 'Bruttó',
    'invoices.line_items_table.category': 'Kategória',
    'invoices.line_items_table.vat': 'ÁFA',
    'invoices.line_items_table.confidence_high': 'Magas',
    'invoices.line_items_table.verified': 'Ellenőrzött',
    'invoices.line_items_table.override_category': 'Kategória felülírása',
    'invoices.line_items_table.scope_badge': 'Szűkítve: {name}',
    'invoices.line_items_table.scope_tooltip': 'A(z) {name} egyéni kategória szűkíti, mely számlakategóriák közül választhat a sor. A lista oldalán módosíthatod.',
    'invoices.detail.lines.col_vat_elements': 'T/Sz · Kulcs · Mód',
    'invoices.detail.lines.col_vat_code': 'ÁFA-kód',
    'invoices.detail.lines.elements_collapsed': 'Feloldva: lásd Speciális',
    'invoices.vat_panel.advanced': 'Speciális',
    'invoices.extra_data.scope_suggestion_line': 'Javaslat: {category} · csak a(z) {value} kategóriái közül',
    'invoices.extra_data.scope_review_line': 'Nézd át: a kategória nincs a(z) {value} kategóriái között',
    'invoices.extra_data.value_suggestion_line': 'Javaslat: {value} · közepes biztonság',
    'invoices.extra_data.accept': 'Elfogadás',
    'invoices.extra_data.dismiss': 'Elvetés',
    'invoices.extra_data.ok': 'Rendben',
  },
  categories: {
    c01: 'Takarmány - Állattenyésztés',
    c02: 'Állatgyógyszer - Állattenyésztés',
    c03: 'Alom - Állattenyésztés',
    c04: 'Üzemanyag - Állattenyésztés',
    c05: 'Állatorvosi díj - Állattenyésztés',
    c06: 'Irodaszer',
    c07: 'Villamos energia - Növénytermesztés',
    c08: 'Vízdíj - Növénytermesztés',
    c09: 'Műtrágya - Növénytermesztés',
    c10: 'Vetőmag - Növénytermesztés',
    c11: 'Üzemanyag - Növénytermesztés',
    c12: 'Bérleti díj',
    c13: 'Szállítási költség',
  },
  list: 'Üzletág',
  value: { code: 'ALL', name: 'Állattenyésztés', description: 'A sertéstelep és a tehenészet költségei.' },
  descriptions: { 1: 'Sertéstáp indító, 25 kg zsák', 2: 'Gázolaj, 200 l', 3: 'Istállóbérlet, december', 4: 'Szállítási díj' },
  rendered: {
    proposal: 'Címzett cégek: Quillmoor Kft., Reamwell Kft. Jellemző szállítók: Tarnhollow Feed Ltd., Velbridge Animal Health Ltd.',
    source: 'Az elmúlt 150 nap 42 számlájából, amelyet ezekre a kategóriákra könyveltetek.',
    count: '5 kijelölve a(z) 13 kategóriából',
    summary: '4 tétel · minden ÁFA-kód beállítva',
    netHeader: 'Nettó (HUF)',
    verifiedTitle: 'Ellenőrizve: 2026-12-10 10:00',
    fillAria: 'Üzletág: érték beállítása 1 üres sorra',
  },
  help: {
    alt: {
      description:
        'Az Állattenyésztés érték Kategória szerkesztése panelje: Kód ALL, Név Állattenyésztés, és a Leírás mező, a címkéje mellett a Javasolt leírás gombbal. A mező alatt szürke doboz javasolja: „Címzett cégek: Quillmoor Kft., Reamwell Kft. Jellemző szállítók: Tarnhollow Feed Ltd., Velbridge Animal Health Ltd.”, közli, hogy az elmúlt 150 nap 42, ezekre a kategóriákra könyvelt számlájából készült, és Beillesztés meg Elvetés gombja van.',
      narrowing:
        'A panel Könyvelés, ha egy számlasor ezt kapja része három választással: Bármelyik kategória, Egy számlakategória és a kiválasztott Csak ezek közül a kategóriák közül. Alatta, a Több kategória kijelölése egyszerre sor alatt, a Név tartalmazza mezőben Állattenyésztés áll, a Főkönyvi szám így kezdődik üres, mindkettő mellett Kijelölés gomb. Egy „5 kijelölve a(z) 13 kategóriából” fejlécű, keresőmezős doboz pipákkal és főkönyvi számokkal sorolja a számlakategóriákat: felül az öt bepipált Állattenyésztés kategória, alatta a többi pipa nélkül.',
      lines:
        'Egy számla Tételek & ÁFA füle négy sorral, mindegyik alatt az Üzletág értékével. Az 1. sor, Takarmány - Állattenyésztés, Magas és lila Szűkítve: Állattenyésztés jelvényt kapott. A 2. sort valaki Üzemanyag - Növénytermesztés kategóriára állította, Ellenőrzött, alatta „Javaslat: 5121004 Üzemanyag - Állattenyésztés · csak a(z) Állattenyésztés kategóriái közül” az Elfogadás és Elvetés gombbal. A 3. sort valaki Bérleti díjra állította, alatta „Nézd át: a kategória nincs a(z) Állattenyésztés kategóriái között” a Rendben gombbal. A 4. sornak nincs Üzletág értéke, alatta „Javaslat: Üzletág: Állattenyésztés · közepes biztonság” az Elfogadás és Elvetés gombbal.',
    },
  },
}

const de: Copy = {
  ui: {
    'common.edit_drawer.close': '← Schließen',
    'master_data.custom_categories.value_form.title_edit': 'Kategorie bearbeiten',
    'master_data.custom_categories.value_form.field.code.label': 'Code',
    'master_data.custom_categories.value_form.field.code.helper': 'Ihr eigener Kurzcode (z. B. CC-100). Innerhalb der Liste eindeutig.',
    'master_data.custom_categories.value_form.field.code.placeholder': 'CC-100',
    'master_data.custom_categories.value_form.field.name.label': 'Name',
    'master_data.custom_categories.value_form.field.name.placeholder': 'z. B. Zentrale Verwaltung',
    'master_data.custom_categories.value_form.field.description.label': 'Beschreibung',
    'master_data.custom_categories.value_form.field.description.helper': 'Sagt der KI, wann diese Kategorie zutrifft. Beschreiben Sie, was dann auf der Rechnung steht: Standort, Kennung, Vermerk.',
    'master_data.custom_categories.value_form.field.description.placeholder': 'Was gehört hierher?',
    'master_data.custom_categories.value_form.field.active.label': 'Aktiv',
    'master_data.custom_categories.value_form.field.active.description': 'Inaktive Kategorien sind für die KI und in Auswahlfeldern ausgeblendet.',
    'master_data.custom_categories.value_form.suggest.button': 'Vorgeschlagene Beschreibung',
    'master_data.custom_categories.value_form.suggest.insert': 'Einfügen',
    'master_data.custom_categories.value_form.suggest.dismiss': 'Verwerfen',
    'master_data.custom_categories.value_form.rule.heading': 'Buchung, wenn eine Position diesen Wert erhält',
    'master_data.custom_categories.value_form.rule.help': 'Eine von Hand gesetzte Zeile erhält nur einen Vorschlag.',
    'master_data.custom_categories.value_form.rule.mode_label': 'Was die Zeile erhält',
    'master_data.custom_categories.value_form.rule.mode_none': 'Beliebige Kategorie',
    'master_data.custom_categories.value_form.rule.mode_none_help': 'Die KI wählt die Kategorie der Position wie gewohnt.',
    'master_data.custom_categories.value_form.rule.mode_fixed': 'Eine Rechnungskategorie',
    'master_data.custom_categories.value_form.rule.mode_fixed_help': 'Die Zeile erhält diese Rechnungskategorie und diesen USt-Code.',
    'master_data.custom_categories.value_form.rule.mode_narrow': 'Nur aus diesen Kategorien',
    'master_data.custom_categories.value_form.rule.mode_narrow_help': 'Liegt die Kategorie der Zeile nicht darunter, wählt die KI erneut, nur aus diesen.',
    'master_data.custom_categories.value_form.rule.set_helpers': 'Mehrere Kategorien auf einmal auswählen',
    'master_data.custom_categories.value_form.rule.set_suffix': 'Name enthält',
    'master_data.custom_categories.value_form.rule.set_suffix_placeholder': 'z. B. Tierhaltung',
    'master_data.custom_categories.value_form.rule.set_prefix': 'Sachkontonummer beginnt mit',
    'master_data.custom_categories.value_form.rule.set_prefix_placeholder': 'z. B. 52',
    'master_data.custom_categories.value_form.rule.set_apply': 'Auswählen',
    'master_data.custom_categories.value_form.rule.set_apply_suffix': 'Kategorien auswählen, deren Name {value} enthält',
    'master_data.custom_categories.value_form.rule.set_search': 'Suchen',
    'master_data.custom_categories.value_form.rule.set_list_label': 'Rechnungskategorien',
    'master_data.custom_categories.lines.fill_empty': 'Für die leeren Positionen setzen',
    'master_data.custom_categories.lines.edit': '{list} ändern',
    'invoices.line_items_table.line_number': '#',
    'invoices.line_items_table.description': 'Beschreibung',
    'invoices.line_items_table.gross': 'Brutto',
    'invoices.line_items_table.category': 'Kategorie',
    'invoices.line_items_table.vat': 'USt.',
    'invoices.line_items_table.confidence_high': 'Hoch',
    'invoices.line_items_table.verified': 'Geprüft',
    'invoices.line_items_table.override_category': 'Kategorie überschreiben',
    'invoices.line_items_table.scope_badge': 'Eingeschränkt: {name}',
    'invoices.line_items_table.scope_tooltip': 'Der Wert {name} einer eigenen Kategorie schränkt ein, welche Rechnungskategorien diese Zeile erhalten kann. Ändern Sie das auf der Seite der Liste.',
    'invoices.detail.lines.col_vat_elements': 'P/D · Satz · Methode',
    'invoices.detail.lines.col_vat_code': 'USt-Code',
    'invoices.detail.lines.elements_collapsed': 'Aufgelöst: siehe Erweitert',
    'invoices.vat_panel.advanced': 'Erweitert',
    'invoices.extra_data.scope_suggestion_line': 'Vorschlag: {category} · nur aus den Kategorien von {value}',
    'invoices.extra_data.scope_review_line': 'Bitte prüfen: Die Kategorie gehört nicht zu den Kategorien von {value}',
    'invoices.extra_data.value_suggestion_line': 'Vorschlag: {value} · mittlere Sicherheit',
    'invoices.extra_data.accept': 'Übernehmen',
    'invoices.extra_data.dismiss': 'Verwerfen',
    'invoices.extra_data.ok': 'In Ordnung',
  },
  categories: {
    c01: 'Futtermittel - Tierhaltung',
    c02: 'Tierarzneimittel - Tierhaltung',
    c03: 'Einstreu - Tierhaltung',
    c04: 'Kraftstoff - Tierhaltung',
    c05: 'Tierarztkosten - Tierhaltung',
    c06: 'Büromaterial',
    c07: 'Strom - Pflanzenbau',
    c08: 'Wasser - Pflanzenbau',
    c09: 'Düngemittel - Pflanzenbau',
    c10: 'Saatgut - Pflanzenbau',
    c11: 'Kraftstoff - Pflanzenbau',
    c12: 'Miete',
    c13: 'Transportkosten',
  },
  list: 'Geschäftsbereich',
  value: { code: 'TIER', name: 'Tierhaltung', description: 'Kosten des Schweinestalls und der Milchviehhaltung.' },
  descriptions: { 1: 'Ferkelfutter, 25-kg-Sack', 2: 'Diesel, 200 l', 3: 'Stallmiete, Dezember', 4: 'Liefergebühr' },
  rendered: {
    proposal: 'Empfangende Unternehmen: Quillmoor Kft., Reamwell Kft. Typische Lieferanten: Tarnhollow Feed Ltd., Velbridge Animal Health Ltd.',
    source: 'Aus 42 Rechnungen der letzten 150 Tage, die auf diese Kategorien gebucht wurden.',
    count: '5 von 13 Kategorien ausgewählt',
    summary: '4 Positionen · alle USt-Codes gesetzt',
    netHeader: 'Netto (HUF)',
    verifiedTitle: 'Geprüft: 2026-12-10 10:00',
    fillAria: 'Geschäftsbereich: Wert für 1 leere Position setzen',
  },
  help: {
    alt: {
      description:
        'Das Fenster Kategorie bearbeiten des Werts Tierhaltung: Code TIER, Name Tierhaltung und das Feld Beschreibung mit der Schaltfläche Vorgeschlagene Beschreibung neben der Beschriftung. Unter dem Feld schlägt ein grauer Kasten „Empfangende Unternehmen: Quillmoor Kft., Reamwell Kft. Typische Lieferanten: Tarnhollow Feed Ltd., Velbridge Animal Health Ltd.“ vor, nennt als Quelle 42 Rechnungen der letzten 150 Tage, die auf diese Kategorien gebucht wurden, und hat die Schaltflächen Einfügen und Verwerfen.',
      narrowing:
        'Der Abschnitt Buchung, wenn eine Position diesen Wert erhält, mit drei Möglichkeiten: Beliebige Kategorie, Eine Rechnungskategorie und das gewählte Nur aus diesen Kategorien. Darunter, unter Mehrere Kategorien auf einmal auswählen, steht in Name enthält Tierhaltung, Sachkontonummer beginnt mit ist leer, beide mit einer Schaltfläche Auswählen. Ein Kasten mit der Kopfzeile „5 von 13 Kategorien ausgewählt“ und einem Suchfeld listet die Rechnungskategorien mit Haken und Sachkontonummern: oben die fünf angehakten Tierhaltung-Kategorien, darunter die übrigen ohne Haken.',
      lines:
        'Der Reiter Positionen & USt. einer Rechnung mit vier Positionen und dem Geschäftsbereich-Wert unter jeder. Position 1, Futtermittel - Tierhaltung, hat ein Hoch-Abzeichen und ein lila Abzeichen Eingeschränkt: Tierhaltung. Position 2 hat eine Person auf Kraftstoff - Pflanzenbau gesetzt; sie ist Geprüft und zeigt „Vorschlag: 5121004 Kraftstoff - Tierhaltung · nur aus den Kategorien von Tierhaltung“ mit Übernehmen und Verwerfen. Position 3 hat eine Person auf Miete gesetzt; sie zeigt „Bitte prüfen: Die Kategorie gehört nicht zu den Kategorien von Tierhaltung“ mit In Ordnung. Position 4 hat keinen Geschäftsbereich-Wert und zeigt „Vorschlag: Geschäftsbereich: Tierhaltung · mittlere Sicherheit“ mit Übernehmen und Verwerfen.',
    },
  },
}

export const customCategoriesCopy: Record<Locale, Copy> = { en, hu, de }
