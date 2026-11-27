/* =========================================================
   Homie's Food Corner — interacción y animaciones (GSAP)
   ---------------------------------------------------------
   EDITA AQUÍ: teléfono de WhatsApp, horarios, productos,
   precios de la tienda y reseñas.
   ========================================================= */
const CONFIG = {
  // Número de WhatsApp que recibe pedidos, reservas de merch y eventos (sin + ni espacios)
  whatsapp: '34641531117',
  // Horario (0 = domingo … 6 = sábado)
  openDays: [1, 2, 3, 4, 5],
  blocks: [['08:30', '12:30'], ['13:00', '15:30']],
  // Minutos mínimos de antelación para recoger
  pickupLeadMin: 20,
};

// Carta oficial de Homie's (precios de la carta publicada; revísalos si cambian)
const ORDER_MENU = [
  { group: 'Tostadas Homies', note: 'veganas si lo pides', items: [
    { id: 'hummus', name: 'Hummus remolacha', price: 6.5, desc: 'Halloumi, tahini con miel y lima' },
    { id: 'pistacho', name: 'Pistacho & fresas', price: 6.5, desc: 'Aguacate, queso de cabra, crema de pistacho' },
    { id: 'salmon', name: 'Salmón y majado', price: 6.5, desc: 'Tomate rallado, cúrcuma, eneldo y jengibre' },
    { id: 'salvia', name: 'Salvia & mazorca', price: 3.9, desc: 'Mantequilla de salvia y mazorca braseada' },
    { id: 'sixpack', name: 'Six pack', price: 3.9, desc: 'Chocolate 85 %, AOVE y sal en escamas' },
  ]},
  { group: 'Clásicas, bowls y energy balls', note: 'extras en notas', items: [
    { id: 'clasica', name: 'Tostada clásica con AOVE', price: 1.4, desc: 'Dinos los extras en notas: tomate, aguacate, jamón…' },
    { id: 'bowl-s', name: 'Bowl pequeño', price: 4.9, desc: 'Sin gluten. Base y crema en notas' },
    { id: 'bowl-l', name: 'Bowl grande', price: 7.9, desc: 'Sin gluten. Base y crema en notas' },
    { id: 'pella', name: 'Pella canaria', price: 1.5, desc: 'Gofio, plátano y lima' },
  ]},
  { group: 'Specialty coffee', note: 'vaca, sin lactosa o avena', items: [
    { id: 'espresso', name: 'Espresso', price: 1.6, desc: '30 ml' },
    { id: 'ristretto', name: 'Ristretto', price: 1.6, desc: '20 ml' },
    { id: 'espresso-doble', name: 'Espresso doble', price: 2.1, desc: '60 ml' },
    { id: 'cortado', name: 'Cortado', price: 1.9, desc: '' },
    { id: 'cafe-leche', name: 'Café con leche', price: 2.5, desc: '' },
    { id: 'manchada', name: 'Leche manchada', price: 2.5, desc: '' },
    { id: 'flat-white', name: 'Flat white', price: 3, desc: 'Doble shot' },
    { id: 'americano', name: 'Americano', price: 2.1, desc: 'Doble shot' },
    { id: 'mocaccino', name: 'Mocaccino', price: 3, desc: 'Chocolate 85 % y cacao' },
  ]},
  { group: 'Hot', note: 'matcha, chai y más', items: [
    { id: 'matcha', name: 'Matcha latte', price: 3.2, desc: '' },
    { id: 'dirty-matcha', name: 'Dirty matcha latte', price: 3.9, desc: 'Con shot de café' },
    { id: 'golden', name: 'Golden milk', price: 3.2, desc: 'Cúrcuma, pimienta, canela, jengibre' },
    { id: 'pink', name: 'Pink milk', price: 3.2, desc: 'Remolacha y canela' },
    { id: 'chai', name: 'Chai latte', price: 3.2, desc: 'Ecológico y sin azúcar' },
    { id: 'cacao', name: 'Cacao latte 85 %', price: 2.5, desc: '' },
    { id: 'te-verde', name: 'Té verde', price: 2.2, desc: '' },
    { id: 'te-negro', name: 'Té negro', price: 2.2, desc: '' },
    { id: 'infusion', name: 'Infusión antiinflamatoria', price: 2.2, desc: 'Hinojo, manzanilla, anís…' },
  ]},
  { group: 'Cold y shots', note: 'para llevar fresquito', items: [
    { id: 'iced-latte', name: 'Iced latte', price: 3.5, desc: '' },
    { id: 'iced-americano', name: 'Iced americano', price: 2.6, desc: '' },
    { id: 'iced-matcha', name: 'Iced matcha latte', price: 3.8, desc: '' },
    { id: 'iced-dirty', name: 'Iced dirty matcha', price: 4.5, desc: '' },
    { id: 'iced-chai', name: 'Iced chai latte', price: 3.8, desc: '' },
    { id: 'kombucha', name: 'Kombucha', price: 3.5, desc: '' },
    { id: 'agua', name: 'Agua o Vichy', price: 2, desc: '' },
    { id: 'naranja', name: 'Zumo de naranja de la terreta', price: 2, desc: '' },
    { id: 'vitamin', name: 'Vitamin shot', price: 2, desc: 'Zanahoria, limón, cúrcuma, jengibre' },
  ]},
  { group: 'Mediodía', note: '13:00 a 15:30', items: [
    { id: 'menu-dia', name: 'Menú del día', price: null, desc: 'Primero y segundo de mercado. Precio en el local' },
  ]},
];

