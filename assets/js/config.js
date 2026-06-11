/**
 * Atacadão Miranda Móveis — Unidade Baltazar — Configuração central
 */
const MirandaConfig = {
  nomeEmpresa: 'Atacadão Miranda Móveis',
  nomeUnidade: 'Unidade Baltazar',
  modoDemo: true,
  previewUrl: '../',

  paleta: {
    vermelho: '#C01010',
    vermelhoEscuro: '#901010',
    amarelo: '#EDCD25',
    amareloEscuro: '#C4B129',
    amareloClaro: '#F6EFC8',
    branco: '#F6F6F6',
    preto: '#000000',
    cinza: '#F3F4F6',
  },

  logoUrl: '/assets/images/logo.png',
  instagram: '@filial_mirandamoveisbaltazar',
  instagramUrl: 'https://www.instagram.com/filial_mirandamoveisbaltazar/',
  instagramRede: '@atacadaomirandamoveis_oficial',
  instagramRedeUrl: 'https://www.instagram.com/atacadaomirandamoveis_oficial/',
  instagramDmUrl: 'https://ig.me/m/filial_mirandamoveisbaltazar',

  whatsappNumero: '5551999514859',
  telefoneCelular: '(51) 99951-4859',
  whatsappMensagem: `Olá! Vi o site da Atacadão Miranda Móveis (unidade Baltazar) e gostaria de mais informações.

Poderia me ajudar com preços, disponibilidade ou condições de pagamento?

Obrigado!`,
  whatsappRastrearOrigem: true,

  endereco: 'Av. Baltazar de Oliveira Garcia, 2607',
  bairro: 'Rubem Berta',
  cidadeRegiao: 'Porto Alegre e região',
  cidadeHero: 'Porto Alegre',
  cep: '91150-001',
  horario: 'Segunda a sábado, das 9h às 18h',
  siteUrl: 'https://atacadaomirandamoveis.com.br',
  githubPagesUrl: 'https://tofariasti.github.io/atacadao-miranda-moveis/site/',

  marcas: ['Cozinha', 'Sala', 'Dormitório', 'Sofás', 'Colchões', 'Escritório', 'Banheiro', 'Decoração', 'Infantil', 'Ofertas'],

  departamentos: [
    { icone: 'cozinha', titulo: 'Cozinha', slug: 'cozinha', imagem: 'assets/images/instagram/10-DYmue84ioRm.jpg', descricao: 'Moduladas, compactas e balcões.' },
    { icone: 'sala', titulo: 'Sala', slug: 'sala', imagem: 'assets/images/instagram/03-DZbDWNlGKcF.jpg', descricao: 'Sofás, racks e painéis.' },
    { icone: 'dormitorio', titulo: 'Dormitório', slug: 'dormitorio', imagem: 'assets/images/instagram/05-DZaTrLPn1jM.jpg', descricao: 'Camas, roupeiros e colchões.' },
    { icone: 'escritorio', titulo: 'Escritório', slug: 'escritorio', imagem: 'assets/images/instagram/08-DYpqeuYAuRL.jpg', descricao: 'Mesas e estantes.' },
    { icone: 'banheiro', titulo: 'Banheiro', slug: 'banheiro', imagem: 'assets/images/instagram/06-DY5CTbDFUpO.jpg', descricao: 'Kits e organizadores.' },
    { icone: 'multiuso', titulo: 'Multiuso', slug: 'multiuso', imagem: 'assets/images/instagram/09-DYpaaGBCdon.jpg', descricao: 'Soluções versáteis.' },
    { icone: 'decoracao', titulo: 'Decoração', slug: 'decoracao', imagem: 'assets/images/instagram/02-DW6dnFngKNX.jpg', descricao: 'Itens para ambientes.' },
    { icone: 'infantil', titulo: 'Infantil', slug: 'infantil', imagem: 'assets/images/instagram/12-DYkkfmfjInj.jpg', descricao: 'Quarto das crianças.' },
  ],

  ofertas: [
    { titulo: 'Sofá Realeza 1,80m', detalhe: 'Suede cinza', preco: 'R$ 999,99', precoAntigo: 'R$ 1.299,99', badge: 'Destaque', imagem: 'assets/images/instagram/03-DZbDWNlGKcF.jpg', departamento: 'Sala' },
    { titulo: 'Sofá Diamante 2,30m', detalhe: 'Veludo marrom', preco: 'R$ 1.999,99', precoAntigo: '', badge: 'Premium', imagem: 'assets/images/instagram/07-DYrxnUmjJ6k.jpg', departamento: 'Sala' },
    { titulo: 'Cozinha Compacta Zoe', detalhe: '2,45m — Freijo/Off White', preco: 'R$ 1.199,99', precoAntigo: 'R$ 1.499,99', badge: 'Cozinha', imagem: 'assets/images/instagram/11-DYmkutxASn2.jpg', departamento: 'Cozinha' },
    { titulo: 'Cozinha Sevilha', detalhe: 'Completa com bancada', preco: 'R$ 899,99', precoAntigo: '', badge: 'Oferta', imagem: 'assets/images/instagram/10-DYmue84ioRm.jpg', departamento: 'Cozinha' },
    { titulo: 'Roupeiro Califórnia', detalhe: 'MDF — promoção imperdível', preco: 'R$ 399,99', precoAntigo: 'R$ 599,99', badge: 'Dormitório', imagem: 'assets/images/instagram/06-DY5CTbDFUpO.jpg', departamento: 'Dormitório' },
    { titulo: 'Conjunto Évora', detalhe: 'Mesa + 6 cadeiras', preco: 'R$ 1.299,99', precoAntigo: '', badge: 'Sala de jantar', imagem: 'assets/images/instagram/08-DYpqeuYAuRL.jpg', departamento: 'Sala' },
  ],

  heroDestaque: {
    titulo: 'Cozinha Veneto',
    subtitulo: 'Sua cozinha nova com preço de atacado',
    preco: 'R$ 899,99',
    precoAntigo: 'R$ 1.199,99',
    imagem: 'assets/images/instagram/11-DYmkutxASn2.jpg',
    badge: 'Oferta da semana',
  },

  passosTelevendas: [
    { numero: '1', titulo: 'Escolha o produto', descricao: 'Navegue pelos departamentos ou informe o item que você viu nas ofertas.' },
    { numero: '2', titulo: 'Preencha o formulário', descricao: 'Enviamos sua mensagem pronta pelo WhatsApp com todos os detalhes.' },
    { numero: '3', titulo: 'Feche pelo televendas', descricao: 'Nossa equipe confirma disponibilidade, valores e condições de pagamento.' },
  ],

  passosVisita: [
    { numero: '1', titulo: 'Agende sua visita', descricao: 'Informe data, horário e o departamento que deseja conhecer na loja.' },
    { numero: '2', titulo: 'Receba confirmação', descricao: 'Confirmamos pelo WhatsApp e preparamos o atendimento na unidade Baltazar.' },
    { numero: '3', titulo: 'Venha à loja', descricao: 'Av. Baltazar 2607 — estacionamento, Wi-Fi e acessibilidade.' },
  ],

  diferenciais: [
    'Preços de atacado com variedade para toda a casa',
    'Unidade Baltazar com fácil acesso na Av. Baltazar de Oliveira Garcia',
    'Estacionamento, Wi-Fi grátis e acessibilidade',
    'Televendas e atendimento presencial de segunda a sábado',
    'Ofertas semanais divulgadas no Instagram da filial',
  ],

  depoimentos: [
    {
      nome: 'Cliente verificado',
      meta: 'Avaliações Brasil',
      texto: 'Loja ampla, com muitas opções de móveis e preços competitivos. Vale a visita na unidade Baltazar.',
    },
    {
      nome: 'Cliente verificado',
      meta: 'Google / diretórios',
      texto: 'Encontrei sofá e cozinha com bom custo-benefício. Atendimento ágil pelo WhatsApp.',
    },
    {
      nome: 'Cliente verificado',
      meta: 'Avaliações Brasil',
      texto: 'Horário de funcionamento claro e localização fácil no bairro Rubem Berta.',
    },
  ],

  seo: {
    indexavel: true,
    title: 'Atacadão Miranda Móveis | Loja de móveis Baltazar — Rubem Berta, Porto Alegre',
    description:
      'Atacadão Miranda Móveis na Av. Baltazar de Oliveira Garcia, 2607 — Rubem Berta, Porto Alegre/RS. Sofás, cozinhas, dormitório e ofertas. Televendas e visita à loja pelo WhatsApp (51) 99951-4859.',
    keywords: [
      'loja de móveis Porto Alegre',
      'móveis Rubem Berta',
      'Atacadão Miranda Baltazar',
      'sofás Porto Alegre',
      'cozinha compacta Porto Alegre',
      'móveis baratos Porto Alegre',
    ].join(', '),
    themeColor: '#C01010',
    twitterSite: '@filial_mirandamoveisbaltazar',
    canonicalUrl: '',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Baltazar+de+Oliveira+Garcia+2607,+Rubem+Berta,+Porto+Alegre,+RS',
    knowsAbout: [
      'Móveis para sala',
      'Cozinhas moduladas',
      'Sofás e estofados',
      'Móveis para dormitório',
      'Colchões e roupeiros',
    ],
  },

  seoLocal: {
    streetAddress: 'Av. Baltazar de Oliveira Garcia, 2607',
    addressLocality: 'Porto Alegre',
    addressRegion: 'RS',
    addressCountry: 'BR',
    postalCode: '91150-001',
    neighborhood: 'Rubem Berta',
    geo: {
      latitude: -30.0125,
      longitude: -51.0785,
    },
    openingHours: [
      { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    ],
  },

  ogImage: '/assets/images/instagram/02-DW6dnFngKNX.jpg',
  instagramPostsJson: '/assets/data/instagram-posts.json',
  sobreImagemShortcode: 'DW6dnFngKNX',

  heroMosaic: [
    { imagem: '/assets/images/instagram/01-DXEuuplgAN7.jpg', shortcode: 'DXEuuplgAN7', alt: 'Atacadão Miranda Móveis — unidade Baltazar, Rubem Berta', shape: 'hero' },
    { imagem: '/assets/images/instagram/02-DW6dnFngKNX.jpg', shortcode: 'DW6dnFngKNX', alt: 'Interior da loja Atacadão Miranda Móveis Baltazar', shape: 'wide' },
    { imagem: '/assets/images/instagram/03-DZbDWNlGKcF.jpg', shortcode: 'DZbDWNlGKcF', alt: 'Combos de sala — Atacadão Miranda Móveis', shape: 'tall' },
    { imagem: '/assets/images/instagram/05-DZaTrLPn1jM.jpg', shortcode: 'DZaTrLPn1jM', alt: 'Cama Box Baú — ofertas Miranda Móveis', shape: 'square' },
    { imagem: '/assets/images/instagram/06-DY5CTbDFUpO.jpg', shortcode: 'DY5CTbDFUpO', alt: 'Roupeiro Califórnia — promoção Miranda Móveis', shape: 'square' },
    { imagem: '/assets/images/instagram/10-DYmue84ioRm.jpg', shortcode: 'DYmue84ioRm', alt: 'Cozinha Veneto — Atacadão Miranda Baltazar', shape: 'wide' },
  ],

  galeria: [
    { imagem: 'assets/images/instagram/01-DXEuuplgAN7.jpg', alt: 'Unidade Baltazar — Av. Baltazar 2607, Rubem Berta', instagramUrl: 'https://www.instagram.com/p/DXEuuplgAN7/', shortcode: 'DXEuuplgAN7' },
    { imagem: 'assets/images/instagram/02-DW6dnFngKNX.jpg', alt: 'Vem conhecer nossa loja — móveis esperando por você', instagramUrl: 'https://www.instagram.com/p/DW6dnFngKNX/', shortcode: 'DW6dnFngKNX' },
    { imagem: 'assets/images/instagram/03-DZbDWNlGKcF.jpg', alt: 'Combos de sala com condições especiais', instagramUrl: 'https://www.instagram.com/p/DZbDWNlGKcF/', shortcode: 'DZbDWNlGKcF' },
    { imagem: 'assets/images/instagram/05-DZaTrLPn1jM.jpg', alt: 'Cama Box Baú Cristalflex — quarto novo', instagramUrl: 'https://www.instagram.com/p/DZaTrLPn1jM/', shortcode: 'DZaTrLPn1jM' },
    { imagem: 'assets/images/instagram/06-DY5CTbDFUpO.jpg', alt: 'Roupeiro Califórnia em MDF — oferta imperdível', instagramUrl: 'https://www.instagram.com/p/DY5CTbDFUpO/', shortcode: 'DY5CTbDFUpO' },
    { imagem: 'assets/images/instagram/07-DYrxnUmjJ6k.jpg', alt: 'Ofertas absurdas na Miranda Móveis Baltazar', instagramUrl: 'https://www.instagram.com/p/DYrxnUmjJ6k/', shortcode: 'DYrxnUmjJ6k' },
    { imagem: 'assets/images/instagram/08-DYpqeuYAuRL.jpg', alt: 'Conjunto Évora com 6 cadeiras — sala de jantar', instagramUrl: 'https://www.instagram.com/p/DYpqeuYAuRL/', shortcode: 'DYpqeuYAuRL' },
    { imagem: 'assets/images/instagram/09-DYpaaGBCdon.jpg', alt: 'Roupeiro Berna — promoção Miranda Móveis', instagramUrl: 'https://www.instagram.com/p/DYpaaGBCdon/', shortcode: 'DYpaaGBCdon' },
    { imagem: 'assets/images/instagram/10-DYmue84ioRm.jpg', alt: 'Cozinha Veneto — preço imperdível', instagramUrl: 'https://www.instagram.com/p/DYmue84ioRm/', shortcode: 'DYmue84ioRm' },
    { imagem: 'assets/images/instagram/11-DYmkutxASn2.jpg', alt: 'Cozinha nova na Miranda Móveis Baltazar', instagramUrl: 'https://www.instagram.com/p/DYmkutxASn2/', shortcode: 'DYmkutxASn2' },
    { imagem: 'assets/images/instagram/12-DYkkfmfjInj.jpg', alt: 'Transforme sua cozinha — Atacadão Miranda', instagramUrl: 'https://www.instagram.com/p/DYkkfmfjInj/', shortcode: 'DYkkfmfjInj' },
  ],

  faq: [
    {
      pergunta: 'Qual o horário de funcionamento da unidade Baltazar?',
      resposta: 'Funcionamos de segunda a sábado, das 9h às 18h, na Av. Baltazar de Oliveira Garcia, 2607 — Rubem Berta, Porto Alegre/RS.',
    },
    {
      pergunta: 'Como compro pelo televendas?',
      resposta: 'Preencha o formulário de televendas no site ou chame no WhatsApp (51) 99951-4859. Informe o produto ou departamento de interesse para receber valores e condições.',
    },
    {
      pergunta: 'Posso visitar a loja antes de comprar?',
      resposta: 'Sim! Use o formulário de agendamento de visita ou venha diretamente no horário de funcionamento. Temos estacionamento e acessibilidade.',
    },
    {
      pergunta: 'Vocês fazem entrega?',
      resposta: 'Consulte disponibilidade, prazo e valor do frete pelo WhatsApp no momento da compra. As condições podem variar conforme o produto e região.',
    },
    {
      pergunta: 'Quais formas de pagamento são aceitas?',
      resposta: 'Trabalhamos com diversas condições de pagamento. Confirme as opções disponíveis (à vista, cartão, crediário etc.) com nosso televendas.',
    },
    {
      pergunta: 'Os preços do site são os mesmos da loja?',
      resposta: 'Os valores exibidos são referências de ofertas. Confirme sempre disponibilidade e preço atualizado pelo WhatsApp ou na loja física.',
    },
  ],
};

window.MirandaConfig = MirandaConfig;
window.HyosungConfig = MirandaConfig;
window.AmoPatasConfig = MirandaConfig;
