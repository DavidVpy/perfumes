// Perfumería · David & Cecilia
// Sin dependencias. Datos en data/perfumes.json, clima de Open-Meteo (gratis, sin clave).

const ASUNCION = { lat: -25.2867, lon: -57.647 };
const LS = { view: "pf.view", owner: "pf.owner", locales: "pf.locales" };

/* ---------- Acordes: color y "temperatura" ----------
   calor: -1 = ideal para calor intenso · +1 = ideal para frío
   noche: 0 = muy de día · 1 = muy de noche                       */
const ACORDES = {
  "cítrico":          { c: "#EEDC5B", calor: -1.0, noche: .10 },
  "fresco":           { c: "#A9DDE0", calor: -0.9, noche: .10 },
  "marino":           { c: "#4C98C4", calor: -1.0, noche: .15 },
  "acuático":         { c: "#5CAAD6", calor: -1.0, noche: .15 },
  "ozónico":          { c: "#B2DCEB", calor: -0.9, noche: .15 },
  "verde":            { c: "#76B05A", calor: -0.7, noche: .15 },
  "fresco especiado": { c: "#93C285", calor: -0.45, noche: .35 },
  "aromático":        { c: "#5F9E8F", calor: -0.5, noche: .35 },
  "herbal":           { c: "#86A86F", calor: -0.5, noche: .30 },
  "lavanda":          { c: "#A291CF", calor: -0.3, noche: .40 },
  "afrutado":         { c: "#EC7E55", calor: -0.3, noche: .35 },
  "tropical":         { c: "#F2A541", calor: -0.5, noche: .30 },
  "floral":           { c: "#EE98B8", calor: -0.1, noche: .40 },
  "rosa":             { c: "#DC5C80", calor: 0.1, noche: .45 },
  "floral blanco":    { c: "#F3EADF", t: "#3A3330", calor: 0.0, noche: .45 },
  "nardo":            { c: "#F2DFE5", t: "#3A3330", calor: 0.2, noche: .55 },
  "almizclado":       { c: "#D3C6D6", calor: 0.1, noche: .50 },
  "atalcado":         { c: "#EBD6DF", calor: 0.3, noche: .45 },
  "iris":             { c: "#B1A4D6", calor: 0.2, noche: .45 },
  "amaderado":        { c: "#94724F", t: "#fff", calor: 0.3, noche: .50 },
  "terroso":          { c: "#857258", t: "#fff", calor: 0.4, noche: .50 },
  "pachulí":          { c: "#76623F", t: "#fff", calor: 0.6, noche: .65 },
  "ámbar":            { c: "#CF8B35", t: "#fff", calor: 0.8, noche: .75 },
  "cálido especiado": { c: "#BA4F31", t: "#fff", calor: 0.8, noche: .75 },
  "dulce":            { c: "#E2678A", t: "#fff", calor: 0.7, noche: .80 },
  "vainilla":         { c: "#EDD8AE", t: "#3A3330", calor: 0.9, noche: .80 },
  "balsámico":        { c: "#A06F40", t: "#fff", calor: 0.8, noche: .75 },
  "ahumado":          { c: "#808080", t: "#fff", calor: 0.7, noche: .75 },
  "cacao":            { c: "#633F2D", t: "#fff", calor: 0.8, noche: .80 },
  "café":             { c: "#523425", t: "#fff", calor: 0.6, noche: .70 },
  "almendra":         { c: "#DDBF95", t: "#3A3330", calor: 0.6, noche: .70 },
  "canela":           { c: "#A65A33", t: "#fff", calor: 0.8, noche: .75 },
  "miel":             { c: "#DCA845", t: "#3A3330", calor: 0.7, noche: .75 },
  "cuero":            { c: "#714A35", t: "#fff", calor: 0.8, noche: .80 },
  "tabaco":           { c: "#8F6238", t: "#fff", calor: 0.9, noche: .85 },
  "oud":              { c: "#533A28", t: "#fff", calor: 0.9, noche: .90 },
  "gourmand":         { c: "#C9705B", t: "#fff", calor: 0.8, noche: .80 },
  "salado":           { c: "#A9C6CF", calor: -0.5, noche: .30 },
  "mineral":          { c: "#A9AFB3", calor: -0.4, noche: .30 },
  "terpénico":        { c: "#9DBF6B", calor: -0.5, noche: .20 },
  "vodka":            { c: "#D6E2E8", t: "#3A3330", calor: -0.3, noche: .50 },
  "floral amarillo":  { c: "#F2D36E", t: "#3A3330", calor: -0.1, noche: .40 },
  "violeta":          { c: "#8D6CB7", t: "#fff", calor: 0.1, noche: .45 },
  "lactónico":        { c: "#F1E8D6", t: "#3A3330", calor: 0.4, noche: .60 },
  "animálico":        { c: "#8C6A4E", t: "#fff", calor: 0.5, noche: .70 },
  "ron":              { c: "#9A5A2B", t: "#fff", calor: 0.8, noche: .80 },
  "coco":             { c: "#F2E8D8", t: "#3A3330", calor: -0.3, noche: .45 },
  "arena":            { c: "#E2CFA5", t: "#3A3330", calor: -0.4, noche: .30 },
  "aldehídico":       { c: "#E6ECF0", t: "#3A3330", calor: -0.2, noche: .45 },
  "conífera":         { c: "#3F7A5A", t: "#fff", calor: 0.0, noche: .40 },
  "musgoso":          { c: "#6F8A5A", t: "#fff", calor: 0.3, noche: .55 },
  "especiado suave":  { c: "#C9906B", t: "#fff", calor: 0.4, noche: .60 },
  "caramelo":         { c: "#C47F3A", t: "#fff", calor: 0.8, noche: .80 },
  "cereza":           { c: "#9E1B32", t: "#fff", calor: 0.5, noche: .70 },
  "nueces":           { c: "#A47551", t: "#fff", calor: 0.7, noche: .70 },
  "whisky":           { c: "#B0702C", t: "#fff", calor: 0.9, noche: .85 },
};
const acorde = (n) => ACORDES[n] || { c: "#CFC4B6", calor: 0.2, noche: .5 };
const OWNERS = { david: "David", cecilia: "Cecilia" };
const SEASONS = [
  { k: "verano", label: "Verano", icon: "i-sun", center: -0.5 },
  { k: "primavera", label: "Primavera", icon: "i-flower", center: -0.12 },
  { k: "otono", label: "Otoño", icon: "i-leaf", center: 0.28 },
  { k: "invierno", label: "Invierno", icon: "i-snow", center: 0.7 },
];

/* ---------- Perfil climático de un perfume ---------- */
function perfil(p) {
  if (p._perfil) return p._perfil;
  const ac = p.acordes || [];
  let sum = 0, calor = 0, noche = 0;
  ac.forEach(([n, v]) => { const a = acorde(n); sum += v; calor += a.calor * v; noche += a.noche * v; });
  calor = sum ? calor / sum : 0;
  noche = sum ? noche / sum : 0.5;
  const conc = (p.concentracion || "").toLowerCase();
  if (conc.includes("parfum") && !conc.includes("eau")) { calor += .08; noche += .05; }
  else if (conc.includes("eau de parfum")) { calor += .04; noche += .03; }
  else if (conc.includes("cologne")) { calor -= .08; noche -= .05; }
  calor = clamp(calor, -1, 1); noche = clamp(noche, 0, 1);

  const raw = SEASONS.map((s) => Math.exp(-((calor - s.center) ** 2) / (2 * 0.38 ** 2)));
  const max = Math.max(...raw);
  const temporadas = Object.fromEntries(SEASONS.map((s, i) => [s.k, raw[i] / max]));
  if (p.clima?.temporadas) Object.assign(temporadas, p.clima.temporadas); // corrección manual opcional
  const dia = clamp(1.25 - noche * 1.3, 0.05, 1);
  const nocheLvl = clamp(noche * 1.4 - 0.15, 0.05, 1);
  const ideal = Math.round(23 - calor * 11);
  const out = { calor, noche, temporadas, dia, nocheLvl, ideal: [ideal - 4, ideal + 4] };
  p._perfil = out;
  return out;
}
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/* ---------- Estado ---------- */
const state = {
  base: [], locales: [], ejemplo: false,
  owner: "todos",  // al abrir: siempre Todos, en orden alfabético
  view: localStorage.getItem(LS.view) || "carrusel",
  filtro: "todos", q: "",
  weather: null, recIdx: { david: 0, cecilia: 0 }, recStart: { david: Math.random(), cecilia: Math.random() }, momento: "ahora", ocasion: "todas", recOpen: null,
};
try { state.locales = JSON.parse(localStorage.getItem(LS.locales) || "[]"); } catch { state.locales = []; }
const all = () => [...state.base, ...state.locales];

