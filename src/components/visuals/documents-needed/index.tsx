// The Missing receipts page as a client sees it, for the documents-needed
// article.
//
// Rebuilt 1:1 from aift-web (origin/main, 2026-12-07), class for class:
//   src/app/(app)/workspaces/[workspaceId]/documents-needed/page.tsx
//   src/app/(app)/workspaces/[workspaceId]/documents-needed/DocumentsNeededList.tsx
//
// WHY THIS SCREEN
//
//   "What A Card Shows" described a card element by element: the signed amount,
//   "asked today", the From NAV card with no date, the accountant's note. Each
//   is a thing you see on the card, so the figure shows five cards, one per
//   detail, and the uploaded state from "Uploading Against The Record" sits on
//   the same list (it is a state of the same card, in the same place as the
//   button it replaces), rather than in a second figure.
//
//   Only states the code produces: the client's view (isAccountant = false, so
//   no links, no More actions menu), every row asked (the server never sends a
//   client an unasked row), the NAV card with the "never a payment" shape
//   (no bank leg, so no booking date), "No invoice exists" only on payment
//   cards that are neither answered nor uploaded, and no Done this week
//   section (a week with nothing closed renders none).
//
// MARKER PLACEMENT: the card list is `overflow-hidden`, so no marker may reach
// past a card's outer edge. Markers sit to the LEFT of right-column elements
// (into the empty space between the two columns), to the right of short
// left-column text, or above an element that is not in the first card.
//
// A server component; the screen is `inert`. Labels come from ./copy.ts, keyed
// by aift-web message key; every partner and number is fictional.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/documents-needed/page.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/documents-needed/DocumentsNeededList.tsx

import type { Locale } from '@/lib/i18n'
import { Badge } from '@/components/catalyst/badge'
import { Button } from '@/components/catalyst/button'
import { Heading } from '@/components/catalyst/heading'
import { Text } from '@/components/catalyst/text'
import { formatAmount } from '../format'
import { AppScreen, Figure, Pin } from '../kit'
import { CARDS, CURRENCY, documentsNeededCopy, type Card } from './copy'

const SCREEN_MIN_WIDTH = 640

function CardRow({ card, locale, pins }: { card: Card; locale: Locale; pins: Partial<Record<'nav' | 'days' | 'amount' | 'actions' | 'note' | 'uploaded', number>> }) {
  const c = documentsNeededCopy[locale]
  const ui = c.ui
  const currency = CURRENCY[locale]
  const raw = currency === 'HUF' ? card.amount.huf : card.amount.eur
  // DocumentsNeededList.tsx: formatAmount(Math.abs(...)) for an invoice,
  // formatSignedAmount(...) for a transaction.
  const amount = formatAmount(card.kind === 'invoice_document' ? Math.abs(raw) : raw, currency, locale)
  const refLine = `${card.ref}${card.bookingDate ? ` · ${card.bookingDate}` : ''}`
  const uploaded = !!card.uploaded

  return (
    <li className="p-4 shadow-[inset_3px_0_0_#f59e0b] dark:shadow-[inset_3px_0_0_#fbbf24]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{card.party}</span>
            {card.kind === 'invoice_document' && <Badge color="blue">{ui['documents_needed.from_nav']}</Badge>}
            {pins.nav ? <Pin n={pins.nav} at="right" cancel="-ml-2" /> : null}
          </div>
          <p title={refLine} className="mt-0.5 truncate font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
            {refLine}
          </p>
          {card.kind === 'invoice_document' && (
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{ui['documents_needed.nav_hint']}</p>
          )}
          {card.note && (
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              {ui['documents_needed.note_label']} {c.help.note}
              {pins.note ? <Pin n={pins.note} at="right" cancel="" /> : null}
            </p>
          )}
          {uploaded && (
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{ui['documents_needed.uploaded_hint']}</p>
          )}
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:items-end">
          <div className="flex items-center justify-between gap-2 sm:justify-end">
            {pins.days ? <Pin n={pins.days} at="left" cancel="-mr-2" /> : null}
            <span
              className={
                card.days === 0
                  ? 'inline-flex items-center rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                  : 'inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800 dark:bg-amber-900/30 dark:text-amber-200'
              }
            >
              {c.rendered.days[card.days]}
            </span>
            {pins.amount ? <Pin n={pins.amount} at="above" cancel="-mr-2" /> : null}
            <span className="font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100">{amount}</span>
          </div>

          <input type="file" accept=".pdf,image/*" className="hidden" tabIndex={-1} aria-hidden="true" />

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            {pins.actions || pins.uploaded ? <Pin n={(pins.actions ?? pins.uploaded) as number} at="left" cancel="-mr-2" /> : null}
            {uploaded ? (
              <span className="text-xs text-emerald-700 dark:text-emerald-400">{ui['documents_needed.uploaded']}</span>
            ) : (
              <Button outline className="w-full sm:w-auto">
                {ui['documents_needed.upload']}
              </Button>
            )}
            {card.kind === 'transaction_invoice' && !uploaded && (
              <Button plain className="w-full sm:w-auto">
                {ui['documents_needed.no_invoice']}
              </Button>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

/** Which card carries which numbered marker, in reading order. */
const PINS: Record<string, Partial<Record<'nav' | 'days' | 'amount' | 'actions' | 'note' | 'uploaded', number>>> = {
  c1: { nav: 1 },
  c2: { days: 2, amount: 3, actions: 4 },
  c3: { note: 5 },
  c4: { uploaded: 6 },
  c5: { days: 7 },
}

export function DocumentsNeededFigure({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const c = documentsNeededCopy[locale]
  const ui = c.ui

  return (
    <Figure
      alt={c.help.alt}
      wide
      zoomable={locale}
      zoomWidth={SCREEN_MIN_WIDTH}
      art={
        <AppScreen minWidth={SCREEN_MIN_WIDTH}>
          <div className="mx-auto max-w-4xl px-4 py-8">
            <Heading>{ui['documents_needed.title']}</Heading>
            <Text className="mt-1 max-w-xl">{ui['documents_needed.subtitle']}</Text>

            <div className="mt-8">
              <h2 className="mb-2 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                {ui['documents_needed.waiting_title']}{' '}
                <span className="font-normal text-zinc-400 dark:text-zinc-500">{c.rendered.count}</span>
              </h2>
              <ul className="divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-700">
                {CARDS.map((card) => (
                  <CardRow key={card.id} card={card} locale={locale} pins={PINS[card.id] ?? {}} />
                ))}
              </ul>
            </div>
          </div>
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}
