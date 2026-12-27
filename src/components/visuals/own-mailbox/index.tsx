// Sending from your own address: the Profile section in its two connected
// states, and the sender line under the message editor's recipient field, for
// the sending-from-your-own-address article (PRD message-own-mailbox-sender).
//
// Rebuilt 1:1 from aift-web (origin/main @ 2026-12-20), class for class:
//   account/layout.tsx              the account column (max-w-3xl px-4), cut
//                                   32px above and below like the
//                                   notifications figure, no page header
//   account/profile/page.tsx        the section's two-column grid and heading
//   account/profile/MailboxSection.tsx
//                                   the connected row (lime badge) and the
//                                   needs_reconnect row (amber notice, amber
//                                   badge, Re-authorize), no workspace exception
//   account/profile/LetterIdentityForm.tsx
//                                   the sender name, the office switch and
//                                   the signature
//                                   switch under the row, in both states
//                                   (letters UX review 2026-12-20)
//   _components/SubjectCommentsPanel.tsx
//                                   the record-page card (p-5) and its
//                                   recipientField as the editor opens:
//                                   nobody picked, so the button reads the
//                                   client side (everyone), no tokens, no
//                                   private box; then the composer-sender-line <p>
//
// WHY THESE SCREENS
//
//   The article's steps end in states the reader has to recognise: the row
//   that says Connected, the row that says the access was withdrawn, and the
//   one grey line in the message editor that tells you which address the
//   client's email will come from. Each is a few words in a crowded screen.
//
// A server component: the buttons have no handlers, the checkbox carries no
// state, and the screens are `inert`.
//
// The aift-web files this figure copies, one `mirrors:` line each. aift-web
// scripts/help-impact.mjs reads them to flag this figure when one changes;
// keep them current when the figure is redrawn (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/account/layout.tsx
// mirrors: src/app/(app)/account/profile/page.tsx
// mirrors: src/app/(app)/account/profile/MailboxSection.tsx
// mirrors: src/app/(app)/account/profile/LetterIdentityForm.tsx
// mirrors: src/app/(app)/_components/SubjectCommentsPanel.tsx

import { ChevronDownIcon } from '@heroicons/react/20/solid'
import type { Locale } from '@/lib/i18n'
import { Badge } from '@/components/catalyst/badge'
import { Button } from '@/components/catalyst/button'
import { Description, Field, FieldGroup, Fieldset, Label } from '@/components/catalyst/fieldset'
import { Input } from '@/components/catalyst/input'
import { Switch, SwitchField } from '@/components/catalyst/switch'
import { Text } from '@/components/catalyst/text'
import { AppScreen, Figure, Pin } from '../kit'
import { ADDRESS, CONNECTED_ON, LETTER_NAME, OFFICE_NAME, ownMailboxCopy } from './copy'

type FigureProps = { locale: Locale; children?: React.ReactNode }

/** MailboxSection.tsx MUTED, verbatim. */
const MUTED = 'text-xs/5 text-zinc-500 dark:text-zinc-400'

// ── Profile: Sending from your own address ──────────────────────────────────

