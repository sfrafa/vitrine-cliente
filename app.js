// ============================================================
//  APP.JS — Lógica da vitrine
//  NÃO edite este arquivo. Para personalizar, use config.js
// ============================================================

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

function getCategoryLabel(key) {
  var cat = CONFIG.categories.find(function(c) { return c.key === key; });
  return cat ? cat.label.replace(/^⭐\s*/, "") : key;
}

// ============================================================
// APLICA TEXTOS DO CONFIG NA PÁGINA
// ============================================================
function applyConfig() {
  // Header / rodapé
  document.querySelectorAll(".brand-name").forEach(function(el) { el.textContent = CONFIG.storeName; });
  document.querySelectorAll(".brand-avatar").forEach(function(el) { el.textContent = CONFIG.storeInitials; });
  document.querySelector(".footer-brand span").textContent = CONFIG.storeName + " Vendas";
  document.querySelector(".footer-copy").textContent = "© " + new Date().getFullYear() + " " + CONFIG.storeName + " · Todos os direitos reservados";

  // Hero
  document.querySelector(".hero-eyebrow").textContent = CONFIG.heroEyebrow;
  document.querySelector(".hero-sub").textContent = CONFIG.storeTagline;

  var titleEl = document.querySelector(".hero-title");
  var parts = CONFIG.heroTitle.split(CONFIG.heroHighlight);
  if (parts.length === 2) {
    titleEl.innerHTML = parts[0] + "<em>" + CONFIG.heroHighlight + "</em>" + parts[1];
  } else {
    titleEl.textContent = CONFIG.heroTitle;
  }

  // WhatsApp links
  var link = buildWhatsAppLink(CONFIG.defaultMessage);
  document.getElementById("headerWhatsapp").href = link;
  document.getElementById("footerWhatsapp").href = link;
}

// ============================================================
// FILTROS DINÂMICOS
// ============================================================
function buildFilters() {
  var container = document.getElementById("filters");
  var html = '<button class="filter-btn active" data-filter="todos">Todos</button>';
  CONFIG.categories.forEach(function(cat) {
    html += '<button class="filter-btn" data-filter="' + cat.key + '">' + cat.label + '</button>';
  });
  container.innerHTML = html;

  container.addEventListener("click", function(e) {
    var btn = e.target.closest(".filter-btn");
    if (!btn) return;
    container.querySelectorAll(".filter-btn").forEach(function(b) { b.classList.remove("active"); });
    btn.classList.add("active");
    renderCards(btn.dataset.filter);
  });
}

// ============================================================
// RENDERIZAÇÃO DOS CARDS
// ============================================================
function renderCards(filter) {
  var grid = document.getElementById("productsGrid");
  var empty = document.getElementById("emptyState");

  var filtered = filter === "todos"
    ? CONFIG.products
    : filter === "destaque"
    ? CONFIG.products.filter(function(p) { return p.destaque; })
    : CONFIG.products.filter(function(p) { return p.category === filter; });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered.map(function(p, i) {
    var label = getCategoryLabel(p.category);
    return '<article class="card" data-id="' + p.id + '" style="animation-delay:' + (i * 60) + 'ms" role="button" tabindex="0" aria-label="Ver detalhes de ' + p.name + '">' +
      '<div class="card-image-wrap">' +
        '<img class="card-image" src="' + p.image + '" alt="' + p.name + '" loading="lazy" />' +
        (p.badge ? '<span class="card-badge ' + (p.badgeClass || '') + '">' + p.badge + '</span>' : '') +
      '</div>' +
      '<div class="card-body">' +
        '<p class="card-category">' + label + '</p>' +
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
  var p = CONFIG.products.find(function(x) { return x.id === id; });
  if (!p) return;

  var label = getCategoryLabel(p.category);
  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalImage").alt = p.name;
  document.getElementById("modalCategory").textContent = label;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDesc").textContent = p.description || "";
  document.getElementById("modalPrice").textContent = formatPrice(p.price);
  document.getElementById("modalOldPrice").textContent = p.oldPrice ? formatPrice(p.oldPrice) : "";

  var badgeEl = document.getElementById("modalBadge");
  if (p.badge) { badgeEl.textContent = p.badge; badgeEl.hidden = false; }
  else { badgeEl.hidden = true; }

  document.getElementById("modalCta").href = buildWhatsAppLink(buildProductMessage(p));

  document.getElementById("modalOverlay").hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(function() { document.getElementById("modalClose").focus(); }, 100);
}

function closeModal() {
  document.getElementById("modalOverlay").hidden = true;
  document.body.style.overflow = "";
}

// ============================================================
// PWA — BANNER DE INSTALAÇÃO
// ============================================================
var deferredInstallPrompt = null;

function isIOS() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
}

function isInStandaloneMode() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function dismissInstallBanner() {
  var banner = document.getElementById("installBanner");
  if (banner) banner.hidden = true;
  try { localStorage.setItem("installBannerDismissed", "1"); } catch(e) {}
}

function showInstallBanner() {
  try { if (localStorage.getItem("installBannerDismissed")) return; } catch(e) {}
  if (isInStandaloneMode()) return;

  var banner = document.getElementById("installBanner");
  if (!banner) return;
  banner.hidden = false;

  document.getElementById("installDismiss").addEventListener("click", dismissInstallBanner);

  if (isIOS()) {
    document.getElementById("installBtn").addEventListener("click", function() {
      document.getElementById("iosGuide").hidden = false;
      document.getElementById("installBtn").hidden = true;
    });
    document.getElementById("iosGuideClose").addEventListener("click", function() {
      document.getElementById("iosGuide").hidden = true;
      dismissInstallBanner();
    });
  } else {
    document.getElementById("installBtn").addEventListener("click", function() {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.then(function() {
          deferredInstallPrompt = null;
          dismissInstallBanner();
        });
      }
    });
  }
}

window.addEventListener("beforeinstallprompt", function(e) {
  e.preventDefault();
  deferredInstallPrompt = e;
  setTimeout(showInstallBanner, 3000);
});

if (isIOS() && !isInStandaloneMode()) {
  window.addEventListener("DOMContentLoaded", function() {
    setTimeout(showInstallBanner, 3000);
  });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", function() {
  applyConfig();
  buildFilters();
  renderCards("todos");

  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", function(e) {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener("keydown", function(e) { if (e.key === "Escape") closeModal(); });
});
