// The four SMARTBooks screens of the smartbooks article: Settings ▸ SMARTBooks,
// the Invoices card and the Bank statements card of Exports ▸ SMARTBooks, and
// Previous sends.
//
// Rebuilt 1:1 from aift-web (origin/main, 2027-01-01), class for class:
//   src/app/(app)/workspaces/[workspaceId]/settings/layout.tsx (the 768px measure)
//   src/app/(app)/workspaces/[workspaceId]/settings/smartbooks/page.tsx
//   src/app/(app)/workspaces/[workspaceId]/settings/smartbooks/_components/SmartbooksCompanySettings.tsx
//   src/components/settings/SettingsPageHeader.tsx, SettingsSection.tsx
//   src/components/workspace/WorkspaceSkillsSection.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/page.tsx (the page padding)
//   src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/_components/SmartbooksPanel.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/_components/SmartbooksBankCard.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/view.ts (states, colours, counts)
//   src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/history/page.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/_components/SmartbooksHistoryTabs.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/_components/SmartbooksPushHistory.tsx
//   src/components/date-range/date-range-filter.tsx (the closed trigger with the date basis)
//   src/components/ui/segmented.tsx (inline)
//   src/components/layout/PageTitleRow.tsx
//
// WHAT EACH SCREEN SHOWS, AND WHY THE APP CAN SHOW IT
//
//   Settings: two companies. Gearmont Kft. runs (state `running`: badge green,
//   "since", Stop, and the two switches, which the component draws only for a
//   running company), sales invoices on, "no invoices from NAV" off (the
//   default). Quillmoor Kft. is stopped (amber, "since", Restart, no switch).
//   The viewer may push and the workspace is switched on, or the buttons would
//   not be drawn. The helper card is the newest version, already downloaded by
//   the viewer, so there is no "New version" badge.
//
//   Invoices: one company's card (no company picker, no company line per row),
//   November 2026 by fulfillment date, which is the page's default period the
//   month after. Sales invoices are on for the company, so the direction
//   toggle shows. Seven rows, each status worked out by view.ts rowStatus()
//   (see copy.ts ROWS); the badge colours are SmartbooksPanel's STATUS_COLOR.
//   The VAT code hint shows because one row has the blocker line_no_vat_code
//   (needsVatCodeHint). No waiting notice: nothing has waited a full day.
//
//   Bank statements: the card right after Send was pressed for the month. The
//   balances came from the previous month's send and from the bank's balance
//   (get_smartbooks_statement_prefill), they add up, the send waits for the
//   helper (zinc badge, HANDOVER_COLOR), so Send is off (`waitingForThis`) and
//   Withdraw shows, and the pairing counts of the press are under it.
//
//   Previous sends: the Invoices tab, four presses on two days, collapsed (a
//   row opens only with a server call). Count badges in RUN_COUNTS order and
//   colours; a count of 0 draws no badge.
//
// Server components: every control is in its resting state and the screens
// are `inert`. Links are <a> without href so nothing navigates.
//
// ⚠️ MARKERS. Settings: 1 and 2 inside the two switch labels, 3 left of Stop,
// 4 left of Restart (both inside the button's own `ml-auto` span), 5 inside the
// helper heading. Invoices: 1 below Send, 2 inside the Previous sends link,
// 3 below Refresh. Bank: 1, 2, 3 inside the labels (a Field is a grid of slots,
// a pin beside the label would take a cell), 4 inside the green check line,
// 5 right of Download, 6 right of Withdraw. Previous sends: 1 inside the tab
// group after the last tab, 2 inside the name, 3 after the first row's badges.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/_components/SmartbooksBankCard.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/_components/SmartbooksHistoryTabs.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/_components/SmartbooksPanel.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/_components/SmartbooksPushHistory.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/history/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/smartbooks/view.ts
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/layout.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/smartbooks/_components/SmartbooksCompanySettings.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/smartbooks/page.tsx
// mirrors: src/components/date-range/date-range-filter.tsx
// mirrors: src/components/layout/PageTitleRow.tsx
// mirrors: src/components/settings/SettingsPageHeader.tsx
// mirrors: src/components/settings/SettingsSection.tsx
// mirrors: src/components/ui/segmented.tsx
// mirrors: src/components/workspace/WorkspaceSkillsSection.tsx

