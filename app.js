// ============ TEXTOS ES / EN ============
const T = {
  es: {
    topbar: "Pago por Bizum o transferencia bancaria", topbar_cerrada: "Tienda online próximamente",
    nav_laminas: "Láminas", nav_magneseras: "Magneseras", nav_como: "Cómo comprar", nav_nosotros: "Nosotros",
    hero_sub: "Láminas y magneseras hechas a mano. Ilustraciones de naturaleza de zonas de escalada.",
    destacados: "Destacados",
    hero_credit_1: "El Yelmo otoñal, foto tomada desde El Rodaje, Manzanares el Real.",
    hero_credit_2: "Foto Max Olivares",
    ver_foto: "Ver foto", cerrar_foto: "Cerrar",
    laminas_intro: "Ilustraciones de naturaleza de zonas de escalada.",
    magneseras_intro: "Magneseras artesanales.",
    cta_laminas: "Ver láminas", cta_magneseras: "Ver magneseras", ver_todo: "Ver todo",
    step1_t: "Haz tu pedido", step1_d: "Elige tus productos y completa tus datos. Recibirás un número de pedido.",
    step2_t: "Paga", step2_d: "Por Bizum o transferencia, con el número de pedido como concepto.",
    step3_t: "Te lo enviamos", step3_d: "Cuando confirmamos el pago, preparamos y enviamos tu pedido.",
    about_body: "PENDIENTE: 3-4 frases de Max y Ana sobre quiénes son y de dónde sale Moss Climbing.",
    foto_pendiente: "Foto pendiente",
    f_tienda: "Tienda", f_ayuda: "Ayuda", f_legal: "Legal",
    f_aviso: "Aviso legal", f_privacidad: "Privacidad", f_condiciones: "Condiciones de venta",
    carrito: "Tu carrito", subtotal: "Subtotal", envio: "Envío", tramitar: "Tramitar pedido",
    envio_confirmar: "Se confirma por email", gratis: "Gratis",
    vacio: "Tu carrito está vacío.", quitar: "Quitar",
    anadir: "Añadir al carrito", proximamente: "Próximamente", precio_pendiente: "Precio pendiente",
    formato: "Formato", cantidad: "Cantidad", desde: "Desde",
    datos: "Tus datos", nombre: "Nombre y apellidos", email: "Email", telefono: "Teléfono",
    direccion: "Dirección", cp: "Código postal", ciudad: "Ciudad", provincia: "Provincia", notas: "Notas (opcional)",
    pago: "Método de pago", bizum: "Bizum", transferencia: "Transferencia",
    resumen: "Resumen", total: "Total", confirmar: "Confirmar pedido",
    gracias: "¡Gracias por tu pedido!", n_pedido: "Número de pedido",
    paso_enviar: "1. Envíanos el pedido para que podamos prepararlo:",
    paso_pagar: "2. Haz el pago:",
    enviar_wsp: "Enviar por WhatsApp", enviar_email: "Enviar por email",
    bizum_a: "Bizum al número", transf_a: "Transferencia a", titular: "Titular", concepto: "Concepto", importe: "Importe",
    pago_nota: "Cuando recibamos el pago te escribiremos para confirmar el envío.",
    seguir: "Seguir comprando",
  },
  en: {
    topbar: "Pay by Bizum or bank transfer", topbar_cerrada: "Online shop coming soon",
    nav_laminas: "Prints", nav_magneseras: "Chalk bags", nav_como: "How to buy", nav_nosotros: "About us",
    hero_sub: "Handmade prints and chalk bags. Nature illustrations from climbing areas.",
    destacados: "Featured",
    hero_credit_1: "El Yelmo in autumn, photo taken from El Rodaje, Manzanares el Real.",
    hero_credit_2: "Photo by Max Olivares",
    ver_foto: "View photo", cerrar_foto: "Close",
    laminas_intro: "Nature illustrations from climbing areas.",
    magneseras_intro: "Handmade chalk bags.",
    cta_laminas: "Shop prints", cta_magneseras: "Shop chalk bags", ver_todo: "Shop all",
    step1_t: "Place your order", step1_d: "Choose your products and fill in your details. You'll get an order number.",
    step2_t: "Pay", step2_d: "By Bizum or bank transfer, using your order number as reference.",
    step3_t: "We ship it", step3_d: "Once payment is confirmed, we pack and ship your order.",
    about_body: "PENDING: 3-4 sentences from Max and Ana about who they are and where Moss Climbing comes from.",
    foto_pendiente: "Photo pending",
    f_tienda: "Shop", f_ayuda: "Help", f_legal: "Legal",
    f_aviso: "Legal notice", f_privacidad: "Privacy", f_condiciones: "Terms of sale",
    carrito: "Your cart", subtotal: "Subtotal", envio: "Shipping", tramitar: "Checkout",
    envio_confirmar: "Confirmed by email", gratis: "Free",
    vacio: "Your cart is empty.", quitar: "Remove",
    anadir: "Add to cart", proximamente: "Coming soon", precio_pendiente: "Price pending",
    formato: "Size", cantidad: "Quantity", desde: "From",
    datos: "Your details", nombre: "Full name", email: "Email", telefono: "Phone",
    direccion: "Address", cp: "Postcode", ciudad: "City", provincia: "Province / region", notas: "Notes (optional)",
    pago: "Payment method", bizum: "Bizum", transferencia: "Bank transfer",
    resumen: "Summary", total: "Total", confirmar: "Place order",
    gracias: "Thank you for your order!", n_pedido: "Order number",
    paso_enviar: "1. Send us your order so we can prepare it:",
    paso_pagar: "2. Make the payment:",
    enviar_wsp: "Send via WhatsApp", enviar_email: "Send via email",
    bizum_a: "Bizum to", transf_a: "Bank transfer to", titular: "Account holder", concepto: "Reference", importe: "Amount",
    pago_nota: "Once we receive your payment we'll get in touch to confirm shipping.",
    seguir: "Continue shopping",
  },
};

