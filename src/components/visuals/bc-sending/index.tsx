// Two app screens for the business-central article's "Sending Invoices"
// section: the send page as it opens, and the send box after a send.
//
// Rebuilt 1:1 from aift-web (origin/main, 2026-12-07), class for class, with
// the real Catalyst components from the help mirror:
//   page wrapper + title row   exports/business-central/page.tsx
//                              + components/layout/PageTitleRow.tsx
//   Send everything            _components/BcPushAllButton.tsx (at rest)
//   tabs                       _components/BcExportTabs.tsx
//   filters, figures, list     _components/ReadinessShell.tsx (ReadinessShell,
//                              BlockerRow, BlockerInvoiceTable)
//   date control               components/date-range/date-range-filter.tsx (trigger)
//   send box                   _components/SendPanel.tsx (SendPanel at rest,
//                              PostingText, LineDetailText)
//   the run                    _components/SendPanel.tsx (RunBlock, RunItem,
//                              VatSetupGapHint) + bc-refusal.ts
//
// WHY THESE TWO SCREENS
//
//   The section is about a hundred lines of prose describing one page from
//   top to bottom: two figures, the send box under them, the list of what
//   stops the rest under that, each with its own controls. The order IS the
//   point (bc-send-page-history-and-order D4: figures, send, blockers), and a
//   reader who has the page in front of them is hunting for a control, which
//   is what a screen settles and prose can only describe.
//
//   The second screen is the part people get wrong: the four row states of a
//   finished send, and above all that "We do not know" and "Incomplete draft"
//   are not "Failed". Shown side by side with their reasons, the difference
//   reads at a glance.
//
// STATES DRAWN, AND WHY THE APP CAN PRODUCE THEM
//
//   Page: focus period off (the date control is the plain trigger), two
//   paired companies (so the company select shows), two sendable invoices
//   both ticked by hand (`picked` starts empty), write switch on and the
//   viewer holding push_to_accounting_system (so the send controls, the
//   Resolve row and Troubleshooting render), no run on the page and no
//   leftover attention line, no PDFs missing in Business Central (no backfill
//   line), the AIFT-id numbering off (no numbering note). The funnel adds up
//   the way get_bc_export_readiness does: 2 sendable + 146 already sent + 48
//   listed blockers + 18 not booked = 214. The open blocker row is
//   bookkeeping_not_approved, whose list holds all of its 2 invoices (no
//   "+ more").
//
//   Run: a finished send (RunBlock folds to the rows that need a person,
//   `needsAttention`, and offers "Show all 6"). The failed invoice is
//   sendable again, so it is in the list under the result and `resendable` is
//   1. The incomplete draft carries aift-api's `line_refused` prefix, which
//   readRefusedLine parses, and the VAT Posting Setup text with an empty
//   product group, which readVatPostingSetupGap recognises, so the row shows
//   the four-step sentence and the cause in words, with Business Central's
//   text verbatim under them. Business Central answers in English.
//
// MARKERS: a zero-width Pin is a flex item, so it goes only into flex rows
// whose free space is taken by a growing item (or none), and otherwise inline
// after a line's text. The legend under each screen in the article names
// what each number points at.
//
// A server component: links are anchors without href, buttons carry no
// handler, and the screen is `inert` regardless.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/business-central/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/business-central/_components/BcExportTabs.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/business-central/_components/BcPushAllButton.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/business-central/_components/ReadinessShell.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/business-central/_components/SendPanel.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/business-central/bc-refusal.ts
// mirrors: src/components/date-range/date-range-filter.tsx
// mirrors: src/components/layout/PageTitleRow.tsx
// mirrors: src/components/ProgramSettingsLink.tsx
// mirrors: src/components/ExportPageTitle.tsx
// mirrors: src/components/ProgramIcon.tsx

