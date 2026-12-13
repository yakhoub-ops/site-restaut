/* =========================================================
   Kër Mage — Logique fluide & dynamique inspirée ilustre.mp4
   Sans prix · Sans son · 100 % médias réels du client
   ========================================================= */

const CONFIG = {
  brand: 'Kër Mage',
  // Numéro WhatsApp du propriétaire (Sénégal +221 78 747 57 36)
  whatsapp: '221787475736',
};

const CATS = {
  sucre: 'Sucré',
  sale: 'Salé',
  plateaux: 'Plateaux',
};

const CAT_THEME_COLOR = {
  sucre: '#3e0b18',
  sale: '#421f05',
  plateaux: '#063426',
};

/* Tous les produits réels du client (photos & vidéos silencieuses de assets/media/) */
const ITEMS = [
  // ---------- SUCRÉ (univers velours rubis / framboise / cacao chaud) ----------
  {
    id: 'pancakes-choco-fraise',
    cat: 'sucre',
    hero: true,
    word: 'PANCAKES',
    bg: 'radial-gradient(circle at 74% 48%, #c91e3e 0%, #6e0d22 52%, #24040c 100%)',
    name: 'Mini Pancakes Choco-Fraise',
    img: 'assets/media/photos/pancakes-choco-fraise.jpg',
    desc: 'Box généreuse de mini pancakes moelleux nappés de chocolat fondant, fraises fraîches et biscuits Oreo.',
  },
  {
    id: 'pancakes-lotus',
    cat: 'sucre',
    hero: true,
    word: 'SPÉCULOOS',
    bg: 'radial-gradient(circle at 74% 48%, #b82246 0%, #630f26 52%, #22050d 100%)',
    name: 'Mini Pancakes Spéculoos Lotus',
    img: 'assets/media/photos/pancakes-lotus.jpg',
    desc: 'Mini pancakes tièdes généreusement nappés de pâte à tartiner Lotus Biscoff et éclats de spéculoos.',
  },
  {
    id: 'crepe-nutella-banane',
    cat: 'sucre',
    hero: true,
    word: 'CRÊPES',
    bg: 'radial-gradient(circle at 74% 48%, #9e1b44 0%, #540c25 52%, #1d040e 100%)',
    name: 'Crêpe Nutella Banane',
    img: 'assets/media/photos/crepe-nutella-banane.jpg',
    desc: 'Crêpe dorée garnie de chocolat fondant, rondelles de banane fraîche et carrés de chocolat en box kraft.',
  },
  {
    id: 'crepes-mangue',
    cat: 'sucre',
    hero: true,
    word: 'MANGUE',
    bg: 'radial-gradient(circle at 74% 48%, #c72852 0%, #6b102a 52%, #24040e 100%)',
    name: 'Crêpes Crème & Mangue',
    img: 'assets/media/photos/crepes-mangue.jpg',
    video: 'assets/media/videos/crepes-mangue.mp4',
    desc: 'Crêpes roulées garnies de crème légère et dés de mangue fraîche, prêtes à déguster.',
  },
  {
    id: 'gaufres-fraise',
    cat: 'sucre',
    hero: true,
    word: 'GAUFRES',
    bg: 'radial-gradient(circle at 74% 48%, #d41c3c 0%, #750c20 52%, #26030b 100%)',
    name: 'Gaufres Fraise Chantilly',
    img: 'assets/media/photos/gaufres-fraise.jpg',
    video: 'assets/media/videos/gaufres-fraise.mp4',
    desc: 'Morceaux de gaufres chaudes nappés de chocolat, fraises fraîches et généreuse chantilly.',
  },
  {
    id: 'box-crepes',
    cat: 'sucre',
    name: 'Box Crêpes Fleuries',
    img: 'assets/media/photos/box-crepes.jpg',
    desc: 'Assortiment de crêpes roulées maison présentées avec soin dans leur coffret kraft.',
  },
  {
    id: 'fondant-chocolat',
    cat: 'sucre',
    name: 'Fondant au Chocolat',
    img: 'assets/media/photos/fondant-chocolat.jpg',
    video: 'assets/media/videos/fondant-chocolat.mp4',
    desc: 'Gâteau moelleux au chocolat noir avec son cœur fondant au chocolat au lait, servi tiède.',
  },
  {
    id: 'beignets',
    cat: 'sucre',
    name: 'Beignets Dorés Maison',
    img: 'assets/media/photos/beignets.jpg',
    video: 'assets/media/videos/beignets.mp4',
    desc: 'Beignets légers, dorés et frits minute pour accompagner vos goûters et pauses gourmandes.',
  },

  // ---------- SALÉ (univers safran doré / ambre épicé / cuivre brûlé) ----------
  {
    id: 'pastels',
    cat: 'sale',
    hero: true,
    word: 'PASTELS',
    bg: 'radial-gradient(circle at 74% 48%, #dc740c 0%, #7a3906 52%, #291202 100%)',
    name: 'Pastels Maison',
    img: 'assets/media/photos/pastels.jpg',
    desc: 'Chaussons dorés et croustillants préparés à la main, farcis selon notre recette épicée.',
  },
  {
    id: 'box-pastels',
    cat: 'sale',
    hero: true,
    word: 'CORNETS',
    bg: 'radial-gradient(circle at 74% 48%, #d45b12 0%, #752b07 52%, #260d02 100%)',
    name: 'Box Cornets Panés & Sauces',
    img: 'assets/media/photos/box-pastels.jpg',
    video: 'assets/media/videos/box-pastels.mp4',
    desc: 'Box de cornets croustillants à la panure dorée, servis chauds avec nos deux sauces maison.',
  },
  {
    id: 'triangles-panes',
    cat: 'sale',
    hero: true,
    word: 'CROUSTI',
    bg: 'radial-gradient(circle at 74% 48%, #c9800a 0%, #6e4105 52%, #241502 100%)',
    name: 'Triangles Panés Croustillants',
    img: 'assets/media/photos/triangles-panes.jpg',
    desc: 'Triangles dorés à la panure fine, ultra croustillants à l’extérieur et généreusement garnis.',
  },
  {
    id: 'wraps-grilles',
    cat: 'sale',
    hero: true,
    word: 'WRAPS',
    bg: 'radial-gradient(circle at 74% 48%, #cc6a14 0%, #703507 52%, #261202 100%)',
    name: 'Wraps Grillés',
    img: 'assets/media/photos/wraps-grilles.jpg',
    desc: 'Triangles de tortillas toastés au grill avec garniture fondante, parfaits pour un déjeuner rapide.',
  },
  {
    id: 'rouleaux',
    cat: 'sale',
    hero: true,
    word: 'ROULEAUX',
    bg: 'radial-gradient(circle at 74% 48%, #bf5310 0%, #692806 52%, #240c02 100%)',
    name: 'Rouleaux Feuilletés',
    img: 'assets/media/photos/rouleaux.jpg',
    video: 'assets/media/videos/rouleaux.mp4',
    desc: 'Barquette de roulés feuilletés préparés maison, prêts à partager en famille ou entre amis.',
  },

  // ---------- PLATEAUX (univers émeraude royale / vert forêt Kër Mage / jade) ----------
  {
    id: 'plateau-sushi',
    cat: 'plateaux',
    hero: true,
    word: 'SUSHIS',
    bg: 'radial-gradient(circle at 74% 48%, #108a66 0%, #084a37 52%, #031c15 100%)',
    name: 'Grand Plateau Sushi & Rouleaux',
    img: 'assets/media/photos/plateau-sushi.jpg',
    desc: 'Assortiment festif de makis, california rolls, nigiris et rouleaux de printemps frais avec sauces.',
  },
  {
    id: 'sushi-rolls',
    cat: 'plateaux',
    hero: true,
    word: 'ROLLS',
    bg: 'radial-gradient(circle at 74% 48%, #0e7c8a 0%, #07434d 52%, #03191e 100%)',
    name: 'Duo Sushi & Printemps',
    img: 'assets/media/photos/sushi-rolls.jpg',
    desc: 'Sélection gourmande de rolls croustillants, makis frais et rouleaux de printemps aux légumes croquants.',
  },
  {
    id: 'plateau-apero',
    cat: 'plateaux',
    hero: true,
    word: 'APÉRO',
    bg: 'radial-gradient(circle at 74% 48%, #198558 0%, #0a472e 52%, #041a11 100%)',
    name: 'Plateau Apéro Gourmand',
    img: 'assets/media/photos/plateau-apero.jpg',
    desc: 'Charcuterie variée, fromages, dattes, fruits frais et crackers pour recevoir sans effort.',
  },
  {
    id: 'plateau-charcuterie',
    cat: 'plateaux',
    hero: true,
    word: 'PLATEAUX',
    bg: 'radial-gradient(circle at 74% 48%, #0f7864 0%, #074036 52%, #031814 100%)',
    name: 'Plateau Charcuterie & Fromages',
    img: 'assets/media/photos/plateau-charcuterie.jpg',
    desc: 'Grand plateau convivial mêlant charcuteries fines, fromages tranchés, cornichons et touches fruitées.',
  },
  {
    id: 'plateau-fruits',
    cat: 'plateaux',
    hero: true,
    word: 'FRUITS',
    bg: 'radial-gradient(circle at 74% 48%, #1e8f60 0%, #0c4d33 52%, #041d13 100%)',
    name: 'Plateau Fruits Découpés',
    img: 'assets/media/photos/plateau-fruits.jpg',
    desc: 'Oranges et clémentines taillées en fleurs accompagnées de kiwis frais pour une note vitaminée.',
  },
];