// ============ ESTADO ============
let lang = localStorage.getItem("moss_lang") || (navigator.language.startsWith("es") ? "es" : "en");
let cart = JSON.parse(localStorage.getItem("moss_cart") || "[]");
const t = (k) => T[lang][k] ?? k;
const eur = (n) => new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-GB", { style: "currency", currency: "EUR" }).format(n);
const $ = (s) => document.querySelector(s);
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const findVariant = (p, vid) => p.variants.find((v) => v.id === vid);
const saveCart = () => { localStorage.setItem("moss_cart", JSON.stringify(cart)); renderCart(); };

function imgOrPlaceholder(src, alt = "") {
  return src ? `<img src="${src}" alt="${alt}" loading="lazy">` : `<div class="placeholder-img"><span>${t("foto_pendiente")}</span></div>`;
}

// ============ IDIOMA ============
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  renderGrids();
  renderCart();
}
document.querySelectorAll("[data-lang]").forEach((b) =>
  b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("moss_lang", lang); applyLang(); })
);

// ============ CATÁLOGO ============
function priceLabel(p) {
  const prices = p.variants.map((v) => v.price).filter((x) => x != null);
  if (!prices.length) return `<span class="pending">${t("precio_pendiente")}</span>`;
  const min = Math.min(...prices);
  return prices.length > 1 && new Set(prices).size > 1 ? `${t("desde")} ${eur(min)}` : eur(min);
}

