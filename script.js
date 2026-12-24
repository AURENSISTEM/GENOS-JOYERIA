let pieces = [];
const categoryLabels = {
  anillos: "Anillos",
  pulseras: "Pulseras",
  infantil: "Infantil",
  parejas: "Parejas"
};

let contactChannels = {
  whatsapp: ["+57 315 504 4506", "+57 317 637 4669"],
  email: "genosjoyeria@gmail.com",
  instagram: "https://www.instagram.com/genosjoyeria/"
};

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#catalog-search");
const resultsLabel = document.querySelector("#results-label");
const emptyState = document.querySelector("#empty-state");
const productDialog = document.querySelector("#product-dialog");
const dialogContent = document.querySelector("#dialog-content");
const cartDialog = document.querySelector("#cart-dialog");
const cartContent = document.querySelector("#cart-content");
const cartButton = document.querySelector("#cart-open");
const careDialog = document.querySelector("#care-dialog");
const toast = document.querySelector("#toast");
const contactLinks = document.querySelector("#contact-links");
const quickWhatsAppToggle = document.querySelector("#quick-wa-toggle");
const quickWhatsAppOptions = document.querySelector("#quick-wa-options");
const quickWhatsAppList = document.querySelector("#quick-wa-list");
const quickEmailLink = document.querySelector("#quick-email-link");
const quickInstagramLink = document.querySelector("#quick-instagram-link");
const quickContact = document.querySelector("#quick-contact");
const quickContactMobileToggle = document.querySelector("#quick-contact-mobile-toggle");
const quickContactItems = document.querySelector("#quick-contact-items");
const favoriteKey = "genos-catalog-favorites-v1";
const cartKey = "genos-consultation-cart-v1";
let favorites = readFavorites();
let cart = readCart();
let activeFilter = "all";
let toastTimer;

function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(favoriteKey) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter(id => typeof id === "string") : []);
  }
  catch { return new Set(); }
}
function saveFavorites() {
  try { localStorage.setItem(favoriteKey, JSON.stringify([...favorites])); } catch { /* storage may be unavailable in local preview */ }
}
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey) || "[]");
    return Array.isArray(saved) ? saved.filter(item => item && typeof item.id === "string" && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch { return []; }
}
function saveCart() {
  try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch { /* storage may be unavailable in local preview */ }
}
function beadMarkup(piece) {
  const beads = [];
  const count = Math.max(12, Math.min(60, Number(piece.beadCount) || 24));
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const x = 250 + 156 * Math.cos(angle);
    const y = 309 + 95 * Math.sin(angle);
    const frontIndex = Math.floor(count / 2);
    const isAccent = piece.accentStyle === "front"
      ? Math.abs(i - frontIndex) <= Math.floor(piece.accent / 2)
      : Math.abs(i - Math.floor(count / 4)) <= Math.floor(piece.accent / 2) || Math.abs(i - frontIndex) <= Math.floor(piece.accent / 2);
    const radius = isAccent ? 11.5 : 7.1;
    beads.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius}" fill="url(#gold-${piece.id})" stroke="#8d7046" stroke-width=".8"/><circle cx="${(x - radius * .28).toFixed(1)}" cy="${(y - radius * .3).toFixed(1)}" r="${(radius * .2).toFixed(1)}" fill="#fff8e7" opacity=".88"/>`);
  }
  return beads.join("");
}
function productArt(piece, large = false) {
  const id = safeSvgId(piece.id);
  const weave = /^#[0-9a-f]{6}$/i.test(piece.cord || "") ? piece.cord : "#777a70";
  return `<svg class="product-art-svg product-art" viewBox="0 0 500 570" role="img" aria-label="Ilustración de referencia para ${escapeHTML(piece.name)}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="bg-${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#efeee8"/><stop offset="1" stop-color="#d8d8d0"/></linearGradient><linearGradient id="gold-${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f0d994"/><stop offset=".34" stop-color="#b99855"/><stop offset=".66" stop-color="#806539"/><stop offset="1" stop-color="#d8bb77"/></linearGradient><linearGradient id="ped-${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f7f6f1"/><stop offset="1" stop-color="#d4d3ca"/></linearGradient><filter id="shadow-${id}" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="10"/></filter></defs>
    <rect width="500" height="570" fill="url(#bg-${id})"/><path d="M45 148h410M45 160h410" stroke="#686c5d" stroke-opacity=".13"/><path d="M40 505c79-43 177-60 255-33 62 21 118 16 178-10v108H40Z" fill="#cecec5" opacity=".46"/><ellipse cx="250" cy="423" rx="170" ry="27" fill="#343632" opacity=".14" filter="url(#shadow-${id})"/>
    <path d="M103 411c7-38 30-60 62-60h170c32 0 55 22 62 60l11 57H92Z" fill="url(#ped-${id})"/><ellipse cx="250" cy="411" rx="159" ry="24" fill="#f7f6f1" stroke="#c7c7bd" stroke-width="2"/><path d="M92 468h316v18H92z" fill="#c4c4ba" opacity=".65"/>
    <ellipse cx="250" cy="309" rx="157" ry="97" fill="none" stroke="#343632" stroke-opacity=".16" stroke-width="24" transform="translate(0 5)"/><ellipse cx="250" cy="307" rx="156" ry="96" fill="none" stroke="${weave}" stroke-width="17"/><ellipse cx="250" cy="307" rx="156" ry="96" fill="none" stroke="#f2f0e9" stroke-opacity=".5" stroke-width="2" stroke-dasharray="2 6"/>
    ${beadMarkup(piece)}<path d="M98 295c15-45 40-69 74-79" fill="none" stroke="#fff9ed" stroke-opacity=".46" stroke-width="2"/><text x="250" y="532" text-anchor="middle" fill="#897e6e" font-family="Georgia,serif" font-size="${large ? 12 : 10}" letter-spacing="3">GENOS · PIEZA DE REFERENCIA</text>
  </svg>`;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}
