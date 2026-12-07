// The invoice Attachments tab, for the invoice-attachments article.
//
// Rebuilt 1:1 from aift-web (origin/main, 2026-12-07), class for class. The
// crop starts at the invoice page's sticky tab bar (layout.tsx) and leaves the
// identity card above it out; the tab body is attachments/page.tsx.
//
// WHY THIS SCREEN
//
//   The article's first practical question is "where are they?", which a
//   screen settles and prose only asserts, and most of what it says later is
//   something you see on this one tab: the count on the tab label, the upload
//   area, the AI badge with its Confirm button (the native select cannot
//   confirm the value it already shows), the Linked automatically badge with
//   the email it came in, an office file that only downloads, the "Also
//   linked to" line, the row's ⋯ menu that holds link, unlink and archive,
//   and the collapsed Archived attachments row.
//
// STATES: every row is a state the code produces (see ROWS in ./copy.ts). The
// viewer holds upload_documents (canEdit), so the upload area and the ⋯ menus
// show. The Document tab carries the pop-out icon because the invoice has a
// file.
//
// MARKER PLACEMENT: the list is `overflow-hidden` and a row pads 16px, so a
// marker on a row's right edge would be clipped. Markers in the rows sit
// right of a short element in the wide left column, and the ⋯ marker sits
// below its button, where the taller left column leaves room.
//
// A server component: the Catalyst Select is rendered with a defaultValue,
// the ⋯ menu is the DropdownButton's button element with its classes, and
// the screen is `inert` regardless. Labels come from ./copy.ts, keyed by
// aift-web message key; every file, person and company is fictional.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/layout.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/_components/InvoiceDetailTabs.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/attachments/page.tsx
// mirrors: src/components/attachments/InvoiceAttachmentList.tsx
// mirrors: src/components/attachments/AttachmentTypeSelect.tsx
// mirrors: src/components/attachments/AttachmentFileActions.tsx
// mirrors: src/components/attachments/AttachmentUploadArea.tsx
// mirrors: src/components/attachments/ArchivedAttachments.tsx
// mirrors: src/components/document/DocumentPopOutLink.tsx

import clsx from 'clsx'
import {
  ArchiveBoxIcon,
  ArrowDownTrayIcon,
  ArrowTopRightOnSquareIcon,
  ArrowUpTrayIcon,
  CheckIcon,
  DocumentIcon,
  EyeIcon,
} from '@heroicons/react/16/solid'
import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid'
import type { Locale } from '@/lib/i18n'
import { Badge } from '@/components/catalyst/badge'
import { Button } from '@/components/catalyst/button'
import { Subheading } from '@/components/catalyst/heading'
import { Select } from '@/components/catalyst/select'
import { AppScreen, Figure, Marker, Pin } from '../kit'
import { ARCHIVED_COUNT, ATTACHMENT_TYPES, BADGES, ROWS, TABS, attachmentsCopy, type Row } from './copy'

type FigureProps = { locale: Locale; children?: React.ReactNode }

const SCREEN_MIN_WIDTH = 760

