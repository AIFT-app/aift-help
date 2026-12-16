// Labels for the "Claude skill for this company" section of Settings → AI & data,
// verbatim from aift-web messages/<locale>.json (settings.ai_data.skills_*,
// origin/main 2026-11-17, workspace-claude-skills), keyed by message key so
// aift-ops/scripts/help-figure-copy-drift.py catches a change in the app.
// `rendered` holds the string the app fills in ({date}).
// `skill` is the fictional skill the figure shows (house rule: never a real
// customer). `help` is this article's own text.
import type { Locale } from '@/lib/i18n'

export const UI_KEYS = [
  'settings.ai_data.skills_section_title',
  'settings.ai_data.skills_section_desc',
  'settings.ai_data.skills_new_version',
  'settings.ai_data.skills_version',
  'settings.ai_data.skills_download',
  'settings.ai_data.skills_help_link',
] as const

export type UiKey = (typeof UI_KEYS)[number]

type Copy = {
  ui: Record<UiKey, string>
  rendered: { version: string }
  skill: { title: string; description: string; changeNote: string }
  help: { alt: string }
}

/** The version IS the date (workspace-claude-skills D3). Size as the app's sizeLabel prints it. */
export const LATEST = { date: '2026-11-17', size: '46 kB' }

const en: Copy = {
  ui: {
    'settings.ai_data.skills_section_title': 'Claude skill for this company',
    'settings.ai_data.skills_section_desc': 'A custom skill that does this company\'s recurring bookkeeping task in your Claude. Always use the latest version.',
    'settings.ai_data.skills_new_version': 'New version',
    'settings.ai_data.skills_version': 'Version: {date}',
    'settings.ai_data.skills_download': 'Download',
    'settings.ai_data.skills_help_link': 'Installation steps in the help centre',
  },
  rendered: {
    version: `Version: ${LATEST.date}`,
  },
  skill: {
    title: 'Quillmoor sales side',
    description: 'Till closings, card settlements and delivery payouts as journal rows.',
    changeNote: 'Delivery payouts matched to commission invoices',
  },
  help: { alt: 'The Claude skill for this company section: a card with the skill Quillmoor sales side, its version 2026-11-17, a New version badge and the Download button, then the link Installation steps in the help centre.' },
}

const hu: Copy = {
  ui: {
    'settings.ai_data.skills_section_title': 'Claude-skill ehhez a céghez',
    'settings.ai_data.skills_section_desc': 'Egyedi skill, amely a cég ismétlődő könyvelési feladatát a te Claude-odban végzi el. Mindig a legfrissebb verziót használd.',
    'settings.ai_data.skills_new_version': 'Új verzió',
    'settings.ai_data.skills_version': 'Verzió: {date}',
    'settings.ai_data.skills_download': 'Letöltés',
    'settings.ai_data.skills_help_link': 'Telepítés lépései a súgóban',
  },
  rendered: {
    version: `Verzió: ${LATEST.date}`,
  },
  skill: {
    title: 'Quillmoor értékesítési oldal',
    description: 'Kasszazárások, kártyás elszámolások és kiszállítási kifizetések naplósorai.',
    changeNote: 'Kiszállítási kifizetések párosítása a jutalékszámlákkal',
  },
  help: { alt: 'A Claude-skill ehhez a céghez szakasz: egy kártya a Quillmoor értékesítési oldal skillel, a 2026-11-17-es verzióval, az Új verzió jelzéssel és a Letöltés gombbal, alatta a Telepítés lépései a súgóban hivatkozás.' },
}

const de: Copy = {
  ui: {
    'settings.ai_data.skills_section_title': 'Claude-Skill für dieses Unternehmen',
    'settings.ai_data.skills_section_desc': 'Ein individueller Skill, der die wiederkehrende Buchhaltungsaufgabe dieses Unternehmens in Ihrem Claude erledigt. Verwenden Sie immer die neueste Version.',
    'settings.ai_data.skills_new_version': 'Neue Version',
    'settings.ai_data.skills_version': 'Version: {date}',
    'settings.ai_data.skills_download': 'Herunterladen',
    'settings.ai_data.skills_help_link': 'Installationsschritte im Hilfe-Center',
  },
  rendered: {
    version: `Version: ${LATEST.date}`,
  },
  skill: {
    title: 'Quillmoor Verkaufsseite',
    description: 'Kassenabschlüsse, Kartenzahlungen und Lieferdienst-Auszahlungen als Buchungen.',
    changeNote: 'Lieferdienst-Auszahlungen mit Provisionsrechnungen abgeglichen',
  },
  help: { alt: 'Der Abschnitt Claude-Skill für dieses Unternehmen: eine Karte mit dem Skill Quillmoor Verkaufsseite, der Version 2026-11-17, dem Hinweis Neue Version und der Schaltfläche Herunterladen, darunter der Link Installationsschritte im Hilfe-Center.' },
}

export const claudeSkillsCopy: Record<Locale, Copy> = { en, hu, de }
