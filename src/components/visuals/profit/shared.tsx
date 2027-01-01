// What the Profit and the Kontír.NET export pages have in common, rebuilt 1:1
// from aift-web (origin/main, 2027-01-01), class for class:
//
//   src/components/ExportPageTitle.tsx + src/components/ProgramIcon.tsx (size sm)
//   src/components/date-range/date-range-filter.tsx (the closed trigger, with the basis)
//   src/components/ui/segmented.tsx (inline, and inline + wrap)
//   the export card of
//     src/app/(app)/workspaces/[workspaceId]/exports/profit/_components/ProfitExportControls.tsx
//     src/app/(app)/workspaces/[workspaceId]/exports/kontir/_components/KontirExportControls.tsx
//
// The two export cards are separate components in the app. Their markup is the
// same class for class from the title down to the Generate row (compared
// 2027-01-01; Kontír.NET reads its state hint and its blocker names from its own
// messages, and adds the amber "Good to know" box, which this state does not
// show because no advisory is counted). Each figure is CSS-diffed against its
// own page, so a class that changes on one side only shows up there.
//
// THE STATE: the period chosen (the page's default, the closed previous month),
// the check answered, one blocker, so Generate file is disabled and the reason
// stands beside it (`disabledReason`). The card goes on with the Items table
// and Recent exports; the figure is cropped under the Generate row (see
// ExportCardCrop), so it does not pretend the card ends there.
//
// ⚠️ MARKERS (all beside the app's elements, in flex rows, or inline in a text
// line): 1 under the period trigger, 2 right of Invoices / Bank / Both, 3 right
// of the first figure, 4 above New / Exported / All, 5 left of Fix it here,
// 6 above Generate file.
//
// Server components; the screens are `inert`.

import clsx from 'clsx'
import { Button } from '@/components/catalyst/button'
import { Heading, Subheading } from '@/components/catalyst/heading'
import { Text } from '@/components/catalyst/text'
import { Pin } from '../kit'
import { PROGRAM_ICONS } from './icons'

// ── ExportPageTitle ─────────────────────────────────────────────────────────

