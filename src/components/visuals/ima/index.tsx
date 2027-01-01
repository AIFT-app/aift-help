// App screens for the `ima` article: Settings ▸ IMA, the export page's To fix
// tab, the dialog before a send, and the Bank tab.
//
// Rebuilt 1:1 from aift-web (origin/main, 2026-12-31), class for class, with
// the real Catalyst components from the help mirror:
//
//   ImaSettingsFigure    settings/ima/page.tsx inside settings/layout.tsx
//                        (`mx-auto max-w-3xl`), WITHOUT the page's title block:
//                        SettingsSection + ImaConnectionSettings (SettingsField)
//                        and SettingsSection + ImaReadiness.
//   ImaTabsFigure        exports/ima/page.tsx (PageTitleRow, ExportPageTitle,
//                        ProgramSettingsLink, ImaExportTabs) + ImaPanel (the
//                        DateRangeFilter trigger, Segmented, ListTabs) +
//                        ImaTabs.tsx BlockedTab.
//   ImaSendDialogFigure  the same page on Ready (ImaPanel, ImaReady.tsx
//                        ReadyTable, ImaParts.tsx InvoiceCell) under
//                        ImaRun.tsx ConfirmSendDialog (catalyst/dialog.tsx).
//   ImaBankFigure        exports/ima/bank/page.tsx + ImaBankPanel.tsx (the
//                        Ready tab: the send button, the note, LineTable).
//
// THE STATES, each one the code produces:
//
//   Settings (cropped after Readiness's first row): a CONNECTED workspace after "Change details". That is the only
//   state that shows the connection fields and the Readiness block together:
//   the page draws Readiness only when connected, and a connected workspace
//   shows its connection as one line until the form is opened. The API key
//   field is empty, with the placeholder `api_key_placeholder_stored`: the key
//   is write-only and nothing ever reads it back, so that IS how the app masks
//   it. The "missing" lists and the Customer invoices row are <details>, closed
//   as they load.
//
//   To fix: blockerGroups() over three blocked invoices. A line without a
//   category is target kind `invoice`, so isUncodedGroup() gives it the Fix
//   button and, having no link, its invoices stand open. `line_wrong_side`
//   comes without targets (an invoice-level reason in _ima_push_facts): no
//   link, open, with its help sentence. No invoice is in two groups, so the
//   `blocked_overlap` line is not drawn.
//
//   Send dialog: sendSummary() of five ticked ready rows, two currencies (HUF
//   first), one new partner. The app's dialog is `fixed` and centred on the
//   window; here it is centred on the crop.
//
//   Bank: the Ready tab as it loads. defaultPicked() ticks the lines that have
//   a note (an invoice or a category), the two without one are not ticked, so
//   the header box is indeterminate, the button counts 2 and the
//   `unfinished_note` line counts 2.
//
// A server component: every control is in its resting state and the screens
// are `inert`. Hidden elements the app renders (the phone-only lines in the
// table cells) are kept, so the element tree matches the app's.
//
// ⚠️ MARKERS. Settings: 1 to 3 inside the three field labels, 4 above Test and
// save, 5 inside the Readiness heading, 6 right of Missing categories. To fix:
// 1 after the last tab, 2 inside the first card's title, 3 above Fix, 4 right
// of the first Invoices fold. Dialog: 1 to 4 inside
// the four labels (DialogBody clips on all sides, the labels have room), 5
// above Send. Bank: 1 right of the Bank tab, 2 after the last inner tab, 3
// right of the send button, 4 inside the AIFT note header, 5 beside the first
// "none".
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/ima/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/ima/_components/ImaConnectionSettings.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/ima/_components/ImaReadiness.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/layout.tsx
// mirrors: src/components/settings/SettingsSection.tsx
// mirrors: src/components/settings/SettingsField.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/view.ts
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/_components/ImaExportTabs.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/_components/ImaPanel.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/_components/ImaTabs.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/_components/ImaReady.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/_components/ImaRun.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/_components/ImaParts.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/bank/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/bank-view.ts
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/ima/_components/ImaBankPanel.tsx
// mirrors: src/components/ExportPageTitle.tsx
// mirrors: src/components/ProgramIcon.tsx
// mirrors: src/components/ProgramSettingsLink.tsx
// mirrors: src/components/layout/PageTitleRow.tsx
// mirrors: src/components/date-range/date-range-filter.tsx
// mirrors: src/components/list-view/list-tabs.tsx
// mirrors: src/components/ui/segmented.tsx

