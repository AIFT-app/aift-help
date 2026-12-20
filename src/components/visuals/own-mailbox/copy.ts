// Labels for the own-mailbox figures, keyed by aift-web message key, verbatim
// from aift-web messages/<locale>.json (origin/main, 2026-12-20, PRD
// message-own-mailbox-sender; the letter_* keys and the changed
// section_description and revoked_notice from aift-web#2622).
import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'settings.mailbox.section_heading',
  'settings.mailbox.section_description',
  'settings.mailbox.connected',
  'settings.mailbox.revoked_notice',
  'settings.mailbox.letter_name_label',
  'settings.mailbox.letter_name_help',
  'settings.mailbox.letter_signature_label',
  'settings.mailbox.letter_signature_help',
  'settings.mailbox.letter_save',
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
/** The name on letters, as the app prefills it from the profile (Hungarian order in hu). */
export const LETTER_NAME: Record<Locale, string> = { en: 'Anna Kovács', hu: 'Kovács Anna', de: 'Anna Kovács' }

export const ownMailboxCopy: Record<Locale, Copy> = {
  en: {
    ui: {
      'settings.mailbox.section_heading': 'Sending from your own address',
      'settings.mailbox.section_description': 'The address and the name your clients get your letters from.',
      'settings.mailbox.connected': 'Connected',
      'settings.mailbox.revoked_notice':
        'Google does not let us send from this account. Until you re-authorize it, message letters and missing-receipt letters go from the AI Finance Team address, under your name.',
      'settings.mailbox.letter_name_label': 'Name on letters',
      'settings.mailbox.letter_name_help': 'Your clients get your letters under this name. We add your office name.',
      'settings.mailbox.letter_signature_label': 'Signature at the end of letters',
      'settings.mailbox.letter_signature_help': 'Your name and office after the last message.',
      'settings.mailbox.letter_save': 'Save',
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
        'The Sending from your own address section of the Profile tab. One row shows the address anna.kovacs@example.com with a green Connected badge, Set up 2026-12-19 under it, and a Disconnect button on the right. Under it the Name on letters field with Anna Kovács in it, the Signature at the end of letters switch turned on, and a Save button.',
      revoked:
        'The Sending from your own address section after Google stopped accepting the connection. An amber notice says message letters and missing-receipt letters go from the AI Finance Team address, under the accountant\'s name, until the account is re-authorized. The row shows anna.kovacs@example.com with an amber Access withdrawn badge, and the buttons Re-authorize and Disconnect.',
      sender:
        'The recipient field of the message editor with nobody picked, so it reads To: Client side (everyone). Under it the grey line Email sender: anna.kovacs@example.com.',
    },
  },
  hu: {
    ui: {
      'settings.mailbox.section_heading': 'Küldés saját címről',
      'settings.mailbox.section_description': 'Melyik címről és milyen néven kapják az ügyfeleid a leveleidet.',
      'settings.mailbox.connected': 'Csatlakoztatva',
      'settings.mailbox.revoked_notice':
        'A Google nem enged küldeni erről a fiókról. Amíg újra nem engedélyezed, az üzenetek és a hiányzó bizonylatok levelei az AI Finance Team címéről mennek, a te neveddel.',
      'settings.mailbox.letter_name_label': 'Név a leveleken',
      'settings.mailbox.letter_name_help': 'Ezzel a névvel kapják az ügyfeleid a leveleidet. Az iroda nevét mi tesszük mellé.',
      'settings.mailbox.letter_signature_label': 'Aláírás a levelek végén',
      'settings.mailbox.letter_signature_help': 'A neved és az irodád az utolsó üzenet után.',
      'settings.mailbox.letter_save': 'Mentés',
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
        'A Profil fül Küldés saját címről része. Egy sorban az anna.kovacs@example.com cím zöld Csatlakoztatva címkével, alatta Beállítva: 2026-12-19, jobb oldalt a Lecsatlakoztatás gomb. Alatta a Név a leveleken mező, benne Kovács Anna, a bekapcsolt Aláírás a levelek végén kapcsoló és a Mentés gomb.',
      revoked:
        'A Küldés saját címről rész, miután a Google már nem fogadja el a kapcsolatot. Egy sárga figyelmeztetés szerint az üzenetek és a hiányzó bizonylatok levelei az AI Finance Team címéről mennek, a könyvelő nevével, amíg a fiókot újra nem engedélyezik. A sorban az anna.kovacs@example.com cím sárga Hozzáférés visszavonva címkével, és az Újra engedélyezés és Lecsatlakoztatás gombok.',
      sender:
        'Az üzenetszerkesztő címzettmezője, amikor senki nincs kiválasztva, ezért ez áll benne: Címzett: Ügyféloldal (mindenki). Alatta a szürke sor: Feladó e-mailben: anna.kovacs@example.com.',
    },
  },
  de: {
    ui: {
      'settings.mailbox.section_heading': 'Senden von der eigenen Adresse',
      'settings.mailbox.section_description': 'Von welcher Adresse und unter welchem Namen Ihre Mandanten Ihre E-Mails bekommen.',
      'settings.mailbox.connected': 'Verbunden',
      'settings.mailbox.revoked_notice':
        'Google lässt uns von diesem Konto nicht senden. Bis Sie es erneut autorisieren, gehen Nachrichten und E-Mails zu fehlenden Belegen von der Adresse von AI Finance Team, unter Ihrem Namen.',
      'settings.mailbox.letter_name_label': 'Name in E-Mails',
      'settings.mailbox.letter_name_help': 'Unter diesem Namen bekommen Ihre Mandanten Ihre E-Mails. Den Namen Ihrer Kanzlei fügen wir hinzu.',
      'settings.mailbox.letter_signature_label': 'Signatur am Ende der E-Mails',
      'settings.mailbox.letter_signature_help': 'Ihr Name und Ihre Kanzlei nach der letzten Nachricht.',
      'settings.mailbox.letter_save': 'Speichern',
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
        'Der Abschnitt Senden von der eigenen Adresse im Reiter Profil. Eine Zeile zeigt die Adresse anna.kovacs@example.com mit einem grünen Abzeichen Verbunden, darunter Eingerichtet am 2026-12-19, rechts die Schaltfläche Trennen. Darunter das Feld Name in E-Mails mit Anna Kovács, der eingeschaltete Schalter Signatur am Ende der E-Mails und die Schaltfläche Speichern.',
      revoked:
        'Der Abschnitt Senden von der eigenen Adresse, nachdem Google die Verbindung nicht mehr annimmt. Ein gelber Hinweis sagt, dass Nachrichten und E-Mails zu fehlenden Belegen von der Adresse von AI Finance Team gehen, unter dem Namen der Buchhaltung, bis das Konto erneut autorisiert ist. Die Zeile zeigt anna.kovacs@example.com mit einem gelben Abzeichen Zugriff entzogen und die Schaltflächen Erneut autorisieren und Trennen.',
      sender:
        'Das Empfängerfeld des Nachrichteneditors, in dem niemand ausgewählt ist, daher steht dort An: Kundenseite (alle). Darunter die graue Zeile Absender der E-Mail: anna.kovacs@example.com.',
    },
  },
}