function renderGrids() {
  document.querySelectorAll(".grid[data-category]").forEach((grid) => {
    grid.innerHTML = PRODUCTS.filter((p) => grid.dataset.category === "all" || p.category === grid.dataset.category)
      .map((p) => {
        const soon = !CONFIG.tiendaAbierta || p.variants.every((v) => v.price == null);
        return `<article class="card" onclick="openProduct('${p.id}')">
          <div class="card-img">${imgOrPlaceholder(p.image, p.name[lang])}${soon ? `<span class="badge">${t("proximamente")}</span>` : ""}</div>
          <div class="card-name">${p.name[lang]}</div>
          <div class="card-meta">${p.variants.map((v) => v.label[lang]).join(" · ")}</div>
          <div class="card-price">${priceLabel(p)}</div>
        </article>`;
      }).join("");
  });
}

// ============ FICHA DE PRODUCTO ============
let sel = { id: null, variant: null, qty: 1 };

function openProduct(id) {
  const p = findProduct(id);
  sel = { id, variant: p.variants[0].id, qty: 1 };
  renderProduct();
  show("#productModal");
}

function renderProduct() {
  const p = findProduct(sel.id);
  const v = findVariant(p, sel.variant);
  const canBuy = CONFIG.tiendaAbierta && v.price != null;
  $("#productBody").innerHTML = `<div class="pdp">
    <div class="pdp-img" onmousemove="zoomMove(event)" onmouseleave="zoomOut(event)">${imgOrPlaceholder(p.image, p.name[lang])}</div>
    <div class="pdp-info">
      <h2>${p.name[lang]}</h2>
      <div class="pdp-price">${v.price != null ? eur(v.price) : `<span class="pending">${t("precio_pendiente")}</span>`}</div>
      <p class="pdp-desc">${p.desc[lang]}</p>
      ${p.variants.length > 1 ? `<div><div class="variant-label">${t("formato")}</div><div class="variants" style="margin-top:8px">
        ${p.variants.map((x) => `<button class="${x.id === sel.variant ? "active" : ""}" onclick="sel.variant='${x.id}';renderProduct()">${x.label[lang]}</button>`).join("")}
      </div></div>` : ""}
      <div><div class="variant-label">${t("cantidad")}</div>
        <div class="qty" style="margin-top:8px"><button onclick="sel.qty=Math.max(1,sel.qty-1);renderProduct()">−</button><span>${sel.qty}</span><button onclick="sel.qty++;renderProduct()">+</button></div>
      </div>
      <button class="btn btn-primary btn-block" ${canBuy ? "" : "disabled"} onclick="addToCart()">${canBuy ? t("anadir") : t("proximamente")}</button>
    </div>
  </div>`;
}

// Zoom 200% que sigue al cursor (solo en ficha de producto)
function zoomMove(e) {
  const img = e.currentTarget.querySelector("img"); if (!img) return;
  const r = e.currentTarget.getBoundingClientRect();
  img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  img.style.transform = "scale(2)";
}
function zoomOut(e) {
  const img = e.currentTarget.querySelector("img"); if (img) img.style.transform = "";
}

function addToCart() {
  const line = cart.find((l) => l.id === sel.id && l.variant === sel.variant);
  line ? (line.qty += sel.qty) : cart.push({ ...sel });
  saveCart();
  closeAll();
  openCart();
}

// ============ CARRITO ============
function cartLines() {
  return cart.map((l) => {
    const p = findProduct(l.id); const v = p && findVariant(p, l.variant);
    return p && v && v.price != null ? { ...l, p, v, total: v.price * l.qty } : null;
  }).filter(Boolean);
}
function totals() {
  const sub = cartLines().reduce((s, l) => s + l.total, 0);
  let ship = CONFIG.envio;
  if (ship != null && CONFIG.envioGratisDesde != null && sub >= CONFIG.envioGratisDesde) ship = 0;
  return { sub, ship, total: sub + (ship || 0) };
}
const shipLabel = (ship) => (ship == null ? t("envio_confirmar") : ship === 0 ? t("gratis") : eur(ship));