// Precios orientativos: AJÚSTALOS a los reales
const PRODUCTS = [
  {
    id: 'gorra', name: 'Gorra Fxck Normal', price: 29, img: 'img/ropa-1-gorra-900.webp', srcset: 'img/ropa-1-gorra-600.webp 600w, img/ropa-1-gorra-900.webp 900w', badge: 'Bordada',
    alt: 'Gorra marrón de Homie\'s con el bordado Fxck normal, we want magic',
    desc: 'Marrón café con «Fxck normal, we want magic» bordado al frente. Para los días en los que lo normal se queda corto.',
    colors: [{ name: 'Marrón café', hex: '#4a3a33' }], sizes: ['Única'],
  },
  {
    id: 'oido', name: 'Camiseta Oído Homie', price: 35, img: 'img/ropa-2-1000.webp', srcset: 'img/ropa-2-600.webp 600w, img/ropa-2-1000.webp 1000w', badge: 'Bordado en la espalda',
    alt: 'Espalda de camiseta gris jaspeada con el bordado Oído Homie y un cuchillo en llamas',
    desc: 'Gris jaspeado y el bordado «Oído Homie» con el cuchillo en llamas en la espalda. Para los que hablan el idioma de la cocina.',
    colors: [{ name: 'Gris jaspeado', hex: '#d9d8d5' }], sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'signature', name: 'Camiseta Signature', price: 35, img: 'img/ropa-3-1000.webp', srcset: 'img/ropa-3-600.webp 600w, img/ropa-3-1000.webp 1000w', badge: 'Oversize',
    alt: 'Camisetas oversize de Homie\'s en gris y marrón colgadas en la tienda',
    desc: 'Corte oversize con nuestra firma bordada en el pecho. La que se pone el equipo detrás de la barra.',
    colors: [{ name: 'Gris jaspeado', hex: '#d9d8d5' }, { name: 'Marrón café', hex: '#8a5f45' }], sizes: ['S', 'M', 'L', 'XL'],
  },
];

// Reseñas reales de la ficha de Google de Homie's (extractos; "[…]" marca texto omitido)
const REVIEWS = [
  { author: 'Elena F.', source: 'Google', stars: 5, text: 'Un entorno moderno pero a la vez acogedor y una propuesta gastronómica diferente, centrada en productos de proximidad y alimentos reales. […] Un regalo de sitio para la ciudad de Elche 🌴' },
  { author: 'EQP', source: 'Google', stars: 5, text: 'Un sitio diferente en Elche, donde no hay que ir con prisas: el rollo es otro. […] Los cafés están muy bien hechos, los shots muy ricos y las tostadas de otro mundo. […] Lo que más me gusta: que puedo disfrutar con mi peludo dentro del local ❤️' },
  { author: 'Noelia', source: 'Google', stars: 5, text: 'Del lugar/ambiente se activarán todos los sentidos. […] Probarás sabores y texturas que no habías conocido, y que no te esperabas probar un miércoles cualquiera. […] Gracias por hacer esto en Elche 🤍' },
  { author: 'Taras P.', source: 'Google', stars: 5, text: 'La calidad de la comida es excepcional: productos frescos, muy bien elaborados y, además, una propuesta saludable sin renunciar al sabor. […] Sin duda, un restaurante que cuida cada detalle y al que da gusto volver.' },
  { author: 'Pedro J. D.', source: 'Google', stars: 5, text: 'Sitio acogedor y muy buen cafe. Una terraza exterior muy agradable para hacer un breake. Los trabajadores majisimos y atentos y las tostadas de calidad. Para repetir y recomendar' },
];

/* ========================================================= */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGSAP = typeof window.gsap !== 'undefined';
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
};
const euro2 = (n) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
const euro = (n) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 });
const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const fmtMin = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const openWhatsApp = (msg) => window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');

function toast(msg) {
  const t = $('[data-toast]');
  t.textContent = msg;
  if (!hasGSAP) return;
  gsap.killTweensOf(t);
  gsap.timeline()
    .to(t, { y: '0%', autoAlpha: 1, duration: .45, ease: 'back.out(1.6)' })
    .to(t, { y: '140%', autoAlpha: 0, duration: .35, ease: 'power2.in', delay: 2.2 });
}

/* ---------- Abierto / cerrado ---------- */
function isOpenAt(d) {
  if (!CONFIG.openDays.includes(d.getDay())) return false;
  const m = d.getHours() * 60 + d.getMinutes();
  return CONFIG.blocks.some(([a, b]) => m >= toMin(a) && m < toMin(b));
}
function renderStatus() {
  const el = $('[data-open-status]');
  if (!el) return;
  const open = isOpenAt(new Date());
  el.textContent = open ? 'Abierto ahora' : 'Cerrado ahora';
  el.classList.toggle('is-closed', !open);
}

/* =========================================================
   Sin GSAP: mostramos todo y salimos con lo básico
   ========================================================= */
if (!hasGSAP) {
  document.documentElement.classList.remove('js');
  document.body.classList.remove('is-loading');
  const sh = $('.shutter'); if (sh) sh.remove();
}

if (hasGSAP) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.set('.toast', { xPercent: -50, x: 0, left: '50%', y: '140%', autoAlpha: 0 });
}

/* =========================================================
   1. Persiana de carga + entrada del hero
   ========================================================= */
function intro() {
  const shutter = $('.shutter');
  const count = $('.shutter__count');
  const heroImg = $('.visit__layer--out img');
  const ready = new Promise((res) => {
    if (heroImg.complete) res(); else { heroImg.addEventListener('load', res, { once: true }); heroImg.addEventListener('error', res, { once: true }); }
    setTimeout(res, 3500);
  });
  const counter = { v: 0 };
  const done = () => { document.body.classList.remove('is-loading'); ScrollTrigger.refresh(); };

  if (reduced) { shutter.remove(); done(); heroIn(); return; }

  const tl = gsap.timeline();
  tl.from('.shutter__logo', { yPercent: 30, opacity: 0, duration: .8, ease: 'power3.out' })
    .to(counter, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { count.textContent = Math.round(counter.v); } }, 0);
  Promise.all([ready, new Promise((r) => tl.eventCallback('onComplete', r))]).then(() => {
    gsap.timeline({ onComplete: () => { shutter.remove(); } })
      .to('.shutter__center', { y: -30, opacity: 0, duration: .35, ease: 'power2.in' })
      .to(shutter, { yPercent: -100, duration: 1.05, ease: 'power3.inOut' }, '-=.05')
      .add(() => { done(); heroIn(); }, '-=.55');
  });
}