import clsx from 'clsx'
import { ChevronDownIcon, ChevronRightIcon, PaperClipIcon } from '@heroicons/react/16/solid'
import { Cog6ToothIcon } from '@heroicons/react/20/solid'
import type { Locale } from '@/lib/i18n'
import { Badge } from '@/components/catalyst/badge'
import { Button } from '@/components/catalyst/button'
import { Checkbox } from '@/components/catalyst/checkbox'
import { Divider } from '@/components/catalyst/divider'
import { Heading, Subheading } from '@/components/catalyst/heading'
import { Select } from '@/components/catalyst/select'
import { Text } from '@/components/catalyst/text'
import { formatAmount, formatDateTime } from '../format'
import { AppScreen, Figure, Pin } from '../kit'
import { ProgramTitleIcon } from '../program-icon'
import {
  ALT,
  BLOCKED_ROWS,
  PAGE,
  POSTING_TEXT,
  RESEND_POSTING,
  RESEND_ROW,
  RUN,
  RUN_ROWS,
  SEND_ROWS,
  UI,
  icu,
  splitTag,
  type RunRow,
  type SendRow,
  type UiKey,
} from './copy'

type FigureProps = { locale: Locale; children?: React.ReactNode }

/** The funnel table's floor is 48rem (768px) plus the panel's px-4: 800px. 816 is the screen width of a wide figure on a desktop window, so the screen is never zoomed there. */
const SCREEN_MIN_WIDTH = 816

function tr(locale: Locale) {
  const ui = UI[locale]
  return (key: UiKey, params: Record<string, string | number> = {}) => icu(ui[key], params, locale)
}

/** aift-web lib/format.ts formatQuantity. */
function formatQuantity(quantity: number, locale: Locale): string {
  const bcp = { en: 'en-GB', hu: 'hu-HU', de: 'de-DE' }[locale]
  return new Intl.NumberFormat(bcp, { minimumFractionDigits: 0, maximumFractionDigits: 5, useGrouping: 'always' } as Intl.NumberFormatOptions).format(quantity)
}

// ── Shared pieces ───────────────────────────────────────────────────────────

/** ReadinessShell.tsx Bar. */
function Bar({ value, total }: { value: number; total: number }) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
      <div className="h-full rounded-full bg-zinc-400 dark:bg-zinc-500" style={{ width: `${pct}%` }} />
    </div>
  )
}

/** SendPanel.tsx titleRow. */
function SendTitleRow({ locale, pin }: { locale: Locale; pin?: number }) {
  const t = tr(locale)
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <Subheading className="!text-base">
        {t('bc_invoice_push.title')}
        {pin ? <Pin n={pin} at="right" cancel="" /> : null}
      </Subheading>
      <a className="text-sm text-blue-600 underline dark:text-blue-400">{t('bc_push_history.title')}</a>
    </div>
  )
}

