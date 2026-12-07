// How a VAT code is composed, for the vat-master-data article.
//
// WHY THIS DIAGRAM
//
//   The article's first section answers a structural question: a VAT code is
//   not picked from a list, it is RESOLVED from five elements, and only four of
//   them have a tab (direction comes from the invoice). Readers kept asking why
//   five elements live on four tabs. The diagram shows the five inputs, where
//   each one comes from, and the one VAT Codes row they select, plus the
//   second condition: the invoice's VAT date must fall in the row's validity.
//
//   Rule source: aift-db public.resolve_vat_code (20260921174033): the five
//   elements as given (the small-business exemption normalises some of them,
//   which the article covers separately) and the VAT date in effective_from ..
//   effective_to.
//
// Built from HTML, not SVG, so translated labels wrap. Five columns from a
// 48rem container; below that the element cards stack and the code row's
// fields go two to a line.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: none (a diagram, not an app screen; its labels are keyed in ./copy.ts)

import type { Locale } from '@/lib/i18n'
import { Figure } from '../kit'
import { vatCompositionCopy, type UiKey } from './copy'

type C = (typeof vatCompositionCopy)[Locale]

const VAT_DATE = '2026-11-14'
const EFFECTIVE_FROM = '2026-01-01'

type Element = { column: UiKey; value: (c: C) => string; tab: UiKey | null }

const ELEMENTS: Element[] = [
  { column: 'master_data.vat_codes.table.partner_group', value: (c) => c.values.partner, tab: 'nav.master_data.partner_vat_groups' },
  { column: 'master_data.vat_codes.table.product_group', value: (c) => c.values.product, tab: 'nav.master_data.product_service_vat_groups' },
  { column: 'master_data.vat_codes.table.rate', value: (c) => c.values.rate, tab: 'nav.master_data.vat_rates' },
  { column: 'master_data.vat_codes.table.direction', value: (c) => c.ui['master_data.vat_common.direction_expense'], tab: null },
  { column: 'master_data.vat_codes.table.method', value: (c) => c.values.method, tab: 'nav.master_data.calculation_methods' },
]

function Down() {
  return (
    <svg viewBox="0 0 12 24" className="mx-auto my-2 h-6 w-3 text-zinc-400" fill="none" aria-hidden="true">
      <path d="M6 1v20m-4-4 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ElementCard({ el, c }: { el: Element; c: C }) {
  const fromInvoice = el.tab === null
  return (
    <div
      className={
        fromInvoice
          ? 'flex flex-col gap-2 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3'
          : 'flex flex-col gap-2 rounded-lg border border-zinc-200 bg-white p-3'
      }
    >
      <div className="text-xs font-medium text-zinc-500">{c.ui[el.column]}</div>
      <div className="text-sm font-semibold text-zinc-950">{el.value(c)}</div>
      <div className="mt-auto text-xs/5 text-zinc-500">
        {fromInvoice ? (
          c.help.fromInvoice
        ) : (
          <>
            {c.help.tab} <span className="font-medium text-zinc-700">{c.ui[el.tab as UiKey]}</span>
          </>
        )}
      </div>
    </div>
  )
}

function Field({ label, children, mono = false }: { label: string; children: React.ReactNode; mono?: boolean }) {
  return (
    <div className="min-w-0">
      <div className="text-xs text-zinc-500">{label}</div>
      <div className={mono ? 'font-mono text-sm font-medium text-zinc-950' : 'text-sm font-medium text-zinc-950'}>{children}</div>
    </div>
  )
}

function Diagram({ c }: { c: C }) {
  return (
    <div inert className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-zinc-950/10 sm:p-6">
      <div className="grid grid-cols-1 gap-3 @md:grid-cols-2 @3xl:grid-cols-5">
        {ELEMENTS.map((el) => (
          <ElementCard key={el.column} el={el} c={c} />
        ))}
      </div>

      <Down />
      <p className="text-center text-xs font-medium text-zinc-500">{c.help.resolvesTo}</p>
      <Down />

      <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4">
        <div className="mb-3 text-xs font-semibold tracking-wide text-blue-800 uppercase">{c.ui['nav.master_data.vat_codes']}</div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3 @3xl:grid-cols-5">
          {ELEMENTS.map((el) => (
            <Field key={el.column} label={c.ui[el.column]}>
              {el.value(c)}
            </Field>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-blue-200 pt-3 @md:grid-cols-3">
          <Field label={c.ui['master_data.vat_codes.table.aift_code']} mono>
            {c.values.aiftCode}
          </Field>
          <Field label={c.ui['master_data.vat_codes.table.accounting_code']} mono>
            {c.values.accountingCode}
          </Field>
          <Field label={c.ui['master_data.vat_codes.table.effective']}>
            {c.help.effectiveFrom} <span className="tabular-nums">{EFFECTIVE_FROM}</span>
          </Field>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-zinc-600">
        <span>{c.help.vatDate}</span>
        <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 font-medium tabular-nums text-zinc-800">{VAT_DATE}</span>
        <span aria-hidden="true">✓</span>
        <span>{c.help.within}</span>
      </div>
    </div>
  )
}

export function VatCompositionFigure({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const c = vatCompositionCopy[locale]
  return (
    <Figure wide alt={c.help.alt} art={<Diagram c={c} />}>
      {children}
    </Figure>
  )
}
