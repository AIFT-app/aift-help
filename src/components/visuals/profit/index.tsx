// The Eurosoft Profit export page: its settings cards, and the Generate export
// card after a check that found one blocker.
//
// Rebuilt 1:1 from aift-web (origin/main, 2027-01-01), class for class:
//   src/app/(app)/workspaces/[workspaceId]/exports/profit/page.tsx (the frame and the grid)
//   src/components/ExportPageTitle.tsx, src/components/ProgramIcon.tsx (see shared.tsx)
//   .../exports/profit/_components/ProfitConfigCard.tsx (open)
//   .../exports/profit/_components/ProfitGlAccountsCard.tsx (collapsed: its summary line)
//   .../exports/profit/_components/ProfitBankAccountsCard.tsx (collapsed: its summary line)
//   .../exports/profit/_components/ProfitExportControls.tsx (see shared.tsx ExportCard)
//   src/components/date-range/date-range-filter.tsx, src/components/ui/segmented.tsx (see shared.tsx)
//
// WHICH CARDS ARE OPEN
//
//   All three cards open are 1,400px tall. The page shows them collapsed, each
//   with a summary line of what is saved; the figure opens Profit settings, the
//   card with six different controls, and leaves the other two collapsed, where
//   their summary lines still show the values (311 · 4541 · 467 · 466, and
//   1 / 2 bank accounts). About 900px in en/hu, 911px in de.
//
// STATES (each one the app produces):
//   - Profit settings is a <details>; the app opens it by itself only while the
//     supplier journal is missing, here the reader has opened it. Its summary
//     line is `config_summary` with the fiscal year empty (`config_year_auto`).
//   - The bank summary counts the accounts with a journal: 1 of 2. The EUR
//     account has none, which is the blocker the export figure shows
//     (`bank_naplo_missing`, counted in movements). With one journal set the
//     page starts in mode Both (page.tsx `anyBankNaplo`).
//   - Generate file is `disabled` while `readiness.ready` is false, with
//     `blocked_reason_items` beside it because bank movements are blocked.
//
// ⚠️ MARKERS: settings 1 to 3 right of each card's title (inside the title's
// own flex span, gap-2). Export: see shared.tsx.
//
// Server components; the screens are `inert`.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/profit/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/profit/blockers.ts
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/profit/_components/ProfitConfigCard.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/profit/_components/ProfitGlAccountsCard.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/profit/_components/ProfitBankAccountsCard.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/exports/profit/_components/ProfitExportControls.tsx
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
import { Switch } from '@/components/catalyst/switch'
import { Text } from '@/components/catalyst/text'
import { AppScreen, Figure, Pin } from '../kit'
import { PROFIT_CONFIG, PROFIT_GL_SUMMARY, PROFIT_NUMBERS, profitCopy } from './copy'
import { ExportCard, ExportCardCrop, ExportTitle } from './shared'

type FigureProps = { locale: Locale; children?: React.ReactNode }

// ── The settings cards ──────────────────────────────────────────────────────

function SettingsScreen({ locale }: { locale: Locale }) {
  const c = profitCopy[locale]
  // ProfitConfigCard `fields`, with the saved values and the app's placeholders.
  const fields: Array<{ label: string; value: string; placeholder?: string; hint?: string }> = [
    { label: c.naploKimeno, value: PROFIT_CONFIG.naploKimeno, placeholder: 'KS' },
    { label: c.naploBejovo, value: PROFIT_CONFIG.naploBejovo, placeholder: 'EB' },
    { label: c.fiscalYear, value: '', placeholder: c.yearAuto },
    { label: c.ownBank, value: PROFIT_CONFIG.ownBank },
    { label: c.cardCode, value: PROFIT_CONFIG.cardCode, placeholder: '7', hint: c.cardCodeHint },
  ]
  return (
    <div className="bg-white p-6">
      <div className="mx-auto max-w-screen-lg px-4 py-8">
        <ExportTitle program="profit" title={c.title} subtitle={c.subtitle} />

        <Divider className="my-6" />

        <div className="grid grid-cols-1 gap-6">
          {/* ProfitConfigCard, opened */}
          <section>
            <details className="group rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <span className="flex items-center gap-2">
                  <ChevronRightIcon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-90"
                  />
                  <Subheading className="!text-base">{c.configTitle}</Subheading>
                  <Pin n={1} at="right" cancel="-ml-2" />
                </span>
                <Text className="text-xs">{c.configSummary}</Text>
              </summary>

              <Text className="mt-3">{c.configHint}</Text>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {fields.map((f) => (
                  <label key={f.label} className="block">
                    <span className="mb-1 block text-sm text-zinc-600 dark:text-zinc-400">{f.label}</span>
                    <Input value={f.value} placeholder={f.placeholder} readOnly />
                    {f.hint && <Text className="mt-1 !text-xs">{f.hint}</Text>}
                  </label>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-3">
                <Switch checked={false} aria-label={c.includeLines} />
                <div className="min-w-0">
                  <span className="block text-sm text-zinc-800 dark:text-zinc-200">{c.includeLines}</span>
                  <Text className="!text-xs">{c.includeLinesHint}</Text>
                </div>
              </div>

              <Text className="mt-4">
                {c.vatCoverage}{' '}
                <a href="#" className="underline">
                  {c.vatCoverageLink}
                </a>
              </Text>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button outline>{c.save}</Button>
              </div>
            </details>
          </section>

          {/* ProfitGlAccountsCard, collapsed */}
          <section>
            <details className="group rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <span className="flex items-center gap-2">
                  <ChevronRightIcon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-90"
                  />
                  <Subheading className="!text-base">{c.glTitle}</Subheading>
                  <Pin n={2} at="right" cancel="-ml-2" />
                </span>
                <Text className="text-xs tabular-nums">{PROFIT_GL_SUMMARY}</Text>
              </summary>
            </details>
          </section>

          {/* ProfitBankAccountsCard, collapsed */}
          <section>
            <details className="group rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-700">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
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

export function ProfitSettingsFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={profitCopy[locale].alt.settings}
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

export function ProfitExportFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={profitCopy[locale].alt.export}
      wide
      zoomable={locale}
      art={
        <AppScreen>
          <ExportCardCrop>
            <ExportCard c={profitCopy[locale]} n={PROFIT_NUMBERS} />
          </ExportCardCrop>
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}