import clsx from 'clsx'
import { ChevronRightIcon, Cog6ToothIcon } from '@heroicons/react/20/solid'
import type { Locale } from '@/lib/i18n'
import { Badge } from '@/components/catalyst/badge'
import { Button } from '@/components/catalyst/button'
import { Checkbox } from '@/components/catalyst/checkbox'
import { DialogActions, DialogBody } from '@/components/catalyst/dialog'
import { Description, Field, Label } from '@/components/catalyst/fieldset'
import { Heading, Subheading } from '@/components/catalyst/heading'
import { Input } from '@/components/catalyst/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/catalyst/table'
import { Text } from '@/components/catalyst/text'
import { formatAmount, formatCount, formatDate } from '../format'
import { AppScreen, Figure, Pin } from '../kit'
import {
  BANK_ACCOUNT,
  BANK_ROWS,
  BANK_TAB_COUNTS,
  BLOCKED,
  CONNECTION,
  READY,
  SEND_SUMMARY,
  SEND_TAB_COUNTS,
  TAB_COUNTS,
  imaAlt,
  imaUi,
  type ImaUiKey,
  type InvoiceRow,
} from './copy'
import { IMA_ICON } from './icon'

type FigureProps = { locale: Locale; children?: React.ReactNode }
type T = (key: ImaUiKey) => string

const tFor =
  (locale: Locale): T =>
  (key) =>
    imaUi[locale][key]

// catalyst/text.tsx TextLink's own classes (the figure draws links as plain anchors).
const TEXT_LINK =
  'text-zinc-950 underline decoration-zinc-950/50 data-hover:decoration-zinc-950 dark:text-white dark:decoration-white/50 dark:data-hover:decoration-white'

// ── Settings ▸ IMA ──────────────────────────────────────────────────────────

// SettingsSection.tsx SECTION_HEADING, verbatim.
const SECTION_HEADING = 'text-base/7 font-semibold text-zinc-950 dark:text-white'

function SettingsSection({
  title,
  pin,
  description,
  children,
}: {
  title: string
  pin?: number
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-10 first:mt-0">
      <div className="flex items-center justify-between gap-4">
        <h2 className={SECTION_HEADING}>
          {title}
          {pin ? <Pin n={pin} at="right" cancel="" /> : null}
        </h2>
      </div>
      {description && <Text className="mt-1">{description}</Text>}
      <div className="mt-4">{children}</div>
    </section>
  )
}

// SettingsField.tsx CONTROL, verbatim.
const FIELD = { sm: '[&>[data-slot=control]]:max-w-[10rem]', md: '[&>[data-slot=control]]:max-w-sm' } as const

// ImaReadiness.tsx SUMMARY / CHEVRON / ROW / HEAD / LABEL / LINE, verbatim.
const R_DETAILS = 'group mt-2'
const R_SUMMARY =
  'flex cursor-pointer list-none items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 [&::-webkit-details-marker]:hidden'
const R_CHEVRON = 'size-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-90'
const R_ROW = 'py-4 first:pt-0 last:pb-0'
const R_HEAD = 'flex flex-wrap items-center gap-x-3 gap-y-1'
const R_LABEL = 'text-sm font-medium text-zinc-950 dark:text-white'
const R_LINE = 'mt-1 text-sm tabular-nums text-zinc-700 dark:text-zinc-300'