/** One row of the sendable list (SendPanel.tsx, with PostingText and LineDetailText). */
function SendListRow({
  row,
  posting,
  picked,
  locale,
  pin,
}: {
  row: SendRow
  posting: string
  picked: boolean
  locale: Locale
  pin?: number
}) {
  const t = tr(locale)
  const lines = row.lines
  return (
    <div className="flex items-start gap-3 py-2">
      <div className="pt-1">
        <Checkbox checked={picked} aria-label={row.number} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <a className="text-sm text-blue-600 underline dark:text-blue-400">{row.number}</a>
          <span className="text-sm whitespace-nowrap tabular-nums text-zinc-600 dark:text-zinc-400">
            {formatAmount(row.gross, row.currency, locale)}
          </span>
          {row.pmCode ? (
            <span className="rounded bg-indigo-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              {row.pmCode}
            </span>
          ) : (
            <span className="text-[11px] text-zinc-400 dark:text-zinc-500">{t('bc_invoice_push.pm_none')}</span>
          )}
          {row.hasFile ? (
            <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              <PaperClipIcon className="size-3" aria-hidden="true" />
              {t('bc_invoice_push.attachment.file')}
            </span>
          ) : (
            <span className="text-[11px] text-zinc-400 dark:text-zinc-500">{t('bc_invoice_push.attachment.no_file')}</span>
          )}
          {pin ? <Pin n={pin} at="right" cancel="-ml-2" /> : null}
        </div>
        <div className="wrap-anywhere text-xs text-zinc-500 dark:text-zinc-400">
          {[row.partner, row.company, row.issueDate].join(' · ')}
        </div>
        <div className="mt-0.5 text-xs break-words text-zinc-600 dark:text-zinc-400">
          <span className="text-zinc-400 dark:text-zinc-500">{t('bc_invoice_push.pd_label')}</span>{' '}
          <span>{posting}</span>
        </div>
        <div className="mt-0.5 text-xs break-words text-zinc-600 dark:text-zinc-400">
          <span className="text-zinc-400 dark:text-zinc-500">{t('bc_invoice_push.ld_label')}</span>{' '}
          {'single' in lines ? (
            <span>
              {t('bc_invoice_push.ld_single', {
                quantity: `${formatQuantity(lines.single.quantity, locale)} ${lines.single.unitCode}`,
                price: formatAmount(lines.single.unitCost, row.currency, locale),
              })}
            </span>
          ) : (
            <span>
              {t('bc_invoice_push.ld_many', { real: lines.real, total: lines.total })}
              {lines.withUnit > 0 && (
                <span className="ml-1.5 text-[11px] text-zinc-400 dark:text-zinc-500">
                  {t('bc_invoice_push.ld_units', { count: lines.withUnit })}
                </span>
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

/** The list header and rows of the send box (SendPanel.tsx). */
function SendList({
  rows,
  postings,
  picked,
  locale,
  rowPin,
}: {
  rows: SendRow[]
  postings: string[]
  picked: boolean
  locale: Locale
  rowPin?: number
}) {
  const t = tr(locale)
  const count = picked ? rows.length : 0
  const without = rows.filter((r) => !r.pmCode).length
  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200 pb-2 dark:border-zinc-700">
        <Checkbox checked={picked} aria-label="" />
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {t('bc_invoice_push.picked_summary', { count, total: rows.length })}
        </span>
        <Button color="blue" className="ml-auto" disabled={count === 0}>
          {t('bc_invoice_push.send_n', { count })}
        </Button>
      </div>
      <div className="mt-1 divide-y divide-zinc-100 dark:divide-zinc-800">
        {rows.map((r, i) => (
          <SendListRow
            key={r.number}
            row={r}
            posting={postings[i]}
            picked={picked}
            locale={locale}
            pin={i === 0 ? rowPin : undefined}
          />
        ))}
      </div>
      {without > 0 && <Text className="mt-2 !text-xs">{t('bc_invoice_push.pm_without', { count: without })}</Text>}
    </div>
  )
}

/** SendPanel.tsx: the Resolve row and the closed Troubleshooting section. */
function RepairAndDebug({ locale, pin }: { locale: Locale; pin?: number }) {
  const t = tr(locale)
  return (
    <>
      <div className="mt-4 border-t border-zinc-100 pt-3 dark:border-zinc-800">
        <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{t('bc_invoice_push.debug_group_repair')}</div>
        <div className="mt-1.5 flex flex-wrap items-start gap-3">
          <div>
            <Button outline className="max-sm:!whitespace-normal max-sm:text-left">
              {t('bc_invoice_push.resolve_check')}
            </Button>
          </div>
          <div>
            <Button outline className="max-sm:!whitespace-normal max-sm:text-left">
              {t('bc_invoice_push.cleanup_check')}
            </Button>
          </div>
          {pin ? <Pin n={pin} at="right" cancel="-ml-3" /> : null}
        </div>
      </div>
      <div className="mt-4 border-t border-zinc-100 pt-3 dark:border-zinc-800">
        <button type="button" className="flex w-full items-start gap-2 text-left text-xs text-zinc-500 dark:text-zinc-400">
          <ChevronRightIcon className="mt-0.5 size-4 shrink-0" />
          <span>
            <span className="font-medium text-zinc-700 dark:text-zinc-300">{t('bc_invoice_push.debug_title')}</span>{' '}
            {t('bc_invoice_push.debug_summary')}
          </span>
        </button>
      </div>
    </>
  )
}

// ── Screen 1: the send page as it opens ─────────────────────────────────────

const TAB_BASE = 'inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-medium transition-colors'
const TAB_ACTIVE = 'border-blue-600 text-zinc-950 dark:border-blue-500 dark:text-white'
const TAB_IDLE =
  'border-transparent text-zinc-500 hover:border-zinc-300 hover:text-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-200'

export function BcSendPageFigure({ locale, children }: FigureProps) {
  const t = tr(locale)
  const split = splitTag(t('bc_export_readiness.total_split_label', { sent: PAGE.alreadySent, count: PAGE.notBooked }), 'open')

  return (
    <Figure
      alt={ALT[locale].page}
      wide
      zoomable={locale}
      zoomWidth={SCREEN_MIN_WIDTH}
      art={
        <AppScreen minWidth={SCREEN_MIN_WIDTH}>
          <div className="mx-auto max-w-screen-lg px-4 py-8">
            {/* PageTitleRow */}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-3">
              <div className="min-w-0 flex-1 basis-56">
                {/* ExportPageTitle */}
                <div className="flex items-center gap-2.5">
                  <ProgramTitleIcon program="business_central" />
                  <Heading className="min-w-0 self-baseline">{t('nav.exports.business_central')}</Heading>
                </div>
              </div>
              <div className="flex max-w-full flex-wrap items-center gap-2">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  {/* ProgramSettingsLink */}
                  <a className="-m-2 inline-flex items-center gap-1.5 rounded-lg p-2 text-sm/6 font-medium whitespace-nowrap text-zinc-600 dark:text-zinc-400">
                    <Cog6ToothIcon aria-hidden="true" className="size-4 shrink-0" />
                    <span className="self-baseline">{t('exports_hub.settings_link')}</span>
                  </a>
                  {/* BcPushAllButton, at rest */}
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex">
                      <Pin n={1} at="above" cancel="" />
                      <Button className="self-baseline">{t('bc_push_menu.button')}</Button>
                    </div>
                    <p className="text-right text-xs text-zinc-500 dark:text-zinc-400">
                      {t('bc_push_menu.all_count', { invoices: PAGE.sendable, lines: PAGE.bankLines })}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* BcExportTabs */}
            <div className="mt-6">
              <nav className="-mb-px flex flex-wrap gap-x-6 gap-y-1 border-b border-zinc-200 dark:border-zinc-700">
                <a aria-current="page" className={clsx(TAB_BASE, TAB_ACTIVE)}>
                  {t('bc_export_tabs.invoices')}
                </a>
                <a className={clsx(TAB_BASE, TAB_IDLE)}>{t('bc_export_tabs.bank')}</a>
                <Pin n={2} at="right" cancel="-ml-6" />
              </nav>
            </div>
            <p className="mt-4 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">{t('bc_export_readiness.page_subtitle')}</p>

            <Divider className="my-6" />

            {/* ReadinessShell */}
            <div>
              <div className="flex flex-wrap items-end gap-3">
                <div className="relative inline-block">
                  <button
                    type="button"
                    aria-expanded="false"
                    aria-haspopup="dialog"
                    className="inline-flex h-8 items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 text-sm font-medium text-zinc-800 hover:bg-blue-100 disabled:opacity-50 dark:border-blue-900 dark:bg-blue-950/40 dark:text-zinc-100 dark:hover:bg-blue-900/40"
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-4 text-blue-600 dark:text-blue-400">
                      <path
                        fillRule="evenodd"
                        d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2ZM4.75 5.5c-.69 0-1.25.56-1.25 1.25V8h13V6.75c0-.69-.56-1.25-1.25-1.25H4.75Zm11.75 4h-13v5.75c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25V9.5Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="tabular-nums">{t('date_filter.all_time')}</span>
                    <span aria-hidden="true" className="text-xs text-zinc-500">
                      ▾
                    </span>
                  </button>
                </div>
                <Select defaultValue="" aria-label={t('bc_export_readiness.company_filter')} className="max-w-xs">
                  <option value="">{t('bc_export_readiness.all_companies')}</option>
                  {PAGE.companies.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </div>

              <div aria-busy={false} className="transition-opacity">
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
                    <div className="text-3xl font-semibold tabular-nums">{PAGE.sendable}</div>
                    <Text className="mt-1">{t('bc_export_readiness.sendable_label')}</Text>
                  </div>
                  <div className="rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
                    <div className="text-3xl font-semibold tabular-nums">{PAGE.total}</div>
                    <Text className="mt-1">{t('bc_export_readiness.total_label')}</Text>
                    <Text className="mt-1 !text-xs">
                      {split[0]}
                      <button
                        type="button"
                        aria-expanded={false}
                        aria-controls="bc-not-booked-list"
                        className="font-semibold text-zinc-950 underline dark:text-white"
                      >
                        {split[1]}
                      </button>
                      {split[2]}
                      <Pin n={3} at="right" cancel="" />
                    </Text>
                  </div>
                </div>

                {/* SendPanel */}
                <section className="mt-8 rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
                  <SendTitleRow locale={locale} pin={4} />
                  <Text className="mt-1 !text-xs">{t('bc_invoice_push.draft_only')}</Text>
                  <SendList rows={SEND_ROWS} postings={POSTING_TEXT[locale]} picked locale={locale} rowPin={5} />
                  <RepairAndDebug locale={locale} pin={6} />
                </section>

                <Subheading className="mt-8 !text-base">{t('bc_export_readiness.blockers_title')}</Subheading>
                <div className="mt-2 divide-y divide-zinc-100 dark:divide-zinc-800">
                  {PAGE.blockers.map((b) => {
                    const label = t(`bc_export_readiness.blocker.${b.key}` as UiKey)
                    if (b.key === 'no_entity') {
                      return (
                        <div key={b.key} className="flex items-center gap-3 py-3">
                          <span className="size-4 shrink-0" aria-hidden="true" />
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium">{label}</span>
                            <span className="mt-1 block max-w-sm">
                              <Bar value={b.count} total={PAGE.total} />
                            </span>
                          </span>
                          <Pin n={7} at="left" cancel="-mr-3" />
                          <Button outline className="shrink-0">
                            {t('bc_export_fix.fix_button')}
                          </Button>
                          <span className="shrink-0 text-sm font-semibold tabular-nums">{b.count}</span>
                        </div>
                      )
                    }
                    const open = b.key === 'bookkeeping_not_approved'
                    return (
                      <div key={b.key} className="py-3">
                        <button type="button" aria-expanded={open} className="flex w-full items-center gap-3 text-left">
                          {open ? (
                            <ChevronDownIcon className="size-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
                          ) : (
                            <ChevronRightIcon className="size-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium">{label}</span>
                            <span className="mt-1 block max-w-sm">
                              <Bar value={b.count} total={PAGE.total} />
                            </span>
                          </span>
                          <span className="shrink-0 text-sm font-semibold tabular-nums">{b.count}</span>
                        </button>
                        {open && (
                          <div className="mt-3 pl-7">
                            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                              <div className="min-w-0">
                                <Text className="!text-xs">{t('bc_export_readiness.blocker_help.bookkeeping_not_approved')}</Text>
                                <a className="mt-1 inline-block text-xs text-blue-600 underline dark:text-blue-400">
                                  {t('bc_export_readiness.fix_here')}
                                </a>
                                <Pin n={8} at="right" cancel="" />
                              </div>
                            </div>
                            <BlockerTable locale={locale} />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}

/** ReadinessShell.tsx BlockerInvoiceTable. */
function BlockerTable({ locale }: { locale: Locale }) {
  const t = tr(locale)
  const th = 'py-1 pr-3 text-left font-medium whitespace-nowrap'
  return (
    <div className="relative mt-3 overflow-x-auto">
      <table className="w-full min-w-[48rem] table-fixed text-left text-sm">
        <colgroup>
          <col className="w-[24%]" />
          <col className="w-[30%]" />
          <col className="w-[18%]" />
          <col className="w-[7rem]" />
          <col className="w-[10rem]" />
        </colgroup>
        <thead className="text-xs text-zinc-500 dark:text-zinc-400">
          <tr>
            <th className={th}>{t('bc_export_readiness.col_invoice')}</th>
            <th className={th}>{t('bc_export_readiness.col_partner')}</th>
            <th className={th}>{t('bc_export_readiness.col_company')}</th>
            <th className={th}>{t('bc_export_readiness.col_date')}</th>
            <th className="py-1 text-right font-medium whitespace-nowrap">{t('bc_export_readiness.col_amount')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {BLOCKED_ROWS.map((r) => (
            <tr key={r.number}>
              <td className="py-1.5 pr-3 align-top">
                <a className="wrap-anywhere text-blue-600 underline dark:text-blue-400">{r.number}</a>
              </td>
              <td className="py-1.5 pr-3 align-top">
                <span className="line-clamp-2 wrap-anywhere" title={r.partner}>
                  {r.partner}
                </span>
              </td>
              <td className="py-1.5 pr-3 align-top">
                <span className="line-clamp-2 wrap-anywhere" title={r.company}>
                  {r.company}
                </span>
              </td>
              <td className="py-1.5 pr-3 align-top whitespace-nowrap tabular-nums">{r.issueDate}</td>
              <td className="py-1.5 text-right align-top whitespace-nowrap tabular-nums">{formatAmount(r.gross, r.currency, locale)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Screen 2: the send box after a send ─────────────────────────────────────

/** SendPanel.tsx RUN_STATE_COLOR, for the states drawn; an incomplete draft is red. */
const STATE_COLOR = { created: 'lime', failed: 'red', unresolved: 'amber' } as const

/** The bar's segments in RUN_BAR order. */
const RUN_BAR = [
  { n: RUN.created, className: 'bg-lime-500' },
  { n: RUN.failed, className: 'bg-red-500' },
  { n: RUN.incomplete, className: 'bg-red-500' },
  { n: RUN.unknown, className: 'bg-amber-500' },
]

/** RunItem, for an invoice row of a finished send. */
function RunItemRow({ row, locale, pin }: { row: RunRow; locale: Locale; pin?: number }) {
  const t = tr(locale)
  const incomplete = row.state === 'unresolved' && row.code === 'line_refused'
  const refused = incomplete ? /^line (\d+) of (\d+) failed; draft (\S+) EXISTS with (\d+) line\(s\): /.exec(row.detail ?? '') : null
  const gap = /VAT Posting Setup does not exist\.[\s\S]*?VAT Bus\. Posting Group='([^']*)'/.exec(row.detail ?? '')
  const help = gap
    ? splitTag(t('bc_invoice_push.vat_setup_gap', { company: row.company, group: gap[1] }), 'help')
    : null
  return (
    <div className="py-2">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <a className="text-sm text-blue-600 underline dark:text-blue-400">{row.number}</a>
        <span className="text-sm whitespace-nowrap tabular-nums text-zinc-600 dark:text-zinc-400">
          {formatAmount(row.gross, row.currency, locale)}
        </span>
        <Badge color={incomplete ? 'red' : STATE_COLOR[row.state]}>
          {incomplete ? t('bc_invoice_push.run.state.draft_incomplete') : t(`bc_invoice_push.run.state.${row.state}` as UiKey)}
        </Badge>
        {row.bcNumber && <span className="font-mono text-xs">{row.bcNumber}</span>}
        {pin ? <Pin n={pin} at="right" cancel="-ml-2" /> : null}
      </div>
      <div className="wrap-anywhere text-xs text-zinc-500 dark:text-zinc-400">{[row.partner, row.company].join(' · ')}</div>
      {row.state === 'unresolved' && !incomplete && (
        <div className="mt-0.5 text-xs text-amber-700 dark:text-amber-300">{t('bc_invoice_push.unresolved')}</div>
      )}
      {refused && (
        <div className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
          {t('bc_invoice_push.run.reason.line_refused', {
            number: row.bcNumber ?? refused[3],
            line: Number(refused[1]),
            expected: Number(refused[2]),
            found: Number(refused[4]),
            cleanup: t('bc_invoice_push.cleanup_check'),
            resolve: t('bc_invoice_push.resolve_check'),
          })}
        </div>
      )}
      {help && (
        <span className="block mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
          {help[0]}
          <a className="underline decoration-zinc-950/30 hover:decoration-zinc-950 dark:decoration-white/30 dark:hover:decoration-white">
            {help[1]}
          </a>
          {help[2]}
        </span>
      )}
      {row.detail && <div className="mt-0.5 break-all text-xs text-zinc-600 dark:text-zinc-400">{row.detail}</div>}
    </div>
  )
}

export function BcSendRunFigure({ locale, children }: FigureProps) {
  const t = tr(locale)
  const done = RUN.created + RUN.failed + RUN.incomplete + RUN.unknown
  const tally: Array<[UiKey, number]> = [
    ['bc_invoice_push.run.tally.created', RUN.created],
    ['bc_invoice_push.run.tally.failed', RUN.failed],
    ['bc_invoice_push.run.tally.draft_incomplete', RUN.incomplete],
    ['bc_invoice_push.run.tally.unresolved', RUN.unknown],
  ]
  const title = t('bc_invoice_push.run.title_done')

  return (
    <Figure
      alt={ALT[locale].run}
      wide
      zoomable={locale}
      zoomWidth={SCREEN_MIN_WIDTH}
      art={
        <AppScreen minWidth={SCREEN_MIN_WIDTH}>
          <div className="px-4 pb-4">
            <section className="mt-8 rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
              <SendTitleRow locale={locale} />
              <Text className="mt-1 !text-xs">{t('bc_invoice_push.draft_only')}</Text>

              {/* RunBlock, finished */}
              <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-3 dark:border-zinc-700 dark:bg-zinc-800/40">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</span>
                  <span className="text-sm tabular-nums text-zinc-600 dark:text-zinc-400">
                    {t('bc_invoice_push.run.progress', { done, total: RUN.total })}
                  </span>
                  <Pin n={1} at="right" cancel="-ml-3" />
                </div>
                <div
                  role="progressbar"
                  aria-label={title}
                  aria-valuemin={0}
                  aria-valuemax={RUN.total}
                  aria-valuenow={done}
                  className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700"
                >
                  {RUN_BAR.map((s, i) => (
                    <span key={i} className={s.className} style={{ width: `${(s.n / RUN.total) * 100}%` }} />
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
                  {tally.map(([k, n]) => (
                    <span key={k}>{t(k, { count: n })}</span>
                  ))}
                </div>
                <Text className="mt-1 !text-xs">{[formatDateTime(RUN.createdAt, locale), RUN.createdBy].join(' · ')}</Text>
                <Text className="mt-1 !text-xs">{t('bc_invoice_push.run.resend_below', { count: 1 })}</Text>
                <div className="mt-2 divide-y divide-zinc-200 empty:hidden dark:divide-zinc-700">
                  {RUN_ROWS.map((r, i) => (
                    <RunItemRow key={r.number} row={r} locale={locale} pin={i + 2} />
                  ))}
                </div>
                <Button outline className="mt-2 !py-0.5 !text-xs">
                  {t('bc_invoice_push.run.show_all', { count: RUN.total })}
                </Button>
              </div>

              <SendList rows={[RESEND_ROW]} postings={[RESEND_POSTING[locale]]} picked={false} locale={locale} />
              <RepairAndDebug locale={locale} pin={5} />
            </section>
          </div>
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}
