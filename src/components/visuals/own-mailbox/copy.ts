// Labels for the own-mailbox figures, keyed by aift-web message key, verbatim
// from aift-web messages/<locale>.json (origin/main, 2026-12-20, PRD
// message-own-mailbox-sender).
import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'settings.mailbox.section_heading',
  'settings.mailbox.section_description',
  'settings.mailbox.connected',
  'settings.mailbox.revoked_notice',
  'settings.twoFactor.set_up_on',
  'master_data.bank_accounts.connection_card.status_revoked',
  'master_data.bank_accounts.connection_card.reauthorize',
  'master_data.bank_accounts.connection_card.disconnect',
  'comments.thread.recipient_label',
  'comments.thread.recipient_default_client_side',
  'comments.thread.sender_own',
] as const

export type UiKey = (typeof UI_KEYS)[number]

type Copy = {
  ui: Record<UiKey, string>
  alt: { connected: string; revoked: string; sender: string }
}

/** The connected address. Fictional, on the reserved example.com domain, the same in every locale. */
export const ADDRESS = 'anna.kovacs@example.com'
/** The day it was connected, as the app's formatDate prints it (YYYY-MM-DD in every locale). */
export const CONNECTED_ON = '2026-12-19'

export const ownMailboxCopy: Record<Locale, Copy> = {
  en: {
    ui: {
      'settings.mailbox.section_heading': 'Sending from your own address',
      'settings.mailbox.section_description': 'The address your clients get the message notice from.',
      'settings.mailbox.connected': 'Connected',
      'settings.mailbox.revoked_notice':
        'Google does not let us send from this account. Until you re-authorize it, the message notice goes from the AI Finance Team address, under your name.',
      'settings.twoFactor.set_up_on': 'Set up {date}',
      'master_data.bank_accounts.connection_card.status_revoked': 'Access withdrawn',
      'master_data.bank_accounts.connection_card.reauthorize': 'Re-authorize',
      'master_data.bank_accounts.connection_card.disconnect': 'Disconnect',
      'comments.thread.recipient_label': 'To',
      'comments.thread.recipient_default_client_side': 'Client side (everyone)',
      'comments.thread.sender_own': 'Email sender: {address}',
    },
    alt: {
      connected:
        'The Sending from your own address section of the Profile tab. One row shows the address anna.kovacs@example.com with a green Connected badge, Set up 2026-12-19 under it, and a Disconnect button on the right.',
      revoked:
        'The Sending from your own address section after Google stopped accepting the connection. An amber notice says the message notice goes from the AI Finance Team address until the account is re-authorized. The row shows anna.kovacs@example.com with an amber Access withdrawn badge, and the buttons Re-authorize and Disconnect.',
      sender:
        'The recipient field of the message editor with nobody picked, so it reads To: Client side (everyone). Under it the grey line Email sender: anna.kovacs@example.com.',
    },
  },
  hu: {
    ui: {
      'settings.mailbox.section_heading': 'Küldés saját címről',
      'settings.mailbox.section_description': 'Melyik címről kapják az ügyfeleid az üzenetértesítőt.',
      'settings.mailbox.connected': 'Csatlakoztatva',
      'settings.mailbox.revoked_notice':
        'A Google nem enged küldeni erről a fiókról. Amíg újra nem engedélyezed, az üzenetértesítő az AI Finance Team címéről megy, a te neveddel.',
      'settings.twoFactor.set_up_on': 'Beállítva: {date}',
      'master_data.bank_accounts.connection_card.status_revoked': 'Hozzáférés visszavonva',
      'master_data.bank_accounts.connection_card.reauthorize': 'Újra engedélyezés',
      'master_data.bank_accounts.connection_card.disconnect': 'Lecsatlakoztatás',
      'comments.thread.recipient_label': 'Címzett',
      'comments.thread.recipient_default_client_side': 'Ügyféloldal (mindenki)',
      'comments.thread.sender_own': 'Feladó e-mailben: {address}',
    },
    alt: {
      connected:
        'A Profil fül Küldés saját címről része. Egy sorban az anna.kovacs@example.com cím zöld Csatlakoztatva címkével, alatta Beállítva: 2026-12-19, jobb oldalt a Lecsatlakoztatás gomb.',
      revoked:
        'A Küldés saját címről rész, miután a Google már nem fogadja el a kapcsolatot. Egy sárga figyelmeztetés szerint az üzenetértesítő az AI Finance Team címéről megy, amíg a fiókot újra nem engedélyezik. A sorban az anna.kovacs@example.com cím sárga Hozzáférés visszavonva címkével, és az Újra engedélyezés és Lecsatlakoztatás gombok.',
      sender:
        'Az üzenetszerkesztő címzettmezője, amikor senki nincs kiválasztva, ezért ez áll benne: Címzett: Ügyféloldal (mindenki). Alatta a szürke sor: Feladó e-mailben: anna.kovacs@example.com.',
    },
  },
  de: {
    ui: {
      'settings.mailbox.section_heading': 'Senden von der eigenen Adresse',
      'settings.mailbox.section_description': 'Von welcher Adresse Ihre Mandanten die Benachrichtigungs-E-Mail bekommen.',
      'settings.mailbox.connected': 'Verbunden',
      'settings.mailbox.revoked_notice':
        'Google lässt uns von diesem Konto nicht senden. Bis Sie es erneut autorisieren, geht die Benachrichtigungs-E-Mail von der Adresse von AI Finance Team, unter Ihrem Namen.',
      'settings.twoFactor.set_up_on': 'Eingerichtet am {date}',
      'master_data.bank_accounts.connection_card.status_revoked': 'Zugriff entzogen',
      'master_data.bank_accounts.connection_card.reauthorize': 'Erneut autorisieren',
      'master_data.bank_accounts.connection_card.disconnect': 'Trennen',
      'comments.thread.recipient_label': 'An',
      'comments.thread.recipient_default_client_side': 'Kundenseite (alle)',
      'comments.thread.sender_own': 'Absender der E-Mail: {address}',
    },
    alt: {
      connected:
        'Der Abschnitt Senden von der eigenen Adresse im Reiter Profil. Eine Zeile zeigt die Adresse anna.kovacs@example.com mit einem grünen Abzeichen Verbunden, darunter Eingerichtet am 2026-12-19, rechts die Schaltfläche Trennen.',
      revoked:
        'Der Abschnitt Senden von der eigenen Adresse, nachdem Google die Verbindung nicht mehr annimmt. Ein gelber Hinweis sagt, dass die Benachrichtigungs-E-Mail von der Adresse von AI Finance Team geht, bis das Konto erneut autorisiert ist. Die Zeile zeigt anna.kovacs@example.com mit einem gelben Abzeichen Zugriff entzogen und die Schaltflächen Erneut autorisieren und Trennen.',
      sender:
        'Das Empfängerfeld des Nachrichteneditors, in dem niemand ausgewählt ist, daher steht dort An: Kundenseite (alle). Darunter die graue Zeile Absender der E-Mail: anna.kovacs@example.com.',
    },
  },
}