function safeSvgId(value) {
  return String(value || "pieza").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) || "pieza";
}
function productImage(piece) {
  const source = String(piece.image || "").trim();
  if (!source) return "";

  const relativeSource = source.replace(/^\/+/, "");
  const isLocalAsset =
    relativeSource.startsWith("assets/products/") &&
    !relativeSource.split("/").includes("..");

  let safeSource = isLocalAsset ? relativeSource : "";

  if (!safeSource && /^https:\/\//i.test(source)) {
    try {
      const url = new URL(source);
      if (url.protocol === "https:") safeSource = url.href;
    } catch {
      /* ignore invalid URLs */
    }
  }
  if (!safeSource) return "";
  const alt = escapeHTML(
    piece.imageAlt || `Fotografía de ${piece.name}, pieza GENOS`
  );
  return `<img class="product-art product-photo" src="${escapeHTML(safeSource)}" alt="${alt}" loading="lazy" />`;
}
function productVisual(piece, large = false) {
  return productImage(piece) || productArt(piece, large);
}
function normalizeProducts(records) {
  if (!Array.isArray(records)) return [];
  const used = new Set();
  return records.filter(item => item && item.published !== false).map((item, index) => {
    let id = safeSvgId(item.id || `pieza-${index + 1}`).toLowerCase();
    if (used.has(id)) id = `${id}-${index + 1}`;
    used.add(id);
    const category = Object.prototype.hasOwnProperty.call(categoryLabels, item.category) ? item.category : "pulseras";
    return {
      id,
      name: String(item.name || "Pieza GENOS").slice(0, 100),
      code: String(item.code || `G–${String(index + 1).padStart(2, "0")}`).slice(0, 40),
      category,
      categoryLabel: categoryLabels[category],
      differentiator: String(item.differentiator || "Diseño artesanal").slice(0, 180),
      cord: String(item.cord || "#777a70"),
      beadCount: Number(item.beadCount) || 24,
      accent: Number(item.accent) || 3,
      accentStyle: item.accentStyle === "distributed" ? "distributed" : "front",
      description: String(item.description || "").slice(0, 600),
      materials: String(item.materials || "").slice(0, 180),
      measurements: String(item.measurements || "").slice(0, 100),
      price: Number.isFinite(Number(item.price)) && item.price !== "" && item.price !== null && Number(item.price) > 0 ? Number(item.price) : null,
      image: String(item.image || ""),
      imageAlt: String(item.imageAlt || "").slice(0, 180),
      isConcept: item.isConcept === true
    };
  });
}
function formatPrice(price) {
  if (!Number.isFinite(price) || price < 0) return "";
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(price);
}
async function loadProducts() {
  try {
    const response = await fetch("data/products.json", { cache: "no-store" });
    if (!response.ok) throw new Error("El catálogo no está disponible.");
    const data = await response.json();
    pieces = normalizeProducts(data.products);
    favorites = new Set([...favorites].filter(id => pieces.some(piece => piece.id === id)));
    cart = cart.filter(item => pieces.some(piece => piece.id === item.id));
    saveCart();
    saveFavorites();
    render();
  } catch {
    grid.innerHTML = `<div class="catalog-load-error"><strong>No pudimos cargar el catálogo.</strong><br />Abre esta página desde el sitio publicado o desde un servidor local para leer los productos administrados en el CMS.</div>`;
    resultsLabel.textContent = "Catálogo sin cargar";
    grid.hidden = false;
    emptyState.hidden = true;
  }
}
async function loadSiteContent() {
  try {
    const response = await fetch("data/site.json", { cache: "no-store" });
    if (!response.ok) throw new Error("El contenido del sitio no está disponible.");
    return await response.json();
  } catch { return null; }
}

