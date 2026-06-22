// ============================================================
// CONFIGURAÇÃO — edite aqui para personalizar por cliente
// ============================================================
const CONFIG = {
  whatsappNumber: "5513991029242", // DDI+DDD+número, só dígitos
  sellerName: "Rafael",
  defaultMessage: "Olá, Rafael! Vi sua vitrine online e gostaria de saber mais sobre seus produtos. 😊",
};

// ============================================================
// PRODUTOS — adicione, edite ou remova produtos aqui
// ============================================================
const PRODUCTS = [
  {
    id: 1,
    name: "Fone Bluetooth Pro Max",
    category: "eletronicos",
    categoryLabel: "Eletrônicos",
    price: 189.90,
    oldPrice: 249.90,
    badge: "Oferta",
    badgeClass: "off",
    description: "Fone de ouvido sem fio com cancelamento de ruído ativo, bateria de 30 horas e conexão estável. Ideal para trabalho e viagens.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    destaque: true,
  },
  {
    id: 2,
    name: "Smartwatch Fit Series 5",
    category: "eletronicos",
    categoryLabel: "Eletrônicos",
    price: 299.00,
    oldPrice: null,
    badge: "Novo",
    badgeClass: "novo",
    description: "Relógio inteligente com monitor cardíaco, GPS integrado, resistente à água e 7 dias de bateria. Compatível com Android e iOS.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    destaque: true,
  },
  {
    id: 3,
    name: "Luminária de Mesa LED",
    category: "casa",
    categoryLabel: "Casa",
    price: 89.90,
    oldPrice: 120.00,
    badge: "Oferta",
    badgeClass: "off",
    description: "Luminária com ajuste de intensidade e temperatura de cor. Design minimalista, perfeita para home office ou quarto.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    destaque: false,
  },
  {
    id: 4,
    name: "Tênis Runner Ultra Boost",
    category: "moda",
    categoryLabel: "Moda",
    price: 249.00,
    oldPrice: null,
    badge: "Novo",
    badgeClass: "novo",
    description: "Tênis leve com amortecimento avançado e solado antiderrapante. Disponível nos tamanhos 36 ao 44.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    destaque: true,
  },
  {
    id: 5,
    name: "Caixa de Som Portátil 360°",
    category: "eletronicos",
    categoryLabel: "Eletrônicos",
    price: 159.00,
    oldPrice: 199.00,
    badge: "Oferta",
    badgeClass: "off",
    description: "Som 360° com baixo potente, Bluetooth 5.0, resistente à água IPX7 e bateria de 24 horas. Ideal para praia e piscina.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    destaque: true,
  },
  {
    id: 6,
    name: "Jogo de Almofadas Veludo",
    category: "casa",
    categoryLabel: "Casa",
    price: 79.90,
    oldPrice: null,
    badge: null,
    badgeClass: null,
    description: "Kit com 4 almofadas em veludo premium. Disponível em 5 cores. Conforto e estilo para qualquer ambiente.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    destaque: false,
  },
  {
    id: 7,
    name: "Mochila Urbana Slim",
    category: "moda",
    categoryLabel: "Moda",
    price: 129.90,
    oldPrice: 160.00,
    badge: "Oferta",
    badgeClass: "off",
    description: "Mochila impermeável com compartimento para notebook até 15,6\", porta USB embutida e design discreto. Preto e cinza.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    destaque: false,
  },
  {
    id: 8,
    name: "Carregador Turbo 65W GaN",
    category: "eletronicos",
    categoryLabel: "Eletrônicos",
    price: 69.90,
    oldPrice: null,
    badge: "Novo",
    badgeClass: "novo",
    description: "Carregador universal 65W com tecnologia GaN. Carrega notebook, celular e tablet ao mesmo tempo. Compacto para viagens.",
    image: "https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=600&q=80",
    destaque: false,
  },
];

// ============================================================
// UTILITÁRIOS
// ============================================================
function formatPrice(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function buildWhatsAppLink(message) {
  return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message);
}

function buildProductMessage(product) {
  return "Olá, " + CONFIG.sellerName + "! Vi sua vitrine e tenho interesse no produto *" + product.name + "* — " + formatPrice(product.price) + ". Poderia me dar mais informações? 😊";
}

// ============================================================
// RENDERIZAÇÃO
// ============================================================
function renderCards(filter) {
  const grid = document.getElementById("productsGrid");
  const empty = document.getElementById("emptyState");

  const filtered = filter === "todos"
    ? PRODUCTS
    : filter === "destaque"
    ? PRODUCTS.filter(function(p) { return p.destaque; })
    : PRODUCTS.filter(function(p) { return p.category === filter; });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered.map(function(p, i) {
    return '<article class="card" data-id="' + p.id + '" style="animation-delay:' + (i * 60) + 'ms" role="button" tabindex="0" aria-label="Ver detalhes de ' + p.name + '">' +
      '<div class="card-image-wrap">' +
        '<img class="card-image" src="' + p.image + '" alt="' + p.name + '" loading="lazy" />' +
        (p.badge ? '<span class="card-badge ' + (p.badgeClass || '') + '">' + p.badge + '</span>' : '') +
      '</div>' +
      '<div class="card-body">' +
        '<p class="card-category">' + p.categoryLabel + '</p>' +
        '<h2 class="card-name">' + p.name + '</h2>' +
        '<div class="card-price-row">' +
          '<span class="card-price">' + formatPrice(p.price) + '</span>' +
          (p.oldPrice ? '<span class="card-old-price">' + formatPrice(p.oldPrice) + '</span>' : '') +
        '</div>' +
      '</div>' +
    '</article>';
  }).join("");

  grid.querySelectorAll(".card").forEach(function(card) {
    var open = function() { openModal(parseInt(card.dataset.id)); };
    card.addEventListener("click", open);
    card.addEventListener("keydown", function(e) { if (e.key === "Enter" || e.key === " ") open(); });
  });
}

// ============================================================
// MODAL
// ============================================================
function openModal(id) {
  var p = PRODUCTS.find(function(x) { return x.id === id; });
  if (!p) return;

  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalImage").alt = p.name;
  document.getElementById("modalCategory").textContent = p.categoryLabel;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDesc").textContent = p.description;
  document.getElementById("modalPrice").textContent = formatPrice(p.price);
  document.getElementById("modalOldPrice").textContent = p.oldPrice ? formatPrice(p.oldPrice) : "";

  var badgeEl = document.getElementById("modalBadge");
  if (p.badge) { badgeEl.textContent = p.badge; badgeEl.hidden = false; }
  else { badgeEl.hidden = true; }

  document.getElementById("modalCta").href = buildWhatsAppLink(buildProductMessage(p));

  var overlay = document.getElementById("modalOverlay");
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(function() { document.getElementById("modalClose").focus(); }, 100);
}

function closeModal() {
  document.getElementById("modalOverlay").hidden = true;
  document.body.style.overflow = "";
}

// ============================================================
// LINKS DE WHATSAPP GLOBAIS
// ============================================================
function setWhatsAppLinks() {
  var link = buildWhatsAppLink(CONFIG.defaultMessage);
  document.getElementById("headerWhatsapp").href = link;
  document.getElementById("footerWhatsapp").href = link;
}

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", function() {
  setWhatsAppLinks();
  renderCards("todos");

  document.getElementById("filters").addEventListener("click", function(e) {
    var btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach(function(b) { b.classList.remove("active"); });
    btn.classList.add("active");
    renderCards(btn.dataset.filter);
  });

  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", function(e) {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener("keydown", function(e) { if (e.key === "Escape") closeModal(); });
});
