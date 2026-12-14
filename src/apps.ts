// One entry per Android app. A new app = a new entry here and an icon in public/.
// Each app gets a page at /appar/<slug>/.

export interface App {
  slug: string
  name: string
  /** File in public/ */
  icon: string
  /** One sentence for the card on the start page */
  tagline: string
  /** Paragraphs for the app page */
  description: string[]
  features: string[]
  packageId: string
  /** Where the store listing is available */
  availability: string
  privacyUrl: string
  termsUrl?: string
}

export const apps: App[] = [
  {
    slug: 'boklan',
    name: 'Boklån',
    icon: '/boklan-icon.png',
    tagline: 'Se och förnya dina bibliotekslån, med påminnelser. Flera lånekort i en app.',
    description: [
      'Boklån samlar dina bibliotekslån på ett ställe, för ett eller flera lånekort.',
      'Appen fungerar med bibliotek som använder Axiell Arena, till exempel Folkbiblioteken i Lund och Bibliotek Familjen Helsingborg.',
      'Det finns ingen server. Appen loggar in direkt hos biblioteket, och kortnummer och PIN sparas bara krypterat på din telefon.',
      'Boklån är en oberoende app och är inte kopplad till något bibliotek eller till Axiell.',
    ],
    features: [
      'Alla lån och förfallodatum i en lista, över alla kort',
      'Påminnelse innan boken ska tillbaka',
      'Förnya ett lån, eller flera på en gång',
      'Sök i katalogen och reservera',
    ],
    packageId: 'com.scharingertech.boklan',
    availability: 'Finns för Android i Sverige.',
    // ponytail: policy and terms live in the boklan repo (generated from boklan-app); moving them is Trello #295
    privacyUrl: '/boklan/',
    termsUrl: '/boklan/villkor',
  },
]

// Web apps (PWA) without a store listing yet. Icon in public/.
export const webApps = [
  {
    name: 'Barnpoäng',
    icon: '/barnpoang-icon.png',
    tagline: 'Familjens belöningssystem: barnen samlar poäng, föräldrarna håller i reglerna.',
    href: 'https://barnpoang.web.app',
  },
  {
    name: 'South Seas Scorer',
    icon: '/south-seas-icon.png',
    tagline: 'Poängräknare för brädspelet South Seas.',
    href: 'https://scharinger.github.io/south-seas-scorer-pages/',
  },
  {
    name: 'Downforce Scorer',
    icon: '/downforce-icon.png',
    tagline: 'Digitalt poängblad för racingspelet Downforce, även med flera enheter samtidigt.',
    href: 'https://scharinger.github.io/down-force-scorer-pages/',
  },
]

export const playUrl = (app: App) =>
  `https://play.google.com/store/apps/details?id=${app.packageId}`