function visiblePieces() {
  const term = searchInput.value.trim().toLocaleLowerCase("es");
  return pieces.filter(piece => {
    const categoryMatch = activeFilter === "all" || (activeFilter === "favorites" ? favorites.has(piece.id) : piece.category === activeFilter);
    const searchMatch = !term || `${piece.name} ${piece.code} ${piece.categoryLabel} ${piece.differentiator} ${piece.description} ${piece.materials} ${piece.measurements}`.toLocaleLowerCase("es").includes(term);
    return categoryMatch && searchMatch;
  });
}
function updateCounts() {
  document.querySelector("#collection-total").textContent = String(pieces.length).padStart(2, "0");
  document.querySelector('[data-count="all"]').textContent = String(pieces.length).padStart(2, "0");
  for (const category of Object.keys(categoryLabels)) {
    const count = document.querySelector(`[data-count="${category}"]`);
    if (count) count.textContent = String(pieces.filter(piece => piece.category === category).length).padStart(2, "0");
  }
  document.querySelector('[data-count="favorites"]').textContent = String(favorites.size).padStart(2, "0");
  const concepts = pieces.filter(piece => piece.isConcept).length;
  const state = document.querySelector("#catalog-state");
  const note = document.querySelector("#catalog-footnote-text");
  if (state) state.textContent = pieces.length === 0 ? "Colección en preparación" : concepts === pieces.length ? "Diseños conceptuales · disponibilidad por confirmar" : concepts ? "Piezas y diseños de referencia" : "Piezas de catálogo · consulta disponibilidad";
  if (note) note.textContent = concepts === pieces.length && pieces.length > 0
    ? "Estas piezas son referencias iniciales y no representan inventario disponible. Los materiales, medidas, precios y existencia se confirmarán antes del lanzamiento del catálogo."
    : "Las fichas presentan información de referencia y no incluyen compra en línea. Consulta por nuestros canales para confirmar materiales, medidas y disponibilidad.";
}
function render() {
  updateCounts();
  renderCart();
  const shown = visiblePieces();
  if (pieces.length === 0) {
    grid.replaceChildren();
    grid.hidden = true;
    resultsLabel.textContent = "Primera colección en preparación";
    emptyState.innerHTML = `<span class="empty-flower">◇</span><h3>La colección GENOS llega en febrero</h3><p>Estamos preparando las primeras piezas. Muy pronto podrás descubrirlas aquí.</p>`;
    emptyState.hidden = false;
    return;
  }
  grid.innerHTML = shown.map((piece, index) => `<article class="product-card" style="animation-delay:${index * 55}ms">
      <div class="product-media"><button class="product-image-button" data-open-piece="${escapeHTML(piece.id)}" aria-label="Ver detalles de ${escapeHTML(piece.name)}">${productVisual(piece)}<span class="product-category">${escapeHTML(piece.categoryLabel)}</span></button><button class="favorite-button ${favorites.has(piece.id) ? "is-saved" : ""}" data-favorite="${escapeHTML(piece.id)}" aria-label="${favorites.has(piece.id) ? "Quitar de" : "Agregar a"} guardadas" aria-pressed="${favorites.has(piece.id)}">${favorites.has(piece.id) ? "★" : "☆"}</button></div>
      <div class="product-info"><div class="product-info-top"><h3>${escapeHTML(piece.name)}</h3><span class="product-code">${escapeHTML(piece.code)}</span></div>${formatPrice(piece.price) ? `<p class="product-price">${escapeHTML(formatPrice(piece.price))}</p>` : `<p class="product-price">Precio por confirmar</p>`}<p>${escapeHTML(piece.description)}</p><div class="product-actions"><button class="product-open" data-open-piece="${escapeHTML(piece.id)}">Ver detalles <span aria-hidden="true">↗</span></button><button class="product-add" data-cart-add="${escapeHTML(piece.id)}">Agregar al carrito <span aria-hidden="true">＋</span></button></div></div>
    </article>`).join("");
  resultsLabel.textContent = `${shown.length} ${shown.length === 1 ? "pieza" : "piezas"} en el catálogo`;
  emptyState.hidden = shown.length !== 0;
  grid.hidden = shown.length === 0;
}
function cartCount() { return cart.reduce((total, item) => total + item.quantity, 0); }
function cartTotals() {
  const rows = cart.map(item => ({ item, piece: pieces.find(piece => piece.id === item.id) })).filter(row => row.piece);
  const hasUnknownPrice = rows.some(row => row.piece.price === null);
  const subtotal = rows.reduce((total, row) => total + (row.piece.price || 0) * row.item.quantity, 0);
  return { rows, hasUnknownPrice, subtotal };
}
function renderCart() {
  if (!cartButton || !cartContent) return;
  const { rows, hasUnknownPrice, subtotal } = cartTotals();
  const count = cartCount();
  cartButton.hidden = pieces.length === 0;
  cartButton.querySelector("[data-cart-count]").textContent = String(count);
  cartButton.setAttribute("aria-label", `Carrito de consulta, ${count} ${count === 1 ? "pieza" : "piezas"}`);
  if (!rows.length) {
    cartContent.innerHTML = `<div class="cart-empty"><span aria-hidden="true">◇</span><h3>Tu carrito está vacío</h3><p>Agrega las piezas que quieres consultar y te ayudamos por WhatsApp.</p><button class="button button-outline" type="button" data-cart-close>Seguir explorando</button></div>`;
    return;
  }
  cartContent.innerHTML = `<div class="cart-lines">${rows.map(({ item, piece }) => `<article class="cart-line"><div class="cart-line-info"><h3>${escapeHTML(piece.name)}</h3><p>Ref. ${escapeHTML(piece.code)} · ${piece.price === null ? "Precio por confirmar" : escapeHTML(formatPrice(piece.price))}</p></div><div class="cart-quantity" aria-label="Cantidad de ${escapeHTML(piece.name)}"><button type="button" data-cart-action="decrease" data-cart-id="${escapeHTML(piece.id)}" aria-label="Disminuir cantidad de ${escapeHTML(piece.name)}">−</button><span>${item.quantity}</span><button type="button" data-cart-action="increase" data-cart-id="${escapeHTML(piece.id)}" aria-label="Aumentar cantidad de ${escapeHTML(piece.name)}">+</button></div><button class="cart-remove" type="button" data-cart-action="remove" data-cart-id="${escapeHTML(piece.id)}">Quitar</button></article>`).join("")}</div><div class="cart-total"><span>${hasUnknownPrice ? "Subtotal de precios publicados" : "Subtotal"}</span><strong>${escapeHTML(formatPrice(subtotal))}${hasUnknownPrice ? "*" : ""}</strong></div>${hasUnknownPrice ? `<p class="cart-note">*Confirmaremos los precios pendientes y la disponibilidad por WhatsApp.</p>` : ""}<div class="cart-whatsapp">${(Array.isArray(contactChannels.whatsapp) ? contactChannels.whatsapp : [contactChannels.whatsapp]).filter(phone => getWhatsAppHref(phone)).map((phone, index) => `<a class="button button-dark" target="_blank" rel="noopener noreferrer" href="${cartWhatsAppHref(phone)}">Consultar por WhatsApp · Línea ${index + 1}</a>`).join("")}</div>`;
}
function cartWhatsAppHref(phone) {
  const { rows, hasUnknownPrice, subtotal } = cartTotals();
  const items = rows.map(({ item, piece }) => `- ${piece.name} (${piece.code}) x${item.quantity} — ${piece.price === null ? "precio por confirmar" : formatPrice(piece.price * item.quantity)}`).join("\n");
  const total = hasUnknownPrice ? `Subtotal de precios publicados: ${formatPrice(subtotal)}. Hay precios por confirmar.` : `Subtotal: ${formatPrice(subtotal)}.`;
  const message = `Hola GENOS, quisiera consultar por estas piezas:\n\n${items}\n\n${total}\nPor favor confirmen disponibilidad, talla y opciones de entrega.`;
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
function addToCart(id) {
  if (!pieces.some(piece => piece.id === id)) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  saveCart(); renderCart(); showToast("Pieza agregada al carrito de consulta.");
}
function updateCart(id, action) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  if (action === "increase") item.quantity += 1;
  if (action === "decrease") item.quantity -= 1;
  if (action === "remove" || item.quantity < 1) cart = cart.filter(entry => entry.id !== id);
  saveCart(); renderCart();
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}
function getWhatsAppHref(phone) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return "";
  const message = encodeURIComponent("Hola, vi el catálogo de GENOS y quisiera consultar por una pieza.");
  return `https://wa.me/${digits}?text=${message}`;
}
function getInstagramHref(profile) {
  const value = profile.trim();
  if (!value) return "";
  if (/^https:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      if (url.hostname !== "instagram.com" && !url.hostname.endsWith(".instagram.com")) return "";
      const handle = url.pathname.split("/").filter(Boolean)[0];
      return handle ? `https://www.instagram.com/${handle}/` : "";
    } catch { return ""; }
  }
  const handle = value.replace(/^@/, "");
  if (!/^[A-Za-z0-9._]{1,30}$/.test(handle)) return "";
  return `https://www.instagram.com/${handle}/`;
}
function getInstagramLabel(profile) {
  const value = profile.trim();
  if (!value) return "";
  if (/^https:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      return url.pathname.split("/").filter(Boolean)[0] ? `@${url.pathname.split("/").filter(Boolean)[0]}` : value;
    } catch { return value; }
  }
  return value.startsWith("@") ? value : `@${value}`;
}
function renderContactLinks() {
  const email = contactChannels.email.trim();
  const whatsappPhones = Array.isArray(contactChannels.whatsapp) ? contactChannels.whatsapp.filter(phone => getWhatsAppHref(phone)) : [contactChannels.whatsapp].filter(phone => getWhatsAppHref(phone));
  const entries = [
    { name: "WhatsApp", mark: "W", value: whatsappPhones.length ? "Elige la línea que prefieras" : "Enlace pendiente", href: getWhatsAppHref(whatsappPhones[0] || ""), phones: whatsappPhones, action: "Abrir WhatsApp" },
    { name: "Correo", mark: "@", value: email || "Correo pendiente", href: email ? `mailto:${email}?subject=${encodeURIComponent("Consulta sobre GENOS")}&body=${encodeURIComponent("Hola GENOS, quisiera consultar sobre una pieza del catálogo.")}` : "", action: "Enviar correo" },
    { name: "Instagram", mark: "ig", value: getInstagramLabel(contactChannels.instagram) || "Enlace pendiente", href: getInstagramHref(contactChannels.instagram), action: "Ver perfil" }
  ];
  contactLinks.replaceChildren(...entries.map(entry => {
    const isWhatsApp = entry.name === "WhatsApp";
    const active = Boolean(entry.href || entry.phones?.length);
    const link = document.createElement(isWhatsApp ? "div" : entry.href ? "a" : "div");
    link.className = `contact-link${active ? "" : " is-pending"}`;
    if (entry.href && !isWhatsApp) {
      link.href = entry.href;
      link.setAttribute("aria-label", `${entry.action}: ${entry.name}`);
      if (entry.name !== "Correo") { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    } else if (!active) {
      link.setAttribute("aria-disabled", "true");
    }
    const head = document.createElement("div"); head.className = "contact-link-head";
    const icon = document.createElement("span"); icon.className = "channel-icon"; icon.textContent = entry.mark;
    const state = document.createElement("span"); state.className = "channel-state"; state.textContent = active ? "Canal activo" : "Por configurar";
    head.append(icon, state);
    const title = document.createElement("strong"); title.className = "channel-name"; title.textContent = entry.name;
    const value = document.createElement("span"); value.className = "channel-value"; value.textContent = entry.value;
    link.append(head, title, value);
    if (isWhatsApp && entry.phones?.length) {
      const actions = document.createElement("div"); actions.className = "channel-actions";
      entry.phones.forEach((phone, index) => {
        const action = document.createElement("a"); action.className = "channel-action-link"; action.href = getWhatsAppHref(phone); action.target = "_blank"; action.rel = "noopener noreferrer";
        const displayPhone = phone.replace(/^\+57\s*/, "");
        action.textContent = `Línea ${index + 1} · ${displayPhone}`;
        action.setAttribute("aria-label", `Abrir WhatsApp en la línea ${index + 1}, ${displayPhone}`);
        actions.append(action);
      });
      link.append(actions);
    } else {
      const action = document.createElement("span"); action.className = "channel-action"; action.textContent = entry.href ? entry.action : "Enlace pendiente";
      link.append(action);
    }
    return link;
  }));
}
function displayWhatsAppPhone(phone) {
  return phone.replace(/^\+57\s*/, "");
}
function renderQuickContacts() {
  const phones = Array.isArray(contactChannels.whatsapp) ? contactChannels.whatsapp : [contactChannels.whatsapp];
  const validPhones = phones.filter(phone => getWhatsAppHref(phone));
  quickWhatsAppList.replaceChildren(...validPhones.map((phone, index) => {
    const link = document.createElement("a");
    const displayPhone = displayWhatsAppPhone(phone);
    link.className = "quick-wa-link";
    link.href = getWhatsAppHref(phone);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `Línea ${index + 1} · ${displayPhone}`;
    link.setAttribute("aria-label", `Escribir por WhatsApp a la línea ${index + 1}, ${displayPhone}`);
    return link;
  }));
  quickWhatsAppToggle.disabled = validPhones.length === 0;
  if (!validPhones.length) quickWhatsAppToggle.setAttribute("aria-label", "WhatsApp pendiente de configuración");
  const email = contactChannels.email.trim();
  quickEmailLink.href = email ? `mailto:${email}?subject=${encodeURIComponent("Consulta sobre GENOS")}` : "#contacto";
  const instagramHref = getInstagramHref(contactChannels.instagram);
  if (instagramHref) quickInstagramLink.href = instagramHref;
  else { quickInstagramLink.href = "#contacto"; quickInstagramLink.setAttribute("aria-disabled", "true"); }
}
function safeCmsImage(value, folder) {
  const source = String(value || "").trim();
  if (!source) return "";
  if (/^https:\/\//i.test(source)) {
    try { const url = new URL(source); return url.protocol === "https:" ? url.href : ""; } catch { return ""; }
  }
  const relative = source.replace(/^\/+/, "");
  return relative.startsWith(`${folder}/`) && !relative.split("/").includes("..") ? relative : "";
}
function safeSiteLink(value, fallback) {
  const link = String(value || "").trim();
  return link.startsWith("#") || (link.startsWith("/") && !link.startsWith("//")) || /^https:\/\//i.test(link) ? link : fallback;
}
function safeSiteImage(value) {
  const source = String(value || "").trim();
  if (/^https:\/\//i.test(source)) {
    try { const url = new URL(source); return url.protocol === "https:" ? url.href : ""; } catch { return ""; }
  }
  const relative = source.replace(/^\/+/, "");
  return relative.startsWith("assets/") && !relative.split("/").includes("..") ? relative : "";
}
function setCopy(selector, value) {
  const element = document.querySelector(selector);
  if (element && typeof value === "string") element.textContent = value;
}
function setHeading(selector, title, accent) {
  const element = document.querySelector(selector);
  if (element && typeof title === "string" && typeof accent === "string") element.innerHTML = `${escapeHTML(title)}<br /><em>${escapeHTML(accent)}</em>`;
}
function setEyebrow(selector, value) {
  const element = document.querySelector(selector);
  if (element && typeof value === "string") element.innerHTML = `<span class="eyebrow-line"></span>${escapeHTML(value)}`;
}
function applySiteContent(site) {
  const content = site?.content;
  if (!content) return;
  setCopy("#announcement-first", content.announcementFirst);
  setCopy("#announcement-second", content.announcementSecond);

  const hero = content.hero || {};
  setEyebrow("#hero-kicker", hero.kicker);
  setHeading("#hero-title", hero.title, hero.accent);
  setCopy(".hero-description", hero.description);
  const heroPrimary = document.querySelector(".hero-actions .button");
  const heroSecondary = document.querySelector(".hero-actions .text-link");
  if (heroPrimary) { heroPrimary.textContent = hero.primaryLabel || "Ver catálogo"; heroPrimary.href = safeSiteLink(hero.primaryLink, "#catalogo"); }
  if (heroSecondary) { heroSecondary.textContent = hero.secondaryLabel || "Materiales y oficio"; heroSecondary.href = safeSiteLink(hero.secondaryLink, "#oficio"); }

  const catalog = content.catalog || {};
  const catalogKicker = document.querySelector("#catalog-eyebrow");
  if (catalogKicker && typeof catalog.kicker === "string") catalogKicker.innerHTML = `<span class="eyebrow-line"></span>${escapeHTML(catalog.kicker)} · <span id="collection-total">${String(pieces.length).padStart(2, "0")}</span> diseños`;
  setHeading("#catalog-title", catalog.title, catalog.accent);
  setCopy(".section-intro", catalog.description);

  const craft = content.craft || {};
  setEyebrow("#craft-kicker", craft.kicker);
  setHeading("#craft-title", craft.title, craft.accent);
  setCopy("#craft-paragraph-one", craft.paragraphOne);
  setCopy("#craft-paragraph-two", craft.paragraphTwo);
  setCopy("#craft-link", craft.linkLabel);
  const craftImage = document.querySelector(".craft-image img");
  const imagePath = safeSiteImage(craft.image);
  if (craftImage && imagePath) { craftImage.src = imagePath; craftImage.alt = String(craft.imageAlt || "Joyería artesanal GENOS").slice(0, 180); }
  setCopy(".craft-image-label", craft.imageLabel);

  const designs = content.designs || {};
  setEyebrow("#designs-kicker", designs.kicker);
  setHeading("#designs-title", designs.title, designs.accent);
  if (Array.isArray(designs.cards)) designs.cards.slice(0, 3).forEach((card, index) => {
    setCopy(`#design-title-${index + 1}`, String(card.title || ""));
    setCopy(`#design-text-${index + 1}`, String(card.text || ""));
  });

  const care = content.care || {};
  setCopy("#care-kicker", care.kicker);
  setHeading("#care-heading", care.title, care.accent);
  setCopy("#care-copy", care.text);
  setCopy("#care-open", care.buttonLabel);
  setCopy("#care-dialog-kicker", care.dialogKicker);
  setHeading("#care-title", care.dialogTitle, care.dialogAccent);
  setCopy("#care-dialog-note", care.dialogNote);
  const careTips = document.querySelector("#care-tips");
  if (careTips && Array.isArray(care.tips)) careTips.innerHTML = care.tips.slice(0, 6).map((tip, index) => `<div class="care-tip"><span>${String(index + 1).padStart(2, "0")}</span><div><h3>${escapeHTML(tip.title || "")}</h3><p>${escapeHTML(tip.text || "")}</p></div></div>`).join("");

  const contact = content.contact || {};
  setEyebrow("#contact-kicker", contact.kicker);
  setHeading("#contact-title", contact.title, contact.accent);
  setCopy("#contact-copy", contact.text);
  contactChannels = {
    whatsapp: [contact.whatsappLine1, contact.whatsappLine2].map(value => String(value || "").trim()).filter(Boolean),
    email: String(contact.email || "").trim(),
    instagram: String(contact.instagram || "").trim()
  };
  renderContactLinks();
  renderQuickContacts();

  const closing = content.closing || {};
  setCopy("#closing-kicker", closing.kicker);
  setHeading("#closing-title", closing.title, closing.accent);
  const closingLink = document.querySelector("#closing-link");
  if (closingLink) { closingLink.textContent = closing.buttonLabel || "Explorar referencias"; closingLink.href = safeSiteLink(closing.buttonLink, "#catalogo"); }
  const footer = content.footer || {};
  const footerCopy = document.querySelector("#footer-brand-copy");
  if (footerCopy && typeof footer.brandCopyFirst === "string" && typeof footer.brandCopySecond === "string") footerCopy.innerHTML = `${escapeHTML(footer.brandCopyFirst)}<br />${escapeHTML(footer.brandCopySecond)}`;
  setCopy("#footer-note", footer.note);
}
function initHeroCarousel(configuredSlides) {
  const carousel = document.querySelector("#hero-carousel");
  if (carousel && Array.isArray(configuredSlides) && configuredSlides.length) {
    const previous = carousel.querySelector(".carousel-previous");
    const next = carousel.querySelector(".carousel-next");
    const rendered = configuredSlides.slice(0, 12).map((item, index) => {
      const image = safeCmsImage(item?.image, "assets/hero");
      if (!image) return null;
      const mobileImage = safeCmsImage(item?.mobileImage, "assets/hero");
      const picture = document.createElement("picture");
      picture.className = "hero-slide";
      picture.dataset.caption = String(item.caption || "GENOS · tejido manual").slice(0, 100);
      if (mobileImage) {
        const source = document.createElement("source");
        source.media = "(max-width: 700px)";
        source.srcset = mobileImage;
        picture.append(source);
      }
      const img = document.createElement("img");
      img.src = image;
      img.alt = String(item.alt || "Joyería artesanal GENOS").slice(0, 180);
      img.loading = index === 0 ? "eager" : "lazy";
      img.decoding = "async";
      if (index === 0) img.fetchPriority = "high";
      picture.append(img);
      return picture;
    }).filter(Boolean);
    if (rendered.length) {
      rendered[0].classList.add("is-active");
      if (previous && next) carousel.replaceChildren(...rendered, previous, next);
    }
  }
  const slides = [...(carousel?.querySelectorAll(".hero-slide") || [])];
  const dots = document.querySelector("#hero-carousel-dots");
  const caption = document.querySelector("#hero-image-caption");
  const pauseButton = document.querySelector("#hero-carousel-pause");
  const arrows = carousel?.querySelectorAll(".carousel-arrow") || [];
  if (slides.length < 2) {
    dots?.replaceChildren();
    document.querySelector(".carousel-controls")?.setAttribute("hidden", "");
    arrows.forEach(arrow => arrow.setAttribute("hidden", ""));
    if (caption && slides[0]) caption.textContent = slides[0].dataset.caption || "GENOS · hecho a mano";
    return;
  }
  document.querySelector(".carousel-controls")?.removeAttribute("hidden");
  arrows.forEach(arrow => arrow.removeAttribute("hidden"));
  if (!dots || !pauseButton) return;
  let active = slides.findIndex(slide => slide.classList.contains("is-active"));
  let timer = 0;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dotButtons = slides.map((slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button"; dot.className = `carousel-dot${index === active ? " is-active" : ""}`;
    dot.setAttribute("aria-label", `Mostrar imagen ${index + 1} de ${slides.length}`);
    dot.addEventListener("click", () => show(index)); dots.append(dot); return dot;
  });
  function show(index) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === active));
    dotButtons.forEach((dot, i) => { dot.classList.toggle("is-active", i === active); dot.setAttribute("aria-pressed", String(i === active)); });
    if (caption) caption.textContent = slides[active].dataset.caption || "GENOS · hecho a mano";
  }
  function stop() { window.clearInterval(timer); timer = 0; }
  function start() { stop(); if (!paused) timer = window.setInterval(() => show(active + 1), 6000); }
  carousel.querySelector(".carousel-previous")?.addEventListener("click", () => { show(active - 1); start(); });
  carousel.querySelector(".carousel-next")?.addEventListener("click", () => { show(active + 1); start(); });
  pauseButton.addEventListener("click", () => { paused = !paused; pauseButton.textContent = paused ? "▶" : "Ⅱ"; pauseButton.setAttribute("aria-label", paused ? "Reanudar imágenes" : "Pausar imágenes"); paused ? stop() : start(); });
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  start();
}
function initPromotion(promotion) {
  if (!promotion || promotion.enabled !== true) return;
  const now = new Date();
  const dateStart = promotion.startDate ? new Date(`${promotion.startDate}T00:00:00`) : null;
  const dateEnd = promotion.endDate ? new Date(`${promotion.endDate}T23:59:59`) : null;
  if (dateStart && Number.isFinite(dateStart.getTime()) && now < dateStart) return;
  if (dateEnd && Number.isFinite(dateEnd.getTime()) && now > dateEnd) return;
  const title = String(promotion.title || "").trim();
  const body = String(promotion.body || "").trim();
  if (!title || !body) return;
  const image = safeCmsImage(promotion.image, "assets/promotions");
  const imageAlt = String(promotion.imageAlt || "Novedad de GENOS").slice(0, 180);
  const typeLabels = { promocion: "Novedad GENOS", coleccion: "Nueva colección · GENOS", evento: "Evento · GENOS" };
  const linkValue = String(promotion.buttonLink || "").trim();
  const buttonLink = linkValue.startsWith("#") || (linkValue.startsWith("/") && !linkValue.startsWith("//"))
    ? linkValue
    : /^https:\/\//i.test(linkValue) ? linkValue : "";
  const storageKey = `genos-promotion-${String(promotion.title).slice(0, 48)}`;
  const frequencyDays = Math.max(1, Math.min(60, Number(promotion.frequencyDays) || 7));
  try {
    const lastShown = Number(localStorage.getItem(storageKey) || 0);
    if (lastShown && Date.now() - lastShown < frequencyDays * 86400000) return;
  } catch { /* storage may be unavailable */ }

  const dialog = document.querySelector("#promotion-dialog");
  const content = document.querySelector("#promotion-content");
  const imageMarkup = image ? `<div class="promotion-photo"><img src="${escapeHTML(image)}" alt="${escapeHTML(imageAlt)}" /></div>` : "";
  const buttonMarkup = buttonLink ? `<a class="promotion-action" href="${escapeHTML(buttonLink)}"${/^https:\/\//i.test(buttonLink) ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHTML(promotion.buttonLabel || "Descubrir")}</a>` : "";
  content.innerHTML = `<div class="promotion-layout${image ? " has-image" : " text-only"}">${imageMarkup}<div class="promotion-copy"><p class="promotion-kicker">${escapeHTML(typeLabels[promotion.type] || "Novedad GENOS")}</p><h2 id="promotion-title">${escapeHTML(title)}</h2><p>${escapeHTML(body)}</p>${buttonMarkup}</div></div>`;
  const dismiss = () => { try { localStorage.setItem(storageKey, String(Date.now())); } catch { /* storage may be unavailable */ } };
  dialog.querySelector(".promotion-close").addEventListener("click", () => { dismiss(); dialog.close(); });
  content.addEventListener("click", event => { if (event.target.closest(".promotion-action")) dismiss(); });
  dialog.addEventListener("click", event => { if (event.target === dialog) { dismiss(); dialog.close(); } });
  dialog.addEventListener("cancel", dismiss);
  dialog.addEventListener("close", () => { if (!productDialog.open && !careDialog.open) document.body.classList.remove("dialog-open"); });
  const delaySeconds = Math.max(1, Math.min(30, Number(promotion.delaySeconds) || 5));
  window.setTimeout(() => {
    if (!dialog.open) { dialog.showModal(); document.body.classList.add("dialog-open"); }
  }, delaySeconds * 1000);
}
function syncQuickContactMode() {
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  quickContact.classList.toggle("is-compact", mobile && !quickContact.classList.contains("is-expanded"));
  if (!mobile) { quickContact.classList.remove("is-expanded", "is-compact"); quickContactMobileToggle.setAttribute("aria-expanded", "false"); }
}
function setQuickWhatsAppOpen(open) {
  quickWhatsAppOptions.hidden = !open;
  quickWhatsAppToggle.setAttribute("aria-expanded", String(open));
  if (open) quickWhatsAppList.querySelector("a")?.focus();
  else quickWhatsAppToggle.focus();
}
function openPiece(id) {
  const piece = pieces.find(item => item.id === id);
  if (!piece) return;
  const referenceNote = piece.isConcept
    ? "Concepto visual inicial; no representa inventario disponible. Materiales, medidas y disponibilidad se confirmarán antes de ofrecer esta pieza."
    : "Ficha de catálogo sin compra en línea. Consulta por nuestros canales para confirmar materiales, medidas y disponibilidad.";
  const details = [piece.materials, piece.measurements, piece.differentiator].filter(Boolean);
  const price = formatPrice(piece.price);
  dialogContent.innerHTML = `<div class="dialog-art">${productVisual(piece, true)}</div><div class="dialog-copy"><p class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(piece.categoryLabel)}</p><h2 id="dialog-title">${escapeHTML(piece.name)}</h2><p class="product-code">REFERENCIA ${escapeHTML(piece.code)}</p>${price ? `<strong class="dialog-price">${escapeHTML(price)}</strong>` : `<strong class="dialog-price">Precio por confirmar</strong>`}<p>${escapeHTML(piece.description)}</p><ul class="detail-list">${details.map(detail => `<li>${escapeHTML(detail)}</li>`).join("")}</ul><div class="dialog-reference">${referenceNote}</div><div class="product-actions"><button class="product-open copy-reference" data-copy="${escapeHTML(piece.id)}">Copiar referencia <span aria-hidden="true">↗</span></button><button class="product-add" data-cart-add="${escapeHTML(piece.id)}">Agregar al carrito <span aria-hidden="true">＋</span></button></div></div>`;
  productDialog.showModal();
  document.body.classList.add("dialog-open");
}
function closeDialog(dialog) {
  dialog.close();
  if (![productDialog, careDialog, cartDialog].some(openDialog => openDialog.open)) document.body.classList.remove("dialog-open");
}
async function copyReference(id) {
  const piece = pieces.find(item => item.id === id);
  if (!piece) return;
  const message = `Consulta sobre la referencia GENOS ${piece.name} (${piece.code}).`;
  try {
    await navigator.clipboard.writeText(message);
    showToast("Referencia copiada. Compártela con GENOS por tu canal preferido.");
  } catch {
    const field = document.createElement("textarea");
    field.value = message; field.setAttribute("readonly", ""); field.style.position = "fixed"; field.style.opacity = "0";
    document.body.append(field); field.select(); document.execCommand("copy"); field.remove();
    showToast("Referencia lista para compartir con GENOS.");
  }
}