/* ---------- Utilidades DOM ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (id, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function imgUrl(p) {
  if (p.imagen) return p.imagen;
  if (p.img) return p.img;
  if (p.fragranticaId) return `https://fimgs.net/mdimg/perfume/375x500.${p.fragranticaId}.jpg`;
  return null;
}
// Frasco dibujado (si no hay foto o falla)
function bottleSVG(p) {
  const c1 = acorde(p.acordes?.[0]?.[0]).c, c2 = acorde(p.acordes?.[1]?.[0]).c;
  const gid = "g" + Math.random().toString(36).slice(2, 8);
  return `<svg viewBox="0 0 120 160" role="img" aria-label="Frasco de ${esc(p.nombre)}">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}" stop-opacity=".85"/><stop offset="1" stop-color="${c2}" stop-opacity=".95"/></linearGradient></defs>
    <rect x="47" y="14" width="26" height="20" rx="3" fill="#2B2623"/>
    <rect x="53" y="32" width="14" height="10" fill="#B9A88F"/>
    <rect x="22" y="42" width="76" height="100" rx="16" fill="url(#${gid})"/>
    <rect x="22" y="42" width="76" height="100" rx="16" fill="none" stroke="rgba(0,0,0,.12)"/>
    <path d="M34 54c0 30 0 52 4 74" stroke="rgba(255,255,255,.55)" stroke-width="5" stroke-linecap="round" fill="none"/>
    <rect x="32" y="82" width="56" height="26" rx="3" fill="rgba(255,255,255,.88)"/>
    <text x="60" y="99" text-anchor="middle" font-family="Cormorant, serif" font-size="${(p.marca || "").length > 9 ? 7.5 : 11}" font-weight="600" fill="#1C1917">${esc((p.marca || "").length > 16 ? p.marca.split(" ")[0] : p.marca || "")}</text>
  </svg>`;
}
function imgHTML(p, eager = false) {
  const u = imgUrl(p);
  if (!u) return bottleSVG(p);
  return `<img src="${u}" alt="Frasco de ${esc(p.nombre)} de ${esc(p.marca)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-loading data-id="${esc(p.id)}" width="375" height="500">`;
}
function wireImages(root) {
  $$("img[data-id]", root).forEach((img) => {
    const done = () => img.removeAttribute("data-loading");
    if (img.complete && img.naturalWidth) done();
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", () => {
      const p = all().find((x) => x.id === img.dataset.id);
      if (p) img.outerHTML = bottleSVG(p);
    }, { once: true });
  });
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- Colección ---------- */
function filtered() {
  const q = norm(state.q.trim());
  return all().filter((p) => {
    if (state.owner !== "todos" && p.dueno !== state.owner) return false;
    if (state.filtro !== "todos") {
      const pf = perfil(p);
      if (state.filtro === "noche") { if (pf.nocheLvl < 0.6) return false; }
      else if (pf.temporadas[state.filtro] < 0.6) return false;
    }
    if (q) {
      const hay = norm([p.nombre, p.marca, ...(p.acordes || []).map((a) => a[0]), ...Object.values(p.notas || {}).flat()].join(" "));
      if (!hay.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" }));
}

function cardHTML(p, n) {
  const pf = perfil(p);
  const tops = p.acordes?.length ? SEASONS.filter((s) => pf.temporadas[s.k] >= 0.75).slice(0, 2) : [];
  const climate = [...tops.map((s) => `<span title="${s.label}">${icon(s.icon)}</span>`),
    p.acordes?.length && pf.nocheLvl >= 0.65 ? `<span title="Noche">${icon("i-moon")}</span>` : ""].join("");
  const bars = (p.acordes || []).slice(0, 5).map(([a, v]) => `<i style="--c:${acorde(a).c};--v:${v}"></i>`).join("");
  return `<button class="card" data-id="${esc(p.id)}" data-owner="${esc(p.dueno)}" style="--n:${n}" aria-label="${esc(p.nombre)} de ${esc(p.marca)}, de ${OWNERS[p.dueno] || ""}">
    <div class="card__img">${imgHTML(p)}<span class="card__climate">${climate}</span>${opinion(p.id).nota ? `<span class="card__rate">${BOTTLE}${fmtNota(opinion(p.id).nota)}</span>` : ""}</div>
    <div class="card__body">
      <span class="card__owner">${OWNERS[p.dueno] || ""}</span>
      <h3 class="card__name">${esc(p.nombre)}</h3>
      <span class="card__brand">${esc(p.marca)}</span>
      <div class="card__accords" aria-hidden="true">${bars}</div>
    </div>
  </button>`;
}

function renderList() {
  const list = $("#list"), items = filtered();
  const isCar = state.view === "carrusel";
  list.className = "list " + (isCar ? "list--carrusel" : "list--cuadricula");
  $("#stage").classList.toggle("is-carrusel", isCar);
  list.innerHTML = items.map(cardHTML).join("");
  wireImages(list);
  $("#empty").hidden = items.length > 0;

  if (isCar) { list.scrollLeft = 0; requestAnimationFrame(updateCarousel); }
}

// Actualiza solo las insignias de calificación, sin redibujar ni mover el carrusel
function updateBadges() {
  $$("#list [data-id]").forEach((card) => {
    const n = opinion(card.dataset.id).nota, img = card.querySelector(".card__img"); if (!img) return;
    let b = img.querySelector(".card__rate");
    if (!n) { b?.remove(); return; }
    if (!b) { b = document.createElement("span"); b.className = "card__rate"; img.appendChild(b); }
    const html = BOTTLE + fmtNota(n); if (b.innerHTML !== html) b.innerHTML = html;
  });
}
/* Carrusel: escala y opacidad según la distancia al centro */
let carRAF = 0;
function updateCarousel() {
  const list = $("#list");
  if (!list.classList.contains("list--carrusel")) return;
  const r = list.getBoundingClientRect(), mid = r.left + r.width / 2;
  let best = null, bestD = 1e9;
  for (const c of list.children) {
    const cr = c.getBoundingClientRect();
    const d = (cr.left + cr.width / 2 - mid) / cr.width;
    const ad = Math.min(Math.abs(d), 1.6);
    if (!reduceMotion) c.style.setProperty("--d", ad.toFixed(3));
    if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = c; }
  }
  for (const c of list.children) c.classList.toggle("is-center", c === best);
}
function onCarScroll() { cancelAnimationFrame(carRAF); carRAF = requestAnimationFrame(updateCarousel); }
function step(dir) {
  const list = $("#list"), card = list.children[0];
  if (!card) return;
  list.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: reduceMotion ? "auto" : "smooth" });
}

/* ---------- Ficha ---------- */
function openSheet(dlg) {
  dlg.classList.remove("closing");
  dlg.showModal();
  const panel = dlg.querySelector(".sheet__panel");
  panel.setAttribute("tabindex", "-1"); panel.focus({ preventScroll: true });
  requestAnimationFrame(() => requestAnimationFrame(() => dlg.classList.add("open")));
}
function closeSheet(dlg) {
  if (!dlg.open) return;
  if (dlg.id === "detail") setTimeout(updateBadges, 320);
  dlg.classList.add("closing"); dlg.classList.remove("open");
  setTimeout(() => { dlg.close(); dlg.classList.remove("closing"); }, reduceMotion ? 0 : 280);
}

function openDetail(id) {
  const p = all().find((x) => x.id === id);
  if (!p) return;
  const pf = perfil(p);
  const has = !!p.acordes?.length;
  const topSeason = SEASONS.reduce((a, s) => (pf.temporadas[s.k] > pf.temporadas[a.k] ? s : a), SEASONS[0]);
  const tone = acorde(p.acordes?.[0]?.[0]).c;
  const maxV = Math.max(1, ...(p.acordes || []).map((a) => a[1]));
  const accords = (p.acordes || []).slice(0, 8).map(([a, v], n) =>
    `<div style="--c:${acorde(a).c};--v:${(v / maxV).toFixed(3)};--n:${n}"><span>${esc(a)}</span><em></em></div>`).join("");
  const tiers = [["salida", "Salida"], ["corazon", "Corazón"], ["fondo", "Fondo"], ["general", "Principales"]]
    .filter(([k]) => p.notas?.[k]?.length)
    .map(([k, l]) => `<div class="dc__tier"><b>${l}</b><p>${p.notas[k].map(esc).join(", ")}</p></div>`).join("");
  const seasonIcons = SEASONS.map((s) => `<span class="${has && (s === topSeason || pf.temporadas[s.k] >= 0.8) ? "on" : ""}" title="${s.label}" aria-label="${s.label}">${icon(s.icon)}</span>`).join("");
  const night = pf.nocheLvl > pf.dia;
  const goodSeasons = SEASONS.filter((s) => pf.temporadas[s.k] >= 0.8).map((s) => s.label.toLowerCase());
  const isLocal = state.locales.some((x) => x.id === p.id);
  const meta = [p.concentracion, p.anio].filter(Boolean).map(esc).join(" · ");
  const mist = reduceMotion ? "" : Array.from({ length: 30 }, () => {
    const ang = (-90 + (Math.random() * 110 - 55)) * Math.PI / 180;   // hacia arriba y a los costados
    const dist = 30 + Math.random() * 70;
    return `<i style="--dx:${(Math.cos(ang) * dist).toFixed(0)}px;--dy:${(Math.sin(ang) * dist).toFixed(0)}px;--s:${(2 + Math.random() * 3.5).toFixed(2)};--t:${(0.15 + Math.random() * 0.35).toFixed(2)}s"></i>`;
  }).join("") + "<b></b>";

  $("#detail-body").innerHTML = `
    <button class="sheet__close dc__close" data-close aria-label="Cerrar">${icon("i-x")}</button>
    <article class="dc" style="--oc:var(--${esc(p.dueno)});--tone:${tone}">
      <div class="dc__top">
      <div class="dc__img"><div class="dc__glow"></div>${imgHTML(p, true)}<div class="mist" aria-hidden="true">${mist}</div></div>
      <div class="dc__head">
        <span class="dc__owner">${OWNERS[p.dueno] || ""}</span>
        <h2 class="dc__name" id="d-name">${esc(p.nombre)}</h2>
        <p class="dc__brand">${esc(p.marca)}</p>
        ${meta ? `<p class="dc__meta">${meta}</p>` : ""}
        ${p.inspiradoEn ? `<p class="dc__insp">Inspirado en ${esc(p.inspiradoEn)}</p>` : ""}
        ${has ? `<div class="dc__when">
          <div class="dc__icons">${seasonIcons}</div><div class="dc__icons"><span class="${night ? "" : "on"}" title="Día" aria-label="Día">${icon("i-sun")}</span><span class="${night ? "on" : ""}" title="Noche" aria-label="Noche">${icon("i-moon")}</span></div>
          <p class="dc__ideal">Ideal en <b>${(goodSeasons.length ? goodSeasons : [topSeason.label.toLowerCase()]).join(" y ")}</b>, de ${night ? "noche" : "día"}, con <b>${pf.ideal[0]}° a ${pf.ideal[1]}°</b>.</p>
        </div>` : ""}
        ${p.url || isLocal ? `<div class="dc__links">
          ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">Fragrantica ${icon("i-external")}</a>` : ""}
          ${isLocal ? `<button class="danger" data-del="${esc(p.id)}">Quitar</button>` : ""}
        </div>` : ""}
      </div>
      </div>
      <div class="dc__bottom" data-pid="${esc(p.id)}">
        <div class="dc__pane dc__pane--info">
          <div class="dc__tile">
            <p class="dc__label">Acordes</p>
            ${has ? `<div class="dc__acc">${accords}</div>` : `<p class="dc__empty">Todavía no tenemos sus notas.</p>`}
          </div>
          <div class="dc__tile">
            <p class="dc__label">Notas</p>
            ${tiers ? `<div class="dc__notes">${tiers}</div>` : `<p class="dc__empty">Sin datos todavía.</p>`}
          </div>
        </div>
        <section class="dc__pane dc__pane--op" aria-label="Mi opinión"></section>
      </div>
    </article>`;
  opUI.editar = false; opUI.notaEdit = null; opUI.pend = null;
  renderOpinion(p.id);
  wireImages($("#detail-body"));
  openSheet($("#detail"));
}
/* ---------- Mi opinión: calificación en frasquitos y notas (en el celular y, con la clave de la casa, compartidas) ---------- */
const OPIN_KEY = "pf.opinion";
function opiniones() { try { return JSON.parse(localStorage.getItem(OPIN_KEY) || "{}"); } catch { return {}; } }
function opinion(id) { return opiniones()[id] || { nota: 0, comentarios: [] }; }
function guardarOpinion(id, o, cambio) {
  const all = opiniones();
  if (!o.nota && !o.comentarios?.length) delete all[id]; else all[id] = o;
  try { localStorage.setItem(OPIN_KEY, JSON.stringify(all)); } catch { toast("No se pudo guardar en este celular"); }
  if (cambio && clave()) { encolar({ ...cambio, id }); sincronizar(); }
}
/* ---------- Compartido en la nube (Vercel + Upstash), protegido con la clave de la casa ---------- */
const CLAVE_KEY = "pf.clave", PEND_KEY = "pf.pend";
const QUIEN_KEY = "pf.quien";
const quien = () => { try { const q = localStorage.getItem(QUIEN_KEY); return q === "david" || q === "cecilia" ? q : ""; } catch { return ""; } };
const clave = () => { try { return localStorage.getItem(CLAVE_KEY) || ""; } catch { return ""; } };
const pendientes = () => { try { return JSON.parse(localStorage.getItem(PEND_KEY) || "[]"); } catch { return []; } };
const setPend = (l) => { try { localStorage.setItem(PEND_KEY, JSON.stringify(l)); } catch {} };
function encolar(c) {
  let l = pendientes();
  if (c.accion === "nota") l = l.filter((x) => !(x.accion === "nota" && x.id === c.id));
  l.push(c); setPend(l);
}
async function api(method, body, k = clave()) {
  const r = await fetch("api/opinion", { method, cache: "no-store", headers: { "x-clave": k, ...(body ? { "Content-Type": "application/json" } : {}) }, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 401) { const e = new Error("clave"); e.code = 401; throw e; }
  if (!r.ok) { const e = new Error("red"); e.code = r.status; throw e; }
  return r.json();
}
let sincronizando = null;
function sincronizar() {
  if (!clave()) return Promise.resolve();
  if (sincronizando) return sincronizando.then(() => sincronizar());
  sincronizando = (async () => {
    try {
      for (let l = pendientes(); l.length; l = pendientes()) { await api("POST", l[0]); setPend(pendientes().slice(1)); }
      const { datos } = await api("GET");
      // Lo que aún no se pudo subir se mantiene como está en este celular
      const pend = new Set(pendientes().map((x) => x.id)), local = opiniones();
      pend.forEach((id) => { if (local[id]) datos[id] = local[id]; });
      const nuevo = JSON.stringify(datos), cambio = nuevo !== localStorage.getItem(OPIN_KEY);
      localStorage.setItem(OPIN_KEY, nuevo);
      if (!cambio) return;
      updateBadges();
      const pid = $(".dc__bottom")?.dataset.pid;
      if (pid && !opUI.editar && opUI.pend == null && document.activeElement?.id !== "op-text") renderOpinion(pid);
    } catch (e) {
      if (e.code === 401) { try { localStorage.removeItem(CLAVE_KEY); } catch {} toast("La clave de la casa cambió: volvé a escribirla"); }
    } finally { sincronizando = null; }
  })();
  return sincronizando;
}
async function pedirClave() {
  const k = (prompt("Escribí la clave de la casa (la misma en los dos celulares):") || "").trim();
  if (!k) return;
  try {
    await api("GET", null, k);
    localStorage.setItem(CLAVE_KEY, k);
    const local = opiniones();
    if (Object.keys(local).length) await api("POST", { accion: "importar", datos: local }, k);
    await sincronizar();
    toast(quien() ? "Listo: ahora se comparte con la familia" : "Listo. Ahora elegí quién usa este celular");
    const pid = $(".dc__bottom")?.dataset.pid; if (pid) renderOpinion(pid);
  } catch (e) {
    toast(e.code === 401 ? "Clave incorrecta" : e.code === 404 ? "Esta dirección no puede compartir: abrí la app desde Vercel" : "No se pudo conectar, probá de nuevo");
  }
}
const fmtNota = (n) => n.toLocaleString("es-PY", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const BOTTLE = `<svg viewBox="0 0 24 32" aria-hidden="true"><rect x="9" y="1" width="6" height="5" rx="1.2"/><rect x="10.5" y="6" width="3" height="3"/><rect x="3" y="9" width="18" height="22" rx="5"/></svg>`;
function frascos(n, cls = "") {
  const row = BOTTLE.repeat(10);
  return `<div class="fr ${cls}" role="slider" aria-label="Calificación" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${n}" aria-valuetext="${fmtNota(n)} de 10" tabindex="0">
    <div class="fr__row fr__row--off">${row}</div>
    <div class="fr__row fr__row--on" style="clip-path:inset(0 ${(100 - n * 10).toFixed(1)}% 0 0)">${row}</div>
  </div>`;
}
function climaAhoraResumen() {
  const w = state.weather; if (!w) return null;
  const d = WMO(w.code, w.day);
  return { temp: Math.round(w.temp), feel: Math.round(w.feel), hum: Math.round(w.hum), desc: d.t, icon: d.i };
}
// Modo de la sección: "ver" (solo lectura, no se cambia nada sin querer) o "editar"
const opUI = { editar: false, notaEdit: null, pend: null };
function renderOpinion(id) {
  const pane = $(".dc__pane--op"); if (!pane) return;
  const o = opinion(id);
  const notas = (o.comentarios || []).slice().reverse();
  const vacio = !o.nota && !notas.length;
  const editar = opUI.editar || vacio;
  const fecha = (c) => esc(new Date(c.fecha).toLocaleDateString("es-PY", { day: "numeric", month: "short", year: "numeric" }));
  const clima = (c) => c.clima ? `<span class="op__wx">${icon(c.clima.icon)} ${c.clima.temp}° · ${esc(c.clima.desc)}${c.clima.feel != null ? ` · sens. ${c.clima.feel}°` : ""}</span>` : "";
  const nota = (c) => {
    if (editar && opUI.notaEdit === c.fecha) return `
      <div class="op__note op__note--edit">
        <div class="op__meta"><span>${fecha(c)}</span>${clima(c)}</div>
        <textarea id="op-edit-text" rows="3" maxlength="400" aria-label="Editar nota">${esc(c.texto)}</textarea>
        <div class="op__note-actions">
          <button type="button" class="op__btn op__btn--plain" data-cancelnote>Cancelar</button>
          <button type="button" class="op__btn" data-savenote="${esc(c.fecha)}">Guardar cambios</button>
        </div>
      </div>`;
    return `
      <div class="op__note">
        <div class="op__meta">
          ${c.autor ? `<span class="op__who" style="--w:var(--${c.autor})">${OWNERS[c.autor] || ""}</span>` : ""}
          <span>${fecha(c)}</span>${clima(c)}
          ${editar ? `<span class="op__note-tools">
            <button class="op__tool" data-editnote="${esc(c.fecha)}" aria-label="Editar nota">${icon("i-edit")}</button>
            <button class="op__tool op__tool--del" data-delnote="${esc(c.fecha)}" aria-label="Borrar nota">${icon("i-x")}</button>
          </span>` : ""}
        </div>
        <p>${esc(c.texto)}</p>
      </div>`;
  };
  const elegir = `<span class="op__ask">¿Quién usa este celular? <button type="button" class="op__who-btn" data-quien="david">David</button><button type="button" class="op__who-btn" data-quien="cecilia">Cecilia</button></span>`;
  const sync = `<p class="op__sync">${clave()
    ? (quien() ? `${icon("i-check")} Compartido · sos <b style="color:var(--${quien()})">${OWNERS[quien()]}</b>` : `${icon("i-check")} Compartido con la familia · ${elegir}`)
    : `Guardado solo en este celular · <button type="button" data-sync>Compartir con la familia</button>`}</p>`;
  if (!editar) {
    pane.innerHTML = `
      <div class="op op--view">
        <div class="op__rate-top">
          <span class="dc__label">Mi opinión</span>
          <button type="button" class="op__edit" data-opedit>${icon("i-edit")} Editar</button>
        </div>
        <div class="op__score">
          <span class="op__val"><b>${o.nota ? fmtNota(o.nota) : "–"}</b><small>/10</small></span>
          ${o.nota ? frascos(o.nota, "fr--static") : `<span class="op__noscore">Sin calificar</span>`}
        </div>
        <div class="op__list">${notas.map(nota).join("") || `<p class="op__empty">Sin notas todavía. Tocá Editar para agregar una.</p>`}</div>
        ${sync}
      </div>`;
    return;
  }
  pane.innerHTML = `
    <div class="op op--edit">
      <div class="op__rate">
        <div class="op__rate-top">
          <span class="dc__label">${vacio ? "Mi opinión" : "Editando mi opinión"}</span>
          ${vacio ? `<span class="op__val"><b id="op-val">${opUI.pend ? fmtNota(opUI.pend) : "–"}</b><small>/10</small></span>` : `<button type="button" class="op__done" data-opdone>Listo</button>`}
        </div>
        <div class="op__rate-row">
          <button class="op__step" data-step="-0.1" aria-label="Bajar una décima">−</button>
          ${frascos(opUI.pend ?? (o.nota || 0))}
          <button class="op__step" data-step="0.1" aria-label="Subir una décima">+</button>
        </div>
        <p class="op__hint">${vacio ? "Deslizá sobre los frasquitos o usá − / + para los decimales." : `Calificación: <b id="op-val">${(opUI.pend ?? o.nota) ? fmtNota(opUI.pend ?? o.nota) : "–"}</b>/10 · deslizá o usá − / +`}</p>
        <div class="op__askbar" id="op-askbar" ${opUI.pend == null ? "hidden" : ""}>
          <p>¿Querés agregar un comentario?</p>
          <div>
            <button type="button" class="op__btn op__btn--soft" data-savenota>Solo guardar la calificación</button>
            <button type="button" class="op__btn" data-addcom>Agregar comentario</button>
          </div>
        </div>
      </div>
      ${clave() && !quien() ? `<p class="op__sync op__sync--ask">${elegir}</p>` : ""}
      <form class="op__form" id="op-form">
        <textarea id="op-text" rows="2" maxlength="400" placeholder="Agregar una nota: ¿qué te pareció?" aria-label="Nueva nota"></textarea>
        <button class="pill pill--blue" type="submit">Guardar</button>
      </form>
      ${notas.length ? `<div class="op__list">${notas.map(nota).join("")}</div>` : `<p class="op__empty">Cada nota guarda la fecha y el clima de ese momento.</p>`}
      ${clave() && !quien() ? `<p class="op__sync">${icon("i-check")} Compartido con la familia</p>` : sync}
    </div>`;
}
function setNota(id, n, save = true) {
  n = Math.round(clamp(n, 0, 10) * 10) / 10;
  const fr = $(".dc__pane--op .fr");
  if (fr) { fr.querySelector(".fr__row--on").style.clipPath = `inset(0 ${(100 - n * 10).toFixed(1)}% 0 0)`; fr.setAttribute("aria-valuenow", n); fr.setAttribute("aria-valuetext", fmtNota(n) + " de 10"); }
  const ov = $("#op-val"); if (ov) ov.textContent = n ? fmtNota(n) : "–";
  const tv = $("#op-tabval"); if (tv) tv.textContent = n ? " · " + fmtNota(n) : "";
  if (save) {
    opUI.pend = n === (opinion(id).nota || 0) ? null : n;
    const bar = $("#op-askbar"); if (bar) bar.hidden = opUI.pend == null;
  }
}
// Guarda la calificación pendiente (si hay). Devuelve true si guardó algo.
function guardarPend(id) {
  if (opUI.pend == null) return false;
  const o = opinion(id), n = opUI.pend; opUI.pend = null;
  if (o.nota === n) return false;
  o.nota = n; guardarOpinion(id, o, { accion: "nota", nota: n });
  return true;
}
function bindOpinion() {
  const body = $("#detail-body");
  const pidOf = () => $(".dc__bottom")?.dataset.pid;
  let drag = null;
  const valFromX = (fr, x) => { const r = fr.getBoundingClientRect(); return ((x - r.left) / r.width) * 10; };
  body.addEventListener("pointerdown", (e) => {
    const fr = e.target.closest(".dc__pane--op .fr:not(.fr--static)"); if (!fr) return;
    drag = fr; fr.setPointerCapture(e.pointerId); setNota(pidOf(), valFromX(fr, e.clientX), false); e.preventDefault();
  });
  body.addEventListener("pointermove", (e) => { if (drag) setNota(pidOf(), valFromX(drag, e.clientX), false); });
  const end = (e) => { if (!drag) return; setNota(pidOf(), valFromX(drag, e.clientX), true); drag = null; if (navigator.vibrate) navigator.vibrate(8); };
  body.addEventListener("pointerup", end); body.addEventListener("pointercancel", () => { drag = null; });
  body.addEventListener("keydown", (e) => {
    const fr = e.target.closest(".dc__pane--op .fr:not(.fr--static)"); if (!fr) return;
    const n = +fr.getAttribute("aria-valuenow");
    if (e.key === "ArrowRight" || e.key === "ArrowUp") { setNota(pidOf(), n + 0.1); e.preventDefault(); }
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") { setNota(pidOf(), n - 0.1); e.preventDefault(); }
  });
  body.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-tab]");
    if (tab) {
      const op = tab.dataset.tab === "op";
      $$(".dc__tabs [data-tab]").forEach((b) => b.setAttribute("aria-selected", b === tab));
      $(".dc__tabs").style.setProperty("--i", op ? 1 : 0);
      $(".dc__pane--info").hidden = op; $(".dc__pane--op").hidden = !op;
      return;
    }
    if (e.target.closest("[data-sync]")) { pedirClave(); return; }
    const qb = e.target.closest("[data-quien]");
    if (qb) { try { localStorage.setItem(QUIEN_KEY, qb.dataset.quien); } catch {} toast(`Listo: tus notas van a decir ${OWNERS[qb.dataset.quien]}`); renderOpinion(pidOf()); return; }

    if (e.target.closest("[data-opedit]")) { opUI.editar = true; opUI.notaEdit = null; renderOpinion(pidOf()); $(".dc__pane--op").scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
    if (e.target.closest("[data-opdone]") || e.target.closest("[data-savenota]")) {
      const id = pidOf(), hubo = guardarPend(id);
      opUI.editar = false; opUI.notaEdit = null; renderOpinion(id); updateBadges();
      if (hubo) toast("Calificación guardada");
      return;
    }
    if (e.target.closest("[data-addcom]")) {
      const t = $("#op-text"); $("#op-askbar").hidden = true;
      if (t) { t.scrollIntoView({ behavior: "smooth", block: "center" }); t.focus(); t.placeholder = "Escribí tu comentario y tocá Guardar"; }
      return;
    }
    const en = e.target.closest("[data-editnote]");
    if (en) { opUI.notaEdit = en.dataset.editnote; renderOpinion(pidOf()); const t = $("#op-edit-text"); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } return; }
    if (e.target.closest("[data-cancelnote]")) { opUI.notaEdit = null; renderOpinion(pidOf()); return; }
    const sn = e.target.closest("[data-savenote]");
    if (sn) {
      const txt = $("#op-edit-text").value.trim(); if (!txt) { $("#op-edit-text").focus(); return; }
      const id = pidOf(), o = opinion(id), fecha = sn.dataset.savenote;
      o.comentarios = (o.comentarios || []).map((c) => (c.fecha === fecha ? { ...c, texto: txt } : c));
      opUI.notaEdit = null;
      guardarOpinion(id, o, { accion: "editar", fecha, texto: txt }); renderOpinion(id); toast("Nota actualizada");
      return;
    }
    const st = e.target.closest("[data-step]");
    if (st) { setNota(pidOf(), opinion(pidOf()).nota + +st.dataset.step); return; }
    const del = e.target.closest("[data-delnote]");
    if (del && confirm("¿Borrar esta nota?")) {
      const id = pidOf(), o = opinion(id);
      o.comentarios = (o.comentarios || []).filter((c) => c.fecha !== del.dataset.delnote);
      guardarOpinion(id, o, { accion: "borrar", fecha: del.dataset.delnote }); renderOpinion(id); updateBadges();
    }
  });
  body.addEventListener("submit", (e) => {
    if (e.target.id !== "op-form") return;
    e.preventDefault();
    const txt = $("#op-text").value.trim(); if (!txt) { $("#op-text").focus(); return; }
    const id = pidOf(); guardarPend(id);
    const o = opinion(id);
    const item = { texto: txt, fecha: new Date().toISOString(), clima: climaAhoraResumen(), ...(quien() ? { autor: quien() } : {}) };
    o.comentarios = [...(o.comentarios || []), item];
    guardarOpinion(id, o, { accion: "agregar", item });
    opUI.editar = false; opUI.notaEdit = null; renderOpinion(id); updateBadges(); toast("Guardado con el clima de ahora");
  });
}