function SettingsScreen({ locale }: { locale: Locale }) {
  const t = tFor(locale)
  return (
    <div className="bg-white p-6">
      <div className="mx-auto max-w-3xl">
        <SettingsSection title={t('settings.ima.connection_title')}>
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Badge color="green">{t('settings.ima.state_connected')}</Badge>
              <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{t('settings.ima.connected_since')}</span>
            </div>
            <form className="mt-6 space-y-6">
              <Field className={FIELD.md}>
                <Label>
                  {t('settings.ima.api_key_label')}
                  <Pin n={1} at="right" cancel="" />
                </Label>
                <Description>{t('settings.ima.api_key_help')}</Description>
                <Input type="password" readOnly placeholder={t('settings.ima.api_key_placeholder_stored')} />
              </Field>
              <Field className={FIELD.md}>
                <Label>
                  {t('settings.ima.api_user_label')}
                  <Pin n={2} at="right" cancel="" />
                </Label>
                <Description>{t('settings.ima.api_user_help')}</Description>
                <Input readOnly value={CONNECTION.apiUser} />
              </Field>
              <Field className={FIELD.sm}>
                <Label>
                  {t('settings.ima.company_code_label')}
                  <Pin n={3} at="right" cancel="" />
                </Label>
                <Description>{t('settings.ima.company_code_help')}</Description>
                <Input readOnly value={CONNECTION.companyCode} />
              </Field>
              <Field className={FIELD.md}>
                <Label>{t('settings.ima.company_name_label')}</Label>
                <Description>{t('settings.ima.company_name_help')}</Description>
                <Input readOnly value={CONNECTION.companyName} />
              </Field>

              <div className="flex flex-wrap items-center gap-3">
                <Pin n={4} at="above" cancel="-mr-3" />
                <Button type="submit">{t('settings.ima.test_and_save')}</Button>
                <Button plain>{t('settings.ima.cancel')}</Button>
              </div>
            </form>
          </div>
        </SettingsSection>

        <SettingsSection
          title={t('settings.ima.readiness_title')}
          pin={5}
          description={t('settings.ima.readiness_description')}
        >
          <div className="divide-y divide-zinc-200 dark:divide-zinc-700">
            <div className={R_ROW}>
              <div className={R_HEAD}>
                <span className={R_LABEL}>{t('settings.ima.gla_title')}</span>
                <Badge color="amber">{t('settings.ima.readiness_missing')}</Badge>
              </div>
              <p className={R_LINE}>{t('settings.ima.readiness_gla')}</p>
              <details className={R_DETAILS}>
                <summary className={R_SUMMARY}>
                  <ChevronRightIcon aria-hidden="true" className={R_CHEVRON} />
                  {t('settings.ima.readiness_missing_categories')}
                  <Pin n={6} at="right" cancel="-ml-2" />
                </summary>
              </details>
            </div>

            <div className={R_ROW}>
              <div className={R_HEAD}>
                <span className={R_LABEL}>{t('settings.ima.vat_title')}</span>
                <Badge color="green">{t('settings.ima.readiness_ok')}</Badge>
              </div>
              <p className={R_LINE}>{t('settings.ima.readiness_vat')}</p>
            </div>

            <details className="group/income py-4">
              <summary className={`${R_SUMMARY} font-medium`}>
                <ChevronRightIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-zinc-400 transition-transform group-open/income:rotate-90"
                />
                {t('settings.ima.readiness_income_title')}
              </summary>
            </details>

            <div className={R_ROW}>
              <div className={R_HEAD}>
                <span className={R_LABEL}>{t('settings.ima.readiness_partners_label')}</span>
              </div>
              <p className={R_LINE}>{t('settings.ima.partners_read')}</p>
              <details className={R_DETAILS}>
                <summary className={R_SUMMARY}>
                  <ChevronRightIcon aria-hidden="true" className={R_CHEVRON} />
                  {t('settings.ima.readiness_partners_created')}
                </summary>
              </details>
            </div>
          </div>
        </SettingsSection>
      </div>
    </div>
  )
}

/**
 * The crop: the connection form and the Readiness block down to its first row
 * (GL numbers, with the folded list of what is missing). The rows under it
 * (VAT keys, Customer invoices, Partners) repeat the same pattern.
 */
// German wraps one description line more, so its first Readiness row ends 48px lower.
const SETTINGS_CLIP: Record<Locale, number> = { en: 892, hu: 892, de: 940 }

export function ImaSettingsFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={imaAlt[locale].settings}
      wide
      zoomable={locale}
      art={
        <AppScreen clipHeight={SETTINGS_CLIP[locale]}>
          <SettingsScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}

// ── The export page's shell (exports/ima/page.tsx, bank/page.tsx) ───────────

// ImaExportTabs.tsx, verbatim.
const X_TAB =
  'inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-medium transition-colors'
const X_TAB_ACTIVE = 'border-blue-600 text-zinc-950 dark:border-blue-500 dark:text-white'
const X_TAB_IDLE =
  'border-transparent text-zinc-500 hover:border-zinc-300 hover:text-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-200'