document.querySelectorAll(".filter-chip").forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(chip => {
    const selected = chip === button;
    chip.classList.toggle("is-active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  render();
}));
searchInput.addEventListener("input", render);
grid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-cart-add]");
  if (addButton) { addToCart(addButton.dataset.cartAdd); return; }
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    saveFavorites(); render(); return;
  }
  const opener = event.target.closest("[data-open-piece]");
  if (opener) openPiece(opener.dataset.openPiece);
});
grid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-open-piece]")) { event.preventDefault(); openPiece(event.target.dataset.openPiece); }
});
dialogContent.addEventListener("click", event => {
  const addButton = event.target.closest("[data-cart-add]");
  if (addButton) { addToCart(addButton.dataset.cartAdd); closeDialog(productDialog); return; }
  const copyButton = event.target.closest("[data-copy]");
  if (copyButton) copyReference(copyButton.dataset.copy);
});
cartButton.addEventListener("click", () => { renderCart(); cartDialog.showModal(); document.body.classList.add("dialog-open"); });
cartContent.addEventListener("click", event => {
  if (event.target.closest("[data-cart-close]")) { closeDialog(cartDialog); return; }
  const action = event.target.closest("[data-cart-action]");
  if (action) updateCart(action.dataset.cartId, action.dataset.cartAction);
});
cartDialog.querySelector(".dialog-close").addEventListener("click", () => closeDialog(cartDialog));
document.querySelector("#reset-filters").addEventListener("click", () => {
  activeFilter = "all"; searchInput.value = "";
  document.querySelectorAll(".filter-chip").forEach(chip => { const selected = chip.dataset.filter === "all"; chip.classList.toggle("is-active", selected); chip.setAttribute("aria-pressed", String(selected)); });
  render();
});
document.querySelector("#product-dialog .dialog-close").addEventListener("click", () => closeDialog(productDialog));
document.querySelector(".care-dialog .dialog-close").addEventListener("click", () => closeDialog(careDialog));
document.querySelector("#care-open").addEventListener("click", () => { careDialog.showModal(); document.body.classList.add("dialog-open"); });
quickWhatsAppToggle.addEventListener("click", () => setQuickWhatsAppOpen(quickWhatsAppOptions.hidden));
quickContactMobileToggle.addEventListener("click", () => {
  const expanded = quickContact.classList.toggle("is-expanded");
  quickContact.classList.toggle("is-compact", !expanded && window.matchMedia("(max-width: 700px)").matches);
  quickContactMobileToggle.setAttribute("aria-expanded", String(expanded));
  if (!expanded) { quickWhatsAppOptions.hidden = true; quickWhatsAppToggle.setAttribute("aria-expanded", "false"); }
});
quickWhatsAppList.addEventListener("click", event => { if (event.target.closest("a")) { quickWhatsAppOptions.hidden = true; quickWhatsAppToggle.setAttribute("aria-expanded", "false"); } });
document.addEventListener("click", event => {
  if (!quickWhatsAppOptions.hidden && !event.target.closest(".quick-contact-whatsapp")) {
    quickWhatsAppOptions.hidden = true;
    quickWhatsAppToggle.setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !quickWhatsAppOptions.hidden) setQuickWhatsAppOpen(false);
});
for (const dialog of [productDialog, careDialog, cartDialog]) {
  dialog.addEventListener("click", event => { if (event.target === dialog) closeDialog(dialog); });
  dialog.addEventListener("close", () => { if (![productDialog, careDialog, cartDialog].some(openDialog => openDialog.open)) document.body.classList.remove("dialog-open"); });
}
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = !mainNav.classList.contains("is-open");
  mainNav.classList.toggle("is-open", open); menuToggle.setAttribute("aria-expanded", String(open)); menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { mainNav.classList.remove("is-open"); menuToggle.setAttribute("aria-expanded", "false"); menuToggle.setAttribute("aria-label", "Abrir menú"); }));
document.querySelector("#year").textContent = new Date().getFullYear();
window.addEventListener("resize", syncQuickContactMode);
syncQuickContactMode();
loadSiteContent().then(site => {
  applySiteContent(site);
  initHeroCarousel(site?.heroSlides);
  initPromotion(site?.promotion);
});
renderContactLinks();
renderQuickContacts();
loadProducts();
