// Two RLB screens: the settings page (Beállítások ▸ RLB) and the top of the RLB
// export page with the Export menu open.
//
// Rebuilt 1:1 from aift-web (origin/main, 2027-01-01), class for class:
//   src/app/(app)/workspaces/[workspaceId]/settings/layout.tsx (the max-w-3xl column)
//   src/app/(app)/workspaces/[workspaceId]/settings/rlb/page.tsx
//   src/app/(app)/workspaces/[workspaceId]/settings/rlb/_components/RlbBankRowsForm.tsx
//   src/app/(app)/workspaces/[workspaceId]/settings/rlb/_components/RlbGlAccountsForm.tsx
//   src/app/(app)/workspaces/[workspaceId]/settings/rlb/_components/SaveRow.tsx
//   src/components/settings/SettingsSection.tsx, SettingsPanel.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/rlb/page.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/rlb/_components/RlbExportButton.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/rlb/_components/RlbImportOrderNotice.tsx
//   src/app/(app)/workspaces/[workspaceId]/exports/rlb/_components/RlbExplorerShell.tsx (the readiness row)
//   src/app/(app)/workspaces/[workspaceId]/exports/rlb/_components/ReturnLineNotice.tsx (the closed notice)
//   src/components/layout/PageTitleRow.tsx, ExportPageTitle.tsx, ProgramIcon.tsx, ProgramSettingsLink.tsx
//   src/components/catalyst/dropdown.tsx (the OPEN menu, see below)
//
// THE SETTINGS SCREEN is a crop of the page: the first two of its three parts,
// Bank rows and GL accounts, which is what the article's section walks through.
// The page header above them and the return-line list below them are cut off
// (with them the screen would be about 1,400px tall). State: the page as it
// opens in a workspace with TWO bank accounts, one of which has its own GL
// number, so "Bank account (default)" is the button the article describes
// ("2 accounts · 2 GL numbers"), closed. The switch is on (the default) and
// both Save buttons are disabled, because nothing has been changed yet
// (SaveRow: disabled while the form equals what is stored).
//
// THE EXPORT SCREEN is the page from its top edge down to the readiness row,
// cut above the Ask the Ledger bar: the filters and tabs below are the
// Ledger's, and the Ledger figure shows them. State: the Export menu open, the
// import-order notice (always drawn on the three booking tabs), four items to
// fix (one of each kind the fix panel figure shows: net_gl_missing,
// bank_gl_missing, rlb_huf_missing, line_vat_mismatch) and one VAT code with a
// wrong return line (ReturnLineNotice, closed).
//
// ⚠️ THE OPEN MENU. In the app Headless UI portals the menu to <body> and
// positions it with floating-ui: 8px under the button (--anchor-gap) and 4px
// past its right edge (--anchor-offset at `anchor="bottom end"`). A figure is
// inert and server-rendered, so the menu is copied as plain markup with
// Catalyst's own classes (DropdownMenu, DropdownSection, DropdownHeading,
// DropdownItem, DropdownLabel) and drawn through AppScreen's `overlay`, at
// top 76px (32 page padding + 36 button + 8) and right 12px (16 page padding
// minus 4). The button carries `data-active`, as Headless sets it while the
// menu is open (Catalyst lightens it through ::after). The menu covers the
// right end of the notice, exactly as it does in the app.
//
// Server components: every control is in its resting state and the screens are
// `inert`.
//
// ⚠️ MARKERS. Settings: 1 inside the switch label, 2 right of Save, 3 to 6
// inside a legend or the bank trigger's label, after the text. Export: 1 above
// the end of the Settings link, 2 above the Export button's right edge, 3 and 4 inside
// the menu at the right end of their items (the overlay, not a Pin), 5 left of
// the notice's first line, 6 above the readiness row's left edge.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/rlb/_components/ReturnLineNotice.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/rlb/_components/RlbExplorerShell.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/rlb/_components/RlbExportButton.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/rlb/_components/RlbImportOrderNotice.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/rlb/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/layout.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/rlb/_components/RlbBankRowsForm.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/rlb/_components/RlbGlAccountsForm.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/rlb/_components/SaveRow.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/rlb/page.tsx
// mirrors: src/components/ExportPageTitle.tsx
// mirrors: src/components/ProgramIcon.tsx
// mirrors: src/components/ProgramSettingsLink.tsx
// mirrors: src/components/catalyst/dropdown.tsx
// mirrors: src/components/layout/PageTitleRow.tsx
// mirrors: src/components/settings/SettingsPanel.tsx
// mirrors: src/components/settings/SettingsSection.tsx

