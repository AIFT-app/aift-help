// Two crops of the value drawer (Edit category) of a custom category list,
// for the custom-categories article's "Only from these categories" section.
//
// Rebuilt 1:1 from aift-web (origin/staging plus PR #2584, commit f0186718,
// 2026-12-16), class for class, with the real Catalyst components from the
// help mirror:
//   the drawer     src/components/catalyst/edit-drawer.tsx (app-coupled, not in
//                  the mirror, so its markup is copied here)
//   the form       src/app/(app)/workspaces/[workspaceId]/master-data/
//                  custom-categories/[listId]/_components/ValueFormDrawer.tsx
//   the checklist  .../[listId]/_components/ScopeChecklist.tsx
//
// TWO FIGURES, NOT ONE. The drawer holds the value's own fields (Code, Name,
// Description, Active) and, under them, the booking section; with the
// proposal box open and the narrowing choice made it is about 1,700 px tall,
// taller than a laptop window. The article explains the two parts in two
// paragraphs ("Selecting the categories", "Suggested description"), so each
// gets its own crop next to its paragraph:
//
//   ValueNarrowingFigure     the drawer scrolled to the booking section: the
//                            sticky header, then the three choices with "Only
//                            from these categories" chosen, the two helpers
//                            and the checklist. Cropped under the checklist;
//                            the VAT code, Partners and "Also apply" fields
//                            below it are left out.
//   ValueDescriptionFigure   the drawer at its top: the value's own fields with
//                            the Suggested description proposal open (the state
//                            after the button was clicked). Cropped under
//                            Active, above the booking section.
//
// Both are states the drawer produces for an EDIT of a saved value whose
// saved scope is the five ticked categories: bookingMode starts as 'narrow'
// (hadScope), the name box starts with the saved name_suffix, the
// checklist's order basis is the saved set, and canSuggest holds (edit, narrow,
// a non-empty set), so the button is enabled and its answer shows the box.
// The footer (Cancel, Save) is sticky at the bottom of the window and is not
// in either crop.
//
// A server component: inputs carry readOnly values and defaultChecked; the
// screen is `inert`. Labels come from ./copy.ts, keyed by aift-web message
// key; the data is fictional.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/master-data/custom-categories/[listId]/_components/ValueFormDrawer.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/master-data/custom-categories/[listId]/_components/ScopeChecklist.tsx
// mirrors: src/components/catalyst/edit-drawer.tsx

import type { Locale } from '@/lib/i18n'
import { Button } from '@/components/catalyst/button'
import { Checkbox, CheckboxField } from '@/components/catalyst/checkbox'
import { Description, Field, Fieldset, Label, Legend } from '@/components/catalyst/fieldset'
import { Input } from '@/components/catalyst/input'
import { Text } from '@/components/catalyst/text'
import { fill } from '../approvals/copy'
import { AppScreen, Figure } from '../kit'
import { CATEGORIES, customCategoriesCopy } from './copy'

type FigureProps = { locale: Locale; children?: React.ReactNode }
type Copy = (typeof customCategoriesCopy)[Locale]

/** The drawer is max-w-lg (512px); the crop is the drawer's width. */
const DRAWER_WIDTH = 512

const VF = 'master_data.custom_categories.value_form'

/** edit-drawer.tsx: the panel, its sticky header and the children's wrapper. */
function DrawerFrame({ c, children }: { c: Copy; children: React.ReactNode }) {
  return (
    // edit-drawer.tsx: `fixed inset-y-0 right-0 flex` > DialogPanel. The
    // panel's `w-screen max-w-lg` is 512 px in the app; here the stage is the
    // drawer's width, so `w-full` gives the same 512 px.
    <div className="flex">
      <div className="flex w-full max-w-lg flex-col overflow-y-auto bg-white shadow-xl dark:bg-zinc-900">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-100 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900">
          <button type="button" className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200">
            {c.ui['common.edit_drawer.close']}
          </button>
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{c.ui[`${VF}.title_edit`]}</span>
        </div>
        <div className="flex flex-1 flex-col">
          {/* ValueFormDrawer's form; each crop renders only its own part of it. */}
          <form className="flex flex-1 flex-col gap-5 px-5 py-5">{children}</form>
        </div>
      </div>
    </div>
  )
}