function climaFrase(pf) {
  if (pf.calor < -0.45) return "Fresco y liviano: perfecto para el calor de Asunción.";
  if (pf.calor < -0.1) return "Versátil, va bien en días templados y cálidos.";
  if (pf.calor < 0.35) return "Equilibrado: ideal en días templados y noches frescas.";
  return "Cálido e intenso: guardalo para el frío o la noche.";
}

/* ---------- Clima ---------- */
const WMO = (code, day) => {
  if (code === 0) return { t: day ? "Despejado" : "Noche despejada", i: day ? "i-sun" : "i-moon" };
  if (code <= 2) return { t: "Parcialmente nublado", i: day ? "i-cloud-sun" : "i-cloud-moon" };
  if (code === 3) return { t: "Nublado", i: "i-cloud" };
  if (code <= 48) return { t: "Neblina", i: "i-fog" };
  if (code <= 57) return { t: "Llovizna", i: "i-rain" };
  if (code <= 67) return { t: "Lluvia", i: "i-rain" };
  if (code <= 77) return { t: "Frío con nieve", i: "i-snow" };
  if (code <= 82) return { t: "Chaparrones", i: "i-rain" };
  return { t: "Tormenta", i: "i-storm" };
};

// Clima previsto para la noche: las 21 h de hoy (o la hora actual si ya es de noche)
function nocheDe(j) {
  const h = j.hourly; if (!h?.time) return null;
  const now = j.current.time.slice(0, 13);
  const hourNow = +j.current.time.slice(11, 13);
  let target = j.current.time.slice(0, 10) + "T21";
  if (hourNow >= 21 || hourNow < 5) target = now;
  const i = h.time.findIndex((t) => t.startsWith(target));
  if (i < 0) return null;
  return { feel: h.apparent_temperature[i], hum: h.relative_humidity_2m[i], code: h.weather_code[i], day: false, hora: h.time[i].slice(11, 16) };
}
function climaUsado() {
  const w = state.weather; if (!w) return null;
  if (state.momento === "noche") return w.noche || { ...w, day: false };
  return w;
}