/** InvoiceDetailTabs.tsx Count, verbatim. */
function Count({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-zinc-100 px-1.5 text-[11px] leading-[18px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
      {children}
    </span>
  )
}

/** AttachmentFileActions.tsx, the full-size (outline) pair. */
function FileActions({ previewable, ui }: { previewable: boolean; ui: (typeof attachmentsCopy)['en']['ui'] }) {
  return (
    <>
      {previewable && (
        <Button outline className="!px-2 !py-1 !text-xs/6" aria-label={ui['attachments.preview']} title={ui['attachments.preview']}>
          <EyeIcon data-slot="icon" />
          {ui['attachments.preview']}
        </Button>
      )}
      <Button outline className="!px-2 !py-1 !text-xs/6" aria-label={ui['attachments.download']} title={ui['attachments.download']}>
        <ArrowDownTrayIcon data-slot="icon" />
        {ui['attachments.download']}
      </Button>
    </>
  )
}

/** One row of InvoiceAttachmentList.tsx, with its markers. */
function AttachmentRow({ row, locale }: { row: Row; locale: Locale }) {
  const c = attachmentsCopy[locale]
  const ui = c.ui
  const r = c.rendered.rows[row.id]
  return (
    <li className="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex min-w-0 gap-3">
        <DocumentIcon className="mt-0.5 size-5 shrink-0 text-zinc-400" aria-hidden="true" />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="min-w-0 text-sm font-medium break-words text-zinc-950 [overflow-wrap:anywhere] dark:text-white">
              {r.fileName}
            </span>
            {row.sameEmail && (
              <>
                <Badge color="blue" className="text-xs">
                  {ui['attachments.linked_automatically']}
                </Badge>
                <Pin n={4} at="right" cancel="-ml-2" />
              </>
            )}
          </div>
          <div className="mt-1">
            {/* AttachmentTypeSelect.tsx, editable */}
            <span className="flex min-w-0 flex-wrap items-center gap-1.5">
              <span className="w-56 max-w-full">
                <Select aria-label={ui['attachments.type_label']} defaultValue={row.type}>
                  {ATTACHMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {ui[`attachments.types.${type}`]}
                    </option>
                  ))}
                </Select>
              </span>
              {row.ai && (
                <>
                  <Badge color="blue" className="shrink-0 text-xs">
                    {ui['attachments.ai_badge']}
                  </Badge>
                  <Button outline className="!px-2 !py-1 !text-xs/6">
                    <CheckIcon data-slot="icon" />
                    {ui['attachments.confirm_type']}
                  </Button>
                  <Pin n={3} at="right" cancel="-ml-1.5" />
                </>
              )}
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            {r.meta}
            <span className="ml-2 whitespace-nowrap tabular-nums">{r.size}</span>
            <span className="ml-2 font-mono whitespace-nowrap text-zinc-400">{row.internalId}</span>
          </p>
          {r.email && <p className="mt-0.5 line-clamp-2 text-xs break-words text-zinc-500">{r.email}</p>}
          {row.alsoLinkedTo && (
            <p className="mt-0.5 flex flex-wrap items-center gap-x-1 text-xs text-zinc-500">
              <span>{ui['attachments.also_linked_to']}</span>
              <span>
                <a className="font-mono text-blue-600 hover:underline dark:text-blue-400">{row.alsoLinkedTo}</a>
              </span>
              <Pin n={5} at="right" cancel="-ml-1" />
            </p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:justify-end">
        <FileActions previewable={row.previewable} ui={ui} />
        <button
          type="button"
          aria-label={ui['attachments.more_actions']}
          className="rounded-md p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 focus:outline-none data-focus:outline-2 data-focus:outline-blue-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
        >
          <EllipsisHorizontalIcon className="size-5" />
        </button>
        {row.id === 'cert' && <Pin n={6} at="below" cancel="-ml-1.5" />}
      </div>
    </li>
  )
}

export function InvoiceAttachmentsFigure({ locale, children }: FigureProps) {
  const c = attachmentsCopy[locale]
  const ui = c.ui

  return (
    <Figure alt={c.help.alt} wide zoomable={locale} zoomWidth={SCREEN_MIN_WIDTH} art={
      <AppScreen minWidth={SCREEN_MIN_WIDTH}>
        {/* (tabs)/layout.tsx page wrapper; the crop opens 16px above the tab
            bar so the marker on the tab label has room. */}
        <div className="px-4 pt-4 pb-8">
          {/* The sticky tab bar wrapper, verbatim. */}
          <div className="sticky top-0 z-30 -mx-4 mt-4 bg-white/95 px-4 pt-1 backdrop-blur dark:bg-zinc-900/95">
            {/* InvoiceDetailTabs.tsx */}
            <nav className="-mb-px flex flex-wrap gap-x-6 gap-y-1 border-b border-zinc-200 dark:border-zinc-700">
              {TABS.map((tab) => {
                const active = tab === 'attachments'
                return (
                  <div
                    key={tab}
                    className={clsx(
                      'flex items-center gap-0.5 border-b-2 transition-colors',
                      active
                        ? 'border-blue-600 dark:border-blue-500'
                        : 'border-transparent hover:border-zinc-300 dark:hover:border-zinc-600',
                    )}
                  >
                    <a
                      aria-current={active ? 'page' : undefined}
                      className={clsx(
                        'flex items-center gap-1.5 whitespace-nowrap px-1 pb-3 text-sm font-medium transition-colors',
                        active
                          ? 'text-zinc-950 dark:text-white'
                          : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200',
                      )}
                    >
                      {ui[`invoices.detail.tabs.${tab}`]}
                      {tab === 'lines' && <Count>{BADGES.lineCount}</Count>}
                      {tab === 'payments' && <Count>{BADGES.matchCount}</Count>}
                      {tab === 'attachments' && (
                        <>
                          <Count>{BADGES.attachmentCount}</Count>
                          <Pin n={1} at="above" cancel="-ml-1.5" />
                        </>
                      )}
                    </a>
                    {tab === 'document' && (
                      // DocumentPopOutLink.tsx, with the tab's mb-3.
                      <a
                        title={ui['invoices.detail.tabs.document_pop_out']}
                        aria-label={ui['invoices.detail.tabs.document_pop_out']}
                        className="mb-3 rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                      >
                        <ArrowTopRightOnSquareIcon className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )
              })}
            </nav>
          </div>

          <div data-invoice-tab-body className="max-w-[62rem] pt-6">
            {/* attachments/page.tsx */}
            <section className="space-y-4">
              <div>
                <Subheading>{ui['attachments.preview_section']}</Subheading>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{ui['attachments.intro']}</p>
              </div>

              {/* AttachmentUploadArea.tsx, at rest */}
              <div>
                <div
                  role="button"
                  className={clsx(
                    'flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset',
                    'border-zinc-300 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/40',
                  )}
                >
                  <ArrowUpTrayIcon className="size-5 text-zinc-400" aria-hidden="true" />
                  <p className="flex flex-wrap justify-center gap-x-1 text-sm text-zinc-700 dark:text-zinc-200">
                    <span>{ui['attachments.upload.drop_hint']}</span>
                    <span className="font-medium text-blue-600 dark:text-blue-400">{ui['attachments.upload.browse']}</span>
                    <Pin n={2} at="right" cancel="-ml-1" />
                  </p>
                  <p className="text-xs text-zinc-500">{c.rendered.formats}</p>
                  <input type="file" multiple className="sr-only" tabIndex={-1} aria-hidden="true" />
                </div>
                <ul aria-live="polite" className="space-y-1" />
              </div>

              {/* InvoiceAttachmentList.tsx */}
              <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                {ROWS.map((row) => (
                  <AttachmentRow key={row.id} row={row} locale={locale} />
                ))}
              </ul>

              {/* ArchivedAttachments.tsx, collapsed */}
              <details className="group rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700" data-testid="archived-attachments">
                <summary className="cursor-pointer select-none px-4 py-3 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                  {ui['attachments.archived_section']}
                  <span className="ml-2 rounded-full bg-zinc-100 px-1.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {ARCHIVED_COUNT}
                  </span>
                  {/* A summary is not a flex row, so Pin cannot anchor here:
                      the same Marker, placed by hand beside the count. */}
                  <span aria-hidden="true" className="relative inline-block w-0 align-middle">
                    <span className="absolute top-1/2 left-2 -translate-y-1/2">
                      <Marker n={7} />
                    </span>
                  </span>
                </summary>
                {/* The archived row, closed: in the DOM like the app's, never shown. */}
                <ul className="divide-y divide-zinc-200 border-t border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                  <li className="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex min-w-0 gap-3">
                      <ArchiveBoxIcon className="mt-0.5 size-5 shrink-0 text-zinc-400" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="min-w-0 text-sm font-medium break-words text-zinc-700 [overflow-wrap:anywhere] dark:text-zinc-200">
                          old.pdf
                        </p>
                        <p className="mt-1 text-xs text-zinc-500">{c.rendered.archivedLine}</p>
                        <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">Duplicate</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center sm:justify-end">
                      <Button outline className="!px-2 !py-1 !text-xs/6">
                        {ui['attachments.restore']}
                      </Button>
                    </div>
                  </li>
                </ul>
              </details>
            </section>
          </div>
        </div>
      </AppScreen>
    }>
      {children}
    </Figure>
  )
}
