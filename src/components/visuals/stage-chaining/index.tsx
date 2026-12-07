// How the checkpoint switches chain, for the filing-and-bookkeeping-approval
// article.
//
// A diagram, not an app screen: the rule lives in the database
// (aift-db public._stage_gate_block, latest body in
// 20261031165751_filing_can_cover_outgoing_invoices_and_the_gate_honours_it.sql)
// and the switches on Settings > Approval rules > Checkpoints, never on one
// screen together with what they hold back. So there is nothing to rebuild
// 1:1; the switch itself is the real Catalyst Switch and the held-back note is
// the queue's own amber text (ApprovalQueue.tsx / StageQueue.tsx), class for
// class.
//
// WHY THIS FIGURE
//
//   The Chaining section describes three switches in three separate
//   paragraphs, each with its own default, and the case that trips people up
//   is the one they make together: with Filing before bookkeeping and
//   Bookkeeping before payment on, payment waits for filing even with Filing
//   before payment off. Drawn as a pipeline, that is just the path through
//   Bookkeeping; in prose it is a sentence the reader has to hold in their head.
//
// WHAT THE CODE SAYS (checked on aift-db and aift-web origin/main, 2026-12-07)
//
//   _stage_gate_block(invoice, 'payment') returns 'filing' when filing is on,
//   filing_gates_payment is on (column default true), the invoice was created
//   on or after the filing start date, filing applies to it, and its filing
//   row is neither approved nor not_required; else 'bookkeeping' on the same
//   terms with bookkeeping_gates_payment (default false). For 'bookkeeping' it
//   returns 'filing' with filing_gates_bookkeeping (default true). There is no
//   direct filing check behind Bookkeeping before payment: the transitive wait
//   is the bookkeeping approval itself waiting for filing, so the payment card
//   says Waiting for bookkeeping. The switches show only when their stages are
//   on (StageApprovalsPanel.tsx), drawn here all three at once.
//
// Layout: a left-to-right pipeline from @2xl (the article's 768px column),
// with Filing before payment as a bracket under the row; a single column below
// that, where the bypass switch becomes its own card naming its two ends.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/settings/approvals/_components/StageApprovalsPanel.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/approvals/_components/ApprovalQueue.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/approvals/_components/StageQueue.tsx

import clsx from 'clsx'
import type { Locale } from '@/lib/i18n'
import { Switch } from '@/components/catalyst/switch'
import { Figure } from '../kit'
import { stageChainingCopy, type UiKey } from './copy'

type GateSpec = {
  label: UiKey
  on: boolean
  waiting: UiKey
}

const GATE_FILING_BOOKKEEPING: GateSpec = {
  label: 'approvals.stage_settings.gates_bookkeeping',
  on: true,
  waiting: 'approvals.slip.waiting_filing',
}
const GATE_BOOKKEEPING_PAYMENT: GateSpec = {
  label: 'approvals.stage_settings.bookkeeping_gates_payment',
  on: false,
  waiting: 'approvals.slip.waiting_bookkeeping',
}
const GATE_FILING_PAYMENT: GateSpec = {
  label: 'approvals.stage_settings.gates_payment',
  on: true,
  waiting: 'approvals.slip.waiting_filing',
}

type C = (typeof stageChainingCopy)[Locale]

function Stage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-10 w-full items-center justify-center rounded-lg border border-zinc-300 bg-zinc-50 px-3 text-center text-sm font-semibold text-zinc-900">
      {children}
    </div>
  )
}

/** The switch, its label, its default, and what a held-back card shows. */
function GateCard({ gate, c, route }: { gate: GateSpec; c: C; route?: [string, string] }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-3 py-2.5 shadow-xs">
      {route ? (
        <div className="mb-2 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-zinc-900">
          <span className="rounded-md border border-zinc-300 bg-zinc-50 px-1.5 py-0.5">{route[0]}</span>
          <Head dir="right" />
          <span className="rounded-md border border-zinc-300 bg-zinc-50 px-1.5 py-0.5">{route[1]}</span>
        </div>
      ) : null}
      <div className="flex items-start gap-2">
        <span className="app-screen contents">
          <Switch defaultChecked={gate.on} aria-label={c.ui[gate.label]} className="shrink-0" />
        </span>
        <span className="pt-0.5 text-xs font-medium text-zinc-900">{c.ui[gate.label]}</span>
      </div>
      <p className="mt-1.5 text-[11px] text-zinc-500">{gate.on ? c.help.defaultOn : c.help.defaultOff}</p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5 text-[11px] text-zinc-500">
        <span>{c.help.cardShows}</span>
        {/* ApprovalQueue.tsx / StageQueue.tsx: the note in place of Approve. */}
        <span className="app-screen contents">
          <span className="px-0.5 py-1 text-xs font-medium text-amber-700">{c.ui[gate.waiting]}</span>
        </span>
      </p>
    </div>
  )
}