function renderCart() {
  const lines = cartLines();
  $("#cartCount").textContent = lines.reduce((s, l) => s + l.qty, 0);
  $("#cartItems").innerHTML = lines.length
    ? lines.map((l, i) => `<div class="line-item">
        <div class="line-thumb">${imgOrPlaceholder(l.p.image)}</div>
        <div><div class="line-name">${l.p.name[lang]}</div><div class="muted">${l.v.label[lang]} · ${l.qty} × ${eur(l.v.price)}</div>
          <button class="line-remove" onclick="removeLine(${i})">${t("quitar")}</button></div>
        <strong>${eur(l.total)}</strong></div>`).join("")
    : `<p class="empty">${t("vacio")}</p>`;
  const { sub, ship } = totals();
  $("#cartSubtotal").textContent = eur(sub);
  $("#cartShipping").textContent = shipLabel(ship);
  $("#checkoutBtn").disabled = !lines.length;
}
function removeLine(i) { cart = cartLines().filter((_, j) => j !== i).map(({ id, variant, qty }) => ({ id, variant, qty })); saveCart(); }
function openCart() { renderCart(); show("#cartDrawer"); }

// ============ CHECKOUT ============
function openCheckout() {
  const { sub, ship, total } = totals();
  const f = (k, type = "text", req = true, ac = "") =>
    `<div class="field"><label for="${k}">${t(k)}</label><input id="${k}" name="${k}" type="${type}" ${req ? "required" : ""} ${ac ? `autocomplete="${ac}"` : ""}></div>`;
  $("#checkoutBody").innerHTML = `<div class="checkout">
    <form class="checkout-form" id="checkoutForm">
      <h2>${t("datos")}</h2>
      ${f("nombre", "text", true, "name")}
      <div class="field-row">${f("email", "email", true, "email")}${f("telefono", "tel", true, "tel")}</div>
      ${f("direccion", "text", true, "street-address")}
      <div class="field-row">${f("cp", "text", true, "postal-code")}${f("ciudad", "text", true, "address-level2")}</div>
      ${f("provincia", "text", true, "address-level1")}
      <div class="field"><label for="notas">${t("notas")}</label><textarea id="notas" name="notas" rows="2"></textarea></div>
      <div class="field"><label>${t("pago")}</label>
        <div class="pay-options">
          <label><input type="radio" name="pago" value="bizum" checked> ${t("bizum")}</label>
          <label><input type="radio" name="pago" value="transferencia"> ${t("transferencia")}</label>
        </div>
      </div>
      <button class="btn btn-primary btn-block" type="submit">${t("confirmar")}</button>
    </form>
    <div class="checkout-summary">
      <h3>${t("resumen")}</h3>
      ${cartLines().map((l) => `<div class="row"><span>${l.qty} × ${l.p.name[lang]} (${l.v.label[lang]})</span><span>${eur(l.total)}</span></div>`).join("")}
      <div class="row muted"><span>${t("subtotal")}</span><span>${eur(sub)}</span></div>
      <div class="row muted"><span>${t("envio")}</span><span>${shipLabel(ship)}</span></div>
      <div class="row total"><span>${t("total")}</span><span>${eur(total)}</span></div>
    </div>
  </div>`;
  $("#checkoutForm").addEventListener("submit", submitOrder);
  closeAll();
  show("#checkoutModal");
}

