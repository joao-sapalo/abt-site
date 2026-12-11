/**
 * Português (norma Angola/Portugal) — língua-fonte do site.
 * Fonte: conteudos/textos-pt.md e maquete v0.4. A rever por um falante angolano.
 * Regra: nada de números, nomes, datas ou parceiros que não estejam validados.
 */
import pages from './pt-pages';

const pt = {
  pages,

  meta: {
    siteName: 'Africa Builds Tech',
    tagline: 'Built in Africa. Ready for the World.',
    description:
      'Formamos, construímos e mostramos o que Angola sabe fazer: marcas, competências e projetos prontos para o mundo.',
  },

  common: {
    skip: 'Saltar para o conteúdo',
    menu: 'Menu',
    closeMenu: 'Fechar menu',
    language: 'Língua',
    sound: 'Som',
    soundTitle: 'Som de ambiente',
    lightMode: 'Dados leves',
    lightModeLong: 'Modo dados leves: sem vídeo nem animações',
    aiCaption: 'Imagens ilustrativas geradas por IA',
    realCaption: 'Fotografias e vídeos reais',
    quote: 'Pedir orçamento',
    home: 'Início',
    next: 'Plano seguinte',
    prev: 'Plano anterior',
    tapHint: 'Toque para avançar',
    scrollHint: 'DESÇA PARA ENTRAR ↓',
    toBeAnnounced: 'Datas, locais e programa completo: a anunciar.',
    priceOnRequest: 'Preço sob orçamento.',
    readMore: 'Saber mais',
  },

  nav: {
    studio: 'Studio',
    foundation: 'Foundation',
    event: 'Evento',
    about: 'Sobre nós',
    contact: 'Contacto',
  },

  universes: {
    studio: 'ABT Studio',
    foundation: 'ABT Foundation',
    event: 'Africa Builds Tech',
    about: 'Sobre nós',
  },

  footer: {
    signature: 'Built in Africa. Luanda, Angola.',
    studio: 'Studio',
    studioLinks: { offers: 'Ofertas e demos', portfolio: 'Portfolio' },
    foundation: 'Foundation',
    contact: 'Contacto',
    privacy: 'Privacidade',
    terms: 'Termos',
    legal: 'Aviso legal',
    copyright: '© 2026 Africa Builds Tech',
  },

  doors: {
    title: 'O que quer construir?',
    items: [
      { title: 'Uma marca, um site ou uma aplicação.', meta: 'ABT Studio · WhatsApp', action: 'quote' },
      { title: 'As minhas competências.', meta: 'ABT Academy · grátis', to: 'foundation/academy' },
      { title: 'Um desafio ou uma parceria.', meta: 'Empresas e instituições', action: 'challengeOrPartner' },
    ],
  },

  cookies: {
    title: 'Cookies',
    text: 'Usamos cookies necessários e, com a sua autorização, cookies de análise e de marketing.',
    accept: 'Aceitar todos',
    reject: 'Só necessários',
    settings: 'Escolher',
    save: 'Guardar escolha',
    necessary: 'Necessários',
    analytics: 'Análise',
    marketing: 'Marketing (Meta, TikTok)',
    policy: 'Política de privacidade',
  },

  home: {
    seoTitle: 'Africa Builds Tech — Built in Africa. Ready for the World.',
    hero: {
      title: 'Africa Builds',
      words: [
        { word: 'BRANDS', text: 'ABT Studio: marcas, sites, aplicações e vídeo.' },
        { word: 'TALENT', text: 'ABT Foundation: formação gratuita e projetos de jovens.' },
        { word: 'FOR THE WORLD', text: 'O evento anual: Luanda, junho de 2027.' },
      ],
      chips: [
        { title: 'ABT Studio', text: 'Damos forma à sua marca', go: 'studio' },
        { title: 'ABT Foundation', text: 'Formação e projetos de jovens', go: 'foundation' },
        { title: 'O evento anual', text: 'Luanda, junho de 2027', go: 'evento' },
      ],
      mediaNote: 'Vídeo de abertura a produzir: Luanda, mãos a trabalhar, luz quente.',
    },

    journeys: {
      studio: {
        label: 'ABT Studio: a história de um restaurante',
        kicker: 'A história de um restaurante',
        logo: 'abt-studio_dark.svg',
        logoAlt: 'ABT Studio',
        kind: 'ai',
        frames: [
          { media: 'Na cozinha, a dona prepara uma muamba de galinha; a sala está vazia.', text: 'Um restaurante cheio de sabor. Mesas vazias.' },
          { media: 'À mesa, a equipa ABT mostra-lhe o site do restaurante num telemóvel. Ela sorri.', text: 'Vê o seu site antes de pagar.' },
          { media: 'O novo logótipo aparece na fachada, nos menus e no telemóvel.', text: 'A marca ganha forma.' },
          { media: 'Uma cliente lê o QR na mesa, o menu abre-se, ela escolhe.', text: 'Os clientes encomendam à mesa.' },
          { media: 'Na cozinha, o pedido aparece; o telemóvel da dona vibra no WhatsApp.', text: 'O pedido chega à cozinha e ao WhatsApp.' },
          { media: 'À noite, a sala está cheia, conversas e risos.', text: 'Damos forma à sua marca.' },
        ],
        cta: { label: 'Ver a demo do meu negócio', anchor: 'studio-demo' },
      },
      foundation: {
        label: 'ABT Foundation: o caminho de um jovem',
        kicker: 'O caminho de um jovem',
        logo: 'abt-foundation_malachite.svg',
        logoAlt: 'ABT Foundation',
        kind: 'ai',
        frames: [
          { media: 'Um jovem abre a ABT Academy no telemóvel, sentado no seu bairro.', text: 'Aprende no teu telemóvel, onde estiveres.' },
          { media: 'À noite, termina o curso; o certificado aparece no ecrã.', text: 'Certifica-te. É grátis.' },
          { media: 'Apresenta o seu projeto a um júri, em palco.', text: 'Apresenta o teu projeto.' },
          { media: 'Com um mentor, melhora o protótipo num portátil.', text: 'Afina-o com um mentor.' },
          { media: 'Aperto de mão com o primeiro cliente.', text: 'Vende.' },
        ],
        cta: { label: 'Começar grátis', anchor: 'programas' },
      },
      event: {
        label: 'Africa Builds Tech 2026: um dia na Praça da Família',
        kicker: '28 de novembro de 2026 · fotografias e vídeos reais',
        logo: 'africa-builds-tech_dark.svg',
        logoAlt: 'Africa Builds Tech',
        kind: 'real',
        frames: [
          { media: 'O código QR de entrada recebido no WhatsApp, num telemóvel.', text: 'O código QR chega no WhatsApp.' },
          { media: 'Chegada à Praça da Família, a multidão cresce.', text: 'Mais de 3 000 pessoas na Praça da Família.' },
          { media: 'Formação IA: jovens com o telemóvel na mão.', text: 'Cerca de 2 000 jovens formados em IA, no local.' },
          { media: 'Os projetos Jovens Talentos em palco, frente ao júri.', text: '16 projetos em palco. 3 vencedores.' },
          { media: 'Concerto Baobab Live ao anoitecer.', text: 'Em junho de 2027, voltamos.' },
        ],
        cta: { label: 'Ver o balanço', anchor: 'prova' },
      },
    },

    demo: {
      title: 'Veja o seu site antes de pagar.',
      text: 'É assim que trabalhamos: mostramos a demo do seu negócio no nosso telemóvel. Escolha o seu setor.',
      sectorsLabel: 'Setor',
      note: 'Exemplo ilustrativo. A cor vem sempre de cada cliente.',
      cta: 'Quero a minha demo',
      more: 'Ver todas as histórias, packs e ofertas do Studio',
      photo: 'FOTO DO CLIENTE',
      tags: ['Branding', 'Web', 'App'],
      sectors: [
        {
          label: 'Restaurante', sub: 'e pastelaria',
          bg: '#FFF4E6', ink: '#2B1A12', c: '#8A3B1E',
          name: 'O seu restaurante', title: 'A cozinha de Luanda, à sua mesa.',
          items: ['Muamba de galinha', 'Calulu de peixe', 'Funge', 'Sumos naturais'],
          button: 'Encomendar no WhatsApp',
          feature: 'Menu por QR na mesa, pedidos enviados para a cozinha e promoções.',
        },
        {
          label: 'Loja', sub: 'e acessórios',
          bg: '#F4F4F2', ink: '#151515', c: '#1E1E1E',
          name: 'A sua loja', title: 'A nova coleção chegou.',
          items: ['Sandálias', 'Bolsas', 'Óculos de sol', 'Bijuteria'],
          button: 'Adicionar ao carrinho',
          feature: 'Catálogo, carrinho e encomenda por WhatsApp.',
        },
        {
          label: 'Salão', sub: 'de beleza',
          bg: '#FBEFF1', ink: '#2E1420', c: '#8C2F5A',
          name: 'O seu salão', title: 'Marque a sua hora em 30 segundos.',
          items: ['Tranças', 'Manicure', 'Maquilhagem', 'Tratamento capilar'],
          button: 'Marcar hora',
          feature: 'Marcações online e lembretes automáticos para as clientes.',
        },
        {
          label: 'Perfumaria', sub: 'e cosmética',
          bg: '#F3EFE8', ink: '#1D1B33', c: '#3D3A6B',
          name: 'A sua perfumaria', title: 'O seu perfume, entregue em Luanda.',
          items: ['Perfumes', 'Cuidados de rosto', 'Corpo', 'Ofertas'],
          button: 'Encomendar no WhatsApp',
          feature: 'Catálogo, carrinho e encomenda por WhatsApp.',
        },
      ],
    },

    enterprise: {
      title: 'Empresas e instituições',
      text: 'Comunicação de eventos, sites imersivos, vídeo. Sob orçamento.',
      kpis: [
        { value: '7 034', label: 'visitantes ABT 2026' },
        { value: '28,7 %', label: 'de conversão' },
      ],
    },

    programs: {
      title: 'Aprender. Construir. Vender.',
      items: [
        {
          logo: 'abt-academy_malachite.svg', alt: 'ABT Academy', to: 'foundation/academy',
          text: 'Formação online gratuita, com certificado: IA no Dia a Dia, Gestor de Redes Sociais, Design e Conteúdo.',
          cta: 'Começar grátis',
        },
        {
          logo: 'abt-accelerator_malachite.svg', alt: 'ABT Accelerator', to: 'foundation/accelerator',
          text: 'Os 16 projetos do concurso Jovens Talentos 2026: melhorar, vender, encontrar clientes. Resultados em junho de 2027.',
          cta: 'Conhecer os projetos',
        },
        {
          logo: 'abt-desafios_malachite.svg', alt: 'ABT Desafios', to: 'foundation/desafios',
          text: 'Uma empresa propõe um problema real. Equipas de estudantes resolvem-no e apresentam a solução na final.',
          cta: 'Propor um desafio',
        },
      ],
    },

    proof: {
      title: 'Novembro de 2026. Luanda respondeu.',
      partners: 'A primeira edição foi levada a cabo pela Intellico, com a União Africana e o AMDC como parceiros oficiais.',
      funnelTitle: 'Jovens Talentos 2026, à escala real.',
      accelerator: 'Os 16 projetos expostos continuam com o ABT Accelerator',
      full: 'Ver o balanço completo',
    },

    y2027: {
      logoAlt: 'Africa Builds Tech, Luanda, junho 2027',
      line1: 'Built in Africa.',
      line2: 'Ready for the World.',
      intro: 'Luanda, junho de 2027. O Summit e o Live, com:',
      moments: [
        'a final ABT Desafios',
        'o novo concurso Jovens Talentos',
        'formação ABT Academy no local',
        'os resultados dos 16 projetos do ABT Accelerator',
      ],
      note: 'Tema proposto. Datas, locais e programa completo: a anunciar.',
      news: 'Receber as novidades',
      partner: 'Ser parceiro',
    },

    about: {
      title: 'Quem constrói o Africa Builds Tech.',
      manifesto: 'Formamos, construímos e mostramos o que Angola sabe fazer: marcas, competências e projetos prontos para o mundo.',
      name: 'Leslie DIBY',
      role: 'Cofundadora e Diretora-Geral. Cofundou o Africa Builds Tech e criou o concurso Jovens Talentos.',
      portrait: 'Retrato real a integrar. Leslie DIBY no trabalho, luz natural. Por Elísio.',
      quote: 'Citação de Leslie · a fornecer e validar',
      team: 'Conhecer a equipa e o conselho',
    },
  },

  stats: {
    numbers: [
      { value: 3000, suffix: '+', label: 'pessoas no Baobab Live' },
      { value: 2000, prefix: '≈', label: 'jovens formados em IA' },
      { value: 3241, label: 'inscritos online' },
      { value: 200, label: 'participantes no Summit' },
      { display: '20/21', label: 'províncias' },
      { value: 524, label: 'instituições' },
    ],
    funnel: [
      { value: 755, label: 'Candidaturas · 960 jovens nas equipas' },
      { value: 112, label: 'Dossiers completos' },
      { value: 16, label: 'Projetos expostos, hoje no ABT Accelerator' },
      { value: 3, label: 'Vencedores' },
    ],
  },
};

export default pt;