// ── The value's own fields, with the proposal open ──────────────────────────

function DescriptionFields({ c }: { c: Copy }) {
  const ui = c.ui
  return (
    <Fieldset className="space-y-5">
      <Field>
        <Label>{ui[`${VF}.field.code.label`]}</Label>
        <Description>{ui[`${VF}.field.code.helper`]}</Description>
        <Input readOnly value={c.value.code} placeholder={ui[`${VF}.field.code.placeholder`]} maxLength={64} />
      </Field>

      <Field>
        <Label>{ui[`${VF}.field.name.label`]}</Label>
        <Input readOnly value={c.value.name} placeholder={ui[`${VF}.field.name.placeholder`]} maxLength={120} required />
      </Field>

      <Field>
        <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
          <Label>{ui[`${VF}.field.description.label`]}</Label>
          <Button outline type="button">
            {ui[`${VF}.suggest.button`]}
          </Button>
        </div>
        <Description>{ui[`${VF}.field.description.helper`]}</Description>
        <span
          data-slot="control"
          className="relative block w-full before:absolute before:inset-px before:rounded-[calc(var(--radius-lg)-1px)] before:bg-white before:shadow-sm dark:before:hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:ring-transparent after:ring-inset sm:focus-within:after:ring-2 sm:focus-within:after:ring-blue-500"
        >
          <textarea
            readOnly
            value={c.value.description}
            placeholder={ui[`${VF}.field.description.placeholder`]}
            rows={3}
            maxLength={500}
            className="relative block w-full appearance-none rounded-lg px-[calc(var(--spacing,0.25rem)*3.5-1px)] py-[calc(var(--spacing,0.25rem)*2.5-1px)] sm:px-[calc(var(--spacing,0.25rem)*3-1px)] sm:py-[calc(var(--spacing,0.25rem)*1.5-1px)] text-base/6 text-zinc-950 placeholder:text-zinc-500 sm:text-sm/6 dark:text-white border border-zinc-950/10 hover:border-zinc-950/20 dark:border-white/10 dark:hover:border-white/20 bg-transparent dark:bg-white/5 focus:outline-none resize-none"
          />
        </span>
        <div className="mt-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-700 dark:bg-zinc-800/50">
          <p className="text-sm/6 wrap-anywhere text-zinc-950 dark:text-white">{c.rendered.proposal}</p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{c.rendered.source}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button type="button">{ui[`${VF}.suggest.insert`]}</Button>
            <Button outline type="button">
              {ui[`${VF}.suggest.dismiss`]}
            </Button>
          </div>
        </div>
      </Field>

      <CheckboxField>
        <Checkbox defaultChecked />
        <Label>{ui[`${VF}.field.active.label`]}</Label>
        <Description>{ui[`${VF}.field.active.description`]}</Description>
      </CheckboxField>
    </Fieldset>
  )
}

// ── The booking section, "Only from these categories" chosen ────────────────

function ModeOption({ label, help, checked }: { label: string; help: string; checked: boolean }) {
  return (
    <label className="flex cursor-pointer gap-3">
      <input
        type="radio"
        name="value-booking-mode"
        defaultChecked={checked}
        className="mt-1 size-4 shrink-0 accent-zinc-950 dark:accent-white"
      />
      <span className="min-w-0">
        <span className="block text-sm/6 font-medium text-zinc-950 dark:text-white">{label}</span>
        <span className="block text-sm/6 text-zinc-500 dark:text-zinc-400">{help}</span>
      </span>
    </label>
  )
}