import { ArrowLeftIcon } from '@heroicons/react/20/solid'
import { ChevronRightIcon } from '@heroicons/react/16/solid'
import type { Locale } from '@/lib/i18n'
import { Badge } from '@/components/catalyst/badge'
import { Button } from '@/components/catalyst/button'
import { Checkbox } from '@/components/catalyst/checkbox'
import { Divider } from '@/components/catalyst/divider'
import { Description, Field, Label } from '@/components/catalyst/fieldset'
import { Heading, Subheading } from '@/components/catalyst/heading'
import { Input } from '@/components/catalyst/input'
import { Select } from '@/components/catalyst/select'
import { Switch, SwitchField } from '@/components/catalyst/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/catalyst/table'
import { Text } from '@/components/catalyst/text'
import { AppScreen, Figure, Pin } from '../kit'
import { BANK, COMPANIES, PERSON, ROWS, RUN_DAYS, SKILL, smartbooksCopy, type RowStatus, type RunCount } from './copy'

type FigureProps = { locale: Locale; children?: React.ReactNode }

// ── Settings ▸ SMARTBooks ───────────────────────────────────────────────────

// SettingsSection.tsx SECTION_HEADING, verbatim.
const SECTION_HEADING = 'text-base/7 font-semibold text-zinc-950 dark:text-white'

