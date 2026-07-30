import type { Copy } from './types'

export const pt: Copy = {
  meta: {
    title: 'Bite the Seal · dupla acústica',
    description:
      'Jamie e Barras tocam ao vivo, a sério, e deixam o resto acontecer. Dupla acústica portuguesa para bares, festivais, hotéis, casamentos e eventos privados.',
    ogDescription: 'Jamie e Barras tocam ao vivo, a sério, e deixam o resto acontecer.',
  },
  nav: {
    items: [
      { label: 'Sobre', href: '#about' },
      { label: 'Ao vivo', href: '#live' },
      { label: 'Música', href: '#music' },
      { label: 'Concertos', href: '#shows' },
      { label: 'Contacto', href: '#contact' },
    ],
    mainNavLabel: 'Navegação principal',
    mobileNavLabel: 'Navegação móvel',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    languageSwitchLabel: 'Idioma',
  },
  hero: {
    eyebrow: 'Dupla acústica · Portugal',
    headline: 'Nem nós sabemos bem o que vai acontecer esta noite.',
    sub: 'Jamie e Barras tocam a sério. O resto é imprevisível. Até para eles.',
    ctaPrimary: 'Fale connosco',
    ctaSecondary: 'Conhecer a dupla',
    imageAlt: 'Jamie e Barras em palco, luz quente, bateria ao fundo.',
  },
  about: {
    eyebrow: 'Sobre',
    lead: 'Jamie começa a falar com a sala antes de a sala perceber que queria ser ouvida. Barras fica ali atrás, cajón entre as pernas, com a cara de quem sabe de um segredo que não vai contar.',
    paragraphs: [
      'Chamavam-se JB. Prático, direto, zero originalidade: eram literalmente só as iniciais. Só que o projeto cresceu mais depressa do que o nome. Ficou Bite the Seal. Não perguntem porquê. Já tentaram. Não resultou.',
      'A música vem sempre primeiro. Os comentários, os improvisos, a piada que nasce porque alguém disse a coisa errada no momento certo: isso não está escrito em lado nenhum. Acontece porque a sala deixa. Ou porque alguém pediu aquela música que todos os guitarristas do mundo já tocaram de olhos fechados.',
      'O que sai disto depende de quem está na sala nessa noite. Essa parte não cabe num site. Cabe, quando muito, numa história mal contada às três da manhã.',
    ],
    jamieLabel: 'Jamie',
    jamieDesc: 'Abre a sala assim que entra. Ninguém sabe bem como.',
    barrasLabel: 'Barras',
    barrasDesc: 'Cajón, ritmo, e uma cara que não denuncia nada.',
  },
  difference: {
    eyebrow: 'Ao vivo',
    title: 'O que muda quando tocam',
    lede: 'Não seguem um alinhamento decorado nem uma playlist chamada "Acoustic Vibes". Tocam a sério, com espaço para o que a noite trouxer.',
    items: [
      {
        id: 'musica-manda',
        title: 'A música manda',
        description:
          'Versões conhecidas e temas próprios, escolhidos ali, consoante o que a sala está a pedir. Isto não é uma jukebox com pernas.',
      },
      {
        id: 'sala-entra',
        title: 'A sala entra na conversa',
        description:
          'Não há guião para a interação. Jamie repara no que está a acontecer e responde na hora: um comentário, uma rima, uma piada sobre o senhor que chegou atrasado e agora finge que não.',
      },
      {
        id: 'noite-diferente',
        title: 'Cada noite pede outra coisa',
        description:
          'Um bar à meia-noite não pede o mesmo que um casamento às seis da tarde, ainda que o tio do noivo ache que sim. Ajustam-se à sala sem deixarem de soar a eles próprios.',
      },
    ],
  },
  venues: {
    eyebrow: 'Onde acontece',
    title: 'Os sítios onde a noite ganha textura',
    lede: 'Não há um formato único. Cada sala pede uma coisa diferente, e é isso que sabem ler melhor.',
    items: [
      {
        id: 'bares-restaurantes',
        title: 'Bares e restaurantes com carácter',
        description:
          'Sítios onde a música ao vivo não está ali só para tapar o silêncio incómodo entre pedidos de bebidas. Dá corpo à noite e faz as pessoas esquecerem-se de ir embora. O empregado agradece.',
      },
      {
        id: 'hoteis',
        title: 'Hotéis e espaços de hospitalidade',
        description:
          'Terraços, lounges, aquela hora em que os hóspedes desistem do spa e pedem um copo de vinho. A música soma, nunca atropela. Ninguém quer bateria a sério às dez da noite num hotel.',
      },
      {
        id: 'festivais',
        title: 'Festivais e eventos culturais',
        description:
          'Gente que nunca ouviu falar deles, ocupada a decidir se vai antes para a tenda ao lado. É aí que se vê se sabem mesmo ler uma sala. E sabem.',
      },
      {
        id: 'casamentos',
        title: 'Casamentos com bom gosto',
        description:
          'Sem o piloto automático dos casamentos, sem aquela música que toca em todos e que ninguém sabe a letra toda. Festa a sério, sem ficar piegas.',
      },
      {
        id: 'empresas',
        title: 'Empresas que querem noites com pulso',
        description:
          'Eventos internos, lançamentos, jantares de equipa em que alguém vai ter de fazer um discurso. Nada como música a sério para fazer esquecer que isto é, tecnicamente, trabalho.',
      },
      {
        id: 'eventos-privados',
        title: 'Celebrações privadas',
        description:
          'Aniversários, jantares, festas no jardim de alguém que acaba sempre a emprestar a casa de banho a estranhos. Noites pequenas onde estar perto é que interessa.',
      },
    ],
  },
  gallery: {
    eyebrow: 'Em imagens',
    title: 'Galeria',
    emptyTitle: 'A galeria ainda está vazia.',
    emptyDescription:
      'Isso muda a seguir aos próximos concertos. Nada de fotos de estúdio, luz perfeita e sorrisos que ninguém tem na vida real.',
    alts: {
      'duo-lago-poente': 'Jamie e Barras junto à água ao pôr do sol, cajón e guitarra prontos.',
      'barras-cajon-lago': 'Barras sentado no cajón à beira-água.',
      'jamie-barras-bastidores': 'Jamie e Barras nos bastidores, a brincar depois do concerto.',
      'jamie-ensaio-casa': 'Jamie a ensaiar em casa com a guitarra.',
      'duo-palco-noite': 'Jamie e Barras a tocar em palco numa sala escura.',
      'instrumentos-calcada': 'Guitarra e cajón encostados a uma parede, numa calçada portuguesa.',
      'jamie-estudio-casa': 'Jamie a trabalhar num tema em casa, cajón em primeiro plano.',
    },
    closeLabel: 'Fechar',
    prevLabel: 'Foto anterior',
    nextLabel: 'Foto seguinte',
    counterLabel: (current, total) => `Foto ${current} de ${total}`,
  },
  videos: {
    eyebrow: 'Em movimento',
    title: 'Vídeos',
    emptyTitle: 'Ainda não há nenhum vídeo à altura.',
    emptyDescription:
      'Preferimos esperar por um que mostre a sala a reagir a sério, não um ensaio com luz de estúdio e cara de quem está a gravar para o Instagram.',
  },
  music: {
    eyebrow: 'Música',
    title: 'Um universo, não uma lista',
    intro:
      'O reportório não é uma lista fechada. Molda-se à sala: versões conhecidas tocadas à maneira deles, e temas originais que já não pertencem a mais ninguém.',
    clusters: [
      {
        id: 'ouvir-de-perto',
        title: 'Para ouvir de perto',
        description: 'Momentos mais intimistas. Voz e cajón em primeiro plano, para quem quer ouvir antes de cantar.',
      },
      {
        id: 'sala-a-cantar',
        title: 'Para a sala cantar',
        description:
          'Canções que toda a gente reconhece, tocadas à maneira deles. Nunca aquela versão de karaoke que já todos ouvimos de mais.',
      },
      {
        id: 'temas-proprios',
        title: 'Temas próprios',
        description: 'Música original, ainda a crescer. Já soa à mesma casa das versões, só que com voz própria.',
      },
    ],
    originalNote: 'Ainda é um catálogo pequeno. Mas já não são só um duo de covers, e isso nota-se assim que abrem a boca.',
  },
  events: {
    eyebrow: 'Agenda',
    title: 'Concertos',
    lede: 'Jam sessions, concertos e festivais, por ordem, à medida que forem acontecendo.',
    emptyTitle: 'Não há datas marcadas neste preciso momento.',
    emptyDescription:
      'Mas aparecem. O Instagram costuma chegar primeiro do que este site, porque só um de nós sabe atualizar um site.',
    ctaInstagram: 'Seguir no Instagram',
    ctaPrivate: 'Marcar uma noite privada',
    pastLabel: 'Datas anteriores',
    typeLabels: {
      jam_session: 'Jam Session',
      concert: 'Concerto',
      festival: 'Festival',
      private_event: 'Evento privado',
    },
    ticketsLabel: 'Bilhetes',
    timeUnconfirmed: 'Hora a confirmar',
    jamSessionLine: 'Bite the Seal atua durante a sessão',
    privateEventLabel: 'Evento privado',
    dateLocale: 'pt-PT',
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Fale connosco.',
    lede: 'Sem formulários complicados, sem "preencha os 15 campos abaixo". Diga-nos a data, o sítio e que tipo de noite tem em mente. Tratamos do resto ao telefone ou por email.',
    phoneLabel: 'Telefone',
    emailLabel: 'Email',
    instagramLabel: 'Instagram',
    note: 'Costumamos responder no mesmo dia. Normalmente mais depressa do que decidimos o que tocar a seguir.',
  },
  footer: {
    tagline: 'Jamie e Barras. Dupla acústica. O resto só se percebe ao vivo.',
    navLabel: 'Navegação do rodapé',
  },
}