import { ChevronRightIcon } from '@heroicons/react/16/solid'
import { Cog6ToothIcon } from '@heroicons/react/20/solid'
import type { Locale } from '@/lib/i18n'
import { Button } from '@/components/catalyst/button'
import { Divider } from '@/components/catalyst/divider'
import { Description, Label } from '@/components/catalyst/fieldset'
import { Heading } from '@/components/catalyst/heading'
import { Input } from '@/components/catalyst/input'
import { Switch, SwitchField } from '@/components/catalyst/switch'
import { Text } from '@/components/catalyst/text'
import { AppScreen, Figure, Marker, Pin } from '../kit'
import { GL_VALUES, rlbCopy, type UiKey } from './copy'
import { RLB_ICON } from './icon'

type FigureProps = { locale: Locale; children?: React.ReactNode }

// ── Settings ▸ RLB ──────────────────────────────────────────────────────────

// SettingsSection.tsx
const SECTION_HEADING = 'text-base/7 font-semibold text-zinc-950 dark:text-white'
// SettingsPanel.tsx, variant "plain"
const PANEL = 'rounded-xl border border-zinc-200 px-6 py-5 dark:border-zinc-700'

// SaveRow.tsx, at rest: nothing changed, so the button is disabled.
function SaveRow({ label, pin }: { label: string; pin?: number }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <Button disabled>{label}</Button>
      {pin ? <Pin n={pin} at="right" cancel="-ml-3" /> : null}
    </div>
  )
}

function GlField({ label, value }: { label: string; value: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-zinc-600 dark:text-zinc-400">{label}</span>
      <Input value={value} readOnly />
    </label>
  )
}

function GlGroup({ title, pin, children }: { title: string; pin?: number; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-zinc-950 dark:text-white">
        {title}
        {pin ? <Pin n={pin} at="right" cancel="" /> : null}
      </legend>
      <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </fieldset>
  )
}