/* Les 7 chapitres de la scène vidéo au scroll */
const CINE_STEPS = [
  { num: '01', title: 'Friture', desc: "Dans l'huile dorée, nos beignets gonflent minute sous vos yeux.", itemId: 'beignets' },
  { num: '02', title: 'Beignets', desc: 'Égouttés à chaud, légers, moelleux et dorés juste ce qu’il faut.', itemId: 'beignets' },
  { num: '03', title: 'Fondant', desc: 'Gâteau au chocolat noir encore tiède et cœur fondant au chocolat au lait.', itemId: 'fondant-chocolat' },
  { num: '04', title: 'Crêpes', desc: 'Roulées à la main, garnies de crème légère et de dés de mangue fraîche.', itemId: 'crepes-mangue' },
  { num: '05', title: 'Gaufres', desc: 'Chocolat fondant, fraises fraîches et nuage de chantilly monté minute.', itemId: 'gaufres-fraise' },
  { num: '06', title: 'Cornets', desc: 'Panure dorée ultra croustillante, servie chaude avec nos deux sauces maison.', itemId: 'box-pastels' },
  { num: '07', title: 'Rouleaux', desc: 'Feuilletés préparés en barquette, prêts à partager dès la sortie du four.', itemId: 'rouleaux' },
];

/* Toutes les vidéos pour À la minute & Stories */
const REELS = [
  ...ITEMS.filter((it) => it.video).map((it) => ({
    itemId: it.id,
    title: it.name,
    label: CATS[it.cat] + ' · Fait maison',
    video: it.video,
    poster: it.img,
  })),
  {
    itemId: 'beignets',
    title: 'Friture minute en cuisine',
    label: 'En cuisine · Fait maison',
    video: 'assets/media/videos/beignets-friture.mp4',
    poster: 'assets/media/photos/beignets-friture.jpg',
  },
];

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const mod = (n, m) => ((n % m) + m) % m;
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const byId = (id) => ITEMS.find((it) => it.id === id);
const pad2 = (n) => String(n).padStart(2, '0');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

ITEMS.filter((it) => it.hero).forEach((it) => { new Image().src = it.img; });

/* =========================================================
   GLAÇONS EN VERRE 3D RÉFRACTIF & ÉCLATS (style luxe épuré)
   ========================================================= */
const PROP_SLOTS_DESKTOP = [
  { kind: 'ice',  x: -20, y: -30, sz: 72, rot: -18, d: 1.25, depthCls: 'is-near' },
  { kind: 'ice',  x: 19,  y: -28, sz: 78, rot: 22,  d: 1.4,  depthCls: 'is-near' },
  { kind: 'orb',  x: 23,  y: 1,   sz: 36, rot: 0,   d: 0.7,  depthCls: 'is-far'  },
  { kind: 'ice',  x: 18,  y: 24,  sz: 64, rot: 28,  d: 1.15, depthCls: 'is-near' },
  { kind: 'ice',  x: -18, y: 27,  sz: 56, rot: -24, d: 0.85, depthCls: 'is-far'  },
  { kind: 'orb',  x: 2,   y: -36, sz: 32, rot: 0,   d: 0.6,  depthCls: 'is-far'  },
];

/* =========================================================
   1. HERO FLUIDE & COLORÉ (INSPIRÉ ILUSTRE.MP4)
   ========================================================= */
const heroState = { cat: 'sucre', idx: 0, auto: true, hovered: false, dragging: false, elapsed: 0 };
const AUTO_MS = 6000;
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const EASE_SPRING = 'cubic-bezier(0.22, 1.18, 0.36, 1)';
const EASE_DRAWER = 'cubic-bezier(0.32, 0.72, 0, 1)';
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const heroList = () => ITEMS.filter((it) => it.cat === heroState.cat && it.hero);
const activeDish = () => heroList()[heroState.idx] || ITEMS[0];

const heroEl = $('#top');
const heroBg = $('#heroBg');
const heroOrbit = $('#heroOrbit');
const heroWatermark = $('#heroWatermark');
const heroProps = $('#heroProps');