function ExportPage({
  locale,
  active,
  bankPin,
  children,
}: {
  locale: Locale
  active: 'invoices' | 'bank'
  /** The marker beside the Bank tab (the Bank figure). */
  bankPin?: number
  children: React.ReactNode
}) {
  const t = tFor(locale)
  return (
    <div className="bg-white p-6">
      <div className="mx-auto max-w-screen-lg px-4 py-8">
        {/* PageTitleRow align="baseline" */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-3">
          <div className="min-w-0 flex-1 basis-56">
            {/* ExportPageTitle */}
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-md border border-zinc-200 bg-white p-0.5 dark:border-zinc-700 dark:bg-zinc-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMA_ICON} alt="" width={36} height={36} className="size-full object-contain" style={{ color: 'transparent' }} />
              </span>
              <Heading className="min-w-0 self-baseline">{t('nav.exports.ima')}</Heading>
            </div>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              {t(active === 'bank' ? 'ima_bank.page_subtitle' : 'ima_export.page_subtitle')}
            </p>
          </div>
          <div className="flex max-w-full flex-wrap items-center gap-2">
            {/* ProgramSettingsLink, without its two `pointer-coarse:` classes: a phone
                shows the desktop screen here, and they would grow the link by 4px. */}
            <a className="-m-2 inline-flex items-center gap-1.5 rounded-lg p-2 text-sm/6 font-medium whitespace-nowrap text-zinc-600 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-zinc-400 dark:hover:text-white">
              <Cog6ToothIcon aria-hidden="true" className="size-4 shrink-0" />
              <span className="self-baseline">{t('exports_hub.settings_link')}</span>
            </a>
          </div>
        </div>
        <div className="mt-6 mb-6">
          <nav className="-mb-px flex flex-wrap gap-x-6 gap-y-1 border-b border-zinc-200 dark:border-zinc-700">
            <a aria-current={active === 'invoices' ? 'page' : undefined} className={clsx(X_TAB, active === 'invoices' ? X_TAB_ACTIVE : X_TAB_IDLE)}>
              {t('ima_export_tabs.invoices')}
            </a>
            <a aria-current={active === 'bank' ? 'page' : undefined} className={clsx(X_TAB, active === 'bank' ? X_TAB_ACTIVE : X_TAB_IDLE)}>
              {t('ima_export_tabs.bank')}
            </a>
            {bankPin ? <Pin n={bankPin} at="right" cancel="-ml-6" /> : null}
          </nav>
        </div>
        {children}
      </div>
    </div>
  )
}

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

/** The closed DateRangeFilter trigger at "All time". `basis`: the invoice tab's date basis half. */
function PeriodTrigger({ t, basis }: { t: T; basis?: boolean }) {
  return (
    <div className="relative inline-block">
      <button
        type="button"
        aria-expanded={false}
        aria-haspopup="dialog"
        className="inline-flex h-8 items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 text-sm font-medium text-zinc-800 hover:bg-blue-100 disabled:opacity-50 dark:border-blue-900 dark:bg-blue-950/40 dark:text-zinc-100 dark:hover:bg-blue-900/40"
      >
        <CalendarGlyph />
        {basis && (
          <>
            <span className="font-normal text-zinc-500 dark:text-zinc-400">{t('date_filter.basis_short_delivery')}</span>
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">
              ·
            </span>
          </>
        )}
        <span className="tabular-nums">{t('date_filter.all_time')}</span>
        <span aria-hidden="true" className="text-xs text-zinc-500">
          {CHEVRON_DOWN}
        </span>
      </button>
    </div>
  )
}

/** list-tabs.tsx ListTabs. `pin`: a marker after the last tab, in the strip's free space. */
function ListTabs({ tabs, activeKey, pin }: { tabs: { key: string; label: string; count: string }[]; activeKey: string; pin?: number }) {
  return (
    <div role="tablist" className="flex flex-wrap border-b border-zinc-200 dark:border-zinc-700">
      {tabs.map((tab) => {
        const isActive = tab.key === activeKey
        return (
          <button
            key={tab.key}
            role="tab"
            type="button"
            aria-selected={isActive}
            className={clsx(
              '-mb-px flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors',
              isActive
                ? 'border-blue-500 text-zinc-950 dark:text-white'
                : 'border-transparent text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200',
            )}
          >
            <span>{tab.label}</span>
            <Badge color={isActive ? 'blue' : 'zinc'}>{tab.count}</Badge>
          </button>
        )
      })}
      {pin ? <Pin n={pin} at="right" cancel="" /> : null}
    </div>
  )
}