function heroIn() {
  const title = $('[data-hero-title]');
  const tl = gsap.timeline();
  tl.fromTo('.visit__layer--out img', { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'power3.out' }, 0);
  if (!reduced) tl.fromTo('.visit__door-tag', { autoAlpha: 0, scale: .4, rotate: -30 }, { autoAlpha: 1, scale: 1, rotate: -6, duration: .7, ease: 'back.out(2.2)' }, 1.1);
  if (!reduced) {
    const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'sl' });
    tl.from(split.lines, { yPercent: 110, duration: 1, stagger: .1, ease: 'power4.out' }, .15)
      .from(['.visit__where', '.visit__sub', '.visit__hint', '.visit__progress'], { y: 20, opacity: 0, duration: .8, stagger: .08, ease: 'power3.out' }, .35)
      .from('.nav', { y: -30, opacity: 0, duration: .8, ease: 'power3.out' }, .3);
  }
}

/* =========================================================
   2. HERO: la visita (de la calle a la barra)
   ========================================================= */
function heroVisit() {
  const stage = $('.visit__stage');
  const outLayer = $('.visit__layer--out');
  const inLayer = $('.visit__layer--in');
  const inImg = $('img', inLayer);
  const tag = $('.visit__door-tag');
  // Hueco de la puerta en la foto original (1948 x 1358 px): entre la reja y la pared de azulejo
  const IMG = { w: 1948, h: 1358, posX: .35, posY: .5 };
  const DOOR = { x: 592, y: 258, w: 190, h: 752 };
  const p = { s: 1, k: 1.35 };
  let door = null;
  let sEnd = 10;

  const measure = () => {
    const vw = stage.clientWidth; const vh = stage.clientHeight;
    const sc = Math.max(vw / IMG.w, vh / IMG.h);
    const ox = (vw - IMG.w * sc) * IMG.posX; const oy = (vh - IMG.h * sc) * IMG.posY;
    door = { x: ox + DOOR.x * sc, y: oy + DOOR.y * sc, w: DOOR.w * sc, h: DOOR.h * sc, vw, vh };
    door.cx = door.x + door.w / 2; door.cy = door.y + door.h / 2;
    sEnd = Math.max(door.cx / (door.w / 2), (vw - door.cx) / (door.w / 2), door.cy / (door.h / 2), (vh - door.cy) / (door.h / 2)) * 1.06;
    outLayer.style.transformOrigin = `${door.cx}px ${door.cy}px`;
    gsap.set(tag, { left: door.x + door.w * .55, top: Math.max(90, door.y - 46) });
  };
  const apply = () => {
    if (!door) return;
    const { cx, cy, w, h, vw, vh } = door;
    const l = cx - (w / 2) * p.s; const t = cy - (h / 2) * p.s;
    const r = vw - (cx + (w / 2) * p.s); const btm = vh - (cy + (h / 2) * p.s);
    const c = (v) => Math.max(0, v).toFixed(1);
    gsap.set(outLayer, { scale: p.s });
    inLayer.style.clipPath = `inset(${c(t)}px ${c(r)}px ${c(btm)}px ${c(l)}px)`;
    gsap.set(inImg, { scale: p.k });
  };
  measure(); apply();

  if (reduced) {
    gsap.set('.visit__layer--out, .visit__copy--out, .visit__hint, .visit__door-tag', { autoAlpha: 0 });
    inLayer.style.clipPath = 'none';
    gsap.set(inLayer, { opacity: 1 }); gsap.set(inImg, { scale: 1 });
    gsap.set('.visit__copy--in', { autoAlpha: 1 });
    return;
  }

  ScrollTrigger.addEventListener('refreshInit', () => { measure(); apply(); });
  window.addEventListener('resize', () => { measure(); apply(); });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.visit', start: 'top top', end: '+=260%', pin: true, scrub: 1, anticipatePin: 1 },
  });
  tl.to('.visit__bar-fill', { scaleX: 1, duration: 1 }, 0)
    .to(['.visit__copy--out', '.visit__hint'], { autoAlpha: 0, y: -50, duration: .14 }, 0)
    .to(tag, { autoAlpha: 0, duration: .05 }, 0)
    .to(inLayer, { opacity: 1, duration: .08 }, 0)
    .to(p, { s: () => sEnd, duration: .62, ease: 'power2.in', onUpdate: apply }, 0)
    .to(p, { k: 1.02, duration: .66, ease: 'power1.inOut', onUpdate: apply }, 0)
    .set(outLayer, { autoAlpha: 0 }, .63)
    .set('.visit__copy--in', { visibility: 'visible' }, .66)
    .from('.visit__big', { yPercent: 60, opacity: 0, rotate: -12, duration: .14, ease: 'back.out(2)' }, .66)
    .from('.visit__h1', { y: 40, opacity: 0, duration: .12, ease: 'power3.out' }, .72)
    .from('.visit__ctas .btn', { y: 30, opacity: 0, duration: .1, stagger: .03, ease: 'power3.out' }, .78)
    .to({}, { duration: .1 }, .9);
}

/* =========================================================
   3. Navbar + menú hamburguesa
   ========================================================= */
