// The two figures of the `exports` article: the Exportok tile page, and the
// Handover group of the invoice list's Workflow filter.
//
// Rebuilt 1:1 from aift-web (origin/main, 2027-01-01), class for class:
//   src/app/(app)/workspaces/[workspaceId]/exports/page.tsx
//     (the page frame: title, subtitle, divider, the two grids, the subheading)
//   src/app/(app)/workspaces/[workspaceId]/exports/_components/ExportTiles.tsx
//     (TileHead, LedgerTile, ProgramTileCard in its three drawn states)
//   src/components/ProgramIcon.tsx (size md, and the Ledger's table icon)
//   src/components/ProgramSettingsLink.tsx (the gear link on the own program's tile)
//   src/lib/accounting-programs.ts (which tile, in which state, in which order)
//   src/components/list-view/filter-bar.tsx (how the sheet's sections are built)
//   src/components/list-view/filter-sheet.tsx (the "More filters" panel)
//   src/components/list-view/filter-sheet-section.tsx (a filter's row in it)
//   src/components/list-view/multi-select-chip-dropdown.tsx (OptionList, grouped)
//   src/app/(app)/workspaces/[workspaceId]/invoices/page.tsx
//     (which filters sit in the sheet and in what order, and the Handover values)
//   src/app/(app)/workspaces/[workspaceId]/invoices/_components/list-filters.ts
//     (WF_VALUES.export, CONFIRMING_SOFTWARES)
//
// THE TILE PAGE, the state drawn and the code path of each part
//
//   A workspace whose Könyvelőprogram is RLB, "Az Exportoknál csak ez a program
//   látsszon" off (with it on the page redirects to the program, page.tsx
//   `exportsLanding`). programTiles() then gives:
//     own    rlb               ready  (availability 'always')
//     others business_central  set_as_own_first (switch on, no working
//                              connection, not the own program)
//            hessyn            ready
//            ima               set_as_own_first (mustBeOwn, own is rlb)
//            kontir, profit    ready
//            smartbooks        ask_us (allow_list, sending not switched on)
//   The own tile's sub line is `own_program`, the others' is the maker (IMA and
//   SMARTBooks have none). The own tile has the Settings link because RLB has a
//   settings page. The foot line is `last_handover` for RLB (one handover in
//   the fixture) and `no_handover` for the ready programs never handed over
//   to; SMARTBooks' foot is `ask_us`. No `set_program_hint`: a program is set.
//
//   The second grid is `sm:grid-cols-2 xl:grid-cols-3`. `xl:` is a viewport
//   query here as in the app, so the figure shows three columns on a window
//   from 1280px and two below it, as the app does at that window width.
//
// THE FILTER is not a control of its own: "Munkafolyamat" is one of the
// filters inside the invoice list's "További szűrők" panel (invoices/page.tsx
// `inline` keeps only Cég, Irány and Kódolás in the strip). The figure is that
// panel alone, 420px wide as in the app (`max-w-[420px]`), at the height of a
// 600px window, which is the smallest real container of the Handover group.
// State: a workspace with an accounting program that confirms (RLB) and no
// approval step on, so Workflow holds the Handover group only, with all four
// values; one company, so no Company filter; "To hand over" ticked, which is
// why the section is open (`defaultOpen={isSet}`) and its row carries the
// value, the count badge and the clear button. The six filters below it are
// closed. The panel's sm:hidden sections (the strip's own filters, shown in
// the panel only on a phone) are left out.
//
// Server components: every control is in its resting state and the screens
// are `inert`.
//
// ⚠️ MARKERS. Tiles: 1 after the page title, 2 left of the own tile's icon
// (on the tile's border: after the sub line it sat on the chevron in German),
// 3 after its last-handover line, 4 left of its Settings link, 5 after the
// dashed IMA tile's link, 6 after SMARTBooks' foot line. 3 and 4 are INSIDE
// the text and the link, never a new flex item of the `justify-between` row.
// Filter: 1 after the panel title, 2 right of the Workflow row's badge, 3
// after the group heading, 4 right of the ticked value.
//
// The aift-web files these figures copy, one `mirrors:` line each
// (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/_components/ExportTiles.tsx
// mirrors: src/components/ProgramIcon.tsx
// mirrors: src/components/ProgramSettingsLink.tsx
// mirrors: src/lib/accounting-programs.ts
// mirrors: src/components/list-view/filter-bar.tsx
// mirrors: src/components/list-view/filter-sheet.tsx
// mirrors: src/components/list-view/filter-sheet-section.tsx
// mirrors: src/components/list-view/multi-select-chip-dropdown.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/invoices/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/invoices/_components/list-filters.ts

