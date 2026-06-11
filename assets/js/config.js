/**
 * Atacadão Miranda Móveis — Unidade Baltazar — Configuração central
 */
const MirandaConfig = {
  nomeEmpresa: 'Atacadão Miranda Móveis',
  nomeUnidade: 'Unidade Baltazar',
  modoDemo: true,
  previewUrl: '../',

  paleta: {
    vermelho: '#E31E24',
    vermelhoEscuro: '#B91C1C',
    amarelo: '#FBBF24',
    amareloClaro: '#FDE68A',
    preto: '#000000',
    branco: '#FFFFFF',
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
    { icone: 'cozinha', titulo: 'Cozinha', descricao: 'Cozinhas moduladas, compactas, balcões, aéreos e paneleiros com preço de atacado.' },
    { icone: 'sala', titulo: 'Sala', descricao: 'Sofás, racks, painéis, poltronas e mesas de apoio para montar sua sala dos sonhos.' },
    { icone: 'dormitorio', titulo: 'Dormitório', descricao: 'Roupeiros, camas, colchões, cabeceiras e conjuntos completos para o quarto.' },
    { icone: 'escritorio', titulo: 'Escritório', descricao: 'Mesas, estantes e livreiros para home office ou escritório corporativo.' },
    { icone: 'banheiro', titulo: 'Banheiro', descricao: 'Kits multiuso e móveis para organizar e valorizar seu banheiro.' },
    { icone: 'multiuso', titulo: 'Multiuso', descricao: 'Soluções versáteis para aproveitar cada canto da sua casa.' },
    { icone: 'decoracao', titulo: 'Decoração', descricao: 'Itens decorativos para dar personalidade aos ambientes.' },
    { icone: 'infantil', titulo: 'Infantil', descricao: 'Móveis infantis seguros e funcionais para o quarto das crianças.' },
  ],

  ofertas: [
    { titulo: 'Sofá Realeza 1,80m', detalhe: 'Suede cinza', preco: 'R$ 999,99', badge: 'Destaque' },
    { titulo: 'Sofá Diamante 2,30m', detalhe: 'Veludo marrom', preco: 'R$ 1.999,99', badge: 'Premium' },
    { titulo: 'Cozinha Compacta Zoe', detalhe: '2,45m — Freijo/Off White', preco: 'R$ 1.199,99', badge: 'Cozinha' },
    { titulo: 'Cozinha Sevilha', detalhe: 'Completa com bancada', preco: 'R$ 899,99', badge: 'Oferta' },
    { titulo: 'Bancada Conecta', detalhe: 'Preta ou Ébano', preco: 'R$ 399,99', badge: 'Multiuso' },
    { titulo: 'Balcão Forno e Micro', detalhe: 'Branco 0509', preco: 'R$ 269,99', badge: 'Cozinha' },
  ],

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
    themeColor: '#E31E24',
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

  ogImage: '/assets/images/instagram/01-DXEuuplgAN7.jpg',
  instagramPostsJson: '/assets/data/instagram-posts.json',
  sobreImagemShortcode: '',

  heroMosaic: [],
  galeria: [],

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
