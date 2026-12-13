const PRODUCTS = [
  {
    id: 'MX 100',
    cat: 'kombi',
    badge: 'Clássico',
    title: 'Bagageiro Kombi MX 100',
    years: 'Kombi 1997 a 2014',
    dims: '3,30 m × 1,28 m',
    load: '350 kg',
    desc: 'Cobertura total do teto em tubo 1" (parede 2 mm). A escolha equilibrada para transporte diário de escadas, mercadorias e ferramentas.',
    highlights: [
      'Cobertura integral do teto',
      'Garras laser 3,16 mm + Inox',
      'Pintura epóxi Preto ou Branco'
    ],
    image: 'assets/hero-kombi.jpg'
  },
  {
    id: 'MX 80 PLUS',
    cat: 'kombi',
    badge: 'Compacto Plus',
    title: 'Bagageiro Kombi MX 80 PLUS',
    years: 'Kombi 1997 a 2014',
    dims: '80% do teto · 1,28 m',
    load: '350 kg',
    desc: 'Estrutura reforçada linha Plus com recuo estratégico — ideal para Kombis com climatizador, claraboia ou placa solar na frente.',
    highlights: [
      'Espaço livre para climatizador',
      'Mesma robustez tubo 1" (2 mm)',
      'Kit inox + borrachas protetoras'
    ],
    image: 'assets/kombi-home.jpg'
  },
  {
    id: 'MX 100 PLUS',
    cat: 'kombi',
    badge: 'Mais Vendido',
    featured: true,
    title: 'Bagageiro Kombi MX 100 PLUS',
    years: 'Kombi 1997 a 2014',
    dims: '3,30 m × 1,28 m',
    load: '350 kg',
    desc: 'Nosso carro-chefe para Kombi Home e carga profissional. Envolve o teto com precisão, acabamento superior e amarração facilitada.',
    highlights: [
      'Preferido para Kombi Home',
      '350 kg distribuídos com folga',
      'Instalação grátis na fábrica'
    ],
    image: 'assets/hero-kombi.jpg'
  },
  {
    id: 'MX 200 PLUS',
    cat: 'kombi',
    badge: 'Trabalho Pesado',
    title: 'Bagageiro Kombi MX 200 PLUS',
    years: 'Kombi 1997 a 2014',
    dims: '3,30 m × 1,28 m',
    load: '350 kg',
    desc: 'Versão reforçada com contenção lateral ampliada (aba dupla/lateral) para máximo travamento de tubos, escadas longas e caixas.',
    highlights: [
      'Contenção lateral reforçada',
      'Ideal para carretos e obras',
      'Garras laser 3,16 mm + Inox'
    ],
    image: 'assets/kombi-trabalho.jpg'
  },
  {
    id: 'Escada Removível',
    cat: 'acessorio',
    badge: 'Acessório Oficial',
    title: 'Escada Removível p/ Kombi',
    years: 'Compatível com toda linha MX',
    dims: 'Engate rápido sem furos',
    load: 'Aço carbono 1"',
    desc: 'Acesso prático e seguro ao teto para carregar ou descarregar sem arranhar a lataria. Removível em segundos e na mesma cor epóxi.',
    highlights: [
      'Não fura a lataria da Kombi',
      'Mesma pintura epóxi do rack',
      'Encaixe firme e removível'
    ],
    image: 'assets/detail-epoxy.jpg'
  },
  {
    id: 'Outros Utilitários',
    cat: 'utilitarios',
    badge: 'Linha Comercial',
    title: 'Linha Utilitários (Fiorino, Kangoo, Jumpy)',
    years: 'Vans & Furgões Comerciais',
    dims: 'Sob medida por veículo',
    load: '250 a 280 kg',
    desc: 'A Robusty também fabrica bagageiros em aço carbono 1" para Fiorino, Renault Kangoo, Citroën Jumpy e Peugeot Expert sob medida.',
    highlights: [
      'Mesmo padrão industrial Robusty',
      'Ideal para frotistas e empresas',
      'Pronta entrega sob consulta'
    ],
    image: 'assets/kombi-trabalho.jpg'
  }
];

let currentFinish = 'Preto Epóxi';
let currentCat = 'todos';

const checkIconSvg =
  '<svg fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';

