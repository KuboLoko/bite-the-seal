import type { Copy } from './types'

export const en: Copy = {
  meta: {
    title: 'Bite the Seal · acoustic duo',
    description:
      "Jamie and Barras play live, for real, and let the rest happen. A Portuguese acoustic duo for bars, festivals, hotels, weddings and private events.",
    ogDescription: "Jamie and Barras play live, for real, and let the rest happen.",
  },
  nav: {
    items: [
      { label: 'About', href: '#about' },
      { label: 'Live', href: '#live' },
      { label: 'Music', href: '#music' },
      { label: 'Shows', href: '#shows' },
      { label: 'Contact', href: '#contact' },
    ],
    mainNavLabel: 'Main navigation',
    mobileNavLabel: 'Mobile navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageSwitchLabel: 'Language',
  },
  hero: {
    eyebrow: 'Acoustic duo · Portugal',
    headline: "Even we don't quite know what's happening tonight.",
    sub: "Jamie and Barras play for real. Everything else is unpredictable. Even to them.",
    ctaPrimary: 'Get in touch',
    ctaSecondary: 'Meet the duo',
    imageAlt: 'Jamie and Barras on stage, warm light, drums behind them.',
  },
  about: {
    eyebrow: 'About',
    lead: "Jamie starts talking to the room before the room realises it wanted to be heard. Barras stays right behind him, cajón between his knees, wearing the face of a man who knows a secret he isn't telling.",
    paragraphs: [
      "They used to go by JB. Practical, direct, zero imagination: literally just their initials. Except the project outgrew the name a while ago. It became Bite the Seal. Don't ask why. People have tried. It didn't work.",
      "Music always comes first. The comments, the improvising, the joke that shows up because someone said the wrong thing at exactly the right moment: none of that is written down anywhere. It happens because the room lets it. Or because someone requested that one song every guitarist on earth can already play with their eyes closed.",
      "What comes out of it depends on who's in the room that night. That part doesn't fit on a website. It fits, at best, into a badly told story at three in the morning.",
    ],
    jamieLabel: 'Jamie',
    jamieDesc: "Opens the room the second he walks in. Nobody's quite sure how.",
    barrasLabel: 'Barras',
    barrasDesc: 'Cajón, rhythm, and a face that gives nothing away.',
  },
  difference: {
    eyebrow: 'Live',
    title: 'What changes when they play',
    lede: "They don't run a rehearsed setlist, or a playlist called \"Acoustic Vibes\". They play for real, with room for whatever the night brings.",
    items: [
      {
        id: 'musica-manda',
        title: 'Music runs the show',
        description:
          "Familiar songs and original ones, picked on the spot, based on what the room is actually asking for. This isn't a jukebox with legs.",
      },
      {
        id: 'sala-entra',
        title: 'The room joins the conversation',
        description:
          "There's no script for the interaction. Jamie notices what's happening and answers in the moment: a comment, a rhyme, a joke about the guy who turned up late and is now pretending he didn't.",
      },
      {
        id: 'noite-diferente',
        title: 'Every night asks for something different',
        description:
          "A bar at midnight doesn't want the same thing as a wedding at six in the evening, whatever the groom's uncle thinks. They adjust to the room without ever stopping sounding like themselves.",
      },
    ],
  },
  venues: {
    eyebrow: 'Where it happens',
    title: 'The places where the night gets some texture',
    lede: "There's no single format. Every room asks for something different, and reading that is what they do best.",
    items: [
      {
        id: 'bares-restaurantes',
        title: 'Bars and restaurants with character',
        description:
          "Places where live music isn't just there to cover the awkward silence between drink orders. It gives the night some shape and makes people forget to leave. The bar staff appreciate it.",
      },
      {
        id: 'hoteis',
        title: 'Hotels and hospitality spaces',
        description:
          "Terraces, lounges, that hour when guests give up on the spa and order a glass of wine instead. The music adds to it, never talks over it. Nobody wants a full drum kit at 10pm in a hotel.",
      },
      {
        id: 'festivais',
        title: 'Festivals and cultural events',
        description:
          "A crowd that's never heard of them, half of it still deciding whether to wander over to the other tent. That's where you find out if they can actually read a room. They can.",
      },
      {
        id: 'casamentos',
        title: 'Weddings with good taste',
        description:
          "None of the usual wedding-band autopilot, none of that one song that plays at every single wedding and that nobody actually knows all the words to. Music that sounds like a real celebration.",
      },
      {
        id: 'empresas',
        title: 'Companies that want nights with some pulse',
        description:
          'Internal events, launches, team dinners where someone is inevitably going to give a speech. Nothing like real music to make everyone forget this is, technically, work.',
      },
      {
        id: 'eventos-privados',
        title: 'Private celebrations',
        description:
          "Birthdays, dinners, someone's garden party where the host always ends up lending the bathroom to strangers. Small nights where being close is what matters.",
      },
    ],
  },
  gallery: {
    eyebrow: 'In pictures',
    title: 'Gallery',
    emptyTitle: "The gallery's still empty.",
    emptyDescription: "That changes after the next few shows. No studio photos, perfect lighting, or smiles nobody actually has in real life.",
    alts: {
      'duo-lago-poente': 'Jamie and Barras by the water at sunset, cajón and guitar ready.',
      'barras-cajon-lago': 'Barras sitting on the cajón by the water.',
      'jamie-barras-bastidores': 'Jamie and Barras backstage, messing around after the show.',
      'jamie-ensaio-casa': 'Jamie rehearsing at home with the guitar.',
      'duo-palco-noite': 'Jamie and Barras playing on stage in a dark room.',
      'instrumentos-calcada': 'Guitar and cajón leaning against a wall, on a Portuguese cobbled street.',
      'jamie-estudio-casa': 'Jamie working on a song at home, cajón in the foreground.',
    },
    closeLabel: 'Close',
    prevLabel: 'Previous photo',
    nextLabel: 'Next photo',
    counterLabel: (current, total) => `Photo ${current} of ${total}`,
  },
  videos: {
    eyebrow: 'In motion',
    title: 'Videos',
    emptyTitle: "There's no video good enough yet.",
    emptyDescription:
      "We'd rather wait for one that shows the room actually reacting, not a rehearsal with studio lighting and main-character energy for Instagram.",
  },
  music: {
    eyebrow: 'Music',
    title: 'A universe, not a list',
    intro:
      "The repertoire isn't a fixed list. It shapes itself to the room: familiar songs played their own way, and original tracks that don't belong to anyone else anymore.",
    clusters: [
      {
        id: 'ouvir-de-perto',
        title: 'For listening up close',
        description: 'The more intimate moments. Voice and cajón up front, for a room that wants to listen before it sings.',
      },
      {
        id: 'sala-a-cantar',
        title: 'For the room to sing',
        description:
          "Songs everyone knows, played their way. Never that karaoke version we've all heard one too many times.",
      },
      {
        id: 'temas-proprios',
        title: 'Original songs',
        description:
          'Original music, still growing. Already sounds like it belongs to the same world as the covers, just with its own voice.',
      },
    ],
    originalNote:
      "It's still a small catalogue. But they're not just a covers duo anymore, and you can hear it the moment they open their mouths.",
  },
  events: {
    eyebrow: 'Agenda',
    title: 'Shows',
    lede: 'Jam sessions, concerts and festivals, in order, as they happen.',
    emptyTitle: "There's nothing on the public calendar right this moment.",
    emptyDescription: "But dates show up. Instagram usually gets there before this website does, because only one of us actually knows how to update a website.",
    ctaInstagram: 'Follow on Instagram',
    ctaPrivate: 'Book a private night',
    pastLabel: 'Past dates',
    typeLabels: {
      jam_session: 'Jam Session',
      concert: 'Concert',
      festival: 'Festival',
      private_event: 'Private event',
    },
    ticketsLabel: 'Tickets',
    timeUnconfirmed: 'Time to be confirmed',
    jamSessionLine: 'Bite the Seal plays during the session',
    privateEventLabel: 'Private event',
    dateLocale: 'en-GB',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Get in touch.',
    lede: "No complicated forms, no \"please fill in the 15 fields below\". Tell us the date, the place, and what kind of night you're picturing. We'll sort out the rest by phone or email.",
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    instagramLabel: 'Instagram',
    note: "We usually reply the same day. Usually faster than we decide what to play next.",
  },
  footer: {
    tagline: 'Jamie and Barras. Acoustic duo. Everything else only makes sense live.',
    navLabel: 'Footer navigation',
  },
}