function SettingsScreen({ locale }: { locale: Locale }) {
  const c = smartbooksCopy[locale]
  const ui = c.ui
  return (
    <div className="bg-white p-6">
      {/* settings/layout.tsx */}
      <div className="mx-auto max-w-3xl">
        {/* SettingsPageHeader */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {ui['nav.workspace.settings']}
          </p>
          <Heading className="mt-1">{ui['settings.smartbooks.title']}</Heading>
          <Text className="mt-2">{ui['settings.smartbooks.description']}</Text>
          <Divider className="my-8" />
        </div>

        {/* SettingsSection: Companies */}
        <section className="mt-10 first:mt-0">
          <div className="flex items-center justify-between gap-4">
            <h2 className={SECTION_HEADING}>{ui['settings.smartbooks.companies_title']}</h2>
          </div>
          <Text className="mt-1">{ui['settings.smartbooks.companies_desc']}</Text>
          <div className="mt-4">
            {/* SmartbooksCompanySettings */}
            <div>
              <ul className="divide-y divide-zinc-100 border-y border-zinc-100 dark:divide-zinc-800 dark:border-zinc-800">
                <li className="py-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="min-w-0 font-medium text-zinc-900 dark:text-zinc-100">{COMPANIES.running}</span>
                    <Badge color="green">{ui['settings.smartbooks.state_running']}</Badge>
                    <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{c.rendered.sinceRunning}</span>
                    <span className="ml-auto">
                      <Pin n={3} at="left" cancel="" />
                      <Button outline>{ui['settings.smartbooks.stop']}</Button>
                    </span>
                  </div>
                  <SwitchField className="mt-3">
                    <Label>
                      {ui['smartbooks_export.customer_label']}
                      <Pin n={1} at="right" cancel="" />
                    </Label>
                    <Description>{ui['smartbooks_export.customer_hint']}</Description>
                    <Switch checked />
                  </SwitchField>
                  <SwitchField className="mt-3">
                    <Label>
                      {ui['settings.smartbooks.creates_all_label']}
                      <Pin n={2} at="right" cancel="" />
                    </Label>
                    <Description>{ui['settings.smartbooks.creates_all_hint']}</Description>
                    <Switch checked={false} />
                  </SwitchField>
                </li>
                <li className="py-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="min-w-0 font-medium text-zinc-900 dark:text-zinc-100">{COMPANIES.stopped}</span>
                    <Badge color="amber">{ui['settings.smartbooks.state_stopped']}</Badge>
                    <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{c.rendered.sinceStopped}</span>
                    <span className="ml-auto">
                      <Pin n={4} at="left" cancel="" />
                      <Button outline>{ui['settings.smartbooks.restart']}</Button>
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SettingsSection: the helper (WorkspaceSkillsSection) */}
        <section className="mt-10 first:mt-0">
          <div className="flex items-center justify-between gap-4">
            <h2 className={SECTION_HEADING}>
              {ui['settings.smartbooks.skill_title']}
              <Pin n={5} at="right" cancel="" />
            </h2>
          </div>
          <Text className="mt-1">{ui['settings.smartbooks.skill_desc']}</Text>
          <div className="mt-4">
            <div className="space-y-6">
              <div className="rounded-lg border border-zinc-950/10 p-4 dark:border-white/10">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm/6 font-semibold text-zinc-950 dark:text-white">{SKILL.title}</span>
                    </div>
                    <p className="text-sm/6 text-zinc-600 dark:text-zinc-400">{SKILL.description}</p>
                    <p className="text-xs/5 text-zinc-500 dark:text-zinc-400">
                      {c.rendered.skillVersion} · {SKILL.size}
                    </p>
                  </div>
                  <Button>{ui['settings.ai_data.skills_download']}</Button>
                </div>
              </div>
              <p className="text-sm/6">
                <a className="underline decoration-zinc-950/30 hover:decoration-zinc-950 dark:decoration-white/30 dark:hover:decoration-white">
                  {ui['settings.ai_data.skills_help_link']}
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export function SmartbooksSettingsFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={smartbooksCopy[locale].help.settings}
      wide
      zoomable={locale}
      art={
        <AppScreen>
          <SettingsScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}

// ── Exports ▸ SMARTBooks: the Invoices card ─────────────────────────────────

// The header link of both cards (SmartbooksPanel / SmartbooksBankCard), verbatim.
const HISTORY_LINK =
  'text-sm font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-500 dark:text-zinc-300 dark:decoration-zinc-600'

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

// segmented.tsx, inline. The first option is the selected one.
function InlineSegmented({ options, pin }: { options: string[]; pin?: number }) {
  return (
    <div role="radiogroup" className="inline-flex rounded-lg border p-0.5 border-zinc-300 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800">
      {options.map((label, i) => (
        <button
          key={label}
          type="button"
          role="radio"
          aria-checked={i === 0}
          className={
            'inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
            (i === 0
              ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white'
              : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100')
          }
        >
          {label}
        </button>
      ))}
      {pin ? <Pin n={pin} at="right" cancel="" /> : null}
    </div>
  )
}

// SmartbooksPanel.tsx STATUS_COLOR, the five states the figure draws.
const STATUS_COLOR: Record<RowStatus, 'sky' | 'amber' | 'zinc' | 'green' | 'emerald'> = {
  ready: 'sky',
  blocked: 'amber',
  waiting: 'zinc',
  filled: 'green',
  posted: 'emerald',
}

function InvoicesScreen({ locale }: { locale: Locale }) {
  const c = smartbooksCopy[locale]
  const ui = c.ui
  // SmartbooksPanel.tsx StatusBlock
  const status = (r: (typeof ROWS)[number]) => (
    <>
      <Badge color={STATUS_COLOR[r.status]}>{ui[`smartbooks_export.status_${r.status}`]}</Badge>
      {r.registration && (
        <div className="mt-1 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{c.rendered.registration}</div>
      )}
      {r.status === 'blocked' && r.blocker && (
        <ul className="mt-1 space-y-0.5 text-xs text-zinc-600 dark:text-zinc-400">
          <li>{ui[`smartbooks_export.blocker_${r.blocker}`]}</li>
        </ul>
      )}
    </>
  )
  return (
    <div className="bg-white p-6">
      {/* exports/smartbooks/page.tsx */}
      <div className="mx-auto max-w-screen-lg px-4 py-8">
        <div className="grid grid-cols-1 gap-6">
          <section className="rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <Subheading className="!text-base">{ui['smartbooks_export.send_title']}</Subheading>
              <a className={HISTORY_LINK}>
                <Pin n={2} at="left" cancel="" />
                {ui['smartbooks_export.history_link']}
              </a>
            </div>

            <div className="mt-3 flex flex-wrap items-end gap-3">
              {/* DateRangeFilter, closed, with the date basis */}
              <div className="relative inline-block">
                <button
                  type="button"
                  aria-expanded={false}
                  aria-haspopup="dialog"
                  className="inline-flex h-8 items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 text-sm font-medium text-zinc-800 hover:bg-blue-100 disabled:opacity-50 dark:border-blue-900 dark:bg-blue-950/40 dark:text-zinc-100 dark:hover:bg-blue-900/40"
                >
                  <CalendarGlyph />
                  <span className="font-normal text-zinc-500 dark:text-zinc-400">{ui['date_filter.basis_short_delivery']}</span>
                  <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">
                    ·
                  </span>
                  <span className="tabular-nums">{c.rendered.period}</span>
                  <span aria-hidden="true" className="text-xs text-zinc-500">
                    {CHEVRON_DOWN}
                  </span>
                </button>
              </div>
              <InlineSegmented options={[ui['smartbooks_export.dir_expense'], ui['smartbooks_export.dir_income']]} />
            </div>

            <div aria-busy={false} className="transition-opacity">
              <Text className="mt-3 tabular-nums">{c.rendered.summary}</Text>
              <Text className="mt-1 !text-xs">{ui['smartbooks_export.vat_codes_hint']}</Text>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Button>{c.rendered.sendButton}</Button>
                <Pin n={1} at="below" cancel="-ml-3" />
                <Button outline>{ui['smartbooks_export.refresh']}</Button>
                <Pin n={3} at="below" cancel="-ml-3" />
                <Text className="!text-xs">{c.rendered.lastRefreshed}</Text>
              </div>

              <Table className="mt-4">
                <TableHead>
                  <TableRow>
                    <TableHeader className="w-10 !px-2 sm:!px-4">
                      <Checkbox checked />
                    </TableHeader>
                    <TableHeader>{ui['smartbooks_export.col_invoice']}</TableHeader>
                    <TableHeader className="hidden whitespace-nowrap sm:table-cell">{ui['smartbooks_export.col_date']}</TableHeader>
                    <TableHeader className="hidden text-right whitespace-nowrap sm:table-cell">
                      {ui['smartbooks_export.col_gross']}
                    </TableHeader>
                    <TableHeader className="hidden sm:table-cell">{ui['smartbooks_export.col_status']}</TableHeader>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {ROWS.map((r, i) => (
                    <TableRow key={r.number}>
                      <TableCell className="w-10 !px-2 sm:!px-4">{r.status === 'ready' && <Checkbox checked />}</TableCell>
                      <TableCell className="min-w-0">
                        <a className="font-medium text-zinc-900 hover:underline dark:text-zinc-100">{r.number}</a>
                        <div className="max-w-xs truncate text-xs text-zinc-500 dark:text-zinc-400">{r.partner}</div>
                        {/* Below sm (never inside a help screen, where sm: always applies). */}
                        <div className="text-xs whitespace-nowrap tabular-nums text-zinc-500 sm:hidden dark:text-zinc-400">
                          {r.date} · {c.rendered.amounts[i]}
                        </div>
                        <div className="mt-2 sm:hidden">{status(r)}</div>
                      </TableCell>
                      <TableCell className="hidden whitespace-nowrap tabular-nums sm:table-cell">{r.date}</TableCell>
                      <TableCell className="hidden text-right whitespace-nowrap tabular-nums sm:table-cell">
                        {c.rendered.amounts[i]}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">{status(r)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

// On a phone the card is laid out at 720px, not 640: at 640 the table is wider
// than the card and the Status column is cut off (German needs the most).
const INVOICES_MIN_WIDTH = 720

export function SmartbooksInvoicesFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={smartbooksCopy[locale].help.invoices}
      wide
      zoomable={locale}
      zoomWidth={INVOICES_MIN_WIDTH}
      art={
        <AppScreen minWidth={INVOICES_MIN_WIDTH}>
          <InvoicesScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}

// ── Exports ▸ SMARTBooks: the Bank statements card ──────────────────────────

function BankScreen({ locale }: { locale: Locale }) {
  const c = smartbooksCopy[locale]
  const ui = c.ui
  const r = c.rendered
  return (
    <div className="bg-white p-6">
      {/* exports/smartbooks/page.tsx; the card is the page's second, shown on its own. */}
      <div className="mx-auto max-w-screen-lg px-4 py-8">
        <div>
          <section className="rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <Subheading className="!text-base">{ui['smartbooks_export.bank_title']}</Subheading>
              <a className={HISTORY_LINK}>{ui['smartbooks_export.history_link']}</a>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Field>
                <Label>
                  {ui['smartbooks_export.bank_account']}
                  <Pin n={1} at="right" cancel="" />
                </Label>
                <Select defaultValue="a">
                  <option value="a">{r.accountOption}</option>
                </Select>
              </Field>
              <Field>
                <Label>{ui['smartbooks_export.bank_month']}</Label>
                <Select defaultValue={r.months[0]}>
                  {r.months.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <Field>
                <Label>
                  {ui['smartbooks_export.bank_opening']}
                  <Pin n={2} at="right" cancel="" />
                </Label>
                <Input inputMode="decimal" defaultValue={r.opening} />
                <Description>{r.openingSource}</Description>
              </Field>
              <Field>
                <Label>{ui['smartbooks_export.bank_closing']}</Label>
                <Input inputMode="decimal" defaultValue={r.closing} />
                <Description>{r.closingSource}</Description>
              </Field>
              <Field>
                <Label>
                  {ui['smartbooks_export.bank_number']}
                  <Pin n={3} at="right" cancel="" />
                </Label>
                <Input defaultValue="" maxLength={40} placeholder={BANK.placeholder} />
              </Field>
            </div>

            <dl className="mt-4 grid max-w-md grid-cols-[1fr_auto] gap-x-6 gap-y-1 text-sm tabular-nums text-zinc-700 dark:text-zinc-300">
              <dt>{ui['smartbooks_export.bank_check_lines']}</dt>
              <dd className="text-right">{r.linesTotal}</dd>
              <dt>{ui['smartbooks_export.bank_check_expected']}</dt>
              <dd className="text-right">{r.expected}</dd>
              <dt className="text-green-700 dark:text-green-500">
                {ui['smartbooks_export.bank_check_ok']}
                <Pin n={4} at="right" cancel="" />
              </dt>
              <dd className="text-right text-green-700 dark:text-green-500"></dd>
            </dl>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button disabled>{ui['smartbooks_export.bank_handover']}</Button>
              <Button outline>{ui['smartbooks_export.bank_download']}</Button>
              <Pin n={5} at="right" cancel="-ml-3" />
            </div>

            <div className="mt-4 border-t border-zinc-100 pt-3 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">{r.months[0]}</span>
                <Badge color="zinc">{ui['smartbooks_export.bank_status_waiting']}</Badge>
                <span className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{BANK.stateTime}</span>
                <Button outline className="!py-0.5 !text-xs">
                  {ui['smartbooks_export.bank_cancel']}
                </Button>
                <Pin n={6} at="right" cancel="-ml-3" />
              </div>
              <div className="mt-2">
                <Text className="!text-xs">{r.bankDone}</Text>
                <Text className="mt-1 !text-xs">{r.bankSplitHint}</Text>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export function SmartbooksBankFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={smartbooksCopy[locale].help.bank}
      wide
      zoomable={locale}
      art={
        <AppScreen>
          <BankScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}

// ── Exports ▸ SMARTBooks ▸ Previous sends ───────────────────────────────────

// SmartbooksPushHistory.tsx ROW and RUN_COUNTS colours, verbatim.
const ROW =
  'flex flex-col gap-1 sm:grid sm:grid-cols-[1rem_3.5rem_minmax(0,11rem)_minmax(0,10rem)_minmax(0,1fr)] sm:items-start sm:gap-x-4 sm:gap-y-0'

const RUN_COLOR: Record<RunCount, 'green' | 'zinc' | 'red' | 'amber'> = {
  in_smartbooks: 'green',
  waiting: 'zinc',
  rejected: 'red',
  unknown: 'amber',
  gone: 'zinc',
}

function HistoryScreen({ locale }: { locale: Locale }) {
  const c = smartbooksCopy[locale]
  const ui = c.ui
  let n = 0
  return (
    <div className="bg-white p-6">
      {/* history/page.tsx */}
      <div className="mx-auto max-w-screen-lg px-4 py-8">
        <a className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
          <ArrowLeftIcon className="size-3.5" />
          {ui['nav.exports.smartbooks']}
        </a>
        {/* PageTitleRow */}
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-3 items-center mt-3">
          <div className="min-w-0 flex-1 basis-56">
            <Heading>{ui['smartbooks_export.history_title']}</Heading>
          </div>
        </div>
        <div className="mt-4">
          {/* SmartbooksHistoryTabs */}
          <div>
            <InlineSegmented
              options={[ui['smartbooks_export.history_tab_invoices'], ui['smartbooks_export.history_tab_bank']]}
              pin={1}
            />
          </div>
        </div>
        {/* SmartbooksPushHistory */}
        <div>
          {RUN_DAYS.map((g) => (
            <section key={g.day}>
              <h2 className="mt-6 text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">{g.day}</h2>
              <ul className="mt-1 divide-y divide-zinc-100 border-y border-zinc-100 dark:divide-zinc-800 dark:border-zinc-800">
                {g.times.map((time) => {
                  const i = n++
                  const run = c.rendered.runs[i]
                  return (
                    <li key={time}>
                      <button type="button" aria-expanded={false} className={`w-full py-3 text-left text-sm ${ROW}`}>
                        <span className="flex min-w-0 items-start gap-x-2 sm:contents">
                          <ChevronRightIcon className="mt-0.5 size-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
                          <span className="font-medium tabular-nums">{time}</span>
                          <span className="min-w-0 break-words text-zinc-600 dark:text-zinc-400">
                            {PERSON[locale]}
                            {i === 0 && <Pin n={2} at="right" cancel="" />}
                          </span>
                        </span>
                        <span className="min-w-0 pl-6 break-words sm:pl-0">{run.what}</span>
                        <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 pl-6 sm:pl-0">
                          {run.counts.map(([key, label]) => (
                            <Badge key={key} color={RUN_COLOR[key as RunCount]}>
                              {label}
                            </Badge>
                          ))}
                          {i === 0 && <Pin n={3} at="right" cancel="-ml-2" />}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SmartbooksHistoryFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={smartbooksCopy[locale].help.history}
      wide
      zoomable={locale}
      art={
        <AppScreen>
          <HistoryScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}