function BookingSection({ c }: { c: Copy }) {
  const ui = c.ui
  const r = (k: string) => ui[`${VF}.rule.${k}` as keyof typeof ui]
  // ScopeChecklist: the ticked categories first, each group by ledger number.
  const ordered = [...CATEGORIES.filter((x) => x.ticked), ...CATEGORIES.filter((x) => !x.ticked)]
  return (
    <Fieldset className="space-y-5 border-t border-zinc-200 pt-5 dark:border-zinc-700">
      <div>
        <Legend>{r('heading')}</Legend>
        <Text className="mt-1">{r('help')}</Text>
      </div>

      <div role="radiogroup" aria-label={r('mode_label')} className="space-y-3">
        <ModeOption label={r('mode_none')} help={r('mode_none_help')} checked={false} />
        <ModeOption label={r('mode_fixed')} help={r('mode_fixed_help')} checked={false} />
        <ModeOption label={r('mode_narrow')} help={r('mode_narrow_help')} checked />
      </div>

      {/* ScopeChecklist.tsx */}
      <div className="space-y-3">
        <div role="group" aria-label={r('set_helpers')} className="space-y-2">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{r('set_helpers')}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field>
              <Label>{r('set_suffix')}</Label>
              <div className="mt-2 flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <Input readOnly value={c.value.name} placeholder={r('set_suffix_placeholder')} maxLength={120} />
                </div>
                <Button outline type="button" aria-label={fill(r('set_apply_suffix'), { value: c.value.name })}>
                  {r('set_apply')}
                </Button>
              </div>
            </Field>
            <Field>
              <Label>{r('set_prefix')}</Label>
              <div className="mt-2 flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <Input readOnly value="" placeholder={r('set_prefix_placeholder')} inputMode="numeric" maxLength={32} />
                </div>
                {/* Disabled while the box is empty, as in the app. */}
                <Button outline type="button" disabled>
                  {r('set_apply')}
                </Button>
              </div>
            </Field>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-zinc-950/10 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-950/10 bg-zinc-50 px-3 py-2 dark:border-white/10 dark:bg-white/5">
            <span className="text-sm font-medium text-zinc-950 dark:text-white">{c.rendered.count}</span>
            <div className="w-full sm:w-44">
              <Input readOnly value="" placeholder={r('set_search')} aria-label={r('set_search')} />
            </div>
          </div>
          <ul
            className="max-h-[min(18rem,50dvh)] divide-y divide-zinc-950/5 overflow-y-auto dark:divide-white/5"
            aria-label={r('set_list_label')}
          >
            {ordered.map((cat) => (
              <li key={cat.id}>
                <label className="flex cursor-pointer items-start gap-3 px-3 py-1.5 text-sm hover:bg-zinc-50 dark:hover:bg-white/5">
                  <input
                    type="checkbox"
                    defaultChecked={cat.ticked}
                    className="mt-1 size-4 shrink-0 accent-zinc-950 dark:accent-white"
                  />
                  <span className="min-w-0 flex-1 wrap-anywhere text-zinc-950 dark:text-white">{c.categories[cat.id]}</span>
                  <span className="shrink-0 pt-0.5 font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                    {cat.code}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Fieldset>
  )
}

function DrawerFigure({ alt, art, children, locale }: { alt: string; art: React.ReactNode; children?: React.ReactNode; locale: Locale }) {
  return (
    <Figure
      alt={alt}
      bleed
      wide
      zoomable={locale}
      zoomWidth={DRAWER_WIDTH}
      art={
        <div className="mx-auto" style={{ maxWidth: DRAWER_WIDTH }}>
          <AppScreen minWidth={DRAWER_WIDTH}>{art}</AppScreen>
        </div>
      }
    >
      {children}
    </Figure>
  )
}

export function ValueNarrowingFigure({ locale, children }: FigureProps) {
  const c = customCategoriesCopy[locale]
  return (
    <DrawerFigure
      locale={locale}
      alt={c.help.alt.narrowing}
      art={
        <DrawerFrame c={c}>
          <BookingSection c={c} />
        </DrawerFrame>
      }
    >
      {children}
    </DrawerFigure>
  )
}

export function ValueDescriptionFigure({ locale, children }: FigureProps) {
  const c = customCategoriesCopy[locale]
  return (
    <DrawerFigure
      locale={locale}
      alt={c.help.alt.description}
      art={
        <DrawerFrame c={c}>
          <DescriptionFields c={c} />
        </DrawerFrame>
      }
    >
      {children}
    </DrawerFigure>
  )
}
