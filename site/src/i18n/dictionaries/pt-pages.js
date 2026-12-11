/**
 * Textos PT das páginas internas. Fonte: conteudos/textos-pt.md e maquete/studio.html.
 * `[A INSERIR]` no dossier = não inventar: mostramos um placeholder honesto.
 */
const pages = {
  studio: {
    seoTitle: 'ABT Studio — Damos forma à sua marca',
    seoDescription: 'Branding, sites, aplicações e vídeo, do restaurante do bairro à grande empresa. Veja o seu site antes de pagar.',
    title: 'Damos forma à sua marca.',
    lead: 'Branding, sites, aplicações e vídeo, do restaurante do bairro à grande empresa. Escolha a sua história e veja o que construímos para si.',
    ctaStory: 'Escolher a minha história',
    storyLabel: 'A sua história:',
    stories: {
      restaurante: {
        tab: 'Restaurante',
        kicker: 'A história de um restaurante',
        frames: [
          { media: 'Na cozinha, a dona prepara uma muamba de galinha; a sala está vazia.', text: 'Um restaurante cheio de sabor. Mesas vazias.' },
          { media: 'À mesa, a equipa ABT mostra-lhe o site do restaurante num telemóvel. Ela sorri.', text: 'Vê o seu site antes de pagar.' },
          { media: 'O novo logótipo aparece na fachada, nos menus e no telemóvel.', text: 'A marca ganha forma.' },
          { media: 'Uma cliente lê o QR na mesa, o menu abre-se, ela escolhe.', text: 'Os clientes encomendam à mesa.' },
          { media: 'Na cozinha, o pedido aparece; o telemóvel da dona vibra no WhatsApp.', text: 'O pedido chega à cozinha e ao WhatsApp.' },
          { media: 'À noite, a sala está cheia, conversas e risos.', text: 'Damos forma à sua marca.' },
        ],
        cta: { label: 'Quero a minha demo', whatsapp: 'demoRestaurant' },
      },
      loja: {
        tab: 'Loja',
        kicker: 'A história de uma loja',
        frames: [
          { media: 'Uma loja de sandálias e bolsas bem arrumada; a rua passa sem entrar.', text: 'Uma loja bonita. Ninguém a encontra online.' },
          { media: 'Uma cliente abre o catálogo da loja no telemóvel, no táxi.', text: 'O catálogo no telemóvel dos clientes.' },
          { media: 'Ela escolhe umas sandálias e junta-as ao carrinho.', text: 'Escolher, juntar ao carrinho.' },
          { media: 'O telemóvel da dona vibra: nova encomenda no WhatsApp.', text: 'A encomenda chega no WhatsApp.' },
          { media: 'A dona prepara o pacote com um sorriso.', text: 'A loja vende também online.' },
        ],
        cta: { label: 'Quero a minha demo', whatsapp: 'demoShop' },
      },
      hotel: {
        tab: 'Hotel',
        tabSub: 'site imersivo',
        kicker: 'A história de um hotel · site imersivo',
        frames: [
          { media: 'Um hotel com vista sobre a baía de Luanda; no ecrã, um site antigo e sem vida.', text: 'Um hotel magnífico. Um site que não o mostra.' },
          { media: 'A equipa ABT filma o hall, os quartos, a piscina ao pôr do sol.', text: 'Filmamos o hotel como ele merece.' },
          { media: 'No ecrã, o site abre-se: percorre-se o hotel ao ritmo do scroll.', text: 'Uma visita imersiva, do hall à vista.' },
          { media: 'Em Lisboa, uma viajante descobre o hotel no telemóvel e fica encantada.', text: 'Os viajantes descobrem-no antes de chegar.' },
          { media: 'À chegada, ela reconhece o hall e sorri.', text: 'Damos forma à sua marca.' },
        ],
        cta: { label: 'Pedir orçamento', whatsapp: 'immersiveHotel' },
      },
      empresa: {
        tab: 'Empresa',
        tabSub: 'site imersivo',
        kicker: 'A história de uma empresa · site imersivo',
        frames: [
          { media: 'Uma diretora mostra o site da empresa num portátil: texto, menus, nada vive.', text: 'Uma grande empresa. Um site que não conta o que ela faz.' },
          { media: 'A equipa ABT ouve a direção e filma no terreno: equipas, oficinas, clientes.', text: 'Ouvimos a equipa. Filmamos o terreno.' },
          { media: 'No ecrã, o novo site conta a história da empresa ao ritmo do scroll, com vídeo e 3D.', text: 'O que a empresa faz, contado ao ritmo do scroll.' },
          { media: 'Um parceiro estrangeiro descobre a empresa no tablet e percebe em segundos.', text: 'Clientes e parceiros percebem em segundos.' },
          { media: 'A diretora apresenta o site à sua equipa, orgulhosa.', text: 'Damos forma à sua marca.' },
        ],
        cta: { label: 'Pedir orçamento', whatsapp: 'immersiveCompany' },
      },
    },
    small: {
      title: 'Pequenos negócios.',
      sectors: 'Restaurantes e pastelarias · lojas e acessórios · salões de beleza · perfumarias e cosmética',
      products: [
        { tag: 'Branding', text: 'Logótipo, cores e visuais para o Instagram e o WhatsApp.' },
        { tag: 'Web', text: 'Um site moderno e animado, pensado para o telemóvel: produtos ou menu, fotos, Google Maps e botão WhatsApp.' },
        { tag: 'App', text: 'Instala-se a partir de um link, sem App Store: menu por QR e pedidos para a cozinha, catálogo e carrinho, ou marcações com lembretes. Pagamento por Multicaixa Express ou no local.' },
      ],
      packs: [
        { name: 'Essencial', time: '3 dias úteis', text: 'Branding e site, com 3 meses de alojamento incluídos.' },
        { name: 'Completo', time: '7 dias úteis', text: 'Branding, site e aplicação, com assinatura mensal para o alojamento e a aplicação.' },
        { name: 'Pack Datas', time: '48 h', text: '8 visuais, 1 vídeo e os textos para cada data: Festas, Namorados, Carnaval, Dia da Mulher, Páscoa, Dia da Mãe, Dia da Criança, Black Friday.' },
        { name: 'Gestão de Redes', time: 'Mensal', text: 'As suas redes sociais animadas todos os meses.' },
      ],
      price: 'Preço sob orçamento: peça-o por WhatsApp.',
      appNote: 'Exemplo ilustrativo. A cor vem sempre de cada cliente. A aplicação instala-se a partir de um link, sem App Store; pagamento por Multicaixa Express ou no local. Sem caixa nem faturação.',
    },
    enterprise: {
      title: 'Empresas e instituições.',
      items: [
        { title: 'Sites institucionais imersivos', text: 'Mostrar o que a empresa faz, em poucos segundos: a sua história ao ritmo do scroll, vídeo e 3D quando faz sentido, em três línguas, leve no telemóvel. Como este site.', tags: ['Web', '3D', 'Vídeo'] },
        { title: 'Comunicação de eventos', text: 'Site, inscrições, redes e vídeo. A nossa referência: o Africa Builds Tech 2026.', kpis: [{ value: '7 034', label: 'visitantes' }, { value: '28,7 %', label: 'de conversão' }] },
        { title: 'Vídeo institucional', text: 'Filmes de empresa, de produto e de evento, filmados em Angola.', tags: ['Vídeo'] },
      ],
      note: 'Sob orçamento.',
    },
    method: {
      title: 'Como trabalhamos.',
      items: [
        { title: 'Veja antes de pagar', text: 'Mostramos a demo do seu projeto no nosso telemóvel.' },
        { title: '50 % + 50 %', text: 'Metade na encomenda, metade na entrega.' },
        { title: '2 rondas de correções', text: 'Incluídas.' },
        { title: 'O domínio é seu', text: 'Registado em nome do cliente.' },
      ],
    },
    portfolio: {
      title: 'Portfolio',
      text: 'Os projetos aparecem aqui apenas com a Autorização de Portfólio assinada por cada cliente.',
    },
    doors: {
      title: 'Qual é a sua história?',
      items: [
        { title: 'Um pequeno negócio.', meta: 'Quero a minha demo', action: 'demo', tone: 'studio' },
        { title: 'Uma empresa, um hotel, uma instituição.', meta: 'Site imersivo', action: 'immersiveCompany', tone: 'event' },
        { title: 'Um evento.', meta: 'Comunicação de eventos', action: 'eventComms', tone: 'foundation' },
      ],
    },
    demosPage: {
      seoTitle: 'Demos por setor · ABT Studio',
      title: 'Demos por setor.',
      lead: 'Escolha o seu setor e veja como o seu site pode ficar no telemóvel dos seus clientes.',
      pending: 'As ligações das demos reais do Agente Studio serão integradas aqui assim que forem validadas.',
    },
    portfolioPage: {
      seoTitle: 'Portfolio · ABT Studio',
      title: 'Portfolio.',
      lead: 'Os projetos aparecem aqui apenas com a Autorização de Portfólio assinada por cada cliente.',
    },
  },

  foundation: {
    seoTitle: 'ABT Foundation — Aprender. Construir. Vender.',
    seoDescription: 'From Angola to Africa: três programas, um caminho para os jovens. ABT Academy, ABT Accelerator e ABT Desafios.',
    title: 'Aprender. Construir. Vender.',
    lead: 'From Angola to Africa: três programas, um caminho para os jovens.',
    impactTitle: 'Impacto 2026',
    impact: [
      { value: '≈2 000', label: 'jovens formados em IA em 2026' },
      { value: '755', label: 'candidaturas ao concurso Jovens Talentos' },
      { value: '16', label: 'projetos expostos' },
      { value: '3', label: 'vencedores' },
    ],
    support: {
      title: 'Apoiar a Foundation.',
      text: 'Empresas e instituições: proponham um desafio ou apoiem a Foundation.',
      challenge: 'Propor um desafio',
      partner: 'Ser parceiro',
    },
    program: 'Um programa ABT Foundation',
  },

  academy: {
    seoTitle: 'ABT Academy — Aprende de graça, ao teu ritmo',
    seoDescription: 'Formação online gratuita com certificado: IA no Dia a Dia, Gestor de Redes Sociais, Design e Conteúdo.',
    title: 'Aprende de graça, ao teu ritmo.',
    lead: 'Formação online com certificado. Em 2026, cerca de 2 000 jovens foram formados em IA no Baobab Live.',
    pathsTitle: 'Percursos',
    paths: [
      { name: 'IA no Dia a Dia', tag: 'Grátis' },
      { name: 'Gestor de Redes Sociais', tag: 'Grátis' },
      { name: 'Design e Conteúdo', tag: 'Grátis' },
    ],
    certsTitle: 'Certificados',
    certs: [
      { name: 'Conclusão', tone: 'night' },
      { name: 'Competência', tone: 'malachite' },
      { name: 'Excelência', tone: 'orange' },
    ],
    cta: 'Entrar na Academy',
    portalPending: 'Endereço do portal a confirmar (proposto: academy.africabuildstech.ao).',
  },

  accelerator: {
    seoTitle: 'ABT Accelerator — Do projeto ao mercado',
    seoDescription: 'Acompanhamos os 16 projetos do concurso Jovens Talentos 2026 até aos clientes. Resultados em junho de 2027.',
    title: 'Do projeto ao mercado.',
    lead: 'Acompanhamos os 16 projetos do concurso Jovens Talentos 2026: melhoramos cada projeto, preparamo-lo para ser vendido e ajudamos a encontrar clientes. Em junho de 2027, apresentam os resultados no evento.',
    steps: [
      { tag: 'Ideia', title: '16 projetos', text: 'Os projetos expostos no concurso 2026.' },
      { tag: 'Protótipo', title: 'Melhorar', text: 'O produto, o modelo e a apresentação.' },
      { tag: 'Mercado', title: 'Vender', text: 'Preparar a oferta e encontrar clientes.' },
    ],
    projectsTitle: 'Projetos acompanhados',
    projectsPending: 'Ficha, nome e fotografia de cada projeto a integrar com acordo escrito dos jovens.',
    june: 'Junho de 2027: os 16 projetos apresentam os resultados do Accelerator no Live.',
    note: 'O concurso Jovens Talentos 2027 é um novo concurso, distinto do Accelerator.',
  },

  desafios: {
    seoTitle: 'ABT Desafios — Um problema real. Uma equipa de estudantes.',
    seoDescription: 'Uma empresa propõe um desafio; equipas de 4 a 6 estudantes resolvem-no e apresentam a solução na final do evento.',
    title: 'Um problema real. Uma equipa de estudantes.',
    lead: 'Uma empresa propõe um desafio. Equipas de 4 a 6 estudantes de universidades parceiras resolvem-no em várias semanas, com pontos de etapa com a empresa, e apresentam a solução na final do evento.',
    steps: ['Diagnóstico', 'Solução', 'Protótipo', 'Apresentação final'],
    forCompanies: { title: 'Para empresas', text: 'Proponha um problema real do seu negócio a equipas de estudantes.', cta: 'Proponha um desafio' },
    forStudents: { title: 'Para estudantes', text: 'Forma a tua equipa, resolve um problema real e apresenta-o na final.', cta: 'Participa' },
    currentTitle: 'Desafios em curso',
    currentPending: 'Os desafios em curso (ABT Desafios #04 · 2027, proposto por…, em parceria com…) serão publicados assim que forem validados.',
  },

  event2026: {
    seoTitle: 'Balanço 2026 — Luanda respondeu',
    seoDescription: 'A primeira edição do Africa Builds Tech: Summit no Hotel InterContinental e Baobab Live na Praça da Família.',
    title: 'Novembro de 2026. Luanda respondeu.',
    lead: 'A primeira edição foi levada a cabo pela Intellico, com a União Africana e o AMDC como parceiros oficiais.',
    dates: [
      { date: '27 de novembro', title: 'Summit', place: 'Hotel InterContinental' },
      { date: '28 de novembro', title: 'Baobab Live', place: 'Praça da Família' },
    ],
    winnersTitle: 'Vencedores, temas, imprensa',
    winnersPending: 'Vencedores, fotos (com acordo escrito dos jovens), prémios e imprensa: a integrar com o balanço validado.',
    partnersTitle: 'Com o apoio de',
    partners: ['União Africana', 'AMDC'],
    partnersNote: 'Nomes autorizados; logótipos só com autorização renovada.',
  },

  event2027: {
    seoTitle: 'Africa Builds Tech 2027 — Luanda, junho de 2027',
    seoDescription: 'A segunda edição, em Luanda, em junho de 2027: o Summit e o Live.',
    title: 'A segunda edição. Luanda, junho de 2027.',
    lead: 'A segunda edição, em Luanda, em junho de 2027. Dois momentos: o Summit e o Live.',
    structure: [
      { title: 'Summit', text: 'Instituições, parceiros e investidores.' },
      { title: 'Live', text: 'Um dia aberto a todos, com concerto.' },
    ],
    momentsTitle: 'Momentos fortes',
    moments: [
      'Final ABT Desafios',
      'Concurso Jovens Talentos',
      'Formação ABT Academy no local',
      'Resultados dos 16 projetos do ABT Accelerator, no Live',
    ],
    programPending: 'Programa detalhado, intervenientes e concerto: a anunciar quando validados.',
  },

  about: {
    seoTitle: 'Sobre nós — Quem constrói o Africa Builds Tech',
    seoDescription: 'Formamos, construímos e mostramos o que Angola sabe fazer: marcas, competências e projetos prontos para o mundo.',
    title: 'Quem constrói o Africa Builds Tech.',
    bioPending: 'Biografia completa: a validar por Leslie DIBY.',
    boardTitle: 'Conselho',
    boardPending: 'Nome, função e organização de cada membro, com acordo escrito.',
    teamTitle: 'A equipa',
    teamPending: 'Nome e função de cada membro, com acordo.',
    orgTitle: 'Como estamos organizados',
    org: [
      { name: 'ABT Studio', text: 'Branding, sites, aplicações e vídeo.', logo: 'abt-studio_dark.svg', to: 'studio', tone: 'studio' },
      { name: 'ABT Foundation', text: 'ABT Academy, ABT Accelerator, ABT Desafios.', logo: 'abt-foundation_malachite.svg', to: 'foundation', tone: 'foundation' },
      { name: 'O evento anual', text: 'Luanda, junho de 2027.', logo: 'africa-builds-tech_evenement-2027_dark.svg', to: 'evento/2027', tone: 'event' },
    ],
    intellico: 'A 1.ª edição, em 2026, foi levada a cabo pela Intellico.',
    partnersTitle: 'Parceiros oficiais 2026',
    pressTitle: 'Imprensa',
    pressText: 'Kit de imprensa: logótipos, fotos e ficha. Contacto de imprensa a confirmar.',
    talk: 'Falar connosco',
    partner: 'Ser parceiro',
  },

  team: {
    seoTitle: 'Equipa · Sobre nós',
    title: 'A equipa.',
    lead: 'Quem faz o Africa Builds Tech, todos os dias.',
  },

  press: {
    seoTitle: 'Imprensa · Sobre nós',
    title: 'Imprensa.',
    lead: 'Logótipos oficiais, fotografias e ficha do Africa Builds Tech.',
    logosTitle: 'Logótipos oficiais',
    logosNote: 'Use sempre o ficheiro feito para o fundo (_dark, _light, _malachite). Nunca deformar, recolorir ou recompor.',
    photosPending: 'Fotografias da 1.ª edição: a integrar após seleção e autorizações.',
    contactPending: 'Contacto de imprensa: a confirmar.',
  },

  partners: {
    seoTitle: 'Parceiros · Sobre nós',
    title: 'Parceiros.',
    lead: 'Com o apoio de quem acredita no que Angola sabe fazer.',
    official: 'Parceiros oficiais 2026: União Africana e AMDC.',
    note: 'Logótipos de terceiros só com autorização escrita.',
  },

  news: {
    seoTitle: 'Notícias',
    title: 'Notícias.',
    lead: 'Notícias de todos os universos ABT.',
    empty: 'Os primeiros artigos serão publicados assim que forem validados.',
  },

  contact: {
    seoTitle: 'Contacto',
    seoDescription: 'Fale com o Africa Builds Tech por WhatsApp ou pelo formulário.',
    title: 'Falar connosco.',
    lead: 'Um orçamento, um desafio, uma parceria ou uma pergunta: escreva-nos.',
    whatsappTitle: 'WhatsApp',
    whatsappText: 'A forma mais rápida de falar connosco.',
    formTitle: 'Formulário',
    form: {
      name: 'Nome',
      contact: 'E-mail ou WhatsApp',
      type: 'Tipo de pedido',
      types: ['Orçamento ABT Studio', 'ABT Academy', 'Propor um desafio', 'Parceria', 'Novidades 2027', 'Imprensa', 'Outro'],
      message: 'Mensagem',
      consent: 'Aceito que os meus dados sejam usados para responder a este pedido (Lei n.º 22/11).',
      submit: 'Enviar',
      sending: 'A enviar…',
      success: 'Obrigado! Recebemos o seu pedido e respondemos em breve.',
      error: 'Não foi possível enviar. Tente de novo ou fale connosco por WhatsApp.',
      fallback: 'Vamos abrir o WhatsApp com a sua mensagem.',
      required: 'Campo obrigatório.',
      invalidContact: 'Indique um e-mail ou um número válido.',
      consentRequired: 'É necessário aceitar para enviarmos o pedido.',
    },
  },

  legal: {
    privacy: { seoTitle: 'Privacidade', title: 'Política de privacidade.' },
    terms: { seoTitle: 'Termos', title: 'Termos de utilização.' },
    notice: { seoTitle: 'Aviso legal', title: 'Aviso legal.' },
    pending: 'O texto legal atual do site é mantido. Será integrado aqui a partir da versão em vigor, sem alterações de conteúdo.',
    dataLaw: 'Os dados pessoais são tratados de acordo com a Lei n.º 22/11 da Proteção de Dados Pessoais.',
  },

  placeholder: {
    label: 'A integrar',
  },
};

export default pages;