/* Double couche de fond avec onde circulaire à chaque swipe */
const bgLayers = [0, 1].map(() => {
  const d = document.createElement('div');
  d.className = 'hero-bg-layer';
  heroBg.appendChild(d);
  return d;
});
let bgTurn = 0;
function setHeroBg(bgCss, dir = 1, instant = false) {
  const nextLayer = bgLayers[bgTurn];
  const prevLayer = bgLayers[1 - bgTurn];
  bgTurn = 1 - bgTurn;

  nextLayer.getAnimations().forEach((a) => a.cancel());
  prevLayer.getAnimations().forEach((a) => a.cancel());
  nextLayer.style.background = bgCss;
  prevLayer.classList.remove('is-active');
  prevLayer.classList.add('is-prev');
  nextLayer.classList.remove('is-prev');
  nextLayer.classList.add('is-active');

  if (instant || reduceMotion.matches) {
    nextLayer.style.clipPath = '';
    return;
  }

  const ox = dir > 0 ? '82%' : '18%';
  nextLayer.animate(
    [
      { clipPath: `circle(0% at ${ox} 50%)` },
      { clipPath: 'circle(155% at 50% 50%)' },
    ],
    { duration: 780, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
  );
}

/* Explosion radiale des glaçons en verre 3D ancrée sur le centre réel de l'assiette (PC & mobile) */
let activeProps = [];
let lastHeroW = 0;
let lastHeroH = 0;
function getPlateOrigin() {
  const hr = heroEl.getBoundingClientRect();
  const or = heroOrbit.getBoundingClientRect();
  if (!hr.width || !hr.height || !or.width) {
    return { cx: 71, cy: 50, rx: 220, ry: 220, scale: 1 };
  }
  const r = or.width / 2;
  return {
    cx: ((or.left - hr.left + r) / hr.width) * 100,
    cy: ((or.top - hr.top + or.height / 2) / hr.height) * 100,
    rx: r,
    ry: or.height / 2,
    scale: Math.max(0.56, Math.min(1, or.width / 540)),
  };
}
function burstProps(dishId, instant = false) {
  const slots = PROP_SLOTS_DESKTOP;
  const delays = [40, 78, 110, 136, 158, 176];
  const origin = getPlateOrigin();
  lastHeroW = heroEl.clientWidth || window.innerWidth;
  lastHeroH = heroEl.clientHeight || window.innerHeight;

  const old = [...heroProps.children];
  old.forEach((el) => {
    el.getAnimations().forEach((a) => a.cancel());
    if (instant || reduceMotion.matches) { el.remove(); return; }
    el.animate(
      [
        { opacity: 1, transform: el.style.transform || el.dataset.rest || 'none' },
        { opacity: 0, transform: 'translate3d(0, 0, 0) scale(0.65) rotate(24deg)' },
      ],
      { duration: 260, easing: EASE_OUT, fill: 'forwards' }
    ).finished.then(() => el.remove()).catch(() => el.remove());
  });

  activeProps = [];
  const seed = (dishId.charCodeAt(0) + dishId.length) % 5;
  slots.forEach((s, k) => {
    const el = document.createElement('div');
    el.className = `prop ${s.depthCls}`;
    el.style.left = `${origin.cx.toFixed(2)}%`;
    el.style.top = `${origin.cy.toFixed(2)}%`;
    const angJitter = (seed - 2) * (k % 2 ? 0.05 : -0.05);
    // Position proportionnelle au rayon réel de l'assiette (identique bureau & téléphone)
    const px = ((s.x / 20) + angJitter) * origin.rx * 1.18;
    const py = ((s.y / 28) - angJitter) * origin.ry * 1.12;
    const sz = Math.round(s.sz * origin.scale);
    el.style.setProperty('--sz', sz + 'px');
    el.style.setProperty('--rot', (s.rot + seed * 5) + 'deg');
    el.style.setProperty('--dur', (4.8 + (k % 4) * 0.7) + 's');
    el.style.setProperty('--del', (-k * 0.7) + 's');
    const rest = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
    el.dataset.rest = rest;
    el.style.transform = rest;
    el.innerHTML = `<div class="prop-inner"><div class="${s.kind === 'ice' ? 'ice-cube' : 'glass-orb'}"></div></div>`;
    heroProps.appendChild(el);
    activeProps.push({ el, px, py, d: s.d });

    if (!instant && !reduceMotion.matches) {
      el.animate(
        [
          { opacity: 0, transform: `translate3d(${(px * 0.45).toFixed(1)}px, ${(py * 0.45).toFixed(1)}px, 0) scale(0.68) rotate(-26deg)` },
          { opacity: 1, transform: rest + ' scale(1) rotate(0deg)' },
        ],
        {
          duration: 640,
          delay: delays[k] ?? 176,
          easing: EASE_SPRING,
          fill: 'backwards',
        }
      );
    }
  });
}

/* Création d'une assiette flottante (image + vidéo silencieuse si dispo) */
let currentPlate = null;
let heroInView = true;

function createPlate(d) {
  const el = document.createElement('div');
  el.className = 'hero-plate is-current';
  el.innerHTML = `<img src="${d.img}" alt="${d.name}" draggable="false">${d.video ? `<video src="${d.video}" poster="${d.img}" muted loop playsinline preload="auto"></video>` : ''}`;
  const vid = el.querySelector('video');
  if (vid && !reduceMotion.matches) {
    vid.addEventListener('playing', () => el.classList.add('is-video'), { once: true });
    if (heroInView) vid.play().catch(() => {});
  }
  return el;
}

function transitionPlate(d, dir = 1, instant = false, fromDragX = 0) {
  const nextEl = createPlate(d);
  const oldEl = currentPlate;
  heroOrbit.appendChild(nextEl);
  currentPlate = nextEl;

  if (instant || reduceMotion.matches) {
    if (oldEl) oldEl.remove();
    return;
  }

  if (oldEl) {
    oldEl.classList.remove('is-current', 'is-dragging');
    oldEl.getAnimations().forEach((a) => a.cancel());
    const oldVid = oldEl.querySelector('video');
    if (oldVid) oldVid.pause();
    const startTransform = fromDragX
      ? `translate3d(${(fromDragX * 0.58).toFixed(1)}px, ${(Math.abs(fromDragX) * 0.03).toFixed(1)}px, 0) rotate(${(fromDragX * 0.035).toFixed(2)}deg) scale(0.985)`
      : 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
    oldEl.style.transform = '';
    const outAnim = oldEl.animate(
      [
        { opacity: 1, transform: startTransform },
        { opacity: 0, transform: `translate3d(${-dir * 58}%, 14%, 0) scale(0.8) rotate(${-dir * 18}deg)` },
      ],
      { duration: 420, easing: EASE_OUT, fill: 'forwards' }
    );
    outAnim.finished.then(() => oldEl.remove()).catch(() => oldEl.remove());
  }

  nextEl.animate(
    [
      { opacity: 0, transform: `translate3d(${dir * 62}%, 14%, 0) scale(0.82) rotate(${dir * 18}deg)` },
      { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1) rotate(0deg)' },
    ],
    { duration: 640, easing: EASE_SPRING }
  );
}

/* Watermark géant lettre par lettre (les écritures qui agissent) */
function updateWatermark(word, instant = false) {
  const txt = (word || CATS[heroState.cat]).toUpperCase();
  heroWatermark.innerHTML = [...txt].map((ch) => `<span class="wm-slot"><span class="wm-char">${ch === ' ' ? '&nbsp;' : ch}</span></span>`).join('');
  if (instant || reduceMotion.matches) return;
  let acc = 20;
  $$('.wm-char', heroWatermark).forEach((el, i) => {
    const delay = acc;
    acc += Math.max(18, 34 - i * 2);
    el.animate(
      [
        { opacity: 0, transform: 'translate3d(0, 108%, 0) rotateX(-32deg)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0) rotateX(0deg)' },
      ],
      {
        duration: 560,
        delay,
        easing: EASE_OUT,
        fill: 'backwards',
      }
    );
  });
}

/* Bloc texte gauche avec entrée mot par mot masquée (délais décroissants) */
function renderHeroCopy(d, instant = false) {
  const kicker = $('#catTitle');
  const title = $('#dishName');
  const desc = $('#dishDesc');

  kicker.textContent = CATS[heroState.cat];
  title.innerHTML = d.name.split(' ').map((w) => `<span class="word-slot"><span class="word-inner">${w}</span></span>`).join('');
  desc.textContent = d.desc;

  if (!instant && !reduceMotion.matches) {
    const rise = (el, delay, dur = 460) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { opacity: 0, transform: 'translate3d(0, 14px, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ],
        { duration: dur, delay, easing: EASE_OUT, fill: 'backwards' }
      );
    };
    const riseMask = (el, delay, dur = 500) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { opacity: 0, transform: 'translate3d(0, 108%, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ],
        { duration: dur, delay, easing: EASE_OUT, fill: 'backwards' }
      );
    };
    riseMask(kicker, 20, 460);
    let wAcc = 68;
    $$('.word-inner', title).forEach((w, i) => {
      riseMask(w, wAcc, 500);
      wAcc += Math.max(22, 42 - i * 5);
    });
    rise(desc, Math.min(200, wAcc + 24), 460);
  }

  $$('.thumb').forEach((t, i) => {
    t.classList.toggle('is-active', i === heroState.idx);
    t.setAttribute('aria-selected', i === heroState.idx);
  });
}