import clsx from 'clsx'
import { XMarkIcon } from '@heroicons/react/16/solid'
import { ChevronRightIcon, Cog6ToothIcon, TableCellsIcon } from '@heroicons/react/20/solid'
import type { Locale } from '@/lib/i18n'
import { Badge } from '@/components/catalyst/badge'
import { Divider } from '@/components/catalyst/divider'
import { Heading, Subheading } from '@/components/catalyst/heading'
import { formatDate } from '../format'
import { AppScreen, Figure, Pin } from '../kit'
import { LAST_RLB_HANDOVER, copy, type UiKey } from './copy'
import { PROGRAM_ICON_SRC } from './icons'

type FigureProps = { locale: Locale; children?: React.ReactNode }

// ── Exportok: the tiles ─────────────────────────────────────────────────────

type ProgramKey = keyof typeof PROGRAM_ICON_SRC

// aift-web src/lib/accounting-programs.ts ACCOUNTING_PROGRAMS: the maker line
// and whether the icon's box is dark.
const PROGRAMS: Record<ProgramKey, { maker: string | null; onDark?: boolean }> = {
  business_central: { maker: 'Microsoft' },
  hessyn: { maker: 'Hessyn' },
  ima: { maker: null },
  kontir: { maker: 'Infotéka', onDark: true },
  profit: { maker: 'Eurosoft' },
  rlb: { maker: 'RLB-60' },
  smartbooks: { maker: null },
}

const BOX = 'flex shrink-0 items-center justify-center overflow-hidden border border-zinc-200 dark:border-zinc-700'