function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  const filtered =
    currentCat === 'todos'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.cat === currentCat);

  const swatchClass =
    currentFinish === 'Preto Epóxi' ? 'swatch--black' : 'swatch--white';
  const finishShort = currentFinish.split(' ')[0];

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card ${p.featured ? 'product-card--featured' : ''}">
        <div class="product-card__media">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="product-card__badge">${p.badge}</span>
          <span class="product-card__finish">
            <span class="swatch ${swatchClass}"></span>
            ${currentFinish}
          </span>
        </div>

        <div class="product-card__body">
          <div>
            <div class="product-card__years">${p.years}</div>
            <h3 class="product-card__title">${p.title}</h3>
            <p class="product-card__desc">${p.desc}</p>

            <div class="product-card__specs">
              <div>
                <span class="product-card__spec-label">Medida / Tipo</span>
                <span class="product-card__spec-val tabular-nums">${p.dims}</span>
              </div>
              <div>
                <span class="product-card__spec-label">Capacidade</span>
                <span class="product-card__spec-val tabular-nums">${p.load}</span>
              </div>
            </div>

            <ul class="product-card__list">
              ${p.highlights.map((h) => `<li>${checkIconSvg}<span>${h}</span></li>`).join('')}
            </ul>
          </div>

          <div class="product-card__footer">
            <button type="button" class="product-card__cta" data-quote-product="${p.id}">
              Orçar ${p.id} (${finishShort})
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-quote-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectProductForQuote(btn.dataset.quoteProduct);
    });
  });
}

function updateWhatsAppQuote() {
  const veiculo = document.getElementById('q-veiculo').value;
  const modelo = document.getElementById('q-modelo').value;
  const corEl = document.querySelector('input[name="q-cor"]:checked');
  const cor = corEl ? corEl.value : 'Preto Epóxi';
  const escada = document.getElementById('q-escada').checked;
  const entrega = document.getElementById('q-entrega').value;
  const cep = document.getElementById('q-cep').value.trim();

  const parts = [
    'Olá, equipe Robusty! Gostaria de um orçamento pelo site:',
    `• Veículo: ${veiculo}`,
    `• Modelo: ${modelo}`,
    `• Acabamento: ${cor}`,
    escada && modelo !== 'Escada Removível'
      ? '• Acessório: Incluir Escada Removível'
      : null,
    `• Entrega/Instalação: ${entrega}`,
    cep ? `• Contato/CEP: ${cep}` : null
  ].filter(Boolean);

  const message = parts.join('\n');
  document.getElementById('whatsapp-preview').textContent = message;
  document.getElementById('whatsapp-cta').href =
    `https://wa.me/5511966200052?text=${encodeURIComponent(message)}`;
}

function selectProductForQuote(id) {
  const veiculoSel = document.getElementById('q-veiculo');
  const modeloSel = document.getElementById('q-modelo');

  if (id === 'Outros Utilitários') {
    veiculoSel.value = 'Fiat Fiorino';
    modeloSel.value = 'MX 100';
  } else {
    veiculoSel.value = 'Kombi (1997 a 2014)';
    modeloSel.value = id;
  }

  const targetRadio = document.querySelector(
    `input[name="q-cor"][value="${currentFinish}"]`
  );
  if (targetRadio) targetRadio.checked = true;

  updateWhatsAppQuote();
  document.getElementById('orcamento').scrollIntoView({ behavior: 'smooth' });
}

function selectPreset(modelo, cor, comEscada) {
  document.getElementById('q-veiculo').value = 'Kombi (1997 a 2014)';
  document.getElementById('q-modelo').value = modelo;
  const targetRadio = document.querySelector(
    `input[name="q-cor"][value="${cor}"]`
  );
  if (targetRadio) targetRadio.checked = true;
  document.getElementById('q-escada').checked = Boolean(comEscada);
  updateWhatsAppQuote();
  document.getElementById('orcamento').scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
  // Finish switcher
  document.querySelectorAll('.finish-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFinish = btn.dataset.finish;
      document.querySelectorAll('.finish-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.finish === currentFinish);
      });
      const targetRadio = document.querySelector(
        `input[name="q-cor"][value="${currentFinish}"]`
      );
      if (targetRadio) targetRadio.checked = true;
      renderProducts();
      updateWhatsAppQuote();
    });
  });

  // Category filter buttons
  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCat = btn.dataset.cat;
      document.querySelectorAll('.cat-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.cat === currentCat);
      });
      renderProducts();
    });
  });

  // Preset story CTA buttons
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [modelo, cor, escada] = btn.dataset.preset.split('|');
      selectPreset(modelo, cor, escada === 'true');
    });
  });

  // Quote form listeners
  ['q-veiculo', 'q-modelo', 'q-entrega', 'q-escada', 'q-cep'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', updateWhatsAppQuote);
    el.addEventListener('input', updateWhatsAppQuote);
  });
  document
    .querySelectorAll('input[name="q-cor"]')
    .forEach((r) => r.addEventListener('change', updateWhatsAppQuote));

  // Copy WhatsApp message
  const copyBtn = document.getElementById('copy-msg-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const text = document.getElementById('whatsapp-preview').textContent;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          copyBtn.textContent = 'Copiado!';
          setTimeout(() => {
            copyBtn.textContent = 'Copiar texto';
          }, 1800);
        });
      }
    });
  }

  // Mobile nav drawer
  const menuBtn = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  renderProducts();
  updateWhatsAppQuote();
});