function Head({ dir }: { dir: 'right' | 'down' | 'up' }) {
  return (
    <svg
      viewBox="0 0 10 10"
      className={clsx(
        'size-2.5 shrink-0 text-zinc-400',
        dir === 'down' && 'rotate-90',
        dir === 'up' && '-rotate-90',
      )}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M1 1l8 4-8 4z" />
    </svg>
  )
}

/** Horizontal connector with a gate card hanging under it (wide layout). */
function WideGate({ gate, c }: { gate: GateSpec; c: C }) {
  return (
    <div className="px-1.5">
      {/* the line sits at the stage boxes' mid-height (h-10 / 2) */}
      <div className="flex h-10 items-center">
        <div className={clsx('flex-1 border-t-2 border-zinc-300', !gate.on && 'border-dashed')} />
        <Head dir="right" />
      </div>
      <GateCard gate={gate} c={c} />
    </div>
  )
}

/** Vertical connector with a gate card beside it (narrow layout). */
function NarrowGate({ gate, c }: { gate: GateSpec; c: C }) {
  return (
    <div className="flex gap-3 pl-5">
      <div className="flex flex-col items-center">
        <div className={clsx('w-0 flex-1 border-l-2 border-zinc-300', !gate.on && 'border-dashed')} />
        <Head dir="down" />
      </div>
      <div className="min-w-0 flex-1 py-2">
        <GateCard gate={gate} c={c} />
      </div>
    </div>
  )
}

function Diagram({ c }: { c: C }) {
  const filing = c.ui['approvals.stage.title_filing']
  const bookkeeping = c.ui['approvals.stage.title_bookkeeping']
  const payment = c.ui['approvals.stage.title_payment']
  return (
    <div inert className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-zinc-950/10 sm:p-6">
      {/* Narrow: one column, the bypass switch as its own card. */}
      <div className="flex flex-col @2xl:hidden">
        <Stage>{filing}</Stage>
        <NarrowGate gate={GATE_FILING_BOOKKEEPING} c={c} />
        <Stage>{bookkeeping}</Stage>
        <NarrowGate gate={GATE_BOOKKEEPING_PAYMENT} c={c} />
        <Stage>{payment}</Stage>
        <div className="mt-4 border-t border-dashed border-zinc-300 pt-4">
          <GateCard gate={GATE_FILING_PAYMENT} c={c} route={[filing, payment]} />
        </div>
      </div>

      {/* Wide: Filing -> Bookkeeping -> Payment, with Filing before payment as
          a bracket from under Filing to under Payment. */}
      <div className="hidden @2xl:block">
        <div className="grid grid-cols-[7rem_1fr_7rem_1fr_7rem] items-stretch">
          <div className="flex flex-col items-center">
            <Stage>{filing}</Stage>
            <div className="min-h-4 w-0 flex-1 border-l-2 border-zinc-300" />
          </div>
          <WideGate gate={GATE_FILING_BOOKKEEPING} c={c} />
          <div>
            <Stage>{bookkeeping}</Stage>
          </div>
          <WideGate gate={GATE_BOOKKEEPING_PAYMENT} c={c} />
          <div className="flex flex-col items-center">
            <Stage>{payment}</Stage>
            <Head dir="up" />
            <div className="-mt-px min-h-4 w-0 flex-1 border-l-2 border-zinc-300" />
          </div>
        </div>
        <div className="flex flex-col items-center">
          {/* 3.5rem = half a 7rem stage column, so the bracket meets both risers */}
          <div className="mx-[calc(3.5rem-1px)] h-5 self-stretch rounded-b-xl border-x-2 border-b-2 border-zinc-300" />
          <div className="-mt-px h-3 w-0 border-l-2 border-zinc-300" />
          <div className="w-64">
            <GateCard gate={GATE_FILING_PAYMENT} c={c} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function StageChainingFigure({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const c = stageChainingCopy[locale]
  return (
    <Figure wide alt={c.help.alt} art={<Diagram c={c} />}>
      {children}
    </Figure>
  )
}