function renderThumbs(animate = false) {
  const box = $('#thumbs');
  box.innerHTML = heroList().map((d, i) => `
    <button class="thumb" role="option" data-i="${i}" aria-label="${d.name}">
      <img src="${d.img}" alt="" loading="eager">
    </button>
  `).join('');
  if (animate && !reduceMotion.matches) {
    const delays = [0, 36, 66, 90, 110];
    $$('.thumb', box).forEach((t, i) => t.animate(
      [
        { opacity: 0, transform: 'translate3d(0, 8px, 0) scale(0.88)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
      ],
      { duration: 360, delay: delays[i] ?? 110, easing: EASE_SPRING, fill: 'backwards' }
    ));
  }
}

const themeColorMeta = $('meta[name="theme-color"]');
function applyHeroTheme(cat) {
  document.body.dataset.heroCat = cat;
  if (themeColorMeta && CAT_THEME_COLOR[cat]) {
    themeColorMeta.setAttribute('content', CAT_THEME_COLOR[cat]);
  }
}

function goHero(idx, dir, instant = false, fromDragX = 0) {
  const list = heroList();
  const nextIdx = mod(idx, list.length);
  if (!instant && nextIdx === heroState.idx && dir === 0) return;
  heroState.idx = nextIdx;
  heroState.elapsed = 0;
  applyHeroTheme(heroState.cat);
  const d = activeDish();
  setHeroBg(d.bg, dir || 1, instant);
  transitionPlate(d, dir || 1, instant, fromDragX);
  updateWatermark(d.word, instant);
  renderHeroCopy(d, instant);
  burstProps(d.id, instant);
}

function selectHeroCat(cat, idx = 0) {
  if (cat === heroState.cat) {
    if (idx !== heroState.idx) goHero(idx, idx > heroState.idx ? 1 : -1);
    return;
  }
  heroState.cat = cat;
  heroState.idx = idx;
  renderThumbs(true);
  updateNav();
  goHero(idx, 1, false);
}

const navLine = $('.nav-line');
function updateNav(instant = false) {
  const links = $$('.nav-link');
  links.forEach((l) => l.classList.toggle('is-active', l.dataset.cat === heroState.cat));
  const active = links.find((l) => l.dataset.cat === heroState.cat);
  if (active && navLine) {
    if (instant) navLine.style.transition = 'none';
    navLine.style.transform = `translateX(${active.offsetLeft}px) scaleX(${active.offsetWidth})`;
    if (instant) { navLine.offsetWidth; navLine.style.transition = ''; }
  }
}

/* Header + ligne de progression de lecture (pure GPU scaleX) */
const siteHeader = $('#siteHeader');
const scrollProgress = $('#scrollProgress');
(() => {
  let ticking = false;
  const syncScrollUI = () => {
    ticking = false;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
    if (scrollProgress) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4)})`;
    }
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(syncScrollUI); }
  }, { passive: true });
  syncScrollUI();
})();

$$('.nav-link[data-cat]').forEach((b) => b.addEventListener('click', () => selectHeroCat(b.dataset.cat)));
$('#thumbs').addEventListener('click', (e) => {
  const t = e.target.closest('.thumb');
  if (!t) return;
  const i = +t.dataset.i;
  if (i !== heroState.idx) goHero(i, i > heroState.idx ? 1 : -1);
});
$('#orderBtn').addEventListener('click', () => openProduct(activeDish().id));
$('#orderBtnTop').addEventListener('click', () => openProduct(activeDish().id));

heroEl.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') heroState.hovered = true; });
heroEl.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') heroState.hovered = false; });

/* Boucle rAF fluide : barre d'auto-avance + parallaxe 3D directe (sans variables CSS héritées) */
(() => {
  let last = performance.now();
  let tx = 0, ty = 0, cx = 0, cy = 0;

  if (finePointer.matches) {
    heroEl.addEventListener('pointermove', (e) => {
      const r = heroEl.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    }, { passive: true });
    heroEl.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
  }

  const loop = (now) => {
    const dt = Math.min(80, now - last);
    last = now;

    if (!reduceMotion.matches && heroInView) {
      // Parallaxe 3D lissée directement sur heroOrbit + satellites
      if (finePointer.matches && !heroState.dragging) {
        cx += (tx - cx) * 0.09;
        cy += (ty - cy) * 0.09;
        heroOrbit.style.transform = `perspective(1100px) translate3d(${(cx * 14).toFixed(2)}px, ${(cy * 11).toFixed(2)}px, 0) rotateX(${(-cy * 5.5).toFixed(2)}deg) rotateY(${(cx * 6.5).toFixed(2)}deg)`;
        activeProps.forEach((p) => {
          p.el.style.transform = `translate3d(${(p.px - cx * 26 * p.d).toFixed(1)}px, ${(p.py - cy * 18 * p.d).toFixed(1)}px, 0)`;
        });
      }

      // Auto-avance fluide + barre visuelle GPU
      const modalOpen = $('#productDlg').open || $('#storyDlg').open || $('#cartDlg').open;
      if (heroState.auto && !heroState.hovered && !heroState.dragging && !modalOpen) {
        heroState.elapsed += dt;
        if (heroState.elapsed >= AUTO_MS) {
          goHero(heroState.idx + 1, 1);
        }
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();

/* Drag 1:1 interruptible + fling + trackpad horizontal sur la scène */
(() => {
  const stage = $('#stage');
  let x0 = null, y0 = null, t0 = 0, locked = false, lastDx = 0, wheelLock = 0;

  const snapBack = () => {
    heroState.dragging = false;
    if (currentPlate) {
      const from = currentPlate.style.transform || 'translate3d(0, 0, 0)';
      currentPlate.style.transform = '';
      currentPlate.classList.remove('is-dragging');
      if (!reduceMotion.matches && from !== 'translate3d(0, 0, 0)') {
        currentPlate.animate(
          [{ transform: from }, { transform: 'translate3d(0, 0, 0)' }],
          { duration: 340, easing: EASE_SPRING }
        );
      }
    }
    activeProps.forEach((p) => {
      p.el.style.transform = p.el.dataset.rest || '';
    });
  };

  stage.addEventListener('pointerdown', (e) => {
    if (e.button && e.button !== 0) return;
    x0 = e.clientX;
    y0 = e.clientY;
    t0 = performance.now();
    locked = false;
    lastDx = 0;
  });

  stage.addEventListener('pointermove', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    const dy = e.clientY - y0;
    if (!locked) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) { x0 = null; return; }
      locked = true;
      heroState.dragging = true;
      if (currentPlate) {
        currentPlate.getAnimations().forEach((a) => a.cancel());
        currentPlate.classList.add('is-dragging');
      }
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    }
    lastDx = dx;
    if (!reduceMotion.matches && currentPlate) {
      const clamped = Math.max(-220, Math.min(220, dx));
      currentPlate.style.transform = `translate3d(${(clamped * 0.58).toFixed(1)}px, ${(Math.abs(clamped) * 0.03).toFixed(1)}px, 0) rotate(${(clamped * 0.035).toFixed(2)}deg) scale(0.985)`;
      activeProps.forEach((p) => {
        p.el.style.transform = `translate3d(${(p.px + clamped * 0.14 * p.d).toFixed(1)}px, ${p.py.toFixed(1)}px, 0)`;
      });
    }
  });

  const finishDrag = (e, cancelled = false) => {
    if (x0 === null) return;
    const dx = cancelled ? 0 : (e.clientX - x0);
    const dt = Math.max(16, performance.now() - t0);
    const vx = dx / dt;
    const wasLocked = locked;
    x0 = null;
    locked = false;
    if (!wasLocked) return;

    if (!cancelled && (Math.abs(dx) > 52 || (Math.abs(dx) > 22 && Math.abs(vx) > 0.35))) {
      heroState.dragging = false;
      const dir = dx < 0 ? 1 : -1;
      goHero(heroState.idx + dir, dir, false, lastDx);
    } else {
      snapBack();
    }
  };

  stage.addEventListener('pointerup', (e) => finishDrag(e, false));
  stage.addEventListener('pointercancel', (e) => finishDrag(e, true));

  heroEl.addEventListener('wheel', (e) => {
    const now = performance.now();
    if (Math.abs(e.deltaX) > 36 && Math.abs(e.deltaX) > Math.abs(e.deltaY) && now - wheelLock > 620) {
      wheelLock = now;
      goHero(heroState.idx + (e.deltaX > 0 ? 1 : -1), e.deltaX > 0 ? 1 : -1);
    }
  }, { passive: true });
})();

/* Clavier flèches pour le hero ou les stories */
document.addEventListener('keydown', (e) => {
  if ($('#storyDlg').open) {
    if (e.key === 'ArrowRight') showStory(storyIdx + 1);
    if (e.key === 'ArrowLeft') showStory(storyIdx - 1);
    return;
  }
  if ($('#productDlg').open || $('#cartDlg').open) return;
  if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
  if (e.key === 'ArrowRight') goHero(heroState.idx + 1, 1);
  if (e.key === 'ArrowLeft') goHero(heroState.idx - 1, -1);
});

/* Croisement cinétique dynamique à inertie + échos filaires (Fait maison. / Servi chaud.) */
(() => {
  const man = $('#manifesto');
  const darkLine = $('.m-dark', man);
  const redLine = $('.m-red', man);
  const echoDark = $('.m-echo-dark', man);
  const echoRed = $('.m-echo-red', man);
  const cross = $('.manifesto-cross', man);
  const crossDot = $('.manifesto-cross-dot', man);
  const cards = [
    { el: $('.m-f1', man), x: -95, y: -76, rot: -5, drot: -12 },
    { el: $('.m-f2', man), x: 95,  y: 82,  rot: 5,  drot: 13 },
    { el: $('.m-f3', man), x: 86,  y: 70,  rot: 4,  drot: 11 },
    { el: $('.m-f4', man), x: -88, y: -78, rot: -4, drot: -12 },
  ];

  let target = 0, cur = 0, rafId = 0, inView = false;

  const calcTarget = () => {
    const r = man.getBoundingClientRect();
    const p = (innerHeight - r.top) / (innerHeight + r.height) - 0.5;
    return Math.max(-0.55, Math.min(0.55, p));
  };

  const apply = (v, vel) => {
    const mobile = window.innerWidth <= 900;
    const sweep = mobile ? 54 : 84;
    const echoSweep = mobile ? 74 : 112;
    const peak = Math.max(0, 1 - Math.abs(v) * 2.5);
    const scale = 0.96 + peak * 0.085;
    const skew = Math.max(-10, Math.min(10, vel * (mobile ? 38 : 52)));
    const tilt = v * (mobile ? 3.2 : 4.2);

    if (darkLine) {
      darkLine.style.transform = `translate3d(${(v * -sweep).toFixed(3)}vw, ${(Math.abs(v) * -12).toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotate(${(-tilt).toFixed(2)}deg) skewX(${(-skew).toFixed(2)}deg)`;
    }
    if (redLine) {
      redLine.style.transform = `translate3d(${(v * sweep).toFixed(3)}vw, ${(Math.abs(v) * 12).toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotate(${tilt.toFixed(2)}deg) skewX(${skew.toFixed(2)}deg)`;
    }

    const echoOpacity = Math.min(0.85, Math.abs(v) * 2.1 + Math.abs(vel) * 2.5);
    if (echoDark) {
      echoDark.style.transform = `translate3d(${(v * -echoSweep).toFixed(3)}vw, ${(Math.abs(v) * -20).toFixed(1)}px, 0) scale(${(scale * 1.015).toFixed(4)}) rotate(${(-tilt * 1.35).toFixed(2)}deg) skewX(${(-skew * 1.25).toFixed(2)}deg)`;
      echoDark.style.opacity = echoOpacity.toFixed(3);
    }
    if (echoRed) {
      echoRed.style.transform = `translate3d(${(v * echoSweep).toFixed(3)}vw, ${(Math.abs(v) * 20).toFixed(1)}px, 0) scale(${(scale * 1.015).toFixed(4)}) rotate(${(tilt * 1.35).toFixed(2)}deg) skewX(${(skew * 1.25).toFixed(2)}deg)`;
      echoRed.style.opacity = echoOpacity.toFixed(3);
    }

    if (cross) {
      cross.style.transform = `scaleX(${(0.18 + peak * 0.82).toFixed(4)})`;
      cross.style.opacity = (0.18 + peak * 0.82).toFixed(3);
    }
    if (crossDot) {
      crossDot.style.transform = `rotate(${(v * 260).toFixed(1)}deg) scale(${(0.75 + peak * 0.55).toFixed(3)})`;
    }

    const cardScale = mobile ? 0.55 : 1;
    cards.forEach((c) => {
      if (c.el) {
        c.el.style.transform = `translate3d(${(v * c.x * cardScale).toFixed(1)}px, ${(v * c.y * cardScale).toFixed(1)}px, 0) rotate(${(c.rot + v * c.drot).toFixed(2)}deg) scale(${(0.95 + peak * 0.09).toFixed(4)})`;
      }
    });
  };

  const tick = () => {
    rafId = 0;
    const vel = target - cur;
    cur += vel * 0.11;
    if (Math.abs(vel) < 0.0004) cur = target;
    apply(cur, cur === target ? 0 : vel);
    if (cur !== target && inView) rafId = requestAnimationFrame(tick);
  };

  const kick = () => {
    if (reduceMotion.matches) return;
    target = calcTarget();
    if (!rafId && inView) rafId = requestAnimationFrame(tick);
  };

  new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
    if (inView) kick();
  }, { rootMargin: '160px 0px' }).observe(man);

  window.addEventListener('scroll', kick, { passive: true });
  if (!reduceMotion.matches) { cur = target = calcTarget(); apply(cur, 0); }
})();

/* Croisement cinétique dynamique sur les 2 cartes signatures (Box Sucrées / Plateaux sur mesure) */
(() => {
  const sec = $('#highlights');
  const topCard = $('.hi-velvet', sec);
  const botCard = $('.hi-espresso', sec);
  const cross = $('.hi-cross', sec);
  const crossDot = $('.hi-cross-dot', sec);
  const pairs = [
    {
      card: topCard,
      dir: -1, // droite -> centre -> gauche
      copy: $('.hi-copy', topCard),
      echo: $('.hi-title-echo', topCard),
      gallery: $('.hi-gallery', topCard),
      shots: $$('.hi-shot', topCard),
    },
    {
      card: botCard,
      dir: 1, // gauche -> centre -> droite
      copy: $('.hi-copy', botCard),
      echo: $('.hi-title-echo', botCard),
      gallery: $('.hi-gallery', botCard),
      shots: $$('.hi-shot', botCard),
    },
  ];

  let target = 0, cur = 0, rafId = 0, inView = false;

  const calcTarget = () => {
    const r = sec.getBoundingClientRect();
    const p = (innerHeight - r.top) / (innerHeight + r.height) - 0.5;
    return Math.max(-0.55, Math.min(0.55, p));
  };

  const apply = (v, vel) => {
    const mobile = window.innerWidth <= 900;
    const eased = Math.sign(v) * Math.pow(Math.min(1, Math.abs(v) * 2), 1.3) * 0.55;
    const peak = Math.max(0, 1 - Math.abs(v) * 2.4);
    const scale = 0.96 + peak * (mobile ? 0.04 : 0.055);
    const opacity = (mobile ? 0.7 : 0.55) + peak * (mobile ? 0.3 : 0.45);
    const skew = Math.max(-6, Math.min(6, vel * (mobile ? 22 : 34)));
    const tilt = eased * (mobile ? 2.2 : 3.2);
    const span = mobile ? 26 : 48;

    pairs.forEach(({ card, dir, copy, echo, gallery, shots }) => {
      if (!card) return;
      const tx = eased * dir * span;
      const ty = Math.abs(eased) * dir * (mobile ? 10 : 18);
      card.style.transform = `translate3d(${tx.toFixed(3)}vw, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotate(${(tilt * dir).toFixed(2)}deg) skewX(${(skew * dir).toFixed(2)}deg)`;
      card.style.opacity = opacity.toFixed(3);

      if (copy) copy.style.transform = `translate3d(${(eased * dir * (mobile ? 12 : 24)).toFixed(1)}px, 0, 0)`;
      if (gallery) gallery.style.transform = `translate3d(${(eased * dir * (mobile ? -10 : -20)).toFixed(1)}px, 0, 0)`;

      if (echo) {
        const echoOp = Math.min(0.85, Math.abs(v) * 2.2 + Math.abs(vel) * 2.4);
        echo.style.transform = `translate3d(${(eased * dir * (mobile ? 36 : 72)).toFixed(1)}px, ${(Math.abs(eased) * dir * 6).toFixed(1)}px, 0) skewX(${(skew * dir * 1.2).toFixed(2)}deg)`;
        echo.style.opacity = echoOp.toFixed(3);
      }

      shots.forEach((sh, idx) => {
        const mult = (idx === 0 ? -14 : idx === 1 ? 16 : -10) * (mobile ? 0.55 : 1);
        sh.style.transform = `translate3d(0, ${(eased * mult * dir).toFixed(1)}px, 0) scale(${(0.96 + peak * 0.04).toFixed(4)})`;
      });
    });

    if (cross) {
      cross.style.transform = `scaleX(${(0.16 + peak * 0.84).toFixed(4)})`;
      cross.style.opacity = (0.18 + peak * 0.82).toFixed(3);
    }
    if (crossDot) {
      crossDot.style.transform = `rotate(${(v * 260).toFixed(1)}deg) scale(${(0.75 + peak * 0.55).toFixed(3)})`;
    }
  };

  const tick = () => {
    rafId = 0;
    const vel = target - cur;
    cur += vel * 0.11;
    if (Math.abs(vel) < 0.0004) cur = target;
    apply(cur, cur === target ? 0 : vel);
    if (cur !== target && inView) rafId = requestAnimationFrame(tick);
  };

  const kick = () => {
    if (reduceMotion.matches) return;
    target = calcTarget();
    if (!rafId && inView) rafId = requestAnimationFrame(tick);
  };

  new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
    if (inView) kick();
  }, { rootMargin: '180px 0px' }).observe(sec);

  window.addEventListener('scroll', kick, { passive: true });
  if (!reduceMotion.matches) { cur = target = calcTarget(); apply(cur, 0); }
})();

/* Boutons des cartes signatures -> filtrent automatiquement Explorer */
$$('[data-jump-filter]').forEach((a) => a.addEventListener('click', () => {
  const f = a.dataset.jumpFilter;
  exploreState.filter = f;
  $$('.chip', $('#chips')).forEach((el) => el.classList.toggle('is-active', el.dataset.filter === f));
  renderGrid(true);
}));

/* =========================================================
   2. SCÈNE VIDÉO AU SCROLL (7 ÉTAPES SILENCIEUSES + INERTIE)
   ========================================================= */
(() => {
  const cine = $('#cine');
  const cineSticky = $('.cine-sticky', cine);
  const vids = $$('[data-cine-vid]', cine);
  const bgs = $$('[data-cine-bg]', cine);
  const segWrap = $('#cineSegments');
  const timeEl = $('#cineTime');
  const numEl = $('#cineNum');
  const headingEl = $('#cineHeading');
  const descEl = $('#cineDesc');
  const totalSec = 92;
  const N = CINE_STEPS.length;

  segWrap.innerHTML = CINE_STEPS.map((st, i) => `
    <button class="cine-seg" type="button" data-cine-jump="${i}" aria-label="Étape ${st.num} : ${st.title}">
      <i></i>
    </button>
  `).join('');
  const segFills = $$('.cine-seg i', segWrap);

  let active = 0;
  let inView = false;
  let targetP = 0, curP = 0, rafId = 0;

  const fmtTime = (sec) => {
    const s = Math.round(sec);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };

  const setChapter = (ch, animateCopy = true, dir = 1) => {
    active = ch;
    cine.dataset.chapter = ch;
    const st = CINE_STEPS[ch];
    numEl.textContent = st.num;
    headingEl.textContent = st.title;
    descEl.textContent = st.desc;

    if (animateCopy && !reduceMotion.matches) {
      const parts = [
        { el: numEl, y: dir * 22, delay: 0, dur: 400 },
        { el: headingEl, y: dir * 14, delay: 45, dur: 380 },
        { el: descEl, y: dir * 10, delay: 85, dur: 360 },
      ];
      parts.forEach(({ el, y, delay, dur }) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
          [
            { opacity: 0, transform: `translate3d(0, ${y}px, 0)` },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          { duration: dur, delay, easing: EASE_OUT, fill: 'backwards' }
        );
      });
    }

    vids.forEach((v, i) => {
      const on = i === ch;
      v.classList.toggle('is-active', on);
      v.muted = true;
      if (on && inView && !reduceMotion.matches) v.play().catch(() => {});
      else v.pause();
    });
    bgs.forEach((b, i) => b.classList.toggle('is-active', i === ch));
  };

  const calcP = () => {
    const r = cine.getBoundingClientRect();
    const stickyH = cineSticky ? cineSticky.offsetHeight : innerHeight;
    const total = Math.max(1, cine.offsetHeight - stickyH);
    return Math.min(1, Math.max(0, -r.top / total));
  };

  const renderProgress = (p) => {
    const scaled = p * N;
    const ch = Math.min(N - 1, Math.floor(scaled));
    const lp = Math.min(1, Math.max(0, scaled - ch));

    timeEl.textContent = fmtTime(p * totalSec);
    segFills.forEach((bar, i) => {
      const fill = i < ch ? 1 : i === ch ? lp : 0;
      bar.style.transform = `scaleX(${fill.toFixed(4)})`;
    });
    if (vids[ch] && !reduceMotion.matches) {
      vids[ch].style.transform = `scale(${(1.01 + lp * 0.06).toFixed(4)})`;
    }
    if (ch !== active) setChapter(ch, true, ch > active ? 1 : -1);
  };

  const tick = () => {
    rafId = 0;
    curP += (targetP - curP) * 0.16;
    if (Math.abs(targetP - curP) < 0.0004) curP = targetP;
    renderProgress(curP);
    if (curP !== targetP) rafId = requestAnimationFrame(tick);
  };

  const kick = () => {
    targetP = calcP();
    if (reduceMotion.matches) { curP = targetP; renderProgress(curP); return; }
    if (Math.abs(targetP - curP) < 0.0004) return;
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  window.addEventListener('scroll', kick, { passive: true });
  setChapter(0, false, 1);
  curP = targetP = calcP();
  renderProgress(curP);

  segWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cine-jump]');
    if (!btn) return;
    const ch = +btn.dataset.cineJump;
    const stickyH = cineSticky ? cineSticky.offsetHeight : innerHeight;
    const total = Math.max(1, cine.offsetHeight - stickyH);
    const jumpP = (ch + 0.15) / N;
    window.scrollTo({ top: cine.offsetTop + total * jumpP, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    setChapter(ch, true, ch >= active ? 1 : -1);
  });

  $('#cineOrderBtn').addEventListener('click', () => openProduct(CINE_STEPS[active].itemId));

  new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
    vids.forEach((v, i) => {
      if (inView && i === active && !reduceMotion.matches) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.08 }).observe(cine);
})();

/* =========================================================
   3. EXPLORER (GALERIE SANS PRIX NI BADGES)
   ========================================================= */
let favs = new Set(JSON.parse(localStorage.getItem('kermage_favs') || localStorage.getItem('sarvoraa_favs') || '[]'));
const exploreState = { filter: 'all', q: '' };

function saveFavs() {
  localStorage.setItem('kermage_favs', JSON.stringify([...favs]));
  $('#favCount').textContent = favs.size;
}

function getFiltered() {
  const q = norm(exploreState.q.trim());
  return ITEMS.filter((it) => {
    if (exploreState.filter === 'fav' && !favs.has(it.id)) return false;
    if (['sucre', 'sale', 'plateaux'].includes(exploreState.filter) && it.cat !== exploreState.filter) return false;
    if (q && !norm(it.name + ' ' + it.desc + ' ' + CATS[it.cat]).includes(q)) return false;
    return true;
  });
}

let cardVidIO;
function observeCardVideos(root) {
  if (reduceMotion.matches) return;
  if (!cardVidIO) {
    cardVidIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const card = en.target;
        const vid = card.querySelector('video');
        if (!vid) return;
        if (en.isIntersecting) {
          card.classList.add('is-playing');
          vid.play().catch(() => {});
        } else if (!card.matches(':hover')) {
          card.classList.remove('is-playing');
          vid.pause();
        }
      });
    }, { threshold: 0.45 });
  }
  $$('video', root).forEach((vid) => {
    const card = vid.closest('.item-card, .reel-card');
    if (card) cardVidIO.observe(card);
  });
}

function renderGrid(animateWave = false) {
  const list = getFiltered();
  const grid = $('#grid');
  $('#exploreCount').textContent = `${list.length} création${list.length > 1 ? 's' : ''}`;
  $('#empty').hidden = list.length > 0;

  grid.innerHTML = list.map((it) => `
    <article class="item-card" data-id="${it.id}">
      <div class="item-media" data-open-product="${it.id}">
        <img src="${it.img}" alt="${it.name}" loading="lazy">
        ${it.video ? `<video src="${it.video}" poster="${it.img}" muted loop playsinline preload="none"></video>` : ''}
        <button class="fav-btn ${favs.has(it.id) ? 'is-fav' : ''}" data-fav="${it.id}" aria-label="Ajouter aux favoris" aria-pressed="${favs.has(it.id)}">
          <svg><use href="#i-heart"/></svg>
        </button>
      </div>
      <div class="item-foot">
        <div class="item-info" data-open-product="${it.id}">
          <h3 class="item-title">${it.name}</h3>
          <p class="item-meta">${CATS[it.cat]} · <strong>Fait maison</strong></p>
        </div>
        <button class="add-mini" data-quick-add="${it.id}" aria-label="Ajouter ${it.name} au panier">+</button>
      </div>
    </article>
  `).join('');

  if (animateWave && !reduceMotion.matches) {
    const delays = [0, 28, 52, 72, 90, 106, 120, 132];
    $$('.item-card', grid).forEach((card, i) => {
      card.animate(
        [
          { opacity: 0, transform: 'translate3d(0, 14px, 0) scale(0.97)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        ],
        { duration: 320, delay: delays[Math.min(i, delays.length - 1)], easing: EASE_OUT, fill: 'backwards' }
      );
    });
  }
  observeCardVideos(grid);
}

$('#grid').addEventListener('pointerenter', (e) => {
  const card = e.target.closest('.item-card');
  const vid = card && card.querySelector('video');
  if (!vid) return;
  card.classList.add('is-playing');
  vid.play().catch(() => {});
}, true);

$('#grid').addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    const id = favBtn.dataset.fav;
    if (favs.has(id)) favs.delete(id);
    else favs.add(id);
    saveFavs();
    favBtn.classList.toggle('is-fav', favs.has(id));
    favBtn.setAttribute('aria-pressed', favs.has(id));
    if (!reduceMotion.matches) {
      favBtn.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.26)' },
          { transform: 'scale(0.94)' },
          { transform: 'scale(1)' },
        ],
        { duration: 300, easing: EASE_OUT }
      );
    }
    if (exploreState.filter === 'fav') renderGrid(true);
    return;
  }
  const addBtn = e.target.closest('[data-quick-add]');
  if (addBtn) {
    addToCart(addBtn.dataset.quickAdd, 1);
    addBtn.classList.add('is-added');
    setTimeout(() => addBtn.classList.remove('is-added'), 420);
    if (!reduceMotion.matches) {
      addBtn.animate(
        [
          { transform: 'scale(0.86) rotate(-45deg)' },
          { transform: 'scale(1.12) rotate(0deg)' },
          { transform: 'scale(1) rotate(0deg)' },
        ],
        { duration: 320, easing: EASE_SPRING }
      );
    }
    return;
  }
  const openEl = e.target.closest('[data-open-product]');
  if (openEl) openProduct(openEl.dataset.openProduct);
});

$('#chips').addEventListener('click', (e) => {
  const c = e.target.closest('.chip');
  if (!c) return;
  exploreState.filter = c.dataset.filter;
  $$('.chip', $('#chips')).forEach((el) => el.classList.toggle('is-active', el === c));
  renderGrid(true);
});
$('#search').addEventListener('input', (e) => { exploreState.q = e.target.value; renderGrid(false); });

/* =========================================================
   4. À LA MINUTE (REELS) & STORIES SILENCIEUSES
   ========================================================= */
function renderReels() {
  const track = $('#reelsTrack');
  track.innerHTML = REELS.map((r, i) => `
    <button class="reel-card" data-reel="${i}">
      <img src="${r.poster}" alt="${r.title}" loading="lazy">
      <video src="${r.video}" poster="${r.poster}" muted loop playsinline preload="none"></video>
      <span class="reel-meta">
        <strong>${r.title}</strong>
        <span>${r.label}</span>
      </span>
    </button>
  `).join('');
  observeCardVideos(track);
}

const reelsTrack = $('#reelsTrack');
reelsTrack.addEventListener('pointerenter', (e) => {
  const card = e.target.closest('.reel-card');
  const vid = card && card.querySelector('video');
  if (!vid) return;
  card.classList.add('is-playing');
  vid.play().catch(() => {});
}, true);

/* Glisser-défiler fluide à la souris sur À la minute */
let reelDragged = false;
(() => {
  let down = false, startX = 0, startLeft = 0;
  reelsTrack.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true;
    reelDragged = false;
    startX = e.clientX;
    startLeft = reelsTrack.scrollLeft;
  });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!reelDragged && Math.abs(dx) > 6) {
      reelDragged = true;
      reelsTrack.classList.add('is-grabbing');
    }
    if (reelDragged) reelsTrack.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!down) return;
    down = false;
    reelsTrack.classList.remove('is-grabbing');
    if (reelDragged) setTimeout(() => { reelDragged = false; }, 0);
  });
})();

reelsTrack.addEventListener('click', (e) => {
  if (reelDragged) return;
  const card = e.target.closest('.reel-card');
  if (card) openStory(+card.dataset.reel);
});
$$('[data-reel-scroll]').forEach((b) => b.addEventListener('click', () => {
  reelsTrack.scrollBy({ left: +b.dataset.reelScroll * 280, behavior: 'smooth' });
}));

const storyDlg = $('#storyDlg');
const storyFrame = $('.story-frame', storyDlg);
const storyVideo = $('#storyVideo');
let storyIdx = 0;

function renderStoryBars() {
  $('#storyBars').innerHTML = REELS.map(() => '<span class="story-bar"><i></i></span>').join('');
}
function showStory(i) {
  if (i < 0) i = REELS.length - 1;
  if (i >= REELS.length) { closeStory(); return; }
  storyIdx = i;
  const r = REELS[storyIdx];
  $('#storyName').textContent = r.title;
  $('#storyCat').textContent = r.label;
  $$('.story-bar i').forEach((bar, idx) => { bar.style.transform = `scaleX(${idx < storyIdx ? 1 : 0})`; });
  storyVideo.src = r.video;
  storyVideo.poster = r.poster;
  storyVideo.currentTime = 0;
  if (!reduceMotion.matches) {
    storyVideo.animate(
      [{ opacity: 0.4, transform: 'scale(1.04)' }, { opacity: 1, transform: 'scale(1)' }],
      { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' }
    );
  }
  storyVideo.play().catch(() => {});
}
function openStory(i) {
  renderStoryBars();
  storyVideo.muted = true;
  storyDlg.showModal();
  showStory(i);
}
function closeDialogSmooth(dlg, onDone) {
  if (!dlg.open || dlg.dataset.closing) return;
  if (reduceMotion.matches) {
    if (onDone) onDone();
    dlg.close();
    return;
  }
  dlg.dataset.closing = '1';
  const target = dlg.firstElementChild || dlg;
  const isDrawer = dlg.classList.contains('drawer');
  const keyframes = isDrawer
    ? [{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }]
    : [{ opacity: 1, transform: 'scale(1) translateY(0)' }, { opacity: 0, transform: 'scale(0.95) translateY(10px)' }];
  const anim = target.animate(keyframes, {
    duration: isDrawer ? 220 : 170,
    easing: isDrawer ? EASE_DRAWER : EASE_OUT,
    fill: 'forwards',
  });
  anim.finished.catch(() => {}).finally(() => {
    if (onDone) onDone();
    if (dlg.open) dlg.close();
    anim.cancel();
    delete dlg.dataset.closing;
  });
}

function closeStory() {
  closeDialogSmooth(storyDlg, () => {
    storyVideo.pause();
    storyVideo.removeAttribute('src');
    storyFrame.classList.remove('is-paused');
  });
}
storyVideo.addEventListener('timeupdate', () => {
  const bar = $$('.story-bar i')[storyIdx];
  if (bar && storyVideo.duration) {
    bar.style.transform = `scaleX(${Math.min(1, storyVideo.currentTime / storyVideo.duration)})`;
  }
});
storyVideo.addEventListener('ended', () => showStory(storyIdx + 1));

let holdTimer;
storyFrame.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button:not(.story-tap)')) return;
  holdTimer = setTimeout(() => { storyVideo.pause(); storyFrame.classList.add('is-paused'); }, 180);
});
const releaseHold = () => {
  clearTimeout(holdTimer);
  if (storyFrame.classList.contains('is-paused')) {
    storyFrame.classList.remove('is-paused');
    storyVideo.play().catch(() => {});
  }
};
storyFrame.addEventListener('pointerup', releaseHold);
storyFrame.addEventListener('pointercancel', releaseHold);

$$('[data-story]').forEach((b) => b.addEventListener('click', () => showStory(storyIdx + +b.dataset.story)));
$('#storyAdd').addEventListener('click', () => {
  addToCart(REELS[storyIdx].itemId, 1);
  closeStory();
});
storyDlg.addEventListener('close', () => { storyVideo.pause(); });

/* =========================================================
   5. MODAL PRODUIT
   ========================================================= */
const productDlg = $('#productDlg');
let pdItem = null;
let pdQty = 1;

function openProduct(id) {
  const it = byId(id);
  if (!it) return;
  pdItem = it;
  pdQty = 1;
  $('#pdCat').textContent = CATS[it.cat];
  $('#pdName').textContent = it.name;
  $('#pdDesc').textContent = it.desc;
  $('#pdQty').textContent = pdQty;
  $('#pdMedia').innerHTML = it.video
    ? `<video src="${it.video}" poster="${it.img}" autoplay muted loop playsinline></video>`
    : `<img src="${it.img}" alt="${it.name}">`;
  productDlg.showModal();
}
$$('[data-pd-step]').forEach((b) => b.addEventListener('click', () => {
  pdQty = Math.max(1, Math.min(20, pdQty + +b.dataset.pdStep));
  $('#pdQty').textContent = pdQty;
}));
$('#pdAdd').addEventListener('click', () => {
  if (!pdItem) return;
  addToCart(pdItem.id, pdQty);
  closeDialogSmooth(productDlg);
});
productDlg.addEventListener('close', () => {
  const v = $('#pdMedia video');
  if (v) v.pause();
});

/* =========================================================
   6. PANIER & COMMANDE WHATSAPP
   ========================================================= */
let cart = JSON.parse(localStorage.getItem('kermage_cart') || localStorage.getItem('sarvoraa_cart') || '[]');
const cartDlg = $('#cartDlg');

function saveCart() {
  localStorage.setItem('kermage_cart', JSON.stringify(cart));
  renderCart();
}
function addToCart(id, qty = 1) {
  const it = byId(id);
  if (!it) return;
  const row = cart.find((r) => r.id === id);
  if (row) row.qty = Math.min(30, row.qty + qty);
  else cart.push({ id, qty });
  saveCart();
  if (!reduceMotion.matches) {
    $$('[data-cart-count]').forEach((badge) => {
      badge.getAnimations().forEach((a) => a.cancel());
      badge.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.36)' }, { transform: 'scale(1)' }],
        { duration: 300, easing: EASE_SPRING }
      );
    });
    const cartBtn = $('.cart-btn');
    if (cartBtn) {
      cartBtn.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.12) rotate(-6deg)' }, { transform: 'scale(1) rotate(0deg)' }],
        { duration: 320, easing: EASE_SPRING }
      );
    }
  }
  toast(`${qty} × ${it.name} ajouté au panier`);
}
function setCartQty(id, delta) {
  const idx = cart.findIndex((r) => r.id === id);
  if (idx < 0) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
}

function renderCart() {
  const totalQty = cart.reduce((s, r) => s + r.qty, 0);
  $$('[data-cart-count]').forEach((el) => { el.textContent = totalQty; });

  const empty = cart.length === 0;
  $('#cartEmpty').hidden = !empty;
  $('#cartList').hidden = empty;
  $('#checkout').hidden = empty;
  $('#cartItemsCount').textContent = `${totalQty} article${totalQty > 1 ? 's' : ''}`;

  $('#cartList').innerHTML = cart.map((r) => {
    const it = byId(r.id);
    if (!it) return '';
    return `
      <li class="cart-row">
        <img src="${it.img}" alt="${it.name}">
        <div class="cart-row-info">
          <strong>${it.name}</strong>
          <span>${CATS[it.cat]} · Fait maison</span>
        </div>
        <div class="cart-row-qty">
          <button type="button" data-cart-step="-1" data-id="${it.id}" aria-label="Retirer">−</button>
          <span>${r.qty}</span>
          <button type="button" data-cart-step="1" data-id="${it.id}" aria-label="Ajouter">+</button>
        </div>
      </li>`;
  }).join('');
}

$('#cartList').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cart-step]');
  if (b) setCartQty(b.dataset.id, +b.dataset.cartStep);
});
$$('[data-open-cart]').forEach((b) => b.addEventListener('click', () => { renderCart(); cartDlg.showModal(); }));

function waUrl(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}
$('[data-wa-direct]').href = waUrl(`Bonjour ${CONFIG.brand}, je souhaite passer commande.`);

$('#checkout').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!cart.length) return;
  const fd = new FormData(e.target);
  const lines = cart.map((r) => {
    const it = byId(r.id);
    return `• ${r.qty} × ${it.name}`;
  });
  const msg = [
    `Bonjour ${CONFIG.brand}, voici ma sélection :`,
    '',
    ...lines,
    '',
    `Nom : ${fd.get('name')}`,
    fd.get('address') ? `Adresse : ${fd.get('address')}` : '',
    fd.get('note') ? `Note : ${fd.get('note')}` : '',
  ].filter(Boolean).join('\n');

  window.open(waUrl(msg), '_blank', 'noopener');
  toast('Redirection vers WhatsApp…');
});

$$('dialog').forEach((d) => {
  d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('[data-close]')) {
      if (d === storyDlg) closeStory();
      else closeDialogSmooth(d);
    }
  });
  d.addEventListener('cancel', (e) => {
    if (reduceMotion.matches) return;
    e.preventDefault();
    if (d === storyDlg) closeStory();
    else closeDialogSmooth(d);
  });
});

/* Pause vidéo hero hors écran */
new IntersectionObserver((entries) => {
  heroInView = entries[0].isIntersecting;
  const v = currentPlate && currentPlate.querySelector('video');
  if (v) {
    if (heroInView && !reduceMotion.matches) v.play().catch(() => {});
    else v.pause();
  }
}, { threshold: 0.25 }).observe(heroEl);

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 3000);
}

function initObservers() {
  const revIO = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); revIO.unobserve(en.target); }
  }), { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
  $$('.reveal').forEach((el) => revIO.observe(el));

  const vidIO = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) en.target.play().catch(() => {});
    else en.target.pause();
  }), { threshold: 0.2 });
  $$('video[data-autoplay]').forEach((v) => vidIO.observe(v));
}

/* Micro-attraction magnétique subtile sur les CTA principaux (pointeur fin uniquement) */
function initMagneticButtons() {
  if (!finePointer.matches || reduceMotion.matches) return;
  $$('.hero-cta, .hero-order-top, .hi-btn, .wa-btn:not(.full), .cine-cta').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width - 0.5) * 8;
      const my = ((e.clientY - r.top) / r.height - 0.5) * 6;
      btn.style.transform = `translate3d(${mx.toFixed(1)}px, ${(my - 1).toFixed(1)}px, 0)`;
    });
    btn.addEventListener('pointerdown', () => {
      btn.style.transform = '';
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ---------- Preloader de démarrage (sécurisé & anti-blocage) ---------- */
function playHeroEntrance() {
  renderThumbs(true);
  goHero(0, 1, false);
  if (!reduceMotion.matches) {
    const ctaBtn = $('#orderBtn');
    if (ctaBtn) {
      ctaBtn.animate(
        [
          { opacity: 0, transform: 'translate3d(0, 14px, 0) scale(0.95)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        ],
        { duration: 460, delay: 200, easing: EASE_OUT, fill: 'backwards' }
      );
    }
  }
}

/* ---------- Init ---------- */
saveFavs();
renderGrid(false);
renderReels();
renderCart();
initObservers();
initMagneticButtons();
renderThumbs(false);
goHero(0, 1, true);
updateNav(true);
$('#year').textContent = new Date().getFullYear();

(() => {
  const loader = $('#preloader');
  if (!loader) { playHeroEntrance(); return; }

  const startedAt = performance.now();
  const minShow = reduceMotion.matches ? 220 : 1050;
  let dismissed = false;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    loader.classList.add('done');
    playHeroEntrance();
    setTimeout(() => loader.remove(), 600);
  };

  const scheduleDismiss = () => {
    const wait = Math.max(0, minShow - (performance.now() - startedAt));
    setTimeout(dismiss, wait);
  };

  if (document.readyState === 'complete') scheduleDismiss();
  else window.addEventListener('load', scheduleDismiss, { once: true });

  // Sécurité maximale anti-blocage : débloque toujours la page au plus tard à 1.65s
  setTimeout(dismiss, 1650);
})();

window.addEventListener('resize', () => {
  updateNav(true);
  const w = heroEl.clientWidth || window.innerWidth;
  const h = heroEl.clientHeight || window.innerHeight;
  if (Math.abs(w - lastHeroW) > 16 || Math.abs(h - lastHeroH) > 16) {
    burstProps(activeDish().id, true);
  }
});
document.fonts && document.fonts.ready.then(() => {
  updateNav(true);
  burstProps(activeDish().id, true);
});