function orderId() {
  const d = new Date();
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, "");
  return `MC-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

function submitOrder(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const id = orderId();
  const { sub, ship, total } = totals();
  const lines = cartLines();

  const msg = [
    `Pedido ${id} — Moss Climbing`,
    "",
    ...lines.map((l) => `• ${l.qty} × ${l.p.name.es} (${l.v.label.es}) — ${eur(l.total)}`),
    `Subtotal: ${eur(sub)}`,
    `Envío: ${ship == null ? "a confirmar" : eur(ship)}`,
    `TOTAL: ${eur(total)}`,
    "",
    `Pago: ${data.pago}`,
    `Nombre: ${data.nombre}`,
    `Email: ${data.email}`,
    `Teléfono: ${data.telefono}`,
    `Dirección: ${data.direccion}, ${data.cp} ${data.ciudad} (${data.provincia})`,
    data.notas ? `Notas: ${data.notas}` : "",
  ].filter((x) => x !== null).join("\n");

  const wsp = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  const mail = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`Pedido ${id}`)}&body=${encodeURIComponent(msg)}`;

  const payInfo = data.pago === "bizum"
    ? `<div>${t("bizum_a")}</div><div class="big">${CONFIG.bizum}</div>`
    : `<div>${t("transf_a")}</div><div class="big">${CONFIG.iban}</div><div>${t("titular")}: ${CONFIG.titularCuenta}</div>`;

  $("#checkoutBody").innerHTML = `<div class="confirm">
    <h2>${t("gracias")}</h2>
    <p class="order-id">${t("n_pedido")}: <strong>${id}</strong></p>
    <p><strong>${t("paso_enviar")}</strong></p>
    <div class="send-btns">
      <a class="btn btn-wsp" href="${wsp}" target="_blank" rel="noopener">${t("enviar_wsp")}</a>
      <a class="btn btn-dark" href="${mail}">${t("enviar_email")}</a>
    </div>
    <p><strong>${t("paso_pagar")}</strong></p>
    <div class="pay-box">
      ${payInfo}
      <div>${t("concepto")}: <strong>${id}</strong></div>
      <div>${t("importe")}: <strong>${eur(total)}</strong>${ship == null ? ` + ${t("envio").toLowerCase()} (${t("envio_confirmar").toLowerCase()})` : ""}</div>
    </div>
    <p class="muted">${t("pago_nota")}</p>
    <button class="btn btn-ghost" style="border-color:var(--ink);color:var(--ink)" onclick="closeAll()">${t("seguir")}</button>
  </div>`;

  cart = [];
  saveCart();
}

// ============ UI ============
function show(sel) { $(sel).classList.add("show"); $("#overlay").classList.add("show"); }
function closeAll() { document.querySelectorAll(".show").forEach((el) => el.classList.remove("show")); document.body.classList.remove("nav-open"); }
document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());
document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => document.body.classList.remove("nav-open")));

$("#footerEmail").textContent = CONFIG.email;
$("#footerEmail").href = `mailto:${CONFIG.email}`;
$("#footerInsta").href = CONFIG.instagram;
// Ocultar contacto mientras sea dato de prueba
if (CONFIG.email.includes("PENDIENTE")) $("#footerEmail").hidden = true;
if (/instagram\.com\/?$/.test(CONFIG.instagram)) $("#footerInsta").hidden = true;
// Modo próximamente
if (!CONFIG.tiendaAbierta) { document.body.classList.add("shop-closed"); $("#topbar").dataset.i18n = "topbar_cerrada"; }
$("#year").textContent = new Date().getFullYear();

// ============ PÁGINAS (router) ============
const VIEWS = ["home", "laminas", "magneseras", "como-comprar", "nosotros"];
function route() {
  const v = location.hash.replace(/^#\/?/, "") || "home";
  const view = VIEWS.includes(v) ? v : "home";
  document.querySelectorAll(".view").forEach((el) => (el.hidden = el.dataset.view !== view));
  document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#/" + view));
  closeAll();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();

// Botón de cámara del hero: oculta el texto y muestra el crédito de la foto
function togglePhoto(force) {
  const hero = $(".hero");
  const on = typeof force === "boolean" ? force : !hero.classList.contains("photo-mode");
  hero.classList.toggle("photo-mode", on);
  $("#photoBtn").setAttribute("aria-expanded", on);
  $("#photoBtn").setAttribute("aria-label", t(on ? "cerrar_foto" : "ver_foto"));
}
window.addEventListener("hashchange", () => togglePhoto(false));

applyLang();
togglePhoto(false);