function navbar() {
  const nav = $('.nav');
  ScrollTrigger.create({
    trigger: '.marquee', start: 'top 80px',
    onEnter: () => nav.classList.add('is-solid'),
    onLeaveBack: () => nav.classList.remove('is-solid'),
  });

  const burger = $('.burger');
  const menu = $('#menu');
  const [l1, l2, l3] = $$('.burger__line', burger);
  let open = false;
  let tl;

  const build = () => {
    const r = burger.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20;
    gsap.set(menu, { clipPath: `circle(0px at ${x}px ${y}px)` });
    tl = gsap.timeline({ paused: true })
      .to(l1, { y: 7, rotate: 45, duration: .35, ease: 'power3.inOut' }, 0)
      .to(l2, { scaleX: 0, opacity: 0, duration: .2 }, 0)
      .to(l3, { y: -7, rotate: -45, duration: .35, ease: 'power3.inOut' }, 0)
      .set(menu, { visibility: 'visible' }, 0)
      .to(menu, { clipPath: `circle(${rad}px at ${x}px ${y}px)`, duration: reduced ? .01 : .8, ease: 'power3.inOut' }, 0)
      .fromTo('.menu__list a span', { yPercent: 110 }, { yPercent: 0, duration: .7, stagger: .045, ease: 'power4.out' }, .3)
      .fromTo('.menu__aside > *', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .06, ease: 'power3.out' }, .5);
  };
  build();

  const setOpen = (v) => {
    open = v;
    burger.setAttribute('aria-expanded', String(v));
    burger.setAttribute('aria-label', v ? 'Cerrar menú' : 'Abrir menú');
    menu.setAttribute('aria-hidden', String(!v));
    document.body.classList.toggle('menu-open', v);
    document.body.style.overflow = v ? 'hidden' : '';
    if (v) { build(); tl.play(0); setTimeout(() => $('.menu__list a', menu).focus({ preventScroll: true }), 400); }
    else { tl.timeScale(1.6).reverse(); }
  };
  burger.addEventListener('click', () => setOpen(!open));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { setOpen(false); burger.focus(); } });
  $$('[data-menu-link]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = a.getAttribute('href');
    setOpen(false);
    setTimeout(() => scrollToHash(target), 450);
  }));
}

function scrollToHash(hash) {
  if (hash === '#inicio') { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); return; }
  const el = $(hash);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 70;
  window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
}
function anchors() {
  $$('a[href^="#"]:not([data-menu-link])').forEach((a) => a.addEventListener('click', (e) => {
    const h = a.getAttribute('href');
    if (h.length < 2 || !$(h)) return;
    e.preventDefault();
    scrollToHash(h);
  }));
}

/* =========================================================
   4. Microanimaciones de scroll
   ========================================================= */
