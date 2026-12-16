// The invoice's Lines & VAT tab with a narrowing custom category value, for
// the custom-categories article's "What happens to the line" list.
//
// Rebuilt 1:1 from aift-web (origin/staging plus PR #2584, commit f0186718,
// 2026-12-16), class for class:
//   src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/
//     _components/MergedLinesVatGrid.tsx: the toolbar summary, the table head,
//     MergedRow's cells, CategoryCell (the code and name, the badge row with
//     "Narrowed: {value}", "Verified", the confidence badge and the pencil) and
//     LineSuggestionNote (the three value_scope texts with their buttons)
//   src/components/custom-categories/LineCustomCategories.tsx: the second
//     header row (the list name and its "set for the empty lines" arrow) and
//     the band under each line (the line's value, or the empty marker)
//   src/components/custom-categories/CustomSourceBadge.tsx: the value's High
//     badge
//
// The four lines and why each is a state the grid renders are listed at
// LINES in ./copy.ts. Every line carries a resolved VAT code, so the VAT
// columns show "Resolved: see Advanced" and a green code chip and stay out of
// the way; the toolbar then has no button, only its summary.
//
// WIDTH. With this fixture the table is 743 px wide at its narrowest in hu
// and 772 px in en and de (measured on the real grid 2026-12-16; the floors
// are the description and category cells' 8rem, the elements cell's 10.75rem
// and the nowrap amounts). The screen's minWidth is that floor plus the 32 px
// of side padding, so the whole table shows without scrolling on a desktop
// window (an 816 px screen) and in the Enlarge view; the amounts were kept
// under 100,000 so it does.
//
// A server component: the screen is `inert`, so buttons carry no handlers
// and the badges' links point nowhere. CategoryCell wraps the label in
// VerifyOnInteract (an unstyled span that only attaches handlers) and the
// Category header in ConfidenceLabel (an unstyled span while nothing
// breathes); both spans are kept so the element tree is the app's. Labels
// come from ./copy.ts, keyed by aift-web message key; the invoice is
// fictional.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/_components/MergedLinesVatGrid.tsx
// mirrors: src/components/custom-categories/LineCustomCategories.tsx
// mirrors: src/components/custom-categories/CustomSourceBadge.tsx

import { ChevronDownIcon } from '@heroicons/react/16/solid'
import { ChevronRightIcon } from '@heroicons/react/20/solid'
import type { Locale } from '@/lib/i18n'
import { Badge } from '@/components/catalyst/badge'
import { fill } from '../approvals/copy'
import { AppScreen, Figure } from '../kit'
import { formatAmount } from '../format'
import { CATEGORIES, CURRENCY, INVOICE_ID, LINES, VAT_CODE, customCategoriesCopy, type Line } from './copy'

type FigureProps = { locale: Locale; children?: React.ReactNode }
type Copy = (typeof customCategoriesCopy)[Locale]

/** The table's widest floor (772 px, en and de) plus the 2 x 16 px side padding. */
const SCREEN_MIN_WIDTH = 804

/** The app's empty-value marker, an em dash, built from its code point. */
const EMPTY = String.fromCharCode(8212)

/** LineCustomCategories.tsx CUSTOM_BAND_GRID, verbatim. */
const CUSTOM_BAND_GRID = 'grid gap-x-6 gap-y-2 grid-cols-[repeat(auto-fill,minmax(13.5rem,1fr))]'

const TH = 'pb-2 pr-3 text-xs font-medium uppercase tracking-wide text-zinc-500'
const TH_RIGHT = 'pb-2 pr-3 text-right text-xs font-medium uppercase tracking-wide text-zinc-500'
const AMBER_BUTTON =
  'rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 hover:bg-amber-100 disabled:opacity-50 dark:border-amber-900/50 dark:bg-amber-900/20 dark:text-amber-200 dark:hover:bg-amber-900/30'
const PLAIN_BUTTON =
  'rounded-md border border-zinc-300 bg-white px-2 py-0.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700'

function PencilIcon({ hidden }: { hidden?: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-3.5 w-3.5"
      aria-hidden={hidden ? 'true' : undefined}
    >
      <path d="M5.433 13.917l1.262-3.155A4 4 0 017.58 9.42l6.92-6.918a2.121 2.121 0 013 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 01-.65-.65z" />
      <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0010 3H4.75A2.75 2.75 0 002 5.75v9.5A2.75 2.75 0 004.75 18h9.5A2.75 2.75 0 0017 15.25V10a.75.75 0 00-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5z" />
    </svg>
  )
}

