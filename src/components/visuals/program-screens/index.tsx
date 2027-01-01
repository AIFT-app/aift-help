// Screenshots of the accounting programs' OWN windows (RLB Kettős, Eurosoft
// Profit, Infotéka Kontír.NET), for the step where the reader loads our file.
//
// These are the one kind of figure that is a real screenshot: the screen is
// another vendor's program, so there is no aift-web source to rebuild it from.
// Every AIFT screen stays a 1:1 rebuild (see kit.tsx).
//
// Taken on the Azure test rig (aift-ops/docs/azure-test-rig.md) in the vendors'
// demo installs, with invented data only: RLB and Kontír.NET on 2027-01-01 with
// files written for these pictures (nothing was booked or finalised), Profit on
// 2026-11-10 during the EDI test. The programs are Hungarian only, so the same
// picture serves en, hu and de. Cropped above the Windows taskbar.
//
// Markers are placed by percentage of the picture, so they stay on their
// control at every width.
//
// mirrors: none (screenshots of third-party programs, not of aift-web)

import type { Locale } from '@/lib/i18n'
import { Figure, Marker } from '../kit'

type Shot = {
  src: string
  width: number
  height: number
  /** [x, y] in picture pixels, the marker's centre. */
  markers: [number, number][]
  alt: Record<Locale, string>
}

const SHOTS = {
  rlb: {
    src: '/program-screens/rlb-csv-import.png',
    width: 1024,
    height: 726,
    markers: [
      [412, 142],
      [350, 218],
      [262, 405],
      [330, 436],
      [860, 687],
    ],
    alt: {
      en: 'The window "Automatikus könyvelés csv-ből" in RLB Kettős with a file of three supplier invoices loaded. The journal is Szállító, every row is marked Könyvelhető, and the button Számlák könyvelése is at the bottom right.',
      hu: 'Az RLB Kettős „Automatikus könyvelés csv-ből” ablaka három betöltött szállítói számlával. A napló Szállító, minden sor állapota Könyvelhető, jobbra lent a Számlák könyvelése gomb.',
      de: 'Das Fenster „Automatikus könyvelés csv-ből“ in RLB Kettős mit einer geladenen Datei aus drei Eingangsrechnungen. Das Journal ist Szállító, jede Zeile hat den Status Könyvelhető, unten rechts steht die Schaltfläche Számlák könyvelése.',
    },
  },
  profit: {
    src: '/program-screens/profit-edi-fogadasa.png',
    width: 862,
    height: 490,
    markers: [
      [600, 17],
      [250, 123],
      [415, 123],
    ],
    alt: {
      en: 'Eurosoft Profit showing the table of documents before receiving: five rows in the outgoing invoice journal with fiscal year, journal, booking date, own number and document number. A note at the top right reads "A fogadás előtti adatok áttekintése (Kilépés: Esc)".',
      hu: 'Az Eurosoft Profit a fogadás előtti táblázattal: öt sor a kimenő számlák naplójában, gazdasági évvel, naplóval, könyvelési dátummal, saját számmal és bizonylatszámmal. Jobbra fent a felirat: „A fogadás előtti adatok áttekintése (Kilépés: Esc)”.',
      de: 'Eurosoft Profit mit der Tabelle der Belege vor dem Empfang: fünf Zeilen im Journal der Ausgangsrechnungen mit Geschäftsjahr, Journal, Buchungsdatum, eigener Nummer und Belegnummer. Oben rechts steht der Hinweis „A fogadás előtti adatok áttekintése (Kilépés: Esc)“.',
    },
  },
  kontir: {
    src: '/program-screens/kontir-betoltes.png',
    width: 1024,
    height: 726,
    markers: [
      [130, 68],
      [315, 68],
      [884, 346],
      [884, 635],
      [884, 705],
    ],
    alt: {
      en: 'The Könyvelés window of Kontír.NET with a file of three supplier invoices loaded into drawer 6 of the Szállító journal. On the right are the buttons Betöltés, Ellenőrzés and Véglegesítés.',
      hu: 'A Kontír.NET Könyvelés ablaka, a Szállító napló 6. fiókjába betöltött három szállítói számlával. Jobbra a Betöltés, az Ellenőrzés és a Véglegesítés gomb.',
      de: 'Das Fenster Könyvelés in Kontír.NET mit einer Datei aus drei Eingangsrechnungen, geladen in Fach 6 des Journals Szállító. Rechts stehen die Schaltflächen Betöltés, Ellenőrzés und Véglegesítés.',
    },
  },
} satisfies Record<string, Shot>

function ShotFigure({ shot, locale, children }: { shot: Shot; locale: Locale; children?: React.ReactNode }) {
  return (
    <Figure
      alt={shot.alt[locale]}
      wide
      zoomable={locale}
      zoomWidth={shot.width}
      art={
        <div className="relative overflow-hidden rounded-xl bg-white ring-1 ring-zinc-950/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} width={shot.width} height={shot.height} alt="" className="block h-auto w-full" />
          {shot.markers.map(([x, y], i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(x / shot.width) * 100}%`, top: `${(y / shot.height) * 100}%` }}
            >
              <Marker n={i + 1} />
            </span>
          ))}
        </div>
      }
    >
      {children}
    </Figure>
  )
}

type P = { locale: Locale; children?: React.ReactNode }

export function RlbImportScreenFigure({ locale, children }: P) {
  return <ShotFigure shot={SHOTS.rlb} locale={locale}>{children}</ShotFigure>
}

export function ProfitReceiveScreenFigure({ locale, children }: P) {
  return <ShotFigure shot={SHOTS.profit} locale={locale}>{children}</ShotFigure>
}

export function KontirLoadScreenFigure({ locale, children }: P) {
  return <ShotFigure shot={SHOTS.kontir} locale={locale}>{children}</ShotFigure>
}