function ProgramIcon({ program }: { program: ProgramKey }) {
  return (
    <span
      className={clsx(
        BOX,
        'size-11 rounded-lg',
        'p-1',
        PROGRAMS[program].onDark ? 'bg-zinc-900 dark:bg-zinc-950' : 'bg-white dark:bg-zinc-100',
      )}
    >
      {/* next/image `unoptimized` renders a plain img with these attributes. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={PROGRAM_ICON_SRC[program]}
        alt=""
        width={36}
        height={36}
        decoding="async"
        className="size-full object-contain"
        style={{ color: 'transparent' }}
      />
    </span>
  )
}

function LedgerIcon() {
  return (
    <span className={clsx(BOX, 'size-11 rounded-lg', 'bg-zinc-50 dark:bg-zinc-800')}>
      <TableCellsIcon aria-hidden="true" className={clsx('size-6', 'text-zinc-500 dark:text-zinc-400')} />
    </span>
  )
}

const TILE = 'flex flex-col gap-3 rounded-xl border p-5'
const LINK_TILE =
  'group border-zinc-200 bg-white transition hover:border-zinc-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-600'

function TileHead({
  icon,
  name,
  sub,
  link,
  pin,
}: {
  icon: React.ReactNode
  name: string
  sub?: string | null
  link?: boolean
  /** A marker left of the icon: a zero-width item whose margin cancels the row's gap. */
  pin?: number
}) {
  return (
    <span className="flex items-center gap-3">
      {pin ? <Pin n={pin} at="left" cancel="-mr-3" /> : null}
      {icon}
      <span className="min-w-0 flex-1">
        <span
          className={clsx(
            'block truncate font-semibold text-zinc-900 dark:text-zinc-100',
            link && 'group-hover:text-blue-700 dark:group-hover:text-blue-300',
          )}
        >
          {name}
        </span>
        {sub && <span className="block text-xs/5 text-zinc-500 dark:text-zinc-400">{sub}</span>}
      </span>
      {link && (
        <ChevronRightIcon
          aria-hidden="true"
          className="size-5 shrink-0 text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300"
        />
      )}
    </span>
  )
}

function ProgramTile({
  program,
  state,
  t,
  own = false,
  foot,
  pins = {},
}: {
  program: ProgramKey
  state: 'ready' | 'ask_us' | 'set_as_own_first'
  t: (key: UiKey) => string
  own?: boolean
  /** The line at the bottom of a ready tile. */
  foot?: string
  pins?: { head?: number; foot?: number; settings?: number; link?: number }
}) {
  const name = t(`nav.exports.${program}`)
  const icon = <ProgramIcon program={program} />
  const sub = own ? t('exports_hub.own_program') : PROGRAMS[program].maker

  if (state === 'set_as_own_first') {
    return (
      <div data-state={state} className={clsx(TILE, 'border-dashed border-zinc-300 dark:border-zinc-600')}>
        <TileHead icon={icon} name={name} sub={sub} pin={pins.head} />
        <span className="text-sm text-zinc-500 dark:text-zinc-400">{t('exports_hub.set_as_own_first')}</span>
        <a className="mt-auto self-start text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
          {t('exports_hub.set_program_link')}
          {pins.link ? <Pin n={pins.link} at="right" cancel="" /> : null}
        </a>
      </div>
    )
  }

  const settings = own
  return (
    <div data-state={state} className={clsx(TILE, LINK_TILE, 'relative')}>
      <a className="rounded-xl after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-blue-500">
        <TileHead link icon={icon} name={name} sub={sub} pin={pins.head} />
      </a>
      <span className="text-sm text-zinc-500 dark:text-zinc-400">{t(`exports_hub.desc_${program}`)}</span>
      {(foot || settings) && (
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <span className="text-xs/5 text-zinc-500 tabular-nums dark:text-zinc-400">
            {foot}
            {pins.foot ? <Pin n={pins.foot} at="right" cancel="" /> : null}
          </span>
          {settings && (
            // ProgramSettingsLink. Its `pointer-coarse:-my-2.5 pointer-coarse:py-2.5`
            // (a taller hit area on touch, same layout) is left out: a phone
            // shows the desktop screen, and the site scopes only `pointer-fine:`.
            <a
              className={clsx(
                '-m-2 inline-flex items-center gap-1.5 rounded-lg p-2 text-sm/6 font-medium whitespace-nowrap text-zinc-600 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-zinc-400 dark:hover:text-white',
                'relative z-10',
              )}
            >
              {pins.settings ? <Pin n={pins.settings} at="left" cancel="-mr-1.5" /> : null}
              <Cog6ToothIcon aria-hidden="true" className="size-4 shrink-0" />
              <span className="self-baseline">{t('exports_hub.settings_link')}</span>
            </a>
          )}
        </div>
      )}
    </div>
  )
}

function TilesScreen({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const t = (key: UiKey) => c.ui[key]
  const lastHandover = t('exports_hub.last_handover').replace('{date}', formatDate(LAST_RLB_HANDOVER, locale))
  const never = t('exports_hub.no_handover')

  return (
    <div className="mx-auto max-w-screen-lg px-4 py-8">
      <Heading>
        {t('exports_hub.title')}
        <Pin n={1} at="right" cancel="" />
      </Heading>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{t('exports_hub.subtitle')}</p>
      <Divider className="my-6" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ProgramTile
          program="rlb"
          state="ready"
          own
          t={t}
          foot={lastHandover}
          pins={{ head: 2, foot: 3, settings: 4 }}
        />
        {/* LedgerTile */}
        <a className={clsx(TILE, LINK_TILE)}>
          <TileHead link name={t('nav.exports.ledger')} icon={<LedgerIcon />} />
          <span className="text-sm text-zinc-500 dark:text-zinc-400">{t('exports_hub.desc_ledger')}</span>
        </a>
      </div>

      <Subheading className="mt-8">{t('exports_hub.other_programs')}</Subheading>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <ProgramTile program="business_central" state="set_as_own_first" t={t} />
        <ProgramTile program="hessyn" state="ready" t={t} foot={never} />
        <ProgramTile program="ima" state="set_as_own_first" t={t} pins={{ link: 5 }} />
        <ProgramTile program="kontir" state="ready" t={t} foot={never} />
        <ProgramTile program="profit" state="ready" t={t} foot={never} />
        <ProgramTile program="smartbooks" state="ask_us" t={t} foot={t('exports_hub.ask_us')} pins={{ foot: 6 }} />
      </div>
    </div>
  )
}

export function ExportTilesFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={copy[locale].alt.tiles}
      wide
      zoomable={locale}
      art={
        <AppScreen>
          <TilesScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}

// ── Invoice list: More filters, Workflow open on the Handover group ─────────

/** The panel's width in the app (`max-w-[420px]`) and a 600px window's height. */
const SHEET_WIDTH = 420
const SHEET_HEIGHT = 600

// filter-sheet-section.tsx ChevronIcon
function SectionChevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className={clsx('size-3.5 shrink-0 text-zinc-400 transition-transform', open && 'rotate-90')}
    >
      <path
        fillRule="evenodd"
        d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.168 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

// filter-sheet-section.tsx FilterSheetSection. `summary` set = one value is
// chosen: the row names it, with the count badge and the clear button.
function SheetSection({
  label,
  summary,
  clearLabel,
  pin,
  children,
}: {
  label: string
  summary?: string
  clearLabel?: string
  pin?: number
  children?: React.ReactNode
}) {
  const open = !!summary
  return (
    <div className="border-b border-zinc-200 last:border-b-0 dark:border-zinc-800">
      <div className="flex items-center">
        <button
          type="button"
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-2 py-3 text-left text-sm font-medium text-zinc-800 dark:text-zinc-200"
        >
          <SectionChevron open={open} />
          <span className="shrink-0">{label}</span>
          {summary && (
            <span className="min-w-0 truncate font-normal text-zinc-500 dark:text-zinc-400">{summary}</span>
          )}
          {summary && <Badge color="blue">1</Badge>}
          {pin ? <Pin n={pin} at="right" cancel="-ml-2" /> : null}
        </button>
        {summary && (
          <button
            type="button"
            aria-label={clearLabel}
            className="ml-1 rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-3.5">
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        )}
      </div>
      <div className={clsx('space-y-3 pb-4', !open && 'hidden')}>{children}</div>
    </div>
  )
}

// multi-select-chip-dropdown.tsx OptionList, a checkbox row.
function OptionRow({ label, checked = false, pin }: { label: string; checked?: boolean; pin?: number }) {
  return (
    <label
      className={clsx(
        'flex w-full cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500',
        checked ? 'bg-blue-50 dark:bg-blue-900/30' : 'hover:bg-zinc-50 dark:hover:bg-zinc-800',
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        readOnly
        className="size-3.5 rounded border-zinc-300 text-blue-600 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-700"
      />
      <span className="truncate">{label}</span>
      {pin ? <Pin n={pin} at="right" cancel="-ml-2" /> : null}
    </label>
  )
}

function FilterSheetScreen({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const t = (key: UiKey) => c.ui[key]
  const group = t('invoices.list.filter_wf_group_export')

  return (
    // filter-sheet.tsx FilterSheet, open. `fixed inset-y-0 z-30` and the
    // slide-in animation are the app window's; here the panel is the screen.
    <div
      role="dialog"
      aria-label={t('list_view_filter.sheet.aria_label')}
      style={{ height: SHEET_HEIGHT }}
      className={clsx(
        'relative flex w-full max-w-[420px] flex-col bg-white shadow-2xl ring-1 ring-zinc-200',
        'dark:bg-zinc-900 dark:ring-zinc-800',
      )}
    >
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <span className="text-sm font-semibold text-zinc-900 dark:text-white">
          {t('list_view_filter.sheet.default_title')}
          <Pin n={1} at="right" cancel="" />
        </span>
        <button
          type="button"
          aria-label={t('list_view_filter.sheet.close')}
          className="rounded p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
        >
          <XMarkIcon className="size-4" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4">
        <SheetSection
          label={t('invoices.list.filter_workflow')}
          summary={t('invoices.list.filter_wf_export_pending')}
          clearLabel={t('list_view_filter.multi_dropdown.clear')}
          pin={2}
        >
          <div role="group" aria-label={group}>
            <div className="px-2 pb-0.5 pt-1 text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
              {group}
              <Pin n={3} at="right" cancel="" />
            </div>
            <OptionRow label={t('invoices.list.filter_wf_export_pending')} checked pin={4} />
            <OptionRow label={t('invoices.list.filter_wf_export_exported')} />
            <OptionRow label={t('invoices.list.filter_wf_export_changed')} />
            <OptionRow label={t('invoices.list.filter_wf_export_confirmed')} />
          </div>
        </SheetSection>
        <SheetSection label={t('invoices.list.filter_payment')} />
        <SheetSection label={t('invoices.list.filter_document')} />
        <SheetSection label={t('invoices.list.filter_partner')} />
        <SheetSection label={t('invoices.list.filter_source')} />
        <SheetSection label={t('invoices.list.filter_record')} />
        <SheetSection label={t('invoices.list.filter_processing')} />
      </div>

      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <button
          type="button"
          className="text-sm text-zinc-600 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          {t('list_view_filter.sheet.clear_all')}
        </button>
        <button
          type="button"
          className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {t('list_view_filter.sheet.done')}
        </button>
      </div>
    </div>
  )
}

export function HandoverFilterFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={copy[locale].alt.filter}
      zoomable={locale}
      zoomWidth={SHEET_WIDTH}
      art={
        // The panel is 420px wide in the app; the crop is the panel alone.
        <div className="mx-auto" style={{ maxWidth: SHEET_WIDTH }}>
          <AppScreen minWidth={SHEET_WIDTH}>
            <FilterSheetScreen locale={locale} />
          </AppScreen>
        </div>
      }
    >
      {children}
    </Figure>
  )
}