function SettingsScreen({ locale }: { locale: Locale }) {
  const c = rlbCopy[locale]
  const t = (k: UiKey) => c.ui[k]
  return (
    // The settings column (settings/layout.tsx: max-w-3xl, no padding of its
    // own; the app's content panel pads it). Cut 16px around the two sections.
    <div className="px-4 py-4">
      <div className="mx-auto max-w-3xl">
        {/* SettingsSection: Bank rows */}
        <section className="mt-10 first:mt-0">
          <div className="flex items-center justify-between gap-4">
            <h2 className={SECTION_HEADING}>{t('settings.rlb.bank_rows_title')}</h2>
          </div>
          <div className="mt-4">
            {/* RlbBankRowsForm */}
            <div className={PANEL}>
              <SwitchField>
                <Label>
                  {t('settings.rlb.partner_name_label')}
                  <Pin n={1} at="right" cancel="" />
                </Label>
                <Description>{t('settings.rlb.partner_name_help')}</Description>
                <Switch data-testid="rlb-bank-partner-name-switch" defaultChecked />
              </SwitchField>
              <SaveRow label={t('settings.rlb.save')} pin={2} />
            </div>
          </div>
        </section>

        {/* SettingsSection: GL accounts */}
        <section id="accounts" className="mt-10 first:mt-0 scroll-mt-24">
          <div className="flex items-center justify-between gap-4">
            <h2 className={SECTION_HEADING}>{t('settings.rlb.accounts_title')}</h2>
          </div>
          <Text className="mt-1">{t('settings.rlb.accounts_desc')}</Text>
          <div className="mt-4">
            {/* RlbGlAccountsForm */}
            <div className={PANEL}>
              <div className="space-y-6" data-testid="rlb-gl-accounts">
                <GlGroup title={t('settings.rlb.group_partners')} pin={3}>
                  <GlField label={t('rlb_export.gl_customer')} value={GL_VALUES.customer_account} />
                  <GlField label={t('rlb_export.gl_supplier')} value={GL_VALUES.supplier_account} />
                </GlGroup>
                <GlGroup title={t('settings.rlb.group_money')}>
                  {/* More than one bank account: the trigger of the per-account editor, closed. */}
                  <div className="block" data-testid="rlb-bank-trigger-cell">
                    <span className="mb-1 block text-sm text-zinc-600 dark:text-zinc-400">
                      {t('rlb_export.gl_bank_default')}
                      <Pin n={4} at="right" cancel="" />
                    </span>
                    <button
                      type="button"
                      aria-expanded={false}
                      className="flex h-9 w-full items-center justify-between rounded-lg border border-zinc-950/10 bg-white px-3 text-sm text-zinc-800 hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                    >
                      <span>{c.rendered.bankTrigger}</span>
                      <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 text-zinc-400" />
                    </button>
                  </div>
                  <GlField label={t('rlb_export.gl_cash')} value={GL_VALUES.cash_account} />
                </GlGroup>
                <GlGroup title={t('settings.rlb.group_vat')} pin={5}>
                  <GlField label={t('rlb_export.gl_sales_vat')} value={GL_VALUES.sales_vat_account} />
                  <GlField label={t('rlb_export.gl_purchase_vat')} value={GL_VALUES.purchase_vat_account} />
                  <GlField label={t('rlb_export.gl_reverse_charge')} value={GL_VALUES.reverse_charge_account} />
                </GlGroup>
                <GlGroup title={t('settings.rlb.group_fx')} pin={6}>
                  <GlField label={t('rlb_export.gl_fx_loss')} value={GL_VALUES.fx_loss_account} />
                  <GlField label={t('rlb_export.gl_fx_gain')} value={GL_VALUES.fx_gain_account} />
                </GlGroup>
              </div>
              <SaveRow label={t('settings.rlb.save')} />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export function RlbSettingsFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={rlbCopy[locale].alt.settings}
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

// ── The RLB export page, Export menu open ───────────────────────────────────

// rlb_export.import_order_notice is a rich message: <b>{invoices}</b> and
// <b>{bank}</b> are the export menu's own two labels, in bold.
function ImportOrderText({ message, values }: { message: string; values: Record<string, string> }) {
  const parts = message.split(/<b>\{(\w+)\}<\/b>/)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold">
            {values[part]}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}

// The amber notice buttons of the readiness row share everything but `text-left`
// and `shrink-0` on the dot (RlbExplorerShell vs ReturnLineNotice).
const READINESS_FIX =
  'inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-950/60'
const RETURN_LINE_NOTICE =
  'inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-left text-sm font-medium text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-950/60'

// catalyst/dropdown.tsx DropdownItem, verbatim.
const MENU_ITEM = [
  'group cursor-default rounded-lg px-3.5 py-2.5 focus:outline-hidden sm:px-3 sm:py-1.5',
  'text-left text-base/6 text-zinc-950 sm:text-sm/6 dark:text-white forced-colors:text-[CanvasText]',
  'data-focus:bg-blue-500 data-focus:text-white',
  'data-disabled:opacity-50',
  'forced-color-adjust-none forced-colors:data-focus:bg-[Highlight] forced-colors:data-focus:text-[HighlightText] forced-colors:data-focus:*:data-[slot=icon]:text-[HighlightText]',
  'col-span-full grid grid-cols-[auto_1fr_1.5rem_0.5rem_auto] items-center supports-[grid-template-columns:subgrid]:grid-cols-subgrid',
  '*:data-[slot=icon]:col-start-1 *:data-[slot=icon]:row-start-1 *:data-[slot=icon]:mr-2.5 *:data-[slot=icon]:-ml-0.5 *:data-[slot=icon]:size-5 sm:*:data-[slot=icon]:mr-2 sm:*:data-[slot=icon]:size-4',
  '*:data-[slot=icon]:text-zinc-500 data-focus:*:data-[slot=icon]:text-white dark:*:data-[slot=icon]:text-zinc-400 dark:data-focus:*:data-[slot=icon]:text-white',
  '*:data-[slot=avatar]:mr-2.5 *:data-[slot=avatar]:-ml-1 *:data-[slot=avatar]:size-6 sm:*:data-[slot=avatar]:mr-2 sm:*:data-[slot=avatar]:size-5',
].join(' ')

function MenuItem({ children }: { children: React.ReactNode }) {
  return (
    <button type="button" role="menuitem" tabIndex={-1} className={MENU_ITEM}>
      <div data-slot="label" className="col-start-2 row-start-1">
        {children}
      </div>
    </button>
  )
}

/** Where the open menu sits on the screen: see the header comment. */
const MENU_TOP = 76
const MENU_RIGHT = 12
/** Menu padding 4 + heading 32, then 36 per item; a marker is 18 tall. */
const itemMarkerTop = (index: number) => 4 + 32 + index * 36 + 9

function OpenExportMenu({ locale }: { locale: Locale }) {
  const t = (k: UiKey) => rlbCopy[locale].ui[k]
  return (
    <div className="absolute" style={{ top: MENU_TOP, right: MENU_RIGHT }}>
      {/* catalyst/dropdown.tsx DropdownMenu as Headless renders it open at `bottom end`. */}
      <div
        role="menu"
        data-anchor="bottom end"
        data-open=""
        style={{ overflow: 'auto' }}
        className="[--anchor-gap:--spacing(2)] [--anchor-padding:--spacing(1)] data-[anchor~=end]:[--anchor-offset:6px] data-[anchor~=start]:[--anchor-offset:-6px] sm:data-[anchor~=end]:[--anchor-offset:4px] sm:data-[anchor~=start]:[--anchor-offset:-4px] isolate w-max rounded-xl p-1 outline outline-transparent focus:outline-hidden overflow-y-auto bg-white/75 backdrop-blur-xl dark:bg-zinc-800/75 shadow-lg ring-1 ring-zinc-950/10 dark:ring-white/10 dark:ring-inset supports-[grid-template-columns:subgrid]:grid supports-[grid-template-columns:subgrid]:grid-cols-[auto_1fr_1.5rem_0.5rem_auto] transition data-leave:duration-100 data-leave:ease-in data-closed:data-leave:opacity-0"
      >
        {/* DropdownSection */}
        <div
          role="group"
          className="col-span-full supports-[grid-template-columns:subgrid]:grid supports-[grid-template-columns:subgrid]:grid-cols-[auto_1fr_1.5rem_0.5rem_auto]"
        >
          {/* DropdownHeading */}
          <header
            role="presentation"
            className="col-span-full grid grid-cols-[1fr_auto] gap-x-12 px-3.5 pt-2 pb-1 text-sm/5 font-medium text-zinc-500 sm:px-3 sm:text-xs/5 dark:text-zinc-400"
          >
            {t('rlb_export.export_mode_label')}
          </header>
          <MenuItem>{t('rlb_export.export_mode_mixed')}</MenuItem>
          <MenuItem>{t('rlb_export.export_mode_bank_only')}</MenuItem>
          <MenuItem>{t('rlb_export.export_mode_invoice_only')}</MenuItem>
        </div>
      </div>
      {/* Markers at the right end of the two short items; the widest item sets the menu's width. */}
      <span aria-hidden="true" className="absolute right-3" style={{ top: itemMarkerTop(2) }}>
        <Marker n={3} className="block" />
      </span>
      <span aria-hidden="true" className="absolute right-3" style={{ top: itemMarkerTop(1) }}>
        <Marker n={4} className="block" />
      </span>
    </div>
  )
}

function ExportPageScreen({ locale }: { locale: Locale }) {
  const c = rlbCopy[locale]
  const t = (k: UiKey) => c.ui[k]
  return (
    // exports/rlb/page.tsx page wrapper
    <div className="mx-auto max-w-screen-2xl px-4 py-8">
      {/* PageTitleRow align="baseline" */}
      <div className="flex flex-wrap justify-between gap-x-4 gap-y-3 items-baseline">
        <div className="min-w-0 flex-1 basis-56">
          {/* ExportPageTitle */}
          <div className="flex items-center gap-2.5">
            {/* ProgramIcon size="sm" */}
            <span className="flex shrink-0 items-center justify-center overflow-hidden border border-zinc-200 dark:border-zinc-700 size-8 rounded-md p-0.5 bg-white dark:bg-zinc-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={RLB_ICON}
                alt=""
                width={36}
                height={36}
                className="size-full object-contain"
                style={{ color: 'transparent' }}
              />
            </span>
            <Heading className="min-w-0 self-baseline">{t('nav.exports.rlb')}</Heading>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">{t('rlb_export.page_subtitle')}</p>
        </div>
        <div className="flex max-w-full flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {/* ProgramSettingsLink, without its two `pointer-coarse:` classes: a phone
                shows the desktop screen, and on a touch device they would apply here. */}
            <a className="-m-2 inline-flex items-center gap-1.5 rounded-lg p-2 text-sm/6 font-medium whitespace-nowrap text-zinc-600 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-zinc-400 dark:hover:text-white">
              <Cog6ToothIcon aria-hidden="true" className="size-4 shrink-0" />
              <span className="self-baseline">{t('exports_hub.settings_link')}</span>
            </a>
            {/* Never the row's FIRST child: the title row aligns on the baseline, and an
                empty first item would become the actions' baseline (13px taller row). */}
            <Pin n={1} at="above" cancel="-mr-4" />
            {/* RlbExportButton, its menu open (OpenExportMenu, in the overlay) */}
            <div className="flex flex-col items-end gap-1">
              <Button color="blue" aria-haspopup="menu" aria-expanded data-open="" data-active="">
                {t('rlb_export.export_button')}
              </Button>
            </div>
            <Pin n={2} at="above" cancel="-ml-4" />
          </div>
        </div>
      </div>
      <Divider className="my-6" />

      {/* RlbImportOrderNotice */}
      <div
        role="note"
        data-testid="rlb-import-order-notice"
        className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
      >
        <Pin n={5} at="left" cancel="" />
        <ImportOrderText
          message={t('rlb_export.import_order_notice')}
          values={{
            invoices: t('rlb_export.export_mode_invoice_only'),
            bank: t('rlb_export.export_mode_bank_only'),
          }}
        />
      </div>

      {/* RlbExplorerShell, cut under its readiness row */}
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Pin n={6} at="above" cancel="-mr-2" />
          <button type="button" className={READINESS_FIX}>
            <span className="size-2 rounded-full bg-amber-500" aria-hidden="true" />
            <span>{c.rendered.readinessFix}</span>
            <span className="underline decoration-dotted underline-offset-2">{t('ledger_explorer.review_and_fix')}</span>
          </button>
          {/* ReturnLineNotice, closed */}
          <button type="button" data-testid="return-line-notice" className={RETURN_LINE_NOTICE}>
            <span className="size-2 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
            <span>{c.rendered.returnLineNotice}</span>
            <span className="underline decoration-dotted underline-offset-2">
              {t('rlb_export.return_lines.notice_open')}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

export function RlbExportPageFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={rlbCopy[locale].alt.exportPage}
      wide
      zoomable={locale}
      art={
        <AppScreen overlay={<OpenExportMenu locale={locale} />}>
          <ExportPageScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}
