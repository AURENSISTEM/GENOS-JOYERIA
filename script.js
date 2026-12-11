let pieces = [];
const categoryLabels = {
  anillos: "Anillos",
  pulseras: "Pulseras",
  infantil: "Infantil",
  parejas: "Parejas"
};

const contactChannels = {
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
let favorites = readFavorites();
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
      image: String(item.image || ""),
      imageAlt: String(item.imageAlt || "").slice(0, 180),
      isConcept: item.isConcept === true
    };
  });
}
async function loadProducts() {
  try {
    const response = await fetch("data/products.json", { cache: "no-store" });
    if (!response.ok) throw new Error("El catálogo no está disponible.");
    const data = await response.json();
    pieces = normalizeProducts(data.products);
    favorites = new Set([...favorites].filter(id => pieces.some(piece => piece.id === id)));
    saveFavorites();
    render();
  } catch {
    grid.innerHTML = `<div class="catalog-load-error"><strong>No pudimos cargar el catálogo.</strong><br />Abre esta página desde el sitio publicado o desde un servidor local para leer los productos administrados en el CMS.</div>`;
    resultsLabel.textContent = "Catálogo sin cargar";
    grid.hidden = false;
    emptyState.hidden = true;
  }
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
    ? "Estas ilustraciones muestran conceptos iniciales, no inventario disponible. Los materiales, medidas, precios y existencia de cada pieza se confirmarán antes de publicar el catálogo definitivo."
    : "Las fichas presentan información de referencia y no incluyen compra en línea. Consulta por nuestros canales para confirmar materiales, medidas, disponibilidad y detalles de cada pieza.";
}
function render() {
  updateCounts();
  const shown = visiblePieces();
  grid.innerHTML = shown.map((piece, index) => `<article class="product-card" style="animation-delay:${index * 55}ms">
      <div class="product-media"><button class="product-image-button" data-open-piece="${escapeHTML(piece.id)}" aria-label="Ver detalles de ${escapeHTML(piece.name)}">${productVisual(piece)}<span class="product-category">${escapeHTML(piece.categoryLabel)}</span></button><button class="favorite-button ${favorites.has(piece.id) ? "is-saved" : ""}" data-favorite="${escapeHTML(piece.id)}" aria-label="${favorites.has(piece.id) ? "Quitar de" : "Agregar a"} guardadas" aria-pressed="${favorites.has(piece.id)}">${favorites.has(piece.id) ? "★" : "☆"}</button></div>
      <div class="product-info"><div class="product-info-top"><h3>${escapeHTML(piece.name)}</h3><span class="product-code">${escapeHTML(piece.code)}</span></div><p>${escapeHTML(piece.description)}</p><button class="product-open" data-open-piece="${escapeHTML(piece.id)}">Ver detalles <span aria-hidden="true">↗</span></button></div>
    </article>`).join("");
  resultsLabel.textContent = `${shown.length} ${shown.length === 1 ? "pieza" : "piezas"} en el catálogo`;
  emptyState.hidden = shown.length !== 0;
  grid.hidden = shown.length === 0;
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
function initHeroCarousel() {
  const carousel = document.querySelector("#hero-carousel");
  const slides = [...(carousel?.querySelectorAll(".hero-slide") || [])];
  const dots = document.querySelector("#hero-carousel-dots");
  const caption = document.querySelector("#hero-image-caption");
  const pauseButton = document.querySelector("#hero-carousel-pause");
  if (slides.length < 2 || !dots || !pauseButton) return;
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
  dialogContent.innerHTML = `<div class="dialog-art">${productVisual(piece, true)}</div><div class="dialog-copy"><p class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(piece.categoryLabel)}</p><h2 id="dialog-title">${escapeHTML(piece.name)}</h2><p class="product-code">REFERENCIA ${escapeHTML(piece.code)}</p><p>${escapeHTML(piece.description)}</p><ul class="detail-list">${details.map(detail => `<li>${escapeHTML(detail)}</li>`).join("")}</ul><div class="dialog-reference">${referenceNote}</div><button class="product-open copy-reference" data-copy="${escapeHTML(piece.id)}">Copiar referencia <span aria-hidden="true">↗</span></button></div>`;
  productDialog.showModal();
  document.body.classList.add("dialog-open");
}
function closeDialog(dialog) {
  dialog.close();
  if (!productDialog.open && !careDialog.open) document.body.classList.remove("dialog-open");
}
async function copyReference(id) {
  const piece = pieces.find(item => item.id === id);
  if (!piece) return;
  const message = `Consulta sobre la referencia GENOS ${piece.name} (${piece.code}).`;
  try {
    await navigator.clipboard.writeText(message);
    showToast("Referencia copiada. Podrás compartirla con GENOS cuando esté disponible su canal de atención.");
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
  const copyButton = event.target.closest("[data-copy]");
  if (copyButton) copyReference(copyButton.dataset.copy);
});
document.querySelector("#reset-filters").addEventListener("click", () => {
  activeFilter = "all"; searchInput.value = "";
  document.querySelectorAll(".filter-chip").forEach(chip => { const selected = chip.dataset.filter === "all"; chip.classList.toggle("is-active", selected); chip.setAttribute("aria-pressed", String(selected)); });
  render();
});
document.querySelector(".dialog-close").addEventListener("click", () => closeDialog(productDialog));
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
for (const dialog of [productDialog, careDialog]) {
  dialog.addEventListener("click", event => { if (event.target === dialog) closeDialog(dialog); });
  dialog.addEventListener("close", () => { if (!productDialog.open && !careDialog.open) document.body.classList.remove("dialog-open"); });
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
initHeroCarousel();
renderContactLinks();
renderQuickContacts();
loadProducts();