async function loadWeather(force = false) {
  const btn = $("#weather");
  btn.classList.add("spin");
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${ASUNCION.lat}&longitude=${ASUNCION.lon}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,wind_speed_10m` +
    `&hourly=apparent_temperature,relative_humidity_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&forecast_days=2&timezone=America%2FAsuncion`;
  try {
    const cached = JSON.parse(localStorage.getItem("pf.weather2") || "null");
    if (!force && cached && Date.now() - cached.at < 15 * 60 * 1000) state.weather = cached.data;
    else {
      const r = await fetch(url, { cache: "no-store" });
      if (!r.ok) throw new Error("clima");
      const j = await r.json();
      state.weather = {
        temp: j.current.temperature_2m, feel: j.current.apparent_temperature,
        hum: j.current.relative_humidity_2m, day: !!j.current.is_day, code: j.current.weather_code,
        wind: j.current.wind_speed_10m, max: j.daily?.temperature_2m_max?.[0], min: j.daily?.temperature_2m_min?.[0],
        time: j.current.time, noche: nocheDe(j),
      };
      localStorage.setItem("pf.weather2", JSON.stringify({ at: Date.now(), data: state.weather }));
    }
    renderWeather();
  } catch {
    const cached = JSON.parse(localStorage.getItem("pf.weather2") || "null");
    if (cached) { state.weather = cached.data; renderWeather(true); }
    else {
      $("#w-desc").textContent = "Sin datos";
      $("#w-temp").classList.remove("skel");
    }
  } finally {
    setTimeout(() => btn.classList.remove("spin"), 400);
    renderRecs();
  }
}
function renderWeather(stale = false) {
  const w = state.weather;
  const d = WMO(w.code, w.day);
  $("#w-temp").textContent = Math.round(w.temp);
  $("#w-temp").classList.remove("skel");
  $("#w-desc").textContent = d.t + (stale ? " · sin conexión" : "");
  $("#w-range").textContent = w.max != null ? `Máx ${Math.round(w.max)}°  Mín ${Math.round(w.min)}°` : "";
  $("#w-icon use").setAttribute("href", "#" + d.i);
  $("#w-feel").textContent = Math.round(w.feel) + "°";
  $("#w-hum").textContent = Math.round(w.hum) + "%";
  $("#w-wind").textContent = Math.round(w.wind) + " km/h";
  const hh = w.time ? w.time.slice(11, 16) : "";
  $("#w-time").textContent = hh ? `${hh} h` : "ahora";
  const mood = w.code >= 51 ? "rain" : !w.day ? "night" : w.feel >= 31 ? "hot" : w.feel >= 25 ? "warm" : w.feel >= 17 ? "mild" : "cold";
  $("#weather").dataset.mood = mood;
}

/* ---------- Recomendación ---------- */
const OCASIONES = {
  trabajo: { si: ["cítrico", "aromático", "almizclado", "fresco", "verde", "fresco especiado", "iris", "atalcado", "lavanda", "herbal"],
             no: ["dulce", "vainilla", "gourmand", "caramelo", "cacao", "oud", "tabaco", "ron", "tropical", "miel", "cuero", "coco", "canela", "whisky"], noche: -0.25, fuerza: 1.6 },
  cita:    { si: ["vainilla", "ámbar", "dulce", "floral blanco", "rosa", "almizclado", "cálido especiado", "cacao", "tabaco", "cuero", "iris", "nardo", "whisky"],
             no: ["marino", "acuático", "ozónico", "herbal", "terpénico"], noche: 0.15 },
  salida:  { si: ["dulce", "tropical", "afrutado", "vainilla", "ámbar", "cálido especiado", "caramelo", "ron", "coco", "cuero", "canela"],
             no: ["herbal", "verde", "atalcado", "aldehídico"], noche: 0.2 },
};
function share(p, list) {
  const ac = p.acordes || []; const tot = ac.reduce((s, a) => s + a[1], 0) || 1;
  return ac.filter((a) => list.includes(a[0])).reduce((s, a) => s + a[1], 0) / tot;
}
/* Tipo de clima: no es lo mismo un calor seco que un calor húmedo o un día de lluvia.
   Con humedad el perfume proyecta más y lo dulce/denso empalaga; con lluvia templada
   van bien maderas, tierra, musgo, iris y almizcle (lo que pide la gente en Fragrantica). */
const LLUEVE = (w) => (w.code >= 51 && w.code <= 67) || (w.code >= 80 && w.code <= 82) || w.code >= 95;
const PESADOS = ["dulce", "vainilla", "gourmand", "caramelo", "cacao", "café", "miel", "ámbar", "balsámico", "oud", "cuero", "tabaco",
  "cálido especiado", "canela", "almendra", "nueces", "ron", "whisky", "animálico", "ahumado", "lactónico", "cereza"];
function tipoClima(w) {
  const lluvia = LLUEVE(w), hum = w.hum ?? 0, t = w.feel;
  if (t >= 25 && (hum >= 65 || lluvia)) return {
    id: "bochorno", ajuste: -0.22,
    si: ["cítrico", "fresco", "acuático", "marino", "verde", "aromático", "fresco especiado", "ozónico", "herbal", "lavanda", "mineral", "salado", "almizclado", "floral blanco"],
    no: PESADOS, fuerza: 1.1,
    frase: lluvia ? `Lluvia con calor húmedo (${Math.round(hum)}%): fresco y limpio, lo dulce acá empalaga.` : `Calor húmedo (${Math.round(hum)}%): fresco y limpio, lo dulce acá empalaga.`,
  };
  if (t >= 27 && hum < 50) return {
    id: "seco", ajuste: -0.08,
    si: ["cítrico", "fresco", "aromático", "fresco especiado", "verde", "tropical", "afrutado", "floral blanco", "amaderado"],
    no: ["oud", "cuero", "tabaco", "ahumado", "animálico", "balsámico", "caramelo", "cacao"], fuerza: 0.7,
    frase: `Calor seco de ${Math.round(t)}°: fresco o frutal, nada denso.`,
  };
  if (lluvia && t >= 13) return {
    id: "lluvia", ajuste: 0.08,
    si: ["amaderado", "terroso", "pachulí", "musgoso", "iris", "almizclado", "atalcado", "aromático", "especiado suave", "verde", "conífera", "violeta", "lavanda"],
    no: ["tropical", "acuático", "marino", "coco", "caramelo", "gourmand", "ozónico"], fuerza: 0.8,
    frase: `Día de lluvia y ${Math.round(t)}°: maderas, tierra y almizcle van con el olor a lluvia.`,
  };
  if (t < 16 && hum >= 70) return {
    id: "frio-humedo", ajuste: 0.08,
    si: ["ámbar", "vainilla", "amaderado", "cálido especiado", "cuero", "tabaco", "oud", "balsámico", "gourmand", "almizclado", "iris"],
    no: ["acuático", "marino", "ozónico", "cítrico", "tropical"], fuerza: 0.8,
    frase: `Frío húmedo: cálido y envolvente, que abrigue.`,
  };
  return null;
}
function ranking(owner) {
  const w = climaUsado();
  const pool = all().filter((p) => p.dueno === owner && p.acordes?.length);
  if (!w) return pool;
  const tc = tipoClima(w);
  let target = clamp((22 - w.feel) / 11, -1, 1);
  if (!w.day) target += 0.18;
  if (tc) target += tc.ajuste;
  const oc = OCASIONES[state.ocasion];
  return pool.map((p) => {
    const pf = perfil(p);
    let s = 1 - Math.abs(pf.calor - target);
    s += w.day ? 0.3 * (0.5 - pf.noche) : 0.3 * (pf.noche - 0.5);
    if (tc) s += 0.9 * share(p, tc.si) - 0.8 * tc.fuerza * share(p, tc.no);
    // Con bochorno, las versiones más concentradas (parfum, elixir, intense) pesan más
    // Rendimiento real con calor húmedo según reseñas (aguanta y no empalaga = +; se evapora o empalaga = −)
    if (tc?.id === "bochorno") s += 0.38 * (p.humedad || 0);
    else if (tc?.id === "seco") s += 0.15 * (p.humedad || 0);
    else if (tc?.id === "lluvia") s += 0.3 * (p.lluvia || 0);
    else if (tc?.id === "frio-humedo") s += 0.15 * (p.lluvia || 0);
    if (oc) {
      const f = oc.fuerza || 1;
      s += 0.55 * f * share(p, oc.si) - 0.45 * f * share(p, oc.no) + oc.noche * (pf.noche - 0.5);
      if (state.ocasion === "salida" && /parfum|elixir|intense|extrait/i.test(p.concentracion || "") && !/toilette/i.test(p.concentracion || "")) s += 0.08;
    }
    return { p, s };
  }).sort((a, b) => b.s - a.s).map((x) => x.p);
}
function porQue(p) {
  const w = climaUsado(), pf = perfil(p);
  const tops = (p.acordes || []).slice(0, 2).map((a) => a[0]).join(" y ");
  if (!w) return `Notas ${tops}.`;
  const t = Math.round(w.feel);
  let ctx;
  const extra = { trabajo: " Prolijo para el trabajo.", cita: " Seductor para una cita.", salida: " Con presencia para salir." }[state.ocasion] || "";
  if (state.momento === "noche") ctx = `Para esta noche${w.hora ? ` (${w.hora} h)` : ""}, con ${t}° de sensación.`;
  else if (!w.day && pf.noche > 0.55) ctx = `Ideal para la noche con ${t}° de sensación.`;
  else if (tipoClima(w)?.id === "bochorno" && p.humedad >= 1) ctx = `${tipoClima(w).frase.replace(/:.*/, "")}: de los que mejor aguantan la humedad sin empalagar.`;
  else if (tipoClima(w)?.id === "lluvia" && p.lluvia >= 1) ctx = `Día de lluvia y ${t}°: de los que la gente más disfruta con lluvia y fresco.`;
  else if (tipoClima(w) && share(p, tipoClima(w).si) >= 0.25) ctx = tipoClima(w).frase;
  else if (t >= 30) ctx = `Liviano y fresco para aguantar ${t}° de sensación.`;
  else if (t >= 24) ctx = `Va perfecto con este clima cálido de ${t}°.`;
  else if (t >= 16) ctx = `Ideal para un día templado de ${t}°.`;
  else ctx = `Abriga y dura más con el frío de ${t}°.`;
  return `${tops[0].toUpperCase() + tops.slice(1)}. ${ctx}${extra}`;
}
function recPick(o) {
  // Los mejores para este clima (hasta 8). Cada vez que se abre la app arranca en uno distinto
  // de los 5 primeros, y "Otra" va pasando por la lista.
  const top = ranking(o).slice(0, 8);
  if (!top.length) return { top, main: null, alts: [] };
  const start = Math.floor(state.recStart[o] * Math.min(5, top.length));
  const i = (start + state.recIdx[o]) % top.length;
  const main = top[i];
  const alts = [1, 2, 3].map((k) => top[(i + k) % top.length]).filter((p, k, a) => p !== main && a.indexOf(p) === k);
  return { top, main, alts };
}
function renderRecs(swapOwner) {
  const owners = state.owner === "todos" ? ["cecilia", "david"] : [state.owner];
  const box = $("#recs");
  box.classList.toggle("two", owners.length === 2);
  box.classList.toggle("has-open", !!state.recOpen);
  box.innerHTML = owners.map((o) => {
    let pick = recPick(o);
    if (state.weather && !state.recChecked?.[o]) {         // primera vez en esta apertura: no repetir la anterior
      state.recChecked = { ...state.recChecked, [o]: true };
      let last = null; try { last = localStorage.getItem("pf.last." + o); } catch {}
      if (pick.main && pick.main.id === last && pick.top.length > 1) { state.recIdx[o]++; pick = recPick(o); }
    }
    const { top, main: p, alts } = pick;
    if (p && state.weather) { try { localStorage.setItem("pf.last." + o, p.id); } catch {} }
    const color = `--who:var(--${o})`;
    if (!p) return `<div class="rec rec--empty" style="${color}"><span class="rec__who">${OWNERS[o]}</span><p class="rec__why">Todavía no hay perfumes cargados.</p></div>`;
    const open = state.recOpen === o;
    return `<article class="rec ${open ? "open" : ""} ${swapOwner === o ? "swap" : ""}" style="${color}">
      <button class="rec__top" data-toggle="${o}" aria-expanded="${open}">
        <span class="rec__img">${imgHTML(p, true)}</span>
        <span class="rec__head">
          <span class="rec__who">${OWNERS[o]}</span>
          <span class="rec__name">${esc(p.nombre)}</span>
          <span class="rec__brand">${esc(p.marca)}</span>
        </span>
        <svg class="ic rec__chev" aria-hidden="true"><use href="#i-chevron"/></svg>
      </button>
      ${open ? `<div class="rec__more">
        <p class="rec__why">${esc(porQue(p))}</p>
        <div class="rec__actions">
          <button class="pill pill--tint" data-open="${esc(p.id)}">Ver ficha</button>
          ${top.length > 1 ? `<button class="pill pill--gray" data-next="${o}">${icon("i-refresh")} Otra</button>` : ""}
        </div>
        <div class="chips chips--oc" role="radiogroup" aria-label="Ocasión">
          ${[["todas", "Cualquier ocasión"], ["trabajo", "Trabajo"], ["cita", "Cita"], ["salida", "Salida"]].map(([k, l]) =>
            `<button class="chip" role="radio" aria-checked="${state.ocasion === k}" data-o="${k}">${l}</button>`).join("")}
        </div>
        ${alts.length ? `<div class="rec__alts">
          <span class="rec__alts-label">También van bien</span>
          <div class="rec__alts-list">${alts.map((a) => `<button class="alt" data-open="${esc(a.id)}"><span class="alt__img">${imgHTML(a)}</span><span class="alt__txt"><b>${esc(a.nombre)}</b><small>${esc(a.marca)}</small></span></button>`).join("")}</div>
        </div>` : ""}
      </div>` : ""}
    </article>`;
  }).join("");
  wireImages(box);
}

/* ---------- Ruleta (al azar, sin reglas) ---------- */
let wheelRot = 0, wheelBusy = false;
function openWheel() {
  const pool = all().filter((p) => state.owner === "todos" || p.dueno === state.owner);
  if (!pool.length) return;
  const who = state.owner === "todos" ? "David y Cecilia" : OWNERS[state.owner];
  $("#wheel-body").innerHTML = `
    <div class="wh">
      <button class="sheet__close" data-close aria-label="Cerrar">${icon("i-x")}</button>
      <p class="wh__eyebrow">Ruleta · ${esc(who)}</p>
      <h2 class="wh__title" id="wheel-title">¿Qué perfume hoy?</h2>
      <div class="wh__stage">
        <div class="wh__pointer" id="wh-pointer" aria-hidden="true"></div>
        <svg class="wh__wheel" id="wh-wheel" viewBox="-150 -150 300 300" role="img" aria-label="Ruleta de perfumes"></svg>
        <button class="wh__hub" id="wh-spin" aria-label="Girar">Girar</button>
      </div>
      <div class="wh__result" id="wh-result" aria-live="polite"><p class="wh__hint">Tocá «Girar» en el centro</p></div>
    </div>`;
  wheelRot = 0; buildWheel(pool);
  $("#wh-spin").addEventListener("click", () => spinWheel(pool));
  openSheet($("#wheel"));
}
function buildWheel(pool) {
  const n = Math.min(12, pool.length);
  const picks = [...pool].sort(() => Math.random() - 0.5).slice(0, n);
  const seg = 360 / n, R = 146;
  const pt = (ang, r) => { const a = (ang - 90) * Math.PI / 180; return [(Math.cos(a) * r).toFixed(2), (Math.sin(a) * r).toFixed(2)]; };
  const shades = ["#F8E7EC", "#E9F1FB", "#FBF1DF", "#EAF5EC", "#F1ECFA", "#FDEBE3"];
  const svg = $("#wh-wheel");
  svg.innerHTML = picks.map((p, i) => {
    const a0 = i * seg, a1 = a0 + seg, mid = a0 + seg / 2;
    const [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R);
    const path = n === 1 ? `<circle r="${R}" fill="${shades[0]}"/>` :
      `<path d="M0 0 L${x0} ${y0} A${R} ${R} 0 ${seg > 180 ? 1 : 0} 1 ${x1} ${y1} Z" fill="${shades[i % shades.length]}" stroke="#fff" stroke-width="2"/>`;
    const dot = pt(mid, R - 13);
    const name = p.nombre.length > 15 ? p.nombre.slice(0, 14) + "…" : p.nombre;
    return `<g>${path}
      <circle cx="${dot[0]}" cy="${dot[1]}" r="4.5" fill="${acorde(p.acordes?.[0]?.[0]).c}" stroke="#fff" stroke-width="1"/>
      <text transform="${mid < 180 ? `rotate(${mid - 90}) translate(${R - 26} 0)` : `rotate(${mid - 90}) translate(${R - 26} 0) rotate(180)`}" text-anchor="${mid < 180 ? "end" : "start"}" dominant-baseline="middle" class="wh__label">${esc(name)}</text></g>`;
  }).join("") + `<circle r="${R}" fill="none" stroke="rgba(0,0,0,.06)" stroke-width="1"/>`;
  svg.dataset.n = n; svg._picks = picks;
  svg.style.transition = "none"; svg.style.transform = "rotate(0deg)";
}
function spinWheel(pool) {
  if (wheelBusy) return;
  const svg = $("#wh-wheel");
  if (svg.dataset.spun) return;
  const picks = svg._picks, n = picks.length, seg = 360 / n;
  const win = Math.floor(Math.random() * n);
  const jitter = (Math.random() - 0.5) * seg * 0.7;
  const target = 360 * (6 + Math.floor(Math.random() * 3)) + (360 - (win * seg + seg / 2)) + jitter;
  wheelBusy = true; svg.dataset.spun = "1";
  $("#wh-result").innerHTML = `<p class="wh__hint">Girando…</p>`; $("#wh-spin").disabled = true;
  const dur = reduceMotion ? 10 : 4800;
  svg.style.transition = `transform ${dur}ms cubic-bezier(.12, .66, .1, 1)`;
  requestAnimationFrame(() => { svg.style.transform = `rotate(${target}deg)`; });
  // "tic" de la aguja al pasar cada porción
  const pointer = $("#wh-pointer"); let lastSeg = -1, t0 = performance.now();
  const tick = () => {
    const m = getComputedStyle(svg).transform;
    if (m && m !== "none") {
      const [a, b] = m.slice(7, -1).split(",").map(Number);
      const ang = ((Math.atan2(b, a) * 180 / Math.PI) + 360) % 360;
      const s = Math.floor(((360 - ang) % 360) / seg);
      if (s !== lastSeg) { lastSeg = s; pointer.classList.remove("tick"); void pointer.offsetWidth; pointer.classList.add("tick"); }
    }
    if (wheelBusy && performance.now() - t0 < dur + 200) requestAnimationFrame(tick);
  };
  if (!reduceMotion) requestAnimationFrame(tick);
  setTimeout(() => {
    const p = picks[win];
    if (navigator.vibrate) navigator.vibrate([18, 40, 30]);
    const stage = $(".wh__stage");
    stage.insertAdjacentHTML("beforeend", `<div class="wh__win" style="--tone:${acorde(p.acordes?.[0]?.[0]).c}"><div class="wh__win-img">${imgHTML(p, true)}</div></div>`);
    wireImages(stage);
    $("#wh-result").innerHTML = `<p class="wh__winner"><span>¡Salió!</span><b>${esc(p.nombre)}</b><small>${esc(p.marca)} · ${OWNERS[p.dueno] || ""}</small></p>`;
    confetti($("#wheel"));
    setTimeout(() => {
      wheelBusy = false;
      if (!$("#wheel").open) return;
      closeSheet($("#wheel"));
      setTimeout(() => openDetail(p.id), 320);
    }, reduceMotion ? 1200 : 2600);
  }, dur + 60);
}

function confetti(host) {
  if (reduceMotion) return;
  const cv = document.createElement("canvas");
  cv.className = "confetti"; host.appendChild(cv);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr;
  const ctx = cv.getContext("2d");
  const colors = ["#E0306A", "#0A84FF", "#F2C94C", "#34C759", "#AF52DE", "#FF9500", "#FFFFFF"];
  const stage = host.querySelector(".wh__stage")?.getBoundingClientRect();
  const cx = (stage ? stage.left + stage.width / 2 : innerWidth / 2) * dpr, cy = (stage ? stage.top + stage.height / 2 : innerHeight / 2) * dpr;
  const parts = Array.from({ length: 170 }, () => {
    const a = Math.random() * Math.PI * 2, v = (6 + Math.random() * 13) * dpr;
    return { x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6 * dpr, w: (6 + Math.random() * 6) * dpr, h: (9 + Math.random() * 9) * dpr,
      r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: colors[(Math.random() * colors.length) | 0], f: Math.random() * 6 };
  });
  const t0 = performance.now();
  (function frame(t) {
    const k = (t - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.38 * dpr; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.f += 0.15;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(Math.cos(p.f), 1);
      ctx.globalAlpha = Math.max(0, 1 - Math.max(0, k - 1.6) / 0.9);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    }
    if (k < 2.6) requestAnimationFrame(frame); else cv.remove();
  })(t0);
}

/* ---------- Agregar (solo en este dispositivo) ---------- */
function parseFragrantica(u) {
  const m = String(u).match(/fragrantica\.[a-z.]+\/perfume\/([^/]+)\/(.+)-(\d+)\.html/i);
  if (!m) return null;
  const clean = (s) => decodeURIComponent(s).replace(/-/g, " ").trim();
  return { marca: clean(m[1]), nombre: clean(m[2]), fragranticaId: +m[3] };
}
let picked = [];
function renderPick() {
  $("#pick").innerHTML = Object.keys(ACORDES).map((a) => {
    const i = picked.indexOf(a);
    return `<button type="button" data-a="${esc(a)}" aria-pressed="${i >= 0}" style="--c:${ACORDES[a].c}">${esc(a)}${i >= 0 ? ` <b>${i + 1}</b>` : ""}</button>`;
  }).join("");
}
function openAdd() {
  picked = []; renderPick();
  $("#add-form").reset(); $("#add-error").textContent = "";
  const h = $("#url-hint"); h.classList.remove("ok");
  h.textContent = "Abrí el perfume en Fragrantica, copiá el link y pegalo acá. La foto, el nombre y la marca salen solos.";
  openSheet($("#add"));
}

/* ---------- Eventos ---------- */
function setOwner(o, save = true) {
  state.owner = o;
  if (save) localStorage.setItem(LS.owner, o);
  const btns = $$(".seg__btn");
  btns.forEach((b, i) => { const on = b.dataset.owner === o; b.setAttribute("aria-checked", on); if (on) $(".seg__pill").style.setProperty("--i", i); });
  $("#notice").hidden = !state.base.some((p) => p.ejemplo && (o === "todos" || p.dueno === o));
  renderRecs(); renderList();
}
function setView(v, animate = true) {
  state.view = v; localStorage.setItem(LS.view, v);
  $$(".viewtoggle button").forEach((b) => b.setAttribute("aria-checked", b.dataset.view === v));
  const go = () => renderList();
  if (animate && document.startViewTransition && !reduceMotion) document.startViewTransition(go); else go();
}

function bind() {
  $$(".seg__btn").forEach((b) => b.addEventListener("click", () => setOwner(b.dataset.owner)));
  $$(".viewtoggle button").forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));
  $("#chips").addEventListener("click", (e) => {
    const c = e.target.closest(".chip"); if (!c) return;
    state.filtro = c.dataset.f;
    $$(".chip").forEach((x) => x.setAttribute("aria-checked", x === c));
    renderList();
  });
  let qt; $("#q").addEventListener("input", (e) => { clearTimeout(qt); qt = setTimeout(() => { state.q = e.target.value; renderList(); }, 150); });
  $("#list").addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) openDetail(c.dataset.id); });
  $("#list").addEventListener("scroll", onCarScroll, { passive: true });
  addEventListener("resize", onCarScroll, { passive: true });
  $("#prev").addEventListener("click", () => step(-1));
  $("#next").addEventListener("click", () => step(1));
  $("#list").addEventListener("keydown", (e) => {
    if (state.view !== "carrusel") return;
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
  $("#recs").addEventListener("click", (e) => {
    const t = e.target.closest("[data-toggle]");
    if (t) { state.recOpen = state.recOpen === t.dataset.toggle ? null : t.dataset.toggle; renderRecs(); return; }
    const oc = e.target.closest("[data-o]");
    if (oc) { state.ocasion = oc.dataset.o; state.recIdx = { david: 0, cecilia: 0 }; renderRecs(); return; }
    const o = e.target.closest("[data-open]"); if (o) return openDetail(o.dataset.open);
    const n = e.target.closest("[data-next]");
    if (n) { state.recIdx[n.dataset.next]++; renderRecs(n.dataset.next); }
  });
  $("#weather").addEventListener("click", () => loadWeather(true));
  $("#momento").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    state.momento = b.dataset.m;
    $$("#momento button").forEach((x) => x.setAttribute("aria-checked", x === b));
    $("#momento").style.setProperty("--i", state.momento === "noche" ? 1 : 0);
    state.recIdx = { david: 0, cecilia: 0 }; renderRecs();
  });
  $("#open-wheel").addEventListener("click", openWheel);
  $("#wheel-body").addEventListener("click", (e) => {
    const b = e.target.closest("[data-wopen]"); if (!b) return;
    closeSheet($("#wheel")); setTimeout(() => openDetail(b.dataset.wopen), 300);
  });

  // Hojas: cerrar con botón, tocando afuera o con Escape
  $$(".sheet").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg || e.target.closest("[data-close]")) closeSheet(dlg);
      const del = e.target.closest("[data-del]");
      if (del) {
        state.locales = state.locales.filter((x) => x.id !== del.dataset.del);
        localStorage.setItem(LS.locales, JSON.stringify(state.locales));
        closeSheet(dlg); renderList(); renderRecs(); toast("Perfume quitado");
      }
    });
    dlg.addEventListener("cancel", (e) => { e.preventDefault(); closeSheet(dlg); });
  });
  // Deslizar hacia abajo para cerrar la ficha en celular
  let y0 = null;
  $("#detail-body").addEventListener("touchstart", (e) => { y0 = $("#detail-body").scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  $("#detail-body").addEventListener("touchend", (e) => { if (y0 != null && e.changedTouches[0].clientY - y0 > 90) closeSheet($("#detail")); y0 = null; }, { passive: true });

  // Agregar
  $("#open-add").addEventListener("click", openAdd);
  $("#pick").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const a = b.dataset.a, i = picked.indexOf(a);
    if (i >= 0) picked.splice(i, 1); else if (picked.length < 8) picked.push(a);
    renderPick();
  });
  $("#add-form").url.addEventListener("input", (e) => {
    const info = parseFragrantica(e.target.value), h = $("#url-hint");
    if (info) { h.textContent = `${info.marca} · ${info.nombre}`; h.classList.add("ok"); }
    else { h.classList.remove("ok"); }
  });
  $("#add-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, info = parseFragrantica(f.url.value);
    if (!info) { $("#add-error").textContent = "Ese link no parece de un perfume de Fragrantica."; return; }
    const id = "local-" + info.fragranticaId + "-" + f.dueno.value;
    if (all().some((p) => p.id === id || (p.fragranticaId === info.fragranticaId && p.dueno === f.dueno.value))) {
      $("#add-error").textContent = "Ese perfume ya está en la colección."; return;
    }
    const p = { id, dueno: f.dueno.value, ...info, url: f.url.value.trim(),
      acordes: picked.map((a, i) => [a, 100 - i * 11]), notas: {} };
    state.locales.push(p);
    localStorage.setItem(LS.locales, JSON.stringify(state.locales));
    closeSheet($("#add")); renderList(); renderRecs();
    toast(`${info.nombre} agregado`);
  });
}

/* ---------- Inicio ---------- */
function setupChrome() {
  const d = new Date();
  $("#today").textContent = d.toLocaleDateString("es-PY", { weekday: "long", day: "numeric", month: "long" });
  const nav = $("#nav");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => nav.classList.toggle("is-scrolled", !e.isIntersecting), { rootMargin: "-44px 0px 0px 0px" }).observe($("#big-title"));
  }
}

/* ---------- Tamaño (zoom) de la app ---------- */
const ZOOMS = [0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3];
// Hasta dónde se puede agrandar sin que la pantalla quede angosta (mínimo 360 px de ancho útil)
const zoomMax = () => Math.max(1, Math.floor((innerWidth / 360) * 10 + 1e-6) / 10);
function aplicarZoom(z) {
  z = Math.min(z, zoomMax());
  document.documentElement.style.zoom = "";
  $$(".page, .nav, .sheet__panel").forEach((el) => { el.style.zoom = z === 1 ? "" : z; });
  document.documentElement.style.setProperty("--z", z);
  const mas = $('[data-z="+"]'), menos = $('[data-z="-"]');
  if (mas) mas.disabled = ZOOMS.filter((x) => x > z && x <= zoomMax()).length === 0;
  if (menos) menos.disabled = z <= ZOOMS[0];
  try { localStorage.setItem("pf.zoom", z); } catch {}
  const v = $("#zoom-val"); if (v) v.textContent = Math.round(z * 100) + "%";
  requestAnimationFrame(updateCarousel);
}
function bindZoom() {
  let z = +(localStorage.getItem("pf.zoom") || 1); if (!ZOOMS.includes(z)) z = 1;
  aplicarZoom(z);
  const pop = $("#zoom-pop");
  $("#zoom-btn").addEventListener("click", (e) => { e.stopPropagation(); pop.hidden = !pop.hidden; $("#zoom-btn").setAttribute("aria-expanded", !pop.hidden); });
  pop.addEventListener("click", (e) => {
    e.stopPropagation();
    const b = e.target.closest("[data-z]"); if (!b) return;
    const cur = +(localStorage.getItem("pf.zoom") || 1);
    let i = ZOOMS.indexOf(cur); if (i < 0) i = ZOOMS.indexOf(1);
    if (b.dataset.z === "+") { if (ZOOMS[i + 1] && ZOOMS[i + 1] <= zoomMax()) i++; }
    else if (b.dataset.z === "-") i = Math.max(0, i - 1);
    else i = ZOOMS.indexOf(1);
    aplicarZoom(ZOOMS[i]);
  });
  const cerrar = () => { if (pop.hidden) return; pop.hidden = true; $("#zoom-btn").setAttribute("aria-expanded", "false"); };
  document.addEventListener("click", cerrar);
  addEventListener("scroll", cerrar, { passive: true });
}

/* Carrusel automático: si nadie toca la pantalla por 20 s, avanza solo */
let idleT = 0, autoT = 0;
function stopAuto() {
  clearInterval(autoT); autoT = 0; clearTimeout(idleT);
  idleT = setTimeout(startAuto, 20000);
}
function startAuto() {
  if (reduceMotion || state.view !== "carrusel" || document.hidden || $("#detail").open || $("#wheel").open || $("#add").open) { stopAuto(); return; }
  autoT = setInterval(() => {
    const list = $("#list");
    if (state.view !== "carrusel" || $("#detail").open || $("#wheel").open) return stopAuto();
    if (list.scrollLeft + list.clientWidth >= list.scrollWidth - 8) list.scrollTo({ left: 0, behavior: "smooth" });
    else step(1);
  }, 3200);
}
["pointerdown", "touchstart", "wheel", "keydown"].forEach((ev) => addEventListener(ev, stopAuto, { passive: true }));
document.addEventListener("visibilitychange", stopAuto);

async function init() {
  try { setupChrome(); bind(); bindOpinion(); bindZoom(); } catch (e) { console.error(e); }
  setView(state.view, false);
  try {
    const r = await fetch("data/perfumes.json", { cache: "no-cache" });
    const j = await r.json();
    state.base = j.perfumes || [];
    state.ejemplo = !!j.ejemplo || state.base.some((p) => p.ejemplo);
  } catch { state.base = []; }
  if (state.ejemplo) {
    const n = $("#notice");
    n.hidden = false;
    const dueEj = [...new Set(state.base.filter((p) => p.ejemplo).map((p) => OWNERS[p.dueno]))];
    n.textContent = dueEj.length === 1
      ? `Los perfumes de ${dueEj[0]} son de ejemplo por ahora. Cuando pases su lista, se reemplazan por los suyos.`
      : "Estos son perfumes de ejemplo. Cuando pases la lista de David y Cecilia, se reemplazan por los suyos.";
  }
  setOwner(state.owner, false);
  stopAuto();
  loadWeather();
  sincronizar();
  setInterval(() => { if (document.visibilityState === "visible") sincronizar(); }, 60 * 1000);
  addEventListener("online", () => sincronizar());
  setInterval(() => { if (document.visibilityState === "visible") loadWeather(); }, 15 * 60 * 1000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { loadWeather(); sincronizar(); } });

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}
init();
globalThis.__pf = { ranking, porQue }; // para pruebas
