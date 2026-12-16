// The invoice Overview tab's "References and other details" card, for the
// invoices article's "Other details printed on the invoice" subsection.
//
// Rebuilt 1:1 from aift-web origin/main (b93a614b, invoice-extra-data hand-port,
// 2026-12-14; unchanged on origin/staging 2026-12-16), class for class:
//   src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/
//     _components/ReferenceNumbersCard.tsx: the card, its heading, the grid,
//     one cell per reference number, then one per extra detail with its label,
//     source tags (SOURCE_TAG_CLASS), value, the corrected reading
//     ("PDF: {value}"), the line row ("Line: {lines}") and the led-to link
//     ("→ {list}: {value}")
// The entries and why each is a state the card renders are listed at ENTRIES
// in ./copy.ts (grouping, tag order and the led-to map follow
// src/lib/invoice-extra-data.ts).
//
// WIDTH. The grid is `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4`. Inside
// .app-screen `sm:` always applies (globals.css) and `xl:` follows the window,
// as in the app: four columns from a 1280 px window, two below it and in the
// phone's Enlarge view. The card has no width floor, so the screen keeps the
// default minWidth (640 px).
//
// A server component: the screen is `inert`, so the link points nowhere.
// Labels come from ./copy.ts, keyed by aift-web message key; the invoice is
// fictional.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/_components/ReferenceNumbersCard.tsx
// mirrors: src/lib/invoice-extra-data.ts

import type { Locale } from '@/lib/i18n'
import { fill } from '../approvals/copy'
import { AppScreen, Figure } from '../kit'
import { CODES, CONTRACT_NUMBER, ENTRIES, extraDataCopy, type Entry, type ExtraSource } from './copy'

type FigureProps = { locale: Locale; children?: React.ReactNode }
type Copy = (typeof extraDataCopy)[Locale]

/** ReferenceNumbersCard.tsx SOURCE_TAG_CLASS, verbatim. */
const SOURCE_TAG_CLASS =
  'rounded-md bg-zinc-100 px-1.5 py-0.5 text-[11px] font-normal text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'

function labelOf(c: Copy, e: Entry): string {
  if (e.key === 'other') return c.values.tariffLabel
  return c.ui[`invoices.extra_data.keys.${e.key}`]
}

function valueOf(c: Copy, e: Entry): string {
  switch (e.id) {
    case 'place':
      return c.values.place
    case 'placeId':
      return CODES.placeId
    case 'meter':
      return CODES.meter
    case 'tariff':
      return c.values.tariff
  }
}

function SourceTag({ c, s }: { c: Copy; s: ExtraSource }) {
  const ui = c.ui
  return (
    <span
      className={SOURCE_TAG_CLASS}
      title={
        s === 'nav'
          ? ui['invoices.extra_data.source_nav_title']
          : s === 'person'
            ? ui['invoices.extra_data.source_person_title']
            : ui['invoices.extra_data.source_pdf_title']
      }
      data-testid="extra-data-source"
    >
      {s === 'nav'
        ? ui['invoices.extra_data.source_nav']
        : s === 'person'
          ? ui['invoices.extra_data.source_person']
          : ui['invoices.extra_data.source_pdf']}
    </span>
  )
}

function CardScreen({ c }: { c: Copy }) {
  const ui = c.ui
  return (
    // 32px above, 16px at the sides, like the vat-lines figure: the app's
    // content panel pads 40px (SidebarLayout `lg:p-10`).
    <div className="bg-white px-4 pt-8 pb-4">
      <div data-testid="reference-numbers" className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-700">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
          {ui['invoices.detail.section_references']}
        </h2>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="min-w-0">
            <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{ui['invoices.detail.reference_contract']}</dt>
            <dd className="mt-1 break-words text-sm tabular-nums text-zinc-900 dark:text-zinc-100">{CONTRACT_NUMBER}</dd>
          </div>
          {ENTRIES.map((e) => (
            <div key={e.id} className="min-w-0" data-testid="extra-data-item" data-key={e.key}>
              <dt className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span className="wrap-anywhere">{labelOf(c, e)}</span>
                {e.sources.map((s) => (
                  <SourceTag key={s} c={c} s={s} />
                ))}
              </dt>
              <dd className="mt-1 break-words text-sm text-zinc-900 dark:text-zinc-100">{valueOf(c, e)}</dd>
              {e.original && (
                <dd className="mt-0.5 break-words text-xs text-zinc-500 dark:text-zinc-400" data-testid="extra-data-original">
                  {fill(ui['invoices.extra_data.original_value'], { value: e.original })}
                </dd>
              )}
              {e.lines.length > 0 && (
                <dd className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {fill(ui['invoices.extra_data.on_lines'], { lines: e.lines.join(', ') })}
                </dd>
              )}
              {e.ledTo && (
                <dd className="mt-0.5 text-xs" data-testid="extra-data-led-to">
                  <a
                    href="#"
                    title={ui['invoices.extra_data.led_to_title']}
                    className="wrap-anywhere text-zinc-500 hover:text-zinc-700 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
                  >
                    {fill(ui['invoices.extra_data.led_to'], { list: c.list, value: c.listValue })}
                  </a>
                </dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

export function ExtraDataCardFigure({ locale, children }: FigureProps) {
  const c = extraDataCopy[locale]
  return (
    <Figure
      alt={c.help.alt}
      wide
      zoomable={locale}
      art={
        <AppScreen>
          <CardScreen c={c} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}