function reveals() {
  if (reduced) { gsap.set('[data-reveal]', { opacity: 1 }); gsap.set('[data-split]', { visibility: 'visible' }); return; }

  $$('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'sl', autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, { yPercent: 115, duration: 1.1, stagger: .09, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
      },
    });
  });

  $$('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: .95, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  $$('[data-clip]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
    const img = $('img', el);
    if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
  });

  // Tubería de la fachada que se dibuja
  const pipe = $('.pipe path');
  if (pipe) {
    const len = pipe.getTotalLength();
    gsap.fromTo(pipe, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.pipe', start: 'top 92%', end: 'top 45%', scrub: true } });
  }
  gsap.from('.wall__tile', { opacity: 0, scale: .9, duration: .7, stagger: { each: .06, grid: 'auto', from: 'start' }, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.wall', start: 'top 85%', once: true } });

  gsap.from('#tab-comer .toasts .mitem', { y: 30, opacity: 0, duration: .8, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: '.toasts', start: 'top 85%', once: true } });
  gsap.from('.bread', { scaleX: .9, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.bread', start: 'top 90%', once: true } });
  gsap.from('.chips li', { scale: .6, opacity: 0, duration: .5, stagger: .03, ease: 'back.out(2)', scrollTrigger: { trigger: '.chips', start: 'top 90%', once: true } });
  gsap.from('.event-type', { y: 50, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.event-types', start: 'top 85%', once: true } });
  gsap.from('.steps li', { x: -24, opacity: 0, duration: .7, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.steps', start: 'top 88%', once: true } });
  gsap.from('.about__photo figcaption', { scale: 0, rotate: -25, duration: .8, ease: 'back.out(2)', scrollTrigger: { trigger: '.about__photo', start: 'top 60%', once: true } });
  gsap.from('[data-polaroid]', { y: 120, rotate: -14, opacity: 0, duration: 1.2, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.final-cta', start: 'top 70%', once: true } });
  gsap.from('.shop__note', { opacity: 0, rotate: -10, scale: .8, duration: 1, ease: 'elastic.out(1, .5)', scrollTrigger: { trigger: '.shop__note', start: 'top 92%', once: true } });

  // La cinta solo se mueve cuando se ve
  ScrollTrigger.create({ trigger: '.marquee', start: 'top bottom', end: 'bottom top', onToggle: (st) => { $('.marquee__track').style.animationPlayState = st.isActive ? 'running' : 'paused'; } });

  // Manchas grises en movimiento, como pintura, moviéndose como pintura
  const blobs = $$('.blob');
  const blobTweens = blobs.map((b, i) => gsap.to(b, {
    x: gsap.utils.random(-140, 140), y: gsap.utils.random(-120, 120), scale: gsap.utils.random(.8, 1.3),
    duration: gsap.utils.random(7, 11), ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * .3, paused: true, transformOrigin: '50% 50%',
  }));
  ScrollTrigger.create({ trigger: '.events', start: 'top bottom', end: 'bottom top', onToggle: (s) => blobTweens.forEach((t) => (s.isActive ? t.play() : t.pause())) });
}

/* =========================================================
   5. Pestañas de la carta
   ========================================================= */
function tabs() {
  const btns = $$('.tabs__btn');
  const ink = $('.tabs__ink');
  const video = $('.lunch__video video');
  const moveInk = (b, instant) => {
    const x = b.offsetLeft; const w = b.offsetWidth;
    if (hasGSAP && !instant) gsap.to(ink, { x, width: w, duration: .55, ease: 'power3.inOut' });
    else { ink.style.width = `${w}px`; ink.style.transform = `translateX(${x}px)`; }
  };
  const activate = (b, focus) => {
    btns.forEach((o) => {
      const on = o === b;
      o.classList.toggle('is-active', on);
      o.setAttribute('aria-selected', String(on));
      o.tabIndex = on ? 0 : -1;
      const p = $(`#${o.getAttribute('aria-controls')}`);
      p.hidden = !on;
      if (on && hasGSAP && !reduced) gsap.fromTo(p.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power3.out', stagger: .05 });
    });
    moveInk(b);
    if (focus) b.focus();
    if (video) {
      if (b.id === 't-comida') { video.preload = 'auto'; video.play().catch(() => {}); } else video.pause();
    }
    if (hasGSAP) ScrollTrigger.refresh();
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => activate(b));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const n = btns[(i + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length];
        activate(n, true);
      }
    });
  });
  const init = () => moveInk($('.tabs__btn.is-active'), true);
  init();
  window.addEventListener('resize', init);
  document.fonts && document.fonts.ready.then(init);
}

/* =========================================================
   6. Carrusel 3D
   ========================================================= */
function carousel() {
  const root = $('[data-carousel]');
  const ring = $('.carousel__ring', root);
  const cards = $$('.carousel__card', ring);
  const n = cards.length;
  const step = 360 / n;
  const st = { auto: 0, offset: 0, scroll: 0, r: 0 };
  let visible = false;

  const layout = () => {
    const vw = window.innerWidth;
    const cw = vw < 600 ? 150 : vw < 1000 ? 220 : 290;
    root.style.setProperty('--cw', `${cw}px`);
    st.r = Math.round((cw / 2) / Math.tan(Math.PI / n) + (vw < 600 ? 18 : 40));
    cards.forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${st.r}px)`; });
  };
  const render = () => {
    const rot = -(st.auto + st.offset + st.scroll);
    ring.style.transform = `translateZ(${-st.r}px) rotateX(-7deg) rotateY(${rot}deg)`;
    cards.forEach((c, i) => {
      const a = ((i * step + rot) % 360 + 360) % 360;
      const k = (Math.cos(a * Math.PI / 180) + 1) / 2;
      c.style.opacity = (0.18 + 0.82 * k * k).toFixed(3);
      c.style.zIndex = Math.round(k * 100);
    });
  };
  layout(); render();
  window.addEventListener('resize', () => { layout(); render(); });

  const go = (dir) => {
    gsap.to(st, { offset: `+=${dir * step}`, duration: reduced ? .01 : .9, ease: 'power3.inOut', onUpdate: render });
  };
  $('[data-carousel-next]').addEventListener('click', () => go(1));
  $('[data-carousel-prev]').addEventListener('click', () => go(-1));
  root.setAttribute('tabindex', '0');
  root.setAttribute('aria-roledescription', 'carrusel');
  root.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });

  if (reduced) return;
  ScrollTrigger.create({
    trigger: '.gallery', start: 'top bottom', end: 'bottom top', scrub: true,
    onUpdate: (s) => { st.scroll = s.progress * 120; render(); },
    onToggle: (s) => { visible = s.isActive; },
  });
  gsap.ticker.add((t, dt) => { if (visible && !document.hidden) { st.auto += dt * .006; render(); } });
  gsap.from(cards, { opacity: 0, y: 80, duration: 1.1, stagger: .06, ease: 'power3.out', scrollTrigger: { trigger: root, start: 'top 80%', once: true }, clearProps: 'opacity' });
}

/* =========================================================
   7. Pedir para recoger
   ========================================================= */
function pickup() {
  const list = $('[data-order-list]');
  const lines = $('[data-ticket-lines]');
  const stamp = $('.ticket__stamp');
  const qty = {};
  const byId = {};
  $('[data-ticket-no]').textContent = `#${Math.floor(1000 + Math.random() * 9000)}`;

  list.innerHTML = ORDER_MENU.map((g, gi) => `
    <details class="order__group" ${gi === 0 ? 'open' : ''}>
      <summary><h3>${g.group} <small>${g.note}</small></h3><span class="order__count" data-group-count="${gi}"></span><span class="order__chev" aria-hidden="true"></span></summary>
      <ul class="order__list">
        ${g.items.map((it) => { byId[it.id] = { ...it, gi }; qty[it.id] = 0; return `
          <li class="order__item" data-item="${it.id}">
            <div><strong>${it.name}</strong><span>${[it.desc, it.price != null ? euro2(it.price) : ''].filter(Boolean).join(' · ')}</span></div>
            <div class="qty">
              <button type="button" data-dec aria-label="Quitar ${it.name}" disabled>−</button>
              <output aria-live="polite">0</output>
              <button type="button" data-inc aria-label="Añadir ${it.name}">+</button>
            </div>
          </li>`; }).join('')}
      </ul>
    </details>`).join('');

  $$('.order__group', list).forEach((d) => d.addEventListener('toggle', () => {
    if (d.open && hasGSAP && !reduced) gsap.from($$('.order__item', d), { y: 14, opacity: 0, duration: .45, stagger: .03, ease: 'power3.out' });
    if (hasGSAP) ScrollTrigger.refresh();
  }));

  const total = () => Object.keys(qty).reduce((t, k) => t + (byId[k].price || 0) * qty[k], 0);
  const renderTicket = (changedId, added) => {
    const ids = Object.keys(qty).filter((k) => qty[k] > 0);
    ORDER_MENU.forEach((g, gi) => {
      const n = g.items.reduce((t, it) => t + qty[it.id], 0);
      const el = $(`[data-group-count="${gi}"]`, list); el.textContent = n ? n : '';
    });
    if (!ids.length) { lines.innerHTML = '<li class="ticket__empty">Tu comanda está vacía. Añade algo rico de la lista.</li>'; return; }
    lines.innerHTML = ids.map((k) => `<li data-line="${k}"><span>${qty[k]} x ${byId[k].name}</span><b>${byId[k].price != null ? euro2(byId[k].price * qty[k]) : 'en local'}</b></li>`).join('')
      + `<li class="ticket__total"><span>Total estimado</span><b>${euro2(total())}</b></li>`;
    if (hasGSAP && !reduced && changedId && added) {
      const li = $(`[data-line="${changedId}"]`, lines);
      if (li) gsap.from(li, { x: -16, opacity: 0, backgroundColor: '#E2E0DA', duration: .5, ease: 'power3.out' });
      gsap.killTweensOf(stamp);
      gsap.timeline()
        .fromTo(stamp, { scale: 1.8, opacity: 0, rotate: 30 }, { scale: 1, opacity: 1, rotate: 12, duration: .35, ease: 'back.out(3)' })
        .to(stamp, { opacity: 0, duration: .4, delay: .9 });
    }
  };
  const setQty = (id, v, added) => {
    qty[id] = Math.max(0, Math.min(20, v));
    const row = $(`[data-item="${id}"]`, list);
    $('output', row).textContent = qty[id];
    $('[data-dec]', row).disabled = qty[id] === 0;
    row.classList.toggle('is-on', qty[id] > 0);
    if (hasGSAP && !reduced) gsap.fromTo($('output', row), { scale: 1.5 }, { scale: 1, duration: .4, ease: 'back.out(3)' });
    renderTicket(id, added);
  };
  list.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const id = b.closest('[data-item]').dataset.item;
    if (b.hasAttribute('data-inc')) setQty(id, qty[id] + 1, true);
    else setQty(id, qty[id] - 1, false);
  });
  $$('[data-add-item]').forEach((a) => a.addEventListener('click', () => {
    const id = a.dataset.addItem; if (qty[id] === 0) setQty(id, 1, true);
    const g = $(`[data-item="${id}"]`, list).closest('details'); if (g) g.open = true;
  }));

  // Franjas horarias de recogida
  const sel = $('[data-slots]');
  const buildSlots = () => {
    const now = new Date();
    const opts = [];
    for (let d = 0; d < 8 && opts.length < 60; d++) {
      const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d);
      if (!CONFIG.openDays.includes(day.getDay())) continue;
      const minStart = d === 0 ? now.getHours() * 60 + now.getMinutes() + CONFIG.pickupLeadMin : 0;
      const label = d === 0 ? 'Hoy' : d === 1 ? 'Mañana' : day.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric' });
      const daySlots = [];
      CONFIG.blocks.forEach(([a, b]) => {
        for (let m = toMin(a) + 15; m <= toMin(b) - 15; m += 15) if (m >= minStart) daySlots.push(m);
      });
      if (!daySlots.length) continue;
      opts.push(`<optgroup label="${label.charAt(0).toUpperCase() + label.slice(1)}">${daySlots.map((m) => `<option value="${label}, ${fmtMin(m)}">${fmtMin(m)}</option>`).join('')}</optgroup>`);
      if (opts.length >= 2) break;
    }
    sel.innerHTML = `<option value="">Elige una hora</option>${opts.join('')}`;
  };
  buildSlots();

  const form = $('[data-pickup-form]');
  const err = $('[data-pickup-error]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const items = Object.keys(qty).filter((k) => qty[k] > 0);
    $$('input, select', form).forEach((f) => f.removeAttribute('aria-invalid'));
    let msg = '';
    if (!items.length) msg = 'Añade al menos un producto a tu comanda.';
    else if (!data.get('nombre').trim()) { msg = 'Escribe tu nombre para saber a quién entregar el pedido.'; form.nombre.setAttribute('aria-invalid', 'true'); }
    else if (data.get('telefono').replace(/\D/g, '').length < 9) { msg = 'Escribe un teléfono de 9 cifras para confirmarte el pedido.'; form.telefono.setAttribute('aria-invalid', 'true'); }
    else if (!data.get('hora')) { msg = 'Elige a qué hora pasarás a recogerlo.'; form.hora.setAttribute('aria-invalid', 'true'); }
    err.textContent = msg;
    if (msg) { if (hasGSAP) gsap.fromTo('.ticket__paper', { x: -8 }, { x: 0, duration: .5, ease: 'elastic.out(1, .3)' }); return; }

    const no = $('[data-ticket-no]').textContent;
    const text = [
      `¡Hola Homie's! Quiero hacer un pedido para recoger.`,
      ``, `Comanda ${no}`,
      ...items.map((k) => `- ${qty[k]} x ${byId[k].name}${byId[k].price != null ? ` (${euro2(byId[k].price * qty[k])})` : ''}`),
      `Total estimado: ${euro2(total())}`,
      ``, `Recogida: ${data.get('hora')}`,
      `Nombre: ${data.get('nombre').trim()}`,
      `Teléfono: ${data.get('telefono').trim()}`,
      data.get('notas').trim() ? `Notas: ${data.get('notas').trim()}` : '',
    ].filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n');
    openWhatsApp(text);
    toast('¡Marchando! Abriendo WhatsApp con tu comanda');
  });
}

/* =========================================================
   8. Tienda online + bolsa
   ========================================================= */
function shop() {
  const wrap = $('[data-products]');
  let bag = store.get('homies-bag', []);

  wrap.innerHTML = PRODUCTS.map((p) => `
    <article class="product" data-product="${p.id}">
      <div class="product__media"><img src="${p.img}" srcset="${p.srcset}" sizes="(max-width: 860px) 90vw, 400px" alt="${p.alt}" loading="lazy" decoding="async" width="800" height="1000"><span class="product__badge">${p.badge}</span></div>
      <div class="product__body">
        <div class="product__top"><h3 class="product__name">${p.name}</h3><span class="product__price">${euro(p.price)}</span></div>
        <p class="product__desc">${p.desc}</p>
        <fieldset class="opts"><legend>Color: <span data-color-name>${p.colors[0].name}</span></legend>
          ${p.colors.map((c, i) => `<input type="radio" id="${p.id}-c${i}" name="${p.id}-color" value="${c.name}" ${i === 0 ? 'checked' : ''}><label class="swatch" for="${p.id}-c${i}" style="--sw:${c.hex}" title="${c.name}"><span class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${c.name}</span></label>`).join('')}
        </fieldset>
        <fieldset class="opts"><legend>Talla</legend>
          ${p.sizes.map((s, i) => `<input type="radio" id="${p.id}-s${i}" name="${p.id}-size" value="${s}" ${p.sizes.length === 1 || s === 'M' ? 'checked' : ''}><label for="${p.id}-s${i}">${s}</label>`).join('')}
        </fieldset>
        <button class="btn btn--dark" type="button" data-add>Añadir a la bolsa</button>
      </div>
    </article>`).join('');

  wrap.addEventListener('change', (e) => {
    if (e.target.name && e.target.name.endsWith('-color')) $('[data-color-name]', e.target.closest('.product')).textContent = e.target.value;
  });

  const count = $('[data-bag-count]');
  const itemsEl = $('[data-bag-items]');
  const totalEl = $('[data-bag-total]');
  const render = (bump) => {
    const n = bag.reduce((s, i) => s + i.qty, 0);
    count.dataset.n = n;
    count.classList.toggle('has-items', n > 0);
    if (bump && hasGSAP) gsap.fromTo(count, { scale: 1.8 }, { scale: 1, duration: .7, ease: 'elastic.out(1, .4)' });
    if (!bag.length) itemsEl.innerHTML = '<li class="bag__empty">Tu bolsa está vacía. La gorra te está mirando.</li>';
    else itemsEl.innerHTML = bag.map((i, idx) => {
      const p = PRODUCTS.find((x) => x.id === i.id);
      return `<li class="bag__item"><img src="${p.img.replace(/-\d+\.webp$/, '-600.webp')}" alt="" width="72" height="88" loading="lazy"><div><strong>${p.name}</strong><p>${i.color}, talla ${i.size}. Cantidad: ${i.qty}</p><button class="bag__remove" type="button" data-remove="${idx}">Quitar</button></div><b>${euro(p.price * i.qty)}</b></li>`;
    }).join('');
    totalEl.textContent = euro(bag.reduce((s, i) => s + PRODUCTS.find((x) => x.id === i.id).price * i.qty, 0));
    store.set('homies-bag', bag);
  };
  render();

  const flyToBag = (img) => {
    if (!hasGSAP || reduced) return;
    const from = img.getBoundingClientRect();
    const to = $('.nav__bag').getBoundingClientRect();
    const ghost = img.cloneNode();
    Object.assign(ghost.style, { position: 'fixed', zIndex: 170, left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`, objectFit: 'cover', borderRadius: '6px', pointerEvents: 'none' });
    document.body.appendChild(ghost);
    gsap.to(ghost, {
      x: to.left + to.width / 2 - (from.left + from.width / 2), y: to.top + to.height / 2 - (from.top + from.height / 2),
      scale: .06, borderRadius: '50%', duration: .85, ease: 'power3.in', onComplete: () => ghost.remove(),
    });
  };

  wrap.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    const card = b.closest('[data-product]');
    const id = card.dataset.product;
    const color = $(`input[name="${id}-color"]:checked`, card).value;
    const sizeEl = $(`input[name="${id}-size"]:checked`, card);
    if (!sizeEl) { toast('Elige una talla antes de añadirla'); return; }
    const size = sizeEl.value;
    const found = bag.find((i) => i.id === id && i.color === color && i.size === size);
    if (found) found.qty += 1; else bag.push({ id, color, size, qty: 1 });
    flyToBag($('.product__media img', card));
    setTimeout(() => render(true), reduced ? 0 : 800);
    const label = b.textContent;
    b.textContent = '¡Añadida!';
    setTimeout(() => { b.textContent = label; }, 1500);
  });
  itemsEl.addEventListener('click', (e) => {
    const r = e.target.closest('[data-remove]'); if (!r) return;
    bag.splice(Number(r.dataset.remove), 1); render();
  });

  // Abrir / cerrar bolsa
  const bagEl = $('[data-bag]');
  const panel = $('.bag__panel');
  const backdrop = $('.bag__backdrop');
  let lastFocus = null;
  const openBag = () => {
    lastFocus = document.activeElement;
    bagEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    gsap.set(bagEl, { visibility: 'visible' });
    gsap.to(backdrop, { opacity: 1, duration: .4 });
    gsap.fromTo(panel, { x: '100%' }, { x: '0%', duration: reduced ? .01 : .6, ease: 'power4.out' });
    gsap.from('.bag__item', { x: 40, opacity: 0, stagger: .06, duration: .5, delay: .2, ease: 'power3.out' });
    setTimeout(() => $('[data-close-bag].round-btn').focus(), 100);
  };
  const closeBag = () => {
    bagEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    gsap.to(backdrop, { opacity: 0, duration: .3 });
    gsap.to(panel, { x: '100%', duration: reduced ? .01 : .45, ease: 'power3.in', onComplete: () => gsap.set(bagEl, { visibility: 'hidden' }) });
    if (lastFocus) lastFocus.focus();
  };
  $$('[data-open-bag]').forEach((b) => b.addEventListener('click', openBag));
  $$('[data-close-bag]').forEach((b) => b.addEventListener('click', closeBag));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && bagEl.getAttribute('aria-hidden') === 'false') closeBag(); });

  $('[data-bag-checkout]').addEventListener('click', () => {
    if (!bag.length) { toast('Tu bolsa está vacía'); return; }
    const total = bag.reduce((s, i) => s + PRODUCTS.find((x) => x.id === i.id).price * i.qty, 0);
    const text = [
      `¡Hola Homie's! Quiero reservar merch para recogerla en el local:`, '',
      ...bag.map((i) => `- ${i.qty} x ${PRODUCTS.find((x) => x.id === i.id).name} (${i.color}, talla ${i.size})`),
      '', `Total: ${euro(total)}`,
    ].join('\n');
    openWhatsApp(text);
  });
}

/* =========================================================
   9. Formulario de eventos
   ========================================================= */
function eventsForm() {
  const form = $('[data-event-form]');
  const err = $('[data-event-error]');
  const date = form.fecha;
  date.min = new Date().toISOString().slice(0, 10);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    $$('input, select', form).forEach((f) => f.removeAttribute('aria-invalid'));
    const need = [['tipo', 'Elige qué tipo de evento tienes en mente.'], ['fecha', 'Indica una fecha aproximada.'], ['personas', 'Dinos para cuántas personas.'], ['nombre', 'Escribe tu nombre.']];
    const miss = need.find(([k]) => !String(d.get(k) || '').trim());
    if (miss) { err.textContent = miss[1]; form[miss[0]].setAttribute('aria-invalid', 'true'); form[miss[0]].focus(); return; }
    err.textContent = '';
    const fecha = new Date(`${d.get('fecha')}T12:00`).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const text = [
      `¡Hola Homie's! Tengo un plan para vosotros.`, '',
      `Tipo de evento: ${d.get('tipo')}`,
      `Fecha: ${fecha}`,
      `Personas: ${d.get('personas')}`,
      `Nombre: ${d.get('nombre').trim()}`,
      d.get('mensaje').trim() ? `\n${d.get('mensaje').trim()}` : '',
    ].join('\n');
    openWhatsApp(text);
    toast('¡Nos encanta! Abriendo WhatsApp con tu plan');
  });
}

