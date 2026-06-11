(function () {
  'use strict';

  const config = window.MirandaConfig || window.HyosungConfig || window.AmoPatasConfig || {};
  const assetUrl = window.assetUrl || ((path) => path);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getContactUrl(source, customMsg) {
    if (config.whatsappNumero) {
      let msg = customMsg || config.whatsappMensagem || '';
      if (source && config.whatsappRastrearOrigem !== false && !customMsg) {
        msg += `\n\n(Origem: ${source})`;
      }
      return `https://wa.me/${config.whatsappNumero}?text=${encodeURIComponent(msg)}`;
    }
    return config.instagramDmUrl || config.instagramUrl || '#';
  }

  function getServiceIcon(tipo) {
    const icons = {
      cozinha:
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h10M4 18h6"/>',
      sala:
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l9-9 9 9M5 10v10h14V10"/>',
      dormitorio:
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v11m18-11v11M3 14h18M7 11v3m10-3v3"/>',
      escritorio:
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 0v10"/>',
      banheiro:
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18V6a2 2 0 00-2-2H5a2 2 0 00-2 2v4z"/>',
      multiuso:
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/>',
      decoracao:
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>',
      infantil:
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    };
    const path = icons[tipo] || icons.sala;
    return `<svg class="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  }

  const WHATSAPP_ICON =
    '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>';

  function buildTelevendasMessage(data) {
    return `Olá! Vi o site da Atacadão Miranda Móveis (unidade Baltazar) e quero comprar pelo televendas.

Nome: ${data.nome}
WhatsApp: ${data.telefone}
Departamento: ${data.departamento}
Produto/interesse: ${data.produto}
${data.observacoes ? `Observações: ${data.observacoes}` : ''}

Aguardo valores e condições. Obrigado!`;
  }

  function buildVisitaMessage(data) {
    return `Olá! Gostaria de agendar uma visita à loja Atacadão Miranda Móveis — unidade Baltazar.

Nome: ${data.nome}
WhatsApp: ${data.telefone}
Departamento de interesse: ${data.departamento}
Data/horário preferido: ${data.horario}
${data.observacoes ? `Observações: ${data.observacoes}` : ''}

Aguardo confirmação. Obrigado!`;
  }

  function applyContactLinks() {
    document.querySelectorAll('[data-contact]').forEach((el) => {
      const source = el.getAttribute('data-contact-source') || 'site';
      el.href = getContactUrl(source);
      if (el.tagName === 'A') {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      }
    });
    applyWhatsAppFloat();
  }

  function applyWhatsAppFloat() {
    const float = document.querySelector('.contact-float');
    if (!float) return;
    float.classList.add('contact-float--whatsapp');
    float.setAttribute('aria-label', 'Falar no WhatsApp');
    const svg = float.querySelector('svg');
    if (svg) svg.innerHTML = WHATSAPP_ICON;
    if (float.hasAttribute('href')) {
      float.href = '#televendas';
    }
  }

  function applyInstagramLinks() {
    document.querySelectorAll('[data-instagram-label]').forEach((label) => {
      label.textContent = config.instagram || '';
    });
    document.querySelectorAll('[data-instagram]').forEach((el) => {
      if (el.tagName === 'A') {
        el.href = config.instagramUrl || '#';
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  function renderHeroMosaic() {
    const container = document.getElementById('hero-mosaic');
    const items = config.heroMosaic || [];
    if (!container || !items.length) return;

    container.innerHTML = items
      .map(
        (item, i) => `
      <div class="hero__bg-tile hero__bg-tile--${escapeHtml(item.shape || 'square')}" data-shape="${escapeHtml(item.shape || 'square')}">
        <img
          src="${escapeHtml(assetUrl(item.imagem))}"
          alt=""
          loading="${i < 6 ? 'eager' : 'lazy'}"
          ${i < 3 ? 'fetchpriority="high"' : ''}
          width="640"
          height="640"
          data-hero-tile="${escapeHtml(item.shortcode)}"
        />
      </div>`
      )
      .join('');
  }

  function applyHeroPoster() {
    renderHeroMosaic();
    const sobreImg = document.querySelector('.sobre-visual img');
    if (sobreImg && config.sobreImagem) {
      sobreImg.src = assetUrl(config.sobreImagem);
    }
  }

  function applyLogoImages() {
    const logo = config.logoUrl;
    if (!logo) return;
    document.querySelectorAll('.site-nav__brand img, .site-footer img').forEach((img) => {
      img.src = assetUrl(logo);
    });
  }

  function applyContactData() {
    document.querySelectorAll('[data-telefone-fixo]').forEach((el) => {
      el.textContent = config.telefoneFixo || 'Consulte no WhatsApp';
    });
    document.querySelectorAll('[data-telefone-celular]').forEach((el) => {
      el.textContent = config.telefoneCelular || '';
      el.closest('[data-contact-row]')?.classList.toggle('hidden', !config.telefoneCelular);
    });
    document.querySelectorAll('[data-endereco]').forEach((el) => {
      el.textContent = `${config.endereco || ''} — ${config.bairro || ''}, ${config.cidadeHero || 'Porto Alegre'}/RS`;
    });
    document.querySelectorAll('[data-horario]').forEach((el) => {
      el.textContent = config.horario || '';
    });
    document.querySelectorAll('[data-cidade-hero]').forEach((el) => {
      el.textContent = config.cidadeHero || 'Porto Alegre';
    });
    document.querySelectorAll('[data-cidade]').forEach((el) => {
      el.textContent = config.cidadeRegiao || '';
    });
    document.querySelectorAll('[data-cnpj]').forEach((el) => {
      el.textContent = config.cnpj || '';
    });
  }

  function renderMarcas() {
    const track = document.getElementById('marcas-track');
    if (!track) return;
    const marcas = config.marcas || [];
    const items = marcas
      .map((m) => `<span class="marca-pill">${escapeHtml(m)}</span>`)
      .join('<span class="marca-sep" aria-hidden="true">🏠</span>');
    track.innerHTML = items + items;
  }

  function renderHeroDestaque() {
    const destaque = config.heroDestaque;
    if (!destaque) return;

    const img = document.getElementById('hero-destaque-img');
    const badge = document.getElementById('hero-destaque-badge');
    const nome = document.getElementById('hero-destaque-nome');
    const preco = document.getElementById('hero-destaque-preco');
    const precoAntigo = document.getElementById('hero-destaque-preco-antigo');

    if (img && destaque.imagem) {
      img.src = assetUrl(destaque.imagem.startsWith('/') ? destaque.imagem : '/' + destaque.imagem);
      img.alt = destaque.titulo || 'Oferta em destaque';
    }
    if (badge) badge.textContent = destaque.badge || 'Oferta';
    if (nome) nome.textContent = destaque.titulo || '';
    if (preco) preco.textContent = destaque.preco || '';
    if (precoAntigo) {
      if (destaque.precoAntigo) {
        precoAntigo.textContent = destaque.precoAntigo;
        precoAntigo.classList.remove('hidden');
      } else {
        precoAntigo.textContent = '';
        precoAntigo.classList.add('hidden');
      }
    }
  }

  function renderDeptPills() {
    const container = document.getElementById('dept-pills');
    if (!container) return;
    const items = config.departamentos || [];
    container.innerHTML = items
      .map(
        (d) =>
          `<a href="#ofertas" class="dept-pill" data-dept="${escapeHtml(d.titulo)}">${escapeHtml(d.titulo)}</a>`
      )
      .join('');
  }

  function renderOfertas() {
    const grid = document.getElementById('ofertas-grid');
    if (!grid) return;
    const isStore = document.body.classList.contains('store-layout');

    grid.innerHTML = (config.ofertas || [])
      .map((o, i) => {
        if (!isStore) {
          return `
      <article class="offer-card reveal tilt-card" style="--reveal-delay:${i * 0.08}s">
        <span class="offer-card__badge">${escapeHtml(o.badge || 'Oferta')}</span>
        <h3 class="offer-card__title">${escapeHtml(o.titulo)}</h3>
        <p class="offer-card__detail">${escapeHtml(o.detalhe)}</p>
        <p class="offer-card__price">${escapeHtml(o.preco)}</p>
        <a href="#televendas" class="offer-card__cta">Quero este produto</a>
      </article>`;
        }

        const imgPath = o.imagem ? assetUrl(o.imagem.startsWith('/') ? o.imagem : '/' + o.imagem) : '';
        const precoAntigo = o.precoAntigo
          ? `<span class="product-card__price-old">${escapeHtml(o.precoAntigo)}</span>`
          : '';

        return `
      <article class="product-card reveal" style="--reveal-delay:${i * 0.06}s" data-product="${escapeHtml(o.titulo)}">
        <div class="product-card__media">
          ${imgPath ? `<img src="${escapeHtml(imgPath)}" alt="${escapeHtml(o.titulo)}" loading="lazy" width="400" height="400" />` : ''}
          <span class="product-card__badge">${escapeHtml(o.badge || 'Oferta')}</span>
        </div>
        <div class="product-card__body">
          ${o.departamento ? `<span class="product-card__dept">${escapeHtml(o.departamento)}</span>` : ''}
          <h3 class="product-card__title">${escapeHtml(o.titulo)}</h3>
          <p class="product-card__detail">${escapeHtml(o.detalhe)}</p>
          <div class="product-card__prices">
            ${precoAntigo}
            <span class="product-card__price">${escapeHtml(o.preco)}</span>
          </div>
          <a href="#televendas" class="product-card__cta" data-prefill-product="${escapeHtml(o.titulo)}">Comprar pelo WhatsApp</a>
        </div>
      </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-prefill-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const produto = btn.getAttribute('data-prefill-product');
        const input = document.getElementById('tv-produto');
        const select = document.getElementById('tv-departamento');
        if (input && produto) input.value = produto;
        const oferta = (config.ofertas || []).find((o) => o.titulo === produto);
        if (select && oferta?.departamento) select.value = oferta.departamento;
      });
    });
  }

  function renderServicos() {
    const grid = document.getElementById('servicos-grid') || document.getElementById('departamentos-grid');
    if (!grid) return;
    const items = config.departamentos || config.servicos || [];
    const isStore = document.body.classList.contains('store-layout');

    if (isStore) {
      grid.className = 'category-grid';
      grid.innerHTML = items
        .map(
          (s, i) => {
            const imgPath = s.imagem ? assetUrl(s.imagem.startsWith('/') ? s.imagem : '/' + s.imagem) : '';
            return `
        <a href="#ofertas" class="category-card reveal" style="--reveal-delay:${i * 0.05}s">
          <div class="category-card__img">
            ${imgPath ? `<img src="${escapeHtml(imgPath)}" alt="${escapeHtml(s.titulo)}" loading="lazy" width="320" height="320" />` : ''}
          </div>
          <div class="category-card__body">
            <h3 class="category-card__title">${escapeHtml(s.titulo)}</h3>
            <p class="category-card__desc">${escapeHtml(s.descricao)}</p>
          </div>
        </a>`;
          }
        )
        .join('');
      return;
    }

    grid.innerHTML = items
      .map(
        (s, i) => `
      <article class="service-card reveal tilt-card" style="--reveal-delay:${i * 0.08}s">
        <span class="service-card__glow" aria-hidden="true"></span>
        <span class="service-card__icon" aria-hidden="true">${getServiceIcon(s.icone)}</span>
        <h3 class="service-card__title">${escapeHtml(s.titulo)}</h3>
        <p class="service-card__text">${escapeHtml(s.descricao)}</p>
      </article>`
      )
      .join('');
  }

  function renderPassosGrid(gridId, passos) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = (passos || [])
      .map(
        (p, i) => `
      <article class="passo-card reveal" style="--reveal-delay:${i * 0.1}s">
        <span class="passo-card__num" aria-hidden="true">${escapeHtml(p.numero)}</span>
        <h3 class="passo-card__title">${escapeHtml(p.titulo)}</h3>
        <p class="passo-card__text">${escapeHtml(p.descricao)}</p>
      </article>`
      )
      .join('');
  }

  function renderPassos() {
    renderPassosGrid('passos-televendas-grid', config.passosTelevendas || config.passos);
    renderPassosGrid('passos-visita-grid', config.passosVisita);
  }

  function renderGaleria() {
    const grid = document.getElementById('galeria-grid');
    if (!grid) return;
    const fotos = config.galeria || [];
    if (!fotos.length) {
      grid.innerHTML = `
        <div class="gallery-placeholder reveal">
          <p>Fotos do Instagram em breve.</p>
          <a href="${escapeHtml(config.instagramUrl || '#')}" target="_blank" rel="noopener noreferrer" class="btn-instagram mt-4">
            Ver ${escapeHtml(config.instagram || '@amopatas_store')}
          </a>
        </div>`;
      return;
    }

    grid.innerHTML = fotos
      .map((f, i) => {
        const ig = f.instagramUrl
          ? `<a href="${escapeHtml(f.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="gallery-item__ig" aria-label="Ver no Instagram" onclick="event.stopPropagation()">
              <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>`
          : '';
        const imgUrl = assetUrl(f.imagem.startsWith('/') ? f.imagem : '/' + f.imagem);
        return `
      <a href="${escapeHtml(imgUrl)}" class="gallery-item reveal gallery-item--animated" style="--reveal-delay:${(i % 6) * 0.1}s" data-lightbox>
        <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(f.alt)}" loading="lazy" width="400" height="300" />
        <span class="gallery-item__shine" aria-hidden="true"></span>
        ${ig}
      </a>`;
      })
      .join('');
  }

  function applyGaleriaPosts(posts) {
    if (!Array.isArray(posts) || !posts.length) return false;
    config.galeria = posts;
    if (!(config.heroMosaic || []).length) {
      const shapes = ['hero', 'wide', 'tall', 'square', 'square', 'wide'];
      config.heroMosaic = posts.slice(0, 6).map((p, i) => ({
        imagem: '/' + String(p.imagem).replace(/^\//, ''),
        shortcode: p.shortcode,
        alt: p.alt || 'Atacadão Miranda Móveis',
        shape: shapes[i] || 'square',
      }));
    }
    if ((config.heroMosaic || []).length) {
      config.heroMosaic = config.heroMosaic.map((item) => {
        const fromJson = posts.find((p) => p.shortcode === item.shortcode);
        if (!fromJson) return item;
        return {
          ...item,
          imagem: '/' + fromJson.imagem.replace(/^\//, ''),
          alt: fromJson.alt || item.alt,
        };
      });
    }

    const sobrePost =
      (config.sobreImagemShortcode && posts.find((p) => p.shortcode === config.sobreImagemShortcode)) ||
      posts.find((p) => /fofura|banho|tosa|pet/i.test(p.alt || '')) ||
      posts[3] ||
      posts[0];
    if (sobrePost) config.sobreImagem = '/' + sobrePost.imagem.replace(/^\//, '');
    return true;
  }

  async function loadGaleriaFromJson() {
    if ((config.galeria || []).length) {
      applyGaleriaPosts(config.galeria);
    }

    const inline = document.getElementById('instagram-posts-data');
    if (inline?.textContent?.trim()) {
      try {
        const data = JSON.parse(inline.textContent);
        if (data.posts?.length) applyGaleriaPosts(data.posts);
      } catch (_) {}
    }

    if (!config.instagramPostsJson) return;
    try {
      const res = await fetch(assetUrl(config.instagramPostsJson));
      if (!res.ok) return;
      const data = await res.json();
      if (data.posts?.length) applyGaleriaPosts(data.posts);
    } catch (_) {}
  }

  function renderDepoimentos() {
    const grid = document.getElementById('depoimentos-grid');
    const lista = config.depoimentos || [];
    if (!grid) return;

    if (!lista.length) {
      grid.innerHTML = `
        <li class="review-card review-card--placeholder reveal">
          <p class="review-card__text">Depoimentos de clientes em breve. Enquanto isso, acompanhe nossos trabalhos no Instagram <a href="#" data-instagram data-instagram-label class="font-semibold text-brand-600"></a>.</p>
        </li>`;
      return;
    }

    grid.innerHTML = lista
      .map(
        (item, i) => `
      <li class="review-card reveal" style="--reveal-delay:${(i % 3) * 0.1}s">
        <div class="review-card__header">
          <span class="review-card__avatar" aria-hidden="true">${escapeHtml((item.nome || '?').charAt(0))}</span>
          <div>
            <p class="review-card__name">${escapeHtml(item.nome)}</p>
            <p class="review-card__badge">${escapeHtml(item.meta || 'Cliente')}</p>
          </div>
        </div>
        <p class="review-card__text">${escapeHtml(item.texto)}</p>
      </li>`
      )
      .join('');
  }

  function renderDiferenciais() {
    const list = document.getElementById('diferenciais-list');
    if (!list) return;
    list.innerHTML = (config.diferenciais || [])
      .map((d, i) => `<li class="diferencial-item reveal" style="--reveal-delay:${i * 0.08}s">${escapeHtml(d)}</li>`)
      .join('');
  }

  function renderFaq() {
    const list = document.getElementById('faq-list');
    const items = config.faq || [];
    if (!list || !items.length) return;

    list.innerHTML = items
      .map(
        (item) => `
      <details class="faq-item reveal">
        <summary>${escapeHtml(item.pergunta)}</summary>
        <p class="faq-item__answer">${escapeHtml(item.resposta)}</p>
      </details>`
      )
      .join('');
  }

  function initForm(formId, statusId, errorId, requiredFields, buildMessage, source) {
    const form = document.getElementById(formId);
    if (!form) return;

    const statusEl = document.getElementById(statusId);
    const errorEl = document.getElementById(errorId);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errorEl?.classList.add('hidden');
      if (errorEl) errorEl.textContent = '';

      const fd = new FormData(form);
      const data = Object.fromEntries(
        [...fd.entries()].map(([k, v]) => [k, String(v || '').trim()])
      );

      const missing = requiredFields.filter((k) => !data[k]);
      if (missing.length) {
        if (errorEl) {
          errorEl.textContent = 'Preencha todos os campos obrigatórios marcados com *.';
          errorEl.classList.remove('hidden');
        }
        form.querySelector(`[name="${missing[0]}"]`)?.focus();
        return;
      }

      const msg = buildMessage(data);
      const url = getContactUrl(source, msg);

      if (statusEl) {
        statusEl.textContent = 'Abrindo WhatsApp com sua mensagem…';
        statusEl.classList.remove('hidden');
      }

      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  function initBookingForm() {
    initForm(
      'televendas-form',
      'televendas-status',
      'televendas-errors',
      ['nome', 'telefone', 'departamento', 'produto'],
      buildTelevendasMessage,
      'formulario_televendas'
    );
    initForm(
      'visita-form',
      'visita-status',
      'visita-errors',
      ['nome', 'telefone', 'departamento', 'horario'],
      buildVisitaMessage,
      'formulario_visita'
    );
  }

  function absoluteUrl(path, base) {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;
    const clean = String(path).replace(/^\//, '');
    const root = (base || '').replace(/\/$/, '');
    if (root.endsWith('/site')) return `${root}/${clean}`;
    return root ? `${root}/${clean}` : `/${clean}`;
  }

  function resolveSiteBase() {
    const seo = config.seo || {};
    if (seo.canonicalUrl) return seo.canonicalUrl.replace(/\/$/, '');

    if (location.hostname.endsWith('.github.io')) {
      const parts = location.pathname.split('/').filter(Boolean);
      const repo = parts[0];
      if (repo && repo !== 'site' && repo !== 'assets') {
        return `${location.origin}/${repo}/site`;
      }
      return `${location.origin}/site`;
    }

    if (config.siteUrl && !config.modoDemo) {
      return config.siteUrl.replace(/\/$/, '');
    }

    return (config.githubPagesUrl || location.href).replace(/\/$/, '');
  }

  function setMetaContent(selector, value) {
    if (!value) return;
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function applySeoMeta() {
    const seo = config.seo || {};
    const base = resolveSiteBase();

    if (seo.title) document.title = seo.title;
    if (seo.description) setMetaContent('meta[name="description"]', seo.description);
    if (seo.keywords) setMetaContent('#seo-keywords', seo.keywords);
    if (seo.themeColor) setMetaContent('meta[name="theme-color"]', seo.themeColor);

    const robots = document.getElementById('seo-robots');
    if (robots) {
      const indexavel = seo.indexavel !== false;
      robots.setAttribute(
        'content',
        indexavel
          ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
          : 'noindex, nofollow'
      );
    }

    const canonical = document.getElementById('seo-canonical');
    if (canonical && base) canonical.setAttribute('href', `${base}/`);

    setMetaContent('#seo-og-url', base ? `${base}/` : '');
    setMetaContent('meta[property="og:title"]', seo.title || document.title);
    setMetaContent('meta[property="og:description"]', seo.description);
    const assetRoot = base.replace(/\/site$/, '');
    const ogImageAbs = absoluteUrl(config.ogImage, assetRoot);
    if (ogImageAbs) {
      setMetaContent('#seo-og-image', ogImageAbs);
      setMetaContent('#seo-twitter-image', ogImageAbs);
    }
    if (seo.twitterSite) setMetaContent('meta[name="twitter:site"]', seo.twitterSite);
    setMetaContent('meta[name="twitter:title"]', seo.title || document.title);
    setMetaContent('meta[name="twitter:description"]', seo.description);
  }

  function applyStructuredData() {
    const schemaEl = document.getElementById('seo-jsonld');
    const local = config.seoLocal || {};
    const seo = config.seo || {};
    const base = resolveSiteBase();
    if (!schemaEl) return;

    try {
      const data = JSON.parse(schemaEl.textContent);
      const graph = data['@graph'];
      if (!graph) return;

      const assetRoot = base.replace(/\/site$/, '');

      graph.forEach((node) => {
        if (node['@id'] === '#website') {
          node.url = `${base}/`;
          node.name = config.nomeEmpresa || node.name;
        }

        if (node['@id'] === '#business') {
          node.url = `${base}/`;
          node.name = config.nomeEmpresa || node.name;
          if (config.ogImage) node.image = absoluteUrl(config.ogImage, assetRoot);
          if (config.logoUrl) node.logo = absoluteUrl(config.logoUrl, assetRoot);
          if (config.whatsappNumero) node.telephone = `+${config.whatsappNumero}`;
          if (config.instagramUrl) {
            node.sameAs = [config.instagramUrl];
            if (config.instagramDmUrl) node.sameAs.push(config.instagramDmUrl);
          }
          if (seo.googleMapsUrl) node.hasMap = seo.googleMapsUrl;
          if (seo.knowsAbout) node.knowsAbout = seo.knowsAbout;

          node.address = {
            '@type': 'PostalAddress',
            streetAddress: local.streetAddress || config.endereco,
            addressLocality: local.addressLocality || 'Porto Alegre',
            addressRegion: local.addressRegion || 'RS',
            addressCountry: local.addressCountry || 'BR',
            postalCode: local.postalCode || config.cep,
            neighborhood: local.neighborhood || config.bairro,
          };

          if (local.geo) {
            node.geo = {
              '@type': 'GeoCoordinates',
              latitude: local.geo.latitude,
              longitude: local.geo.longitude,
            };
          }

          if (local.openingHours) {
            node.openingHoursSpecification = local.openingHours.map((h) => ({
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: h.dayOfWeek,
              opens: h.opens,
              closes: h.closes,
            }));
          }
        }

        if (node['@id'] === '#webpage') {
          node.url = `${base}/`;
          node.name = seo.title || document.title;
          node.description = seo.description;
          if (config.ogImage) node.primaryImageOfPage = absoluteUrl(config.ogImage, assetRoot);
        }

        if (node['@id'] === '#faq') {
          const items = config.faq || [];
          if (items.length) {
            node.mainEntity = items.map((item) => ({
              '@type': 'Question',
              name: item.pergunta,
              acceptedAnswer: { '@type': 'Answer', text: item.resposta },
            }));
          }
        }

        if (node['@id'] === '#breadcrumb') {
          node.itemListElement = [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${base}/#inicio` },
            { '@type': 'ListItem', position: 2, name: 'Departamentos', item: `${base}/#departamentos` },
            { '@type': 'ListItem', position: 3, name: 'Televendas', item: `${base}/#televendas` },
            { '@type': 'ListItem', position: 4, name: 'Localização', item: `${base}/#localizacao` },
          ];
        }
      });

      schemaEl.textContent = JSON.stringify(data);
    } catch (_) {}
  }

  function initMobileMenu() {
    const btn = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;

    const setOpen = (open) => {
      menu.classList.toggle('hidden', !open);
      menu.setAttribute('aria-hidden', String(!open));
      btn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
    };

    btn.addEventListener('click', () => setOpen(menu.classList.contains('hidden')));
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('header--scrolled', window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const close = document.getElementById('lightbox-close');
    if (!lightbox || !img) return;

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox]');
      if (!trigger) return;
      e.preventDefault();
      img.src = trigger.getAttribute('href') || trigger.querySelector('img')?.src;
      img.alt = trigger.querySelector('img')?.alt || '';
      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      document.body.style.overflow = 'hidden';
      close?.focus();
    });

    const hide = () => {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
      img.src = '';
      document.body.style.overflow = '';
    };

    close?.addEventListener('click', hide);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) hide();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) hide();
    });
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length || !('IntersectionObserver' in window) || reducedMotion) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = entry.target.style.getPropertyValue('--reveal-delay') || '0s';
          entry.target.style.transitionDelay = delay;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  function initTiltCards() {
    if (reducedMotion) return;
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  function initParallax() {
    if (reducedMotion) return;
    const heroBg = document.querySelector('.hero__bg--mosaic') || document.querySelector('.hero__bg');
    if (!heroBg) return;
    window.addEventListener(
      'scroll',
      () => {
        const offset = window.scrollY * 0.25;
        heroBg.style.transform = `translateY(${offset}px) scale(1.04)`;
      },
      { passive: true }
    );
  }

  function initParticles() {
    if (reducedMotion) return;
    const canvas = document.getElementById('hero-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w;
    let h;
    const particles = [];

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }

    function createParticle() {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.5,
        vy: Math.random() * 0.6 + 0.15,
        alpha: Math.random() * 0.45 + 0.15,
        color: Math.random() > 0.5 ? '192, 16, 16' : '237, 205, 37',
      };
    }

    resize();
    for (let i = 0; i < 35; i++) particles.push(createParticle());

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y > h) {
          p.y = -4;
          p.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    draw();
  }

  function initDemoExitBar() {
    if (!config.modoDemo || window.self !== window.top) return;

    const bar = document.createElement('div');
    bar.className = 'demo-exit-bar';
    bar.setAttribute('role', 'banner');

    const label = document.createElement('span');
    label.className = 'demo-exit-bar__label';
    label.textContent = 'Concept demo — Atacadão Miranda Móveis (Baltazar)';

    const link = document.createElement('a');
    link.className = 'demo-exit-bar__link';
    link.href = config.previewUrl || '../';
    link.textContent = '← Voltar ao preview';

    bar.append(label, link);
    document.body.prepend(bar);
    document.body.classList.add('demo-standalone');
  }

  async function init() {
    await loadGaleriaFromJson();
    applyContactLinks();
    applyInstagramLinks();
    applyContactData();
    applyHeroPoster();
    applyLogoImages();
    applySeoMeta();
    renderHeroDestaque();
    renderDeptPills();
    renderMarcas();
    renderServicos();
    renderOfertas();
    renderPassos();
    renderGaleria();
    renderDepoimentos();
    renderDiferenciais();
    renderFaq();
    applyStructuredData();
    initBookingForm();
    initDemoExitBar();
    initMobileMenu();
    initHeaderScroll();
    initLightbox();
    initScrollReveal();
    initTiltCards();
    initParallax();
    if (!document.body.classList.contains('store-layout')) initParticles();

    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', init);
})();