/** ImaPanel's section down to the tab strip: title, period, direction, the four tabs. */
function InvoicePanel({
  locale,
  tab,
  counts,
  tabsPin,
  children,
}: {
  locale: Locale
  tab: 'ready' | 'blocked'
  counts: Record<'ready' | 'blocked' | 'stuck' | 'sent', number>
  tabsPin?: number
  children: React.ReactNode
}) {
  const t = tFor(locale)
  const SEG = 'inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
  return (
    <section className="rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
      <Subheading className="!text-base">{t('ima_export.send_title')}</Subheading>

      <div className="mt-3 flex flex-wrap items-end gap-3">
        <PeriodTrigger t={t} basis />
        {/* Segmented inline */}
        <div
          role="radiogroup"
          aria-label={t('ima_export.dir_label')}
          className="inline-flex rounded-lg border border-zinc-300 bg-zinc-100 p-0.5 dark:border-zinc-700 dark:bg-zinc-800"
        >
          <button type="button" role="radio" aria-checked={true} className={clsx(SEG, 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white')}>
            {t('ima_export.dir_expense')}
          </button>
          <button type="button" role="radio" aria-checked={false} className={clsx(SEG, 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100')}>
            {t('ima_export.dir_income')}
          </button>
        </div>
      </div>

      <div aria-busy={false} className="mt-4 transition-opacity">
        <ListTabs
          tabs={(['ready', 'blocked', 'stuck', 'sent'] as const).map((k) => ({
            key: k,
            label: t(`ima_export.tab_${k}`),
            count: formatCount(counts[k], locale),
          }))}
          activeKey={tab}
          pin={tabsPin}
        />
        <div role="tabpanel" className="mt-3">
          {children}
        </div>
      </div>
    </section>
  )
}

// ── To fix (ImaTabs.tsx BlockedTab) ─────────────────────────────────────────

function BlockedGroup({
  locale,
  title,
  titlePin,
  help,
  count,
  action,
  open,
  invoicesPin,
  rows,
}: {
  locale: Locale
  title: string
  titlePin?: number
  help?: string
  count: string
  /** The Fix button or the link to the place of the fix, with its marker. */
  action?: React.ReactNode
  /** `open={!href}`: a cause with no link shows its invoices from the start. */
  open: boolean
  invoicesPin?: number
  rows: readonly InvoiceRow[]
}) {
  const t = tFor(locale)
  return (
    <li className="rounded-lg border border-zinc-200 dark:border-zinc-700">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 px-4 py-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-zinc-950 dark:text-white">
            {title}
            {titlePin ? <Pin n={titlePin} at="right" cancel="" /> : null}
          </p>
          {help && <p className="mt-1 max-w-prose text-xs text-zinc-600 dark:text-zinc-400">{help}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-4 text-sm">
          <span className="tabular-nums text-zinc-500 dark:text-zinc-400">{count}</span>
          {action}
        </div>
      </div>
      <details className="group border-t border-zinc-200 dark:border-zinc-700" open={open}>
        <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400 [&::-webkit-details-marker]:hidden">
          <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-90" />
          {t('ima_export.group_invoices')}
          {invoicesPin ? <Pin n={invoicesPin} at="right" cancel="-ml-2" /> : null}
        </summary>
        <ul className="divide-y divide-zinc-100 px-4 pb-2 dark:divide-zinc-800">
          {rows.map((r) => (
            <li
              key={r.number}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 py-1.5 text-sm sm:grid-cols-[minmax(0,1fr)_6.5rem_9rem]"
            >
              <span className="min-w-0">
                <a className="font-medium text-zinc-900 hover:underline dark:text-zinc-100">{r.number}</a>
                <span className="block truncate text-xs text-zinc-500 dark:text-zinc-400">{r.partner}</span>
              </span>
              <span className="hidden whitespace-nowrap tabular-nums text-zinc-600 sm:block dark:text-zinc-400">
                {formatDate(r.date, locale)}
              </span>
              <span className="text-right whitespace-nowrap tabular-nums text-zinc-900 dark:text-zinc-100">
                {formatAmount(r.gross, r.currency, locale)}
              </span>
            </li>
          ))}
        </ul>
      </details>
    </li>
  )
}

function TabsScreen({ locale }: { locale: Locale }) {
  const t = tFor(locale)
  return (
    <ExportPage locale={locale} active="invoices">
      <InvoicePanel locale={locale} tab="blocked" counts={TAB_COUNTS} tabsPin={1}>
        <ul className="mt-3 space-y-3">
          <BlockedGroup
            locale={locale}
            title={t('ima_export.group_line_no_ledger_number_invoice')}
            titlePin={2}
            count={t('ima_export.group_count#2')}
            action={
              <>
                <Pin n={3} at="above" cancel="-mr-4" />
                <Button outline>{t('ima_export.fix_uncoded')}</Button>
              </>
            }
            open
            invoicesPin={4}
            rows={BLOCKED.uncoded}
          />
          <BlockedGroup
            locale={locale}
            title={t('ima_export.blocker_line_wrong_side')}
            help={t('ima_export.group_line_wrong_side_help')}
            count={t('ima_export.group_count#1')}
            open
            rows={BLOCKED.wrongSide}
          />
        </ul>
      </InvoicePanel>
    </ExportPage>
  )
}

/** The cards' titles and the invoice rows wrap badly under 720px. */
const TABS_MIN_WIDTH = 720

export function ImaTabsFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={imaAlt[locale].tabs}
      wide
      zoomable={locale}
      zoomWidth={TABS_MIN_WIDTH}
      art={
        <AppScreen minWidth={TABS_MIN_WIDTH}>
          <TabsScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}

// ── Ready, under the dialog (ImaReady.tsx ReadyTable, ImaParts.tsx InvoiceCell)

function ReadyNotes({ r, t }: { r: InvoiceRow; t: T }) {
  if (!r.partnerNew) return null
  return (
    <div className="flex flex-col items-start gap-1">
      <Badge color="sky" className="whitespace-nowrap">
        {t('ima_export.badge_new_partner')}
      </Badge>
    </div>
  )
}

function ReadyScreen({ locale }: { locale: Locale }) {
  const t = tFor(locale)
  return (
    <ExportPage locale={locale} active="invoices">
      <InvoicePanel locale={locale} tab="ready" counts={SEND_TAB_COUNTS}>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button>{t('ima_export.send_button')}</Button>
        </div>
        <Text className="mt-2">{t('ima_export.new_partners')}</Text>
        <Table className="mt-3">
          <TableHead>
            <TableRow>
              <TableHeader className="w-10 !px-2 sm:!px-4">
                <Checkbox aria-label={t('ima_export.select_all')} checked />
              </TableHeader>
              <TableHeader>{t('ima_export.col_invoice')}</TableHeader>
              <TableHeader className="hidden whitespace-nowrap sm:table-cell">{t('ima_export.col_date')}</TableHeader>
              <TableHeader className="hidden text-right whitespace-nowrap sm:table-cell">{t('ima_export.col_gross')}</TableHeader>
              <TableHeader className="hidden sm:table-cell">{t('ima_export.col_notes')}</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {READY.map((r) => (
              <TableRow key={r.number}>
                <TableCell className="w-10 !px-2 align-top sm:!px-4">
                  <Checkbox aria-label={t('ima_export.select_one').replace('{number}', r.number)} checked />
                </TableCell>
                {/* InvoiceCell, with the row's fold-out arrow as `leading` */}
                <TableCell className="min-w-0 align-top">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-expanded={false}
                      aria-label={t('ima_export.lines_toggle').replace('{number}', r.number)}
                      className="-m-2 rounded p-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                    >
                      <ChevronRightIcon aria-hidden="true" className="size-4 transition-transform" />
                    </button>
                    <a className="font-medium text-zinc-900 hover:underline dark:text-zinc-100">{r.number}</a>
                  </div>
                  <div className="max-w-xs truncate text-xs text-zinc-500 max-sm:w-0 max-sm:min-w-full dark:text-zinc-400 pl-6">
                    {r.partner}
                  </div>
                  <div className="text-xs whitespace-nowrap tabular-nums text-zinc-500 sm:hidden dark:text-zinc-400 pl-6">
                    {formatDate(r.date, locale)} · {formatAmount(r.gross, r.currency, locale)}
                  </div>
                  <div className="mt-2 w-0 min-w-full whitespace-normal sm:hidden pl-6">
                    <ReadyNotes r={r} t={t} />
                  </div>
                </TableCell>
                <TableCell className="hidden align-top whitespace-nowrap tabular-nums sm:table-cell">
                  {formatDate(r.date, locale)}
                </TableCell>
                <TableCell className="hidden text-right align-top whitespace-nowrap tabular-nums sm:table-cell">
                  {formatAmount(r.gross, r.currency, locale)}
                </TableCell>
                <TableCell className="hidden align-top sm:table-cell">
                  <ReadyNotes r={r} t={t} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </InvoicePanel>
    </ExportPage>
  )
}

/**
 * ImaRun.tsx ConfirmSendDialog on catalyst/dialog.tsx (size md): the backdrop,
 * the centring container and the panel. In the app both layers are `fixed` to
 * the window; here they are `absolute` to the crop. DialogTitle is Headless
 * UI's, which throws outside a Dialog, so the title is the h2 it renders,
 * class for class.
 */
function SendDialog({ locale }: { locale: Locale }) {
  const t = tFor(locale)
  const s = SEND_SUMMARY
  const DT = 'text-zinc-600 dark:text-zinc-400'
  const DD = 'text-right font-medium tabular-nums text-zinc-950 dark:text-white'
  // confirm_date_range: "<d>{from}</d> to <d>{to}</d>", each date in a no-wrap span.
  const range = t('ima_export.confirm_date_range')
    .split(/<d>(.*?)<\/d>/)
    .map((part, i) =>
      i % 2 === 1 ? (
        <span key={i} className="whitespace-nowrap">
          {part.replace('{from}', formatDate(s.from, locale)).replace('{to}', formatDate(s.to, locale))}
        </span>
      ) : (
        part
      ),
    )
  return (
    <>
      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="flex max-h-[calc(100vh-2rem)] w-full flex-col rounded-2xl bg-white p-6 shadow-xl sm:max-w-md dark:bg-zinc-900 dark:ring-1 dark:ring-white/10">
          <h2 className="shrink-0 text-base/6 font-semibold text-zinc-950 dark:text-white">{t('ima_export.confirm_title')}</h2>
          <DialogBody>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 text-sm">
              <dt className={DT}>
                {t('ima_export.confirm_invoices')}
                <Pin n={1} at="right" cancel="" />
              </dt>
              <dd className={DD}>{formatCount(s.count, locale)}</dd>
              <dt className={DT}>
                {t('ima_export.confirm_gross')}
                <Pin n={2} at="right" cancel="" />
              </dt>
              <dd className={DD}>
                {s.totals.map((x) => (
                  <span key={x.currency} className="block whitespace-nowrap">
                    {formatAmount(x.gross, x.currency, locale)}
                  </span>
                ))}
              </dd>
              <dt className={DT}>
                {t('ima_export.confirm_dates')}
                <Pin n={3} at="right" cancel="" />
              </dt>
              <dd className="text-right tabular-nums text-zinc-950 dark:text-white">{range}</dd>
              <dt className={DT}>
                {t('ima_export.confirm_new_partners')}
                <Pin n={4} at="right" cancel="" />
              </dt>
              <dd className={DD}>{formatCount(s.newPartners, locale)}</dd>
            </dl>
            <Text className="mt-4">{t('ima_export.confirm_warning')}</Text>
          </DialogBody>
          <DialogActions>
            <Button plain>{t('ima_export.confirm_cancel')}</Button>
            <Pin n={5} at="above" cancel="-mr-3" />
            <Button color="blue">{t('ima_export.confirm_send')}</Button>
          </DialogActions>
        </div>
      </div>
    </>
  )
}

/** The Ready table's five columns need this much before a cell wraps. */
const SEND_MIN_WIDTH = 720
/**
 * The crop: the page down to the table's first row, the dialog centred on it.
 * ⚠️ The height also decides where the dialog's markers land over the page
 * behind it. help-marker-audit measures a marker against every text in the
 * figure, the text the dialog hides included, and 506 is a height at which no
 * marker's box meets a line of the page in en, hu and de. Re-run the audit
 * after changing it, the page's rows or the dialog's.
 */
const SEND_CLIP = 506

export function ImaSendDialogFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={imaAlt[locale].send}
      wide
      zoomable={locale}
      zoomWidth={SEND_MIN_WIDTH}
      art={
        <AppScreen minWidth={SEND_MIN_WIDTH} clipHeight={SEND_CLIP} overlay={<SendDialog locale={locale} />}>
          <ReadyScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}

// ── Bank (ImaBankPanel.tsx: the Ready tab, LineTable) ───────────────────────

function BankScreen({ locale }: { locale: Locale }) {
  const t = tFor(locale)
  let nonePinned = false
  return (
    <ExportPage locale={locale} active="bank" bankPin={1}>
      <section className="rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <Subheading className="!text-base">{t('ima_bank.send_title')}</Subheading>

        <div className="mt-3 flex flex-wrap items-end gap-3">
          <PeriodTrigger t={t} />
        </div>

        <div aria-busy={false} className="mt-4 transition-opacity">
          <ListTabs
            tabs={(['ready', 'blocked', 'sent'] as const).map((k) => ({
              key: k,
              label: t(`ima_bank.tab_${k}`),
              count: formatCount(BANK_TAB_COUNTS[k], locale),
            }))}
            activeKey="ready"
            pin={2}
          />

          <div role="tabpanel" className="mt-3">
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Button>{t('ima_bank.send_button')}</Button>
              <Pin n={3} at="right" cancel="-ml-4" />
            </div>
            <Text className="mt-2">{t('ima_bank.unfinished_note')}</Text>
            <Table className="mt-3">
              <TableHead>
                <TableRow>
                  <TableHeader className="w-10 !px-2 sm:!px-4">
                    <Checkbox aria-label={t('ima_bank.select_all')} checked={false} indeterminate />
                  </TableHeader>
                  <TableHeader className="hidden whitespace-nowrap sm:table-cell">{t('ima_bank.col_date')}</TableHeader>
                  <TableHeader>{t('ima_bank.col_partner')}</TableHeader>
                  <TableHeader className="hidden whitespace-nowrap md:table-cell">
                    {t('ima_bank.col_hint')}
                    <Pin n={4} at="right" cancel="" />
                  </TableHeader>
                  <TableHeader className="hidden text-right whitespace-nowrap sm:table-cell">{t('ima_bank.col_amount')}</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {BANK_ROWS.map((r) => {
                  const pinNone = r.hint === null && !nonePinned
                  if (pinNone) nonePinned = true
                  return (
                    <TableRow key={r.date}>
                      <TableCell className="w-10 !px-2 align-top sm:!px-4">
                        <Checkbox aria-label={t('ima_bank.select_one').replace('{name}', r.partner)} checked={r.hint !== null} />
                      </TableCell>
                      <TableCell className="hidden align-top whitespace-nowrap tabular-nums sm:table-cell">
                        {formatDate(r.date, locale)}
                      </TableCell>
                      <TableCell className="max-w-[18rem] align-top whitespace-normal">
                        <a className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-500 dark:text-white dark:decoration-zinc-600">
                          {r.partner}
                        </a>
                        <span className="block font-medium tabular-nums text-zinc-950 sm:hidden dark:text-white">
                          {formatAmount(r.amount, 'HUF', locale)}
                        </span>
                        <span className="block break-words text-xs text-zinc-600 dark:text-zinc-400">{r.text}</span>
                        <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="tabular-nums sm:hidden">{formatDate(r.date, locale)} · </span>
                          {BANK_ACCOUNT}
                        </span>
                        <span className="block text-xs text-zinc-600 md:hidden dark:text-zinc-400">
                          {t('ima_bank.hint_labelled').replace('{hint}', r.hint ?? t('ima_bank.hint_none'))}
                        </span>
                      </TableCell>
                      <TableCell className="hidden max-w-[16rem] align-top whitespace-normal md:table-cell">
                        {r.hint ?? (
                          <>
                            <span className="text-zinc-500 dark:text-zinc-400">{t('ima_bank.hint_none')}</span>
                            {pinNone ? <Pin n={5} at="right" cancel="" /> : null}
                          </>
                        )}
                      </TableCell>
                      <TableCell className="hidden text-right align-top whitespace-nowrap tabular-nums sm:table-cell">
                        {formatAmount(r.amount, 'HUF', locale)}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>
    </ExportPage>
  )
}

/** The bank table's four columns need this much before the partner cell wraps. */
const BANK_MIN_WIDTH = 720

export function ImaBankFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={imaAlt[locale].bank}
      wide
      zoomable={locale}
      zoomWidth={BANK_MIN_WIDTH}
      art={
        <AppScreen minWidth={BANK_MIN_WIDTH}>
          <BankScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}