function MailboxScreen({ locale, revoked }: { locale: Locale; revoked: boolean }) {
  const ui = ownMailboxCopy[locale].ui
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex flex-col gap-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-[14rem_1fr] sm:gap-10">
          <div>
            <h2 className="text-base font-semibold text-zinc-950 dark:text-white">
              {ui['settings.mailbox.section_heading']}
            </h2>
            <Text className="mt-1">{ui['settings.mailbox.section_description']}</Text>
          </div>
          <div className="flex min-w-0 flex-col gap-3">
            {revoked && (
              <p className="rounded-lg bg-amber-400/15 px-3 py-2 text-sm/6 text-amber-800 dark:text-amber-300">
                {ui['settings.mailbox.revoked_notice']}
              </p>
            )}
            <ul className="divide-y divide-zinc-950/5 rounded-lg border border-zinc-950/10 dark:divide-white/5 dark:border-white/10">
              <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm/6 font-medium text-zinc-950 dark:text-white">
                    {/* Pins 1 and 2 stay out of the space between the badge and the
                        button: it shrinks to 16px before the row wraps. */}
                    <Pin n={1} at="left" cancel="-mr-2" />
                    <span className="break-all">{ADDRESS}</span>
                    <Badge color={revoked ? 'amber' : 'lime'}>
                      {revoked
                        ? ui['master_data.bank_accounts.connection_card.status_revoked']
                        : ui['settings.mailbox.connected']}
                    </Badge>
                  </p>
                  <p className={MUTED}>{ui['settings.twoFactor.set_up_on'].replace('{date}', CONNECTED_ON)}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {revoked && <Button>{ui['master_data.bank_accounts.connection_card.reauthorize']}</Button>}
                  <Button outline>{ui['master_data.bank_accounts.connection_card.disconnect']}</Button>
                  <Pin n={2} at="right" cancel="-ml-3" />
                </div>
              </li>
            </ul>
            <div className="mt-3">
              <form className="max-w-md">
                <Fieldset>
                  <FieldGroup>
                    <Field>
                      <Label>
                        {ui['settings.mailbox.letter_name_label']}
                        {!revoked && <Pin n={3} at="right" cancel="" />}
                      </Label>
                      <Description>{ui['settings.mailbox.letter_name_help']}</Description>
                      <Input name="letter_name" type="text" maxLength={60} defaultValue={LETTER_NAME[locale]} />
                    </Field>
                    <SwitchField>
                      <Label>
                        {ui['settings.mailbox.letter_office_label']}
                        {!revoked && <Pin n={4} at="right" cancel="" />}
                      </Label>
                      <Description>
                        {ui['settings.mailbox.letter_office_preview'].replace(
                          '{preview}',
                          `${LETTER_NAME[locale]} (${OFFICE_NAME[locale]})`,
                        )}
                      </Description>
                      <Switch name="letter_from_office" defaultChecked />
                    </SwitchField>
                    <SwitchField>
                      <Label>
                        {ui['settings.mailbox.letter_signature_label']}
                        {!revoked && <Pin n={5} at="right" cancel="" />}
                      </Label>
                      <Description>{ui['settings.mailbox.letter_signature_help']}</Description>
                      <Switch name="letter_signature" defaultChecked />
                    </SwitchField>
                  </FieldGroup>
                </Fieldset>
                <Button type="submit" className="mt-5">
                  {ui['settings.mailbox.letter_save']}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function OwnMailboxConnectedFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={ownMailboxCopy[locale].alt.connected}
      wide
      zoomable={locale}
      art={
        <AppScreen>
          <MailboxScreen locale={locale} revoked={false} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}

export function OwnMailboxRevokedFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={ownMailboxCopy[locale].alt.revoked}
      wide
      zoomable={locale}
      art={
        <AppScreen>
          <MailboxScreen locale={locale} revoked />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}

// ── Message editor: the sender line ─────────────────────────────────────────

function SenderLineScreen({ locale }: { locale: Locale }) {
  const ui = ownMailboxCopy[locale].ui
  return (
    <div className="bg-white p-4">
      <div className="rounded-lg border border-zinc-200 bg-white p-5 dark:border-white/10 dark:bg-zinc-900">
        <div className="space-y-2">
          <div>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-2">
              <Pin n={1} at="left" cancel="-mr-2" />
              <span className="text-sm font-medium text-zinc-700 after:content-[':'] sm:pt-3 dark:text-zinc-300">
                {ui['comments.thread.recipient_label']}
              </span>
              <div className="min-w-0 flex-1">
                <div className="relative">
                  <button
                    type="button"
                    className="absolute inset-0 flex items-center justify-between gap-2 rounded-lg border border-zinc-950/10 bg-white px-3 text-left text-sm text-zinc-500 hover:border-zinc-950/20 focus:outline-none data-focus:outline-2 data-focus:-outline-offset-1 data-focus:outline-blue-500 disabled:opacity-50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:hover:border-white/20"
                  >
                    <span className="truncate">{ui['comments.thread.recipient_default_client_side']}</span>
                    <ChevronDownIcon className="size-4 shrink-0" aria-hidden="true" />
                  </button>
                  <div className="pointer-events-none relative flex min-h-11 flex-wrap items-center gap-1.5 py-1.5 pl-2 pr-9" />
                </div>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="break-all">{ui['comments.thread.sender_own'].replace('{address}', ADDRESS)}</span>
                  <Pin n={2} at="right" cancel="" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function OwnMailboxSenderLineFigure({ locale, children }: FigureProps) {
  return (
    <Figure
      alt={ownMailboxCopy[locale].alt.sender}
      wide
      zoomable={locale}
      art={
        <AppScreen>
          <SenderLineScreen locale={locale} />
        </AppScreen>
      }
    >
      {children}
    </Figure>
  )
}