/** ExportPageTitle.tsx with ProgramIcon size sm; `onDark` as in accounting-programs.ts. */
export function ExportTitle({
  program,
  onDark = false,
  title,
  subtitle,
}: {
  program: keyof typeof PROGRAM_ICONS
  onDark?: boolean
  title: string
  subtitle: string
}) {
  return (
    <>
      <div className="flex items-center gap-2.5">
        <span
          className={clsx(
            'flex shrink-0 items-center justify-center overflow-hidden border border-zinc-200 dark:border-zinc-700',
            'size-8 rounded-md',
            'p-0.5',
            onDark ? 'bg-zinc-900 dark:bg-zinc-950' : 'bg-white dark:bg-zinc-100',
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PROGRAM_ICONS[program]}
            alt=""
            width={36}
            height={36}
            className="size-full object-contain"
            // next/image writes this on its <img> (the alt text never shows while loading)
            style={{ color: 'transparent' }}
          />
        </span>
        <Heading className="min-w-0 self-baseline">{title}</Heading>
      </div>
      <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">{subtitle}</p>
    </>
  )
}

// ── The export card ─────────────────────────────────────────────────────────

// date-range-filter.tsx CalendarGlyph, verbatim.
function CalendarGlyph() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-4 text-blue-600 dark:text-blue-400">
      <path
        fillRule="evenodd"
        d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2ZM4.75 5.5c-.69 0-1.25.56-1.25 1.25V8h13V6.75c0-.69-.56-1.25-1.25-1.25H4.75Zm11.75 4h-13v5.75c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25V9.5Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

const CHEVRON_DOWN = '▾'

/** ui/segmented.tsx with `inline` (and `wrap`), class for class. */
function Segmented({
  label,
  wrap = false,
  value,
  options,
}: {
  label: string
  wrap?: boolean
  value: string
  options: Array<{ value: string; label: React.ReactNode }>
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={clsx(
        'inline-flex rounded-lg border p-0.5',
        wrap && 'max-w-full flex-wrap',
        'border-zinc-300 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800',
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            className={clsx(
              'inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-sm transition-colors',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
              active
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

export type ExportCardCopy = {
  exportTitle: string
  basis: string
  period: string
  modeLabel: string
  modeInvoices: string
  modeBank: string
  modeBoth: string
  exportableOf: string
  bankExportableOf: string
  stateLabel: string
  stateNew: string
  stateDone: string
  stateAll: string
  stateHint: string
  blockersTitle: string
  blocker: string
  fixHere: string
  generate: string
  blockedReason: string
}

export type ExportCardNumbers = {
  exportable: number
  bankExportable: number
  stateNew: number
  stateDone: number
  stateAll: number
  blocked: number
}

/**
 * The export card in mode Both, state New, with one blocker: the section of
 * ProfitExportControls / KontirExportControls down to the Generate row.
 */
export function ExportCard({ c, n }: { c: ExportCardCopy; n: ExportCardNumbers }) {
  const figures: Array<{ value: number; label: string }> = [
    { value: n.exportable, label: c.exportableOf },
    { value: n.bankExportable, label: c.bankExportableOf },
  ]
  const stateLabel = (label: string, count: number) => (
    <>
      {label}
      <span className="text-zinc-500 tabular-nums dark:text-zinc-400">{count}</span>
    </>
  )
  return (
    <section className="rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
      <Subheading className="!text-base">{c.exportTitle}</Subheading>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <Pin n={1} at="below" cancel="-mr-3" />
        {/* UrlDateRangeFilter, no focused period: DateRangeFilter's closed trigger */}
        <div className="relative inline-block">
          <button
            type="button"
            aria-expanded={false}
            aria-haspopup="dialog"
            className="inline-flex h-8 items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 text-sm font-medium text-zinc-800 hover:bg-blue-100 disabled:opacity-50 dark:border-blue-900 dark:bg-blue-950/40 dark:text-zinc-100 dark:hover:bg-blue-900/40"
          >
            <CalendarGlyph />
            <span className="font-normal text-zinc-500 dark:text-zinc-400">{c.basis}</span>
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">
              ·
            </span>
            <span className="tabular-nums">{c.period}</span>
            <span aria-hidden="true" className="text-xs text-zinc-500">
              {CHEVRON_DOWN}
            </span>
          </button>
        </div>
        <Segmented
          label={c.modeLabel}
          value="both"
          options={[
            { value: 'invoices', label: c.modeInvoices },
            { value: 'bank', label: c.modeBank },
            { value: 'both', label: c.modeBoth },
          ]}
        />
        <Pin n={2} at="right" cancel="-ml-3" />
      </div>

      <div aria-busy={false} className="transition-opacity">
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {figures.map((f, i) => (
            <div key={f.label} className="rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
              <div className="text-3xl font-semibold tabular-nums">
                {f.value}
                {i === 0 ? <Pin n={3} at="right" cancel="" /> : null}
              </div>
              <Text className="mt-1">{f.label}</Text>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Pin n={4} at="above" cancel="-mr-3" />
          <Segmented
            label={c.stateLabel}
            wrap
            value="new"
            options={[
              { value: 'new', label: stateLabel(c.stateNew, n.stateNew) },
              { value: 'done', label: stateLabel(c.stateDone, n.stateDone) },
              { value: 'all', label: stateLabel(c.stateAll, n.stateAll) },
            ]}
          />
          <Text className="!text-sm">{c.stateHint}</Text>
        </div>

        <Subheading className="mt-6 !text-base">{c.blockersTitle}</Subheading>
        <div className="mt-2 divide-y divide-zinc-100 dark:divide-zinc-800">
          <div className="flex flex-wrap items-center gap-3 py-2">
            <span className="w-10 shrink-0 text-right text-lg font-semibold tabular-nums">{n.blocked}</span>
            <span className="min-w-0 flex-1 text-sm text-zinc-800 dark:text-zinc-200">{c.blocker}</span>
            <Pin n={5} at="left" cancel="-ml-3" />
            <Button outline>{c.fixHere}</Button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Pin n={6} at="above" cancel="-mr-3" />
          <Button color="blue" disabled>
            {c.generate}
          </Button>
          <Text className="!text-sm">{c.blockedReason}</Text>
        </div>
      </div>
    </section>
  )
}

/**
 * The page frame around the export card, cropped a few pixels under the
 * Generate row: the negative margin pulls the frame's bottom padding (p-6 and
 * py-8), the card's bottom border and most of its bottom padding under the
 * screen's clip edge, in every language, whatever the card's height. The crop
 * is what tells the reader the card goes on (Items, Recent exports).
 */
export function ExportCardCrop({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: -(24 + 32 + 1 + 4) }}>
      <div className="bg-white p-6">
        <div className="mx-auto max-w-screen-lg px-4 py-8">
          <div className="grid grid-cols-1 gap-6">{children}</div>
        </div>
      </div>
    </div>
  )
}