const codeOf = (id: string) => CATEGORIES.find((c) => c.id === id)!.code

/** CategoryCell, resting state, for this fixture's lines. */
function CategoryCell({ c, line }: { c: Copy; line: Line }) {
  const ui = c.ui
  const note = line.note
  return (
    <div className="flex flex-col gap-1">
      <span data-field-path={`line_items.l${line.n}.category`} data-breathing="false">
        <span className="min-w-0 wrap-anywhere text-xs">
          <span className="font-mono tabular-nums text-zinc-400 dark:text-zinc-500">{`${codeOf(line.cat)} `}</span>
          <span className="text-zinc-900 dark:text-zinc-100">{c.categories[line.cat]}</span>
        </span>
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        {line.byPerson && (
          <Badge color="green" className="text-xs" title={c.rendered.verifiedTitle}>
            {ui['invoices.line_items_table.verified']}
          </Badge>
        )}
        {!line.byPerson && (
          <Badge color="green" className="text-xs">
            {ui['invoices.line_items_table.confidence_high']}
          </Badge>
        )}
        {line.inSet && (
          <a
            href="#"
            title={fill(ui['invoices.line_items_table.scope_tooltip'], { name: c.value.name })}
            className="min-w-0"
          >
            <Badge color="purple" className="text-xs wrap-anywhere">
              {fill(ui['invoices.line_items_table.scope_badge'], { name: c.value.name })}
            </Badge>
          </a>
        )}
        <button
          className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
          title={ui['invoices.line_items_table.override_category']}
          aria-label={ui['invoices.line_items_table.override_category']}
        >
          <PencilIcon />
        </button>
      </div>
      {note && (
        // LineSuggestionNote, source value_scope.
        <div className="flex flex-col gap-1">
          <p className="text-xs text-amber-800 wrap-anywhere dark:text-amber-200">
            {note.kind === 'scope_set'
              ? fill(ui['invoices.extra_data.scope_suggestion_line'], {
                  category: `${codeOf(note.cat)} ${c.categories[note.cat]}`,
                  value: c.value.name,
                })
              : note.kind === 'scope_review'
                ? fill(ui['invoices.extra_data.scope_review_line'], { value: c.value.name })
                : fill(ui['invoices.extra_data.value_suggestion_line'], { value: `${c.list}: ${c.value.name}` })}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" className={AMBER_BUTTON}>
              {note.kind === 'scope_review' ? ui['invoices.extra_data.ok'] : ui['invoices.extra_data.accept']}
            </button>
            {note.kind !== 'scope_review' && (
              <button type="button" className={PLAIN_BUTTON}>
                {ui['invoices.extra_data.dismiss']}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function LinesScreen({ c, locale }: { c: Copy; locale: Locale }) {
  const ui = c.ui
  const editLabel = fill(ui['master_data.custom_categories.lines.edit'], { list: c.list })
  return (
    // 32px above, 16px at the sides, like the vat-lines figure: the app's
    // content panel pads 40px (SidebarLayout `lg:p-10`).
    <div className="bg-white px-4 pt-8 pb-4">
      <section>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <span className="ml-auto text-xs text-zinc-500 dark:text-zinc-400">{c.rendered.summary}</span>
        </div>

        <div className="relative overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className={`w-12 ${TH}`}>{ui['invoices.line_items_table.line_number']}</th>
                <th className={TH}>{ui['invoices.line_items_table.description']}</th>
                <th className={TH_RIGHT}>{c.rendered.netHeader}</th>
                <th className={TH_RIGHT}>{ui['invoices.line_items_table.gross']}</th>
                <th className={TH}>
                  {/* ConfidenceLabel: an unstyled span while nothing breathes. */}
                  <span data-field-paths="line_items.l1.category,line_items.l2.category,line_items.l3.category,line_items.l4.category" data-breathing="false">
                    {ui['invoices.line_items_table.category']}
                  </span>
                </th>
                <th className={`w-[26rem] ${TH}`}>{ui['invoices.detail.lines.col_vat_elements']}</th>
                <th className={TH}>{ui['invoices.detail.lines.col_vat_code']}</th>
                <th className="w-10 pb-2">
                  <span className="sr-only">{ui['invoices.vat_panel.advanced']}</span>
                </th>
              </tr>
              {/* CustomListsHeader: the list's name, and the arrow that sets
                  a value on the lines still empty (line 4 is). */}
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <td />
                <td colSpan={7} className="pb-2 pr-3 pt-2">
                  <div className={CUSTOM_BAND_GRID}>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                        <span className="min-w-0 wrap-anywhere">{c.list}</span>
                        <button
                          type="button"
                          title={ui['master_data.custom_categories.lines.fill_empty']}
                          aria-label={c.rendered.fillAria}
                          className="inline-flex size-5 shrink-0 items-center justify-center rounded text-zinc-400 ring-1 ring-zinc-200 hover:bg-zinc-100 hover:text-zinc-600 disabled:opacity-50 dark:ring-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
                        >
                          <ChevronDownIcon className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            </thead>
            <tbody>
              {LINES.flatMap((line) => {
                const nn = String(line.n).padStart(2, '0')
                return [
                  <tr key={`l${line.n}`} className="align-top">
                    <td className="py-3 pr-3">
                      <span title={`${INVOICE_ID}/${nn}`} className="font-mono text-xs tabular-nums text-zinc-400">
                        {nn}
                      </span>
                    </td>
                    <td className="min-w-[8rem] py-3 pr-3 text-sm text-zinc-900 wrap-anywhere dark:text-zinc-100">
                      {c.descriptions[line.n]}
                    </td>
                    <td className="whitespace-nowrap py-3 pr-3 text-right text-sm tabular-nums text-zinc-700 dark:text-zinc-300">
                      {formatAmount(line.net, CURRENCY, locale)}
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        {ui['invoices.line_items_table.vat']} 27%
                      </div>
                    </td>
                    <td className="whitespace-nowrap py-3 pr-3 text-right text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                      {formatAmount(line.gross, CURRENCY, locale)}
                    </td>
                    <td className="min-w-[8rem] py-3 pr-3">
                      <CategoryCell c={c} line={line} />
                    </td>
                    <td className="min-w-[10.75rem] py-3 pr-3">
                      <span className="text-xs text-zinc-400">{ui['invoices.detail.lines.elements_collapsed']}</span>
                    </td>
                    <td className="py-3 pr-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="whitespace-nowrap rounded-md bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-300">
                          {VAT_CODE}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        aria-expanded={false}
                        aria-label={ui['invoices.vat_panel.advanced']}
                        title={ui['invoices.vat_panel.advanced']}
                        className="inline-flex size-6 items-center justify-center rounded text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
                      >
                        <ChevronRightIcon className="size-4 transition-transform" />
                      </button>
                    </td>
                  </tr>,
                  // LineCustomBand: the line's value for the list, in the same slot.
                  <tr key={`b${line.n}`} className="border-b border-zinc-100 dark:border-zinc-800">
                    <td />
                    <td colSpan={7} className="pb-3 pr-3">
                      <div className="-mt-1.5">
                        <div className={`${CUSTOM_BAND_GRID} items-start`}>
                          <div className="flex min-h-6 min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1">
                            {line.hasValue ? (
                              <span className="min-w-0 wrap-anywhere text-xs">
                                <span className="font-mono tabular-nums text-zinc-400 dark:text-zinc-500">{`${c.value.code} `}</span>
                                <span className="text-zinc-900 dark:text-zinc-100">{c.value.name}</span>
                              </span>
                            ) : (
                              <span className="text-xs text-zinc-400 dark:text-zinc-500">{EMPTY}</span>
                            )}
                            {line.hasValue && (
                              <Badge color="green" className="text-xs">
                                {ui['invoices.line_items_table.confidence_high']}
                              </Badge>
                            )}
                            <button
                              type="button"
                              title={editLabel}
                              aria-label={editLabel}
                              className="text-zinc-400 hover:text-zinc-600 disabled:opacity-50 dark:hover:text-zinc-300"
                            >
                              <PencilIcon hidden />
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>,
                ]
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export function NarrowedLinesFigure({ locale, children }: FigureProps) {
  const c = customCategoriesCopy[locale]
  return (
    <Figure
      alt={c.help.alt.lines}
      wide
      zoomable={locale}
      zoomWidth={SCREEN_MIN_WIDTH}
      art={
        <AppScreen minWidth={SCREEN_MIN_WIDTH}>
          <LinesScreen c={c} locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}