/* =========================================================
   10. Reseñas
   ========================================================= */
function reviews() {
  const track = $('[data-reviews]');
  const pad = (n) => String(n).padStart(3, '0');
  const stars = (n) => `<span class="review__stars" role="img" aria-label="${n} de 5 estrellas">${'<i></i>'.repeat(n)}</span>`;
  track.innerHTML = REVIEWS.map((r, i) => `
    <figure class="ticket-r" role="listitem">
      <span class="ticket-r__clip" aria-hidden="true"></span>
      <div class="ticket-r__paper">
        <div class="ticket-r__head"><img src="img/mark-black.webp" alt="" width="74" height="35" loading="lazy"><span>Comanda #${pad(i + 1)}</span></div>
        <p class="ticket-r__row"><span>Mesa</span><b>${r.author}</b></p>
        <p class="ticket-r__row"><span>1 x Reseña</span>${stars(r.stars)}</p>
        <blockquote>«${r.text}»</blockquote>
        <figcaption class="ticket-r__foot"><span>Reseña de ${r.source}</span><span>${r.stars}/5</span></figcaption>
        <div class="ticket-r__barcode" aria-hidden="true"></div>
        <p class="ticket-r__thanks">¡Gracias, homie!</p>
      </div>
    </figure>`).join('')
    + `<div class="ticket-r ticket-r--cta" role="listitem">
      <span class="ticket-r__clip" aria-hidden="true"></span>
      <div class="ticket-r__paper">
        <div class="ticket-r__head"><img src="img/mark-white.webp" alt="" width="74" height="35" loading="lazy"><span>Comanda #${pad(REVIEWS.length + 1)}</span></div>
        <p class="ticket-r__row"><span>Mesa</span><b>Tú</b></p>
        <p class="h-mid">¿Ya eres homie?</p>
        <p>Esta comanda está esperando tu reseña. Ayuda a que más gente encuentre este rincón de Elche.</p>
        <div class="ticket-r__blank"></div><div class="ticket-r__blank"></div>
        <a class="btn btn--pop" href="https://www.google.com/maps/search/?api=1&query=Homie%27s+Food+Corner+Vicente+Ant%C3%B3n+Selva+18+Elche" target="_blank" rel="noopener">Déjanos tu reseña en Google</a>
      </div>
    </div>`;

  if (!hasGSAP || reduced) return;

  // Nota media: el número sube y las estrellas se encienden una a una
  const num = $('[data-rating-num]');
  const cnt = $('[data-rating-count]');
  const o = { v: 0, c: 0 };
  gsap.timeline({ scrollTrigger: { trigger: '[data-rating]', start: 'top 85%', once: true } })
    .to(o, { v: 4.9, c: 217, duration: 1.6, ease: 'power3.out', onUpdate: () => { num.textContent = o.v.toFixed(1).replace('.', ','); cnt.textContent = Math.round(o.c); } })
    .from('.rating__stars i', { scale: 0, rotate: -90, duration: .5, stagger: .1, ease: 'back.out(3)' }, .2)
    .from('.rating__meta', { y: 12, opacity: 0, duration: .6, ease: 'power3.out' }, .6);

  const pass = $('[data-pass]');
  const tickets = $$('.ticket-r', track);
  const settle = () => gsap.to(tickets, { rotation: 0, duration: 2.2, ease: 'elastic.out(1, .25)', overwrite: 'auto' });

  // Las comandas caen sobre el riel y se balancean hasta quedarse quietas
  gsap.set(tickets, { y: -140, opacity: 0, rotation: (i) => (i % 2 ? 9 : -9) });
  ScrollTrigger.create({
    trigger: pass, start: 'top 80%', once: true,
    onEnter: () => gsap.to(tickets, { y: 0, opacity: 1, duration: .9, stagger: .09, ease: 'power3.out', onComplete: settle }),
  });

  const mm = gsap.matchMedia();
  mm.add('(min-width: 861px)', () => {
    // Escritorio: el pase se fija y las comandas corren por el riel al hacer scroll
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    let idle;
    const tw = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: pass, start: 'center 55%', end: () => `+=${dist() * 1.6}`, pin: '#resenas', pinSpacing: true, scrub: .8, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (self) => {
          const r = gsap.utils.clamp(-10, 10, self.getVelocity() / -250);
          gsap.to(tickets, { rotation: (i) => r * (1 - (i % 3) * .12), duration: .45, ease: 'power3.out', overwrite: 'auto' });
          clearTimeout(idle); idle = setTimeout(settle, 120);
        },
      },
    });
    return () => { tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); gsap.set(track, { x: 0 }); };
  });
  mm.add('(max-width: 860px)', () => {
    // Móvil: scroll horizontal nativo; las comandas se mecen al deslizar
    let last = pass.scrollLeft; let idle;
    const onScroll = () => {
      const d = pass.scrollLeft - last; last = pass.scrollLeft;
      gsap.to(tickets, { rotation: gsap.utils.clamp(-7, 7, -d * .6), duration: .3, overwrite: 'auto' });
      clearTimeout(idle); idle = setTimeout(settle, 120);
    };
    pass.addEventListener('scroll', onScroll, { passive: true });
    return () => pass.removeEventListener('scroll', onScroll);
  });
}

/* ========================================================= */
renderStatus();
setInterval(renderStatus, 60000);
tabs();
pickup();
shop();
eventsForm();
if (hasGSAP) {
  // Los ScrollTrigger se crean en el orden de la página para que los pines calculen bien su posición
  heroVisit();
  navbar();
  anchors();
  reveals();
  carousel();
  reviews();
  ScrollTrigger.sort();
  intro();
} else {
  reviews();
  anchors();
}
