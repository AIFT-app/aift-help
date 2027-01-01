// The Infotéka Kontír.NET export page: its settings cards, and the Generate
// export card after a check that found one blocker.
//
// Rebuilt 1:1 from aift-web (origin/main, 2027-01-01), class for class:
//   src/app/(app)/workspaces/[workspaceId]/exports/kontir/page.tsx (the frame and the grid)
//   src/components/ExportPageTitle.tsx, src/components/ProgramIcon.tsx (see ../profit/shared.tsx)
//   .../exports/kontir/_components/KontirAccountsCard.tsx (collapsed: its summary line)
//   .../exports/kontir/_components/KontirSplitsCard.tsx (open)
//   .../exports/kontir/_components/KontirBankAccountsCard.tsx (collapsed: its summary line)
//   .../exports/kontir/_components/KontirExportControls.tsx (see ../profit/shared.tsx ExportCard)
//   src/components/date-range/date-range-filter.tsx, src/components/ui/segmented.tsx (see ../profit/shared.tsx)
//
// These cards are Kontír.NET's own components, not Profit's: their summary row
// wraps (`flex-wrap ... gap-x-3 gap-y-1`), which the long splits summary needs.
//
// WHICH CARDS ARE OPEN
//
//   All three cards open are about 1,500px tall. The page shows them collapsed,
//   each with a summary line of what is saved; the figure opens VAT split and
//   cost centre, the card the article explains at most length, and leaves the
//   other two collapsed, where their summary lines still show the values (the
//   seven GL numbers, and 1 / 2 bank accounts). 865 to 890px by language.
//
// STATES (each one the app produces):
//   - Every card is a <details> that starts closed; here the reader has opened
//     the second. Its summary line lists what is set: the collection code, then
//     `<field label>: <list name>` for each chosen list (KontirSplitsCard
//     `summary`). The cost bearer has no list, so it is left out.
//   - The GL number of non-deductible VAT is empty and shows its placeholder.
//   - The bank summary counts the accounts with a GL number: 1 of 2. The EUR
//     account has none, which is the blocker the export figure shows
//     (`bank_gl_missing`, counted in movements). With one number set the page
//     starts in mode Both (page.tsx `anyBankGl`).
//   - Generate file is `disabled` while `readiness.ready` is false, with
//     `blocked_reason_items` beside it because bank movements are blocked. No
//     advisory is counted, so the amber "Good to know" box is not rendered.
//
// ⚠️ MARKERS: settings 1 to 3 right of each card's title (inside the title's
// own flex span, gap-2). Export: see ../profit/shared.tsx.
//
// Server components; the screens are `inert`.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/kontir/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/kontir/blockers.ts
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/kontir/_components/KontirAccountsCard.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/kontir/_components/KontirSplitsCard.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/kontir/_components/KontirBankAccountsCard.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/kontir/_components/KontirExportControls.tsx
// mirrors: src/components/ExportPageTitle.tsx
// mirrors: src/components/ProgramIcon.tsx
// mirrors: src/components/date-range/date-range-filter.tsx
// mirrors: src/components/ui/segmented.tsx

import { ChevronRightIcon } from '@heroicons/react/16/solid'
import type { Locale } from '@/lib/i18n'
import { Button } from '@/components/catalyst/button'
import { Divider } from '@/components/catalyst/divider'
import { Subheading } from '@/components/catalyst/heading'
import { Input } from '@/components/catalyst/input'
import { Select } from '@/components/catalyst/select'
import { Text } from '@/components/catalyst/text'
import { AppScreen, Figure, Pin } from '../kit'
import { ExportCard, ExportCardCrop, ExportTitle } from '../profit/shared'
import { KONTIR_GL_SUMMARY, KONTIR_NUMBERS, KONTIR_VAT_CODE, kontirCopy } from './copy'

type FigureProps = { locale: Locale; children?: React.ReactNode }

// ── The settings cards ──────────────────────────────────────────────────────

function SettingsScreen({ locale }: { locale: Locale }) {
  const c = kontirCopy[locale]
  const [costCentres, projects] = c.lists
  // KontirSplitsCard `summary`: what is set, in the card's own words.
  const summary = [c.splitsSummaryVat, `${c.costCentre}: ${costCentres}`, `${c.workNumber}: ${projects}`]
  // KONTIR_DIMENSION_FIELDS, each with the list chosen for it ('' = None).
  const dims: Array<{ label: string; value: string }> = [
    { label: c.costCentre, value: 'd1' },
    { label: c.costBearer, value: '' },
    { label: c.workNumber, value: 'd2' },
  ]
  return (
    <div className="bg-white p-6">
      <div className="mx-auto max-w-screen-lg px-4 py-8">
        <ExportTitle program="kontir" onDark title={c.title} subtitle={c.subtitle} />

        <Divider className="my-6" />

        <div className="grid grid-cols-1 gap-6">
          {/* KontirAccountsCard, collapsed */}
          <section>
            <details className="group rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="flex items-center gap-2">
                  <ChevronRightIcon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-90"
                  />
                  <Subheading className="!text-base">{c.glTitle}</Subheading>
                  <Pin n={1} at="right" cancel="-ml-2" />
                </span>
                <Text className="text-xs tabular-nums">{KONTIR_GL_SUMMARY}</Text>
              </summary>
            </details>
          </section>

          {/* KontirSplitsCard, opened */}
          <section>
            <details className="group rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700" open>
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="flex items-center gap-2">
                  <ChevronRightIcon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-90"
                  />
                  <Subheading className="!text-base">{c.splitsTitle}</Subheading>
                  <Pin n={2} at="right" cancel="-ml-2" />
                </span>
                <Text className="text-xs">{summary.join(' · ')}</Text>
              </summary>

              <Text className="mt-3">{c.splitsVatHint}</Text>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-sm text-zinc-600 dark:text-zinc-400">{c.splitsVatCode}</span>
                  <Input value={KONTIR_VAT_CODE} readOnly />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm text-zinc-600 dark:text-zinc-400">{c.splitsVatAccount}</span>
                  <Input value="" placeholder={c.splitsVatAccountPlaceholder} readOnly />
                </label>
              </div>

              <Text className="mt-5">{c.splitsDimsHint}</Text>

              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {dims.map((d) => (
                  <label key={d.label} className="block">
                    <span className="mb-1 block text-sm text-zinc-600 dark:text-zinc-400">{d.label}</span>
                    <Select defaultValue={d.value}>
                      <option value="">{c.dimNone}</option>
                      <option value="d1">{costCentres}</option>
                      <option value="d2">{projects}</option>
                    </Select>
                  </label>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button outline>{c.splitsSave}</Button>
              </div>
            </details>
          </section>

          {/* KontirBankAccountsCard, collapsed */}
          <section>
            <details className="group rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="flex items-center gap-2">
                  <ChevronRightIcon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-90"
                  />
                  <Subheading className="!text-base">{c.bankTitle}</Subheading>
                  <Pin n={3} at="right" cancel="-ml-2" />
                </span>
                <Text className="text-xs tabular-nums">{c.bankSummary}</Text>
              </summary>
            </details>
          </section>
        </div>
      </div>
    </div>
  )
}

export function KontirSettingsFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={kontirCopy[locale].alt.settings}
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

// ── The Generate export card ────────────────────────────────────────────────

export function KontirExportFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={kontirCopy[locale].alt.export}
      wide
      zoomable={locale}
      art={
        <AppScreen>
          <ExportCardCrop>
            <ExportCard c={kontirCopy[locale]} n={KONTIR_NUMBERS} />
          </ExportCardCrop>
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}
