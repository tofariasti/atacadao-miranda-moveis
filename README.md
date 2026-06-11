# Atacadão Miranda Móveis — Landing Page (demo)

Landing page de demonstração para a **unidade Baltazar** do **Atacadão Miranda Móveis**, loja de móveis na Av. Baltazar de Oliveira Garcia, 2607 — Rubem Berta, Porto Alegre/RS.

**Demo online:** [tofariasti.github.io/atacadao-miranda-moveis](https://tofariasti.github.io/atacadao-miranda-moveis/)

**Landing (tela cheia):** [tofariasti.github.io/atacadao-miranda-moveis/site/](https://tofariasti.github.io/atacadao-miranda-moveis/site/)

## Capturas de tela

### Hero — desktop e mobile

| Desktop (1280px) | Mobile (390px) |
|------------------|----------------|
| ![Hero desktop — Atacadão Miranda](docs/marketing/03-hero-desktop.png) | ![Hero mobile — Atacadão Miranda](docs/marketing/01-hero-mobile-390.png) |

### Departamentos e ofertas

| Departamentos | Ofertas em destaque |
|---------------|---------------------|
| ![Departamentos](docs/marketing/04-departamentos.png) | ![Ofertas](docs/marketing/04b-ofertas.png) |

### Televendas e galeria

| Formulário televendas | Galeria Instagram |
|-----------------------|-------------------|
| ![Televendas — desktop](docs/marketing/05-televendas.png) | ![Galeria](docs/marketing/06-galeria.png) |

| Televendas — mobile |
|---------------------|
| ![Televendas — mobile](docs/marketing/08-televendas-mobile.png) |

### Localização e responsivo

| Mapa e endereço | Tablet (768px) | Desktop (1440px) |
|-----------------|----------------|------------------|
| ![Localização](docs/marketing/07-localizacao.png) | ![Tablet](docs/marketing/09-tablet-768.png) | ![Desktop largo](docs/marketing/10-desktop-1440.png) |

### Moldura de apresentação (demo)

![Preview com seletor desktop/tablet/mobile](docs/marketing/11-demo-moldura.png)

> Para atualizar os prints: `npm run capture:marketing` (gera arquivos em `docs/marketing/`).

## Stack

- HTML estático
- Tailwind CSS 3.x
- JavaScript vanilla (config centralizado)
- Formulários televendas + visita à loja → WhatsApp
- Moldura de apresentação (preview desktop/tablet/mobile)

## Início rápido

```bash
npm install
npm run sync:instagram   # baixa fotos do @filial_mirandamoveisbaltazar
npm run build
npx serve . -p 3333
```

Abrir [http://localhost:3333](http://localhost:3333) — a moldura de demo fica em `/`, o site em `/site/`.

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run build:css` | Compila Tailwind → `assets/css/output.css` |
| `npm run sync:instagram` | Sincroniza fotos do Instagram |
| `npm run build` | Build de produção |
| `npm run capture:marketing` | Gera prints em `docs/marketing/` |

## Estrutura

```
├── index.html              # Demo com moldura (apresentação)
├── site/index.html         # Landing page
├── assets/
│   ├── css/                # Tailwind + tema + preview
│   ├── js/
│   │   ├── config.js       # Dados da empresa
│   │   └── main.js         # Interações, formulários e animações
│   └── images/             # Hero, galeria, logo
└── docs/
    ├── pesquisa.md         # Briefing e presença digital
    ├── a11y-checklist.md   # Checklist de acessibilidade
    └── marketing/          # Prints para README e WhatsApp
```

## Personalizar

Edite [`assets/js/config.js`](assets/js/config.js) para alterar:

- Instagram, WhatsApp, endereço
- Departamentos, ofertas, FAQ, galeria
- SEO local (coordenadas, CEP)

## SEO

- Meta tags, Open Graph, Twitter Cards e geo tags em `site/index.html`
- JSON-LD unificado (`WebSite`, `FurnitureStore`, `WebPage`, `FAQPage`, `BreadcrumbList`)
- [`robots.txt`](robots.txt) e [`sitemap.xml`](sitemap.xml)

## Documentação

- [Pesquisa da empresa](docs/pesquisa.md)
- [Checklist de acessibilidade](docs/a11y-checklist.md)
