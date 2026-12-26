/* SUI · Hotel de Diseño — versión 2 */
(() => {
'use strict';
const CONFIG = { whatsapp: '573113241349', cloudbeds: 'I0ZuHX', instagram: '', // Instagram: falta la cuenta
  google: { rating: '', count: '' } }; // calificación y número de reseñas reales, por confirmar
// datos de cada suite que entrega el hotel; mientras falten, la tarjeta lo dice. Ej.: wayu: { work: 'Obra', artist: 'Artista', m2: 28 }
const WORKS = {};
const CONCEPT = [['concept-chinchorro', { es: 'Süi: chinchorro, hamaca en wayuunaiki.', en: 'Süi: hammock, in the Wayuunaiki language.' }], ['mn-cafe', { es: 'Tinto de caspete, servido en barro.', en: 'Caspete coffee, served in clay.' }], ['pz-lampara', { es: 'Lámpara Garza, fibra y metal.', en: 'Garza lamp, fiber and metal.' }], ['pz-ceramica', { es: 'Platos de barro bruñido.', en: 'Burnished clay plates.' }], ['concept-luz', { es: 'La escalera de la casa.', en: 'The staircase of the house.' }]];
const TALLER = [['art-1', { es: 'Artista en su taller', en: 'Artist in the studio' }], ['art-2', { es: 'Vasija de corteza', en: 'Bark vessel' }], ['art-4', { es: 'Escultura de color', en: 'Color sculpture' }], ['art-3', { es: 'Piezas colgadas en el taller', en: 'Pieces hanging in the studio' }], ['art-5', { es: 'En el taller', en: 'In the studio' }], ['art-6', { es: 'Trabajo a mano', en: 'Handwork' }], ['art-7', { es: 'Interior del taller', en: 'Inside the studio' }], ['art-8', { es: 'Herramientas', en: 'Tools' }]];

/* ---------- fotos: [ancho, tiene versión -m de 1200] ---------- */
const IM = {"gal-cover-soft":[960,0],"art-7-soft":[480,0],"amen-bano":[1200,0],"amen-cafe":[667,0],"amen-minibar":[1000,0],"amen-toalla":[1200,0],"art-1":[933,0],"art-2":[933,0],"art-3":[800,0],"art-4":[800,0],"art-5":[933,0],"art-6":[800,0],"art-7":[933,0],"art-8":[800,0],"br-calle":[2000,1],"br-celosia":[1800,1],"br-jardin":[1600,1],"br-verde":[800,0],"concept-chinchorro":[933,0],"concept-luz":[933,0],"concept-patio":[1600,1],"concept-tejido":[800,0],"ev-buyout":[1600,1],"ev-corp":[1600,1],"ev-mesa":[1600,1],"ev-terraza":[1800,1],"footer":[1026,0],"gal-cover":[2000,1],"gal-libros":[1600,1],"gal-mueble":[1600,1],"gal-sala":[1600,1],"hero-1":[1600,1],"hero-2":[1600,1],"hero-3":[1600,1],"hero-4":[2000,1],"ig-1":[600,0],"ig-2":[600,0],"ig-3":[600,0],"ig-4":[600,0],"ig-5":[600,0],"ig-6":[600,0],"ig-7":[600,0],"ig-8":[600,0],"ig-9":[600,0],"kogui-1":[1600,1],"kogui-2":[1400,1],"kogui-3":[1400,1],"kogui-4":[800,0],"kogui-5":[852,0],"mn-cafe":[800,0],"mn-carta":[933,0],"mn-chef":[800,0],"mn-cocina":[800,0],"mn-coctel":[800,0],"mn-mesa":[1200,0],"mn-plato1":[800,0],"mn-plato2":[800,0],"mn-plato3":[800,0],"mn-plato4":[800,0],"mn-terraza":[2000,1],"nasa-1":[1600,1],"nasa-2":[1400,1],"nasa-3":[1400,1],"nasa-4":[800,0],"nasa-5":[1400,1],"pijao-1":[1600,1],"pijao-2":[1400,1],"pijao-3":[1400,1],"pijao-4":[1400,1],"pijao-5":[1400,1],"pz-banco":[1000,0],"pz-ceramica":[667,0],"pz-chinchorro":[667,0],"pz-escalera":[667,0],"pz-lampara":[667,0],"pz-tapete":[667,0],"tukano-1":[1800,1],"tukano-2":[1400,1],"tukano-3":[1400,1],"tukano-4":[1400,1],"tukano-5":[1400,1],"tule-1":[1600,1],"tule-2":[1400,1],"tule-3":[1400,1],"tule-4":[800,0],"tule-5":[1400,1],"uitoto-1":[1600,1],"uitoto-2":[1400,1],"uitoto-3":[1400,1],"uitoto-4":[1400,1],"uitoto-5":[1400,1],"wayu-1":[1600,1],"wayu-2":[1400,1],"wayu-3":[1400,1],"wayu-4":[1400,1],"wayu-5":[800,0]};

const PIECES = {
  chinchorro: { img: 'pz-chinchorro', es: 'Chinchorro wayuu', en: 'Wayuu hammock' },
  escalera:   { img: 'pz-escalera',   es: 'Escalera de guadua', en: 'Bamboo ladder' },
  lampara:    { img: 'pz-lampara',    es: 'Lámpara de mesa', en: 'Table lamp' },
  ceramica:   { img: 'pz-ceramica',   es: 'Platos de barro', en: 'Clay plates' },
  tapete:     { img: 'pz-tapete',     es: 'Tapete en fique', en: 'Fique rug' },
  banco:      { img: 'pz-banco',      es: 'Banco tallado', en: 'Carved stool' }
};

const SUITES = [
  { id: 'wayu', name: 'Wayú', type: 'patio',
    phrase: { es: 'Luz de mañana, verde por la ventana y un patio propio para empezar el día.', en: 'Morning light, green through the window and a private patio to start the day.' },
    facts: { bed: { es: 'King', en: 'King' }, guests: 2 }, pieces: ['chinchorro', 'tapete', 'lampara'] },
  { id: 'kogui', name: 'Kogui', type: 'patio',
    phrase: { es: 'Un patio interior lleno de plantas para el café de la mañana.', en: 'An inner patio full of plants for your morning coffee.' },
    facts: { bed: { es: 'King', en: 'King' }, guests: 2 }, pieces: ['banco', 'ceramica', 'tapete'] },
  { id: 'tule', name: 'Tule', type: 'std',
    phrase: { es: 'Lámparas tejidas, madera y una calidez que invita a quedarse.', en: 'Woven lamps, wood and a warmth that asks you to stay.' },
    facts: { bed: { es: '2 camas', en: '2 beds' }, guests: 2 }, pieces: ['lampara', 'escalera', 'banco'] },
  { id: 'nasa', name: 'Nasa', type: 'std',
    phrase: { es: 'Cortinas de lino, madera y una cama grande para no tener afán.', en: 'Linen curtains, wood and a big bed for slow mornings.' },
    facts: { bed: { es: 'King', en: 'King' }, guests: 2 }, pieces: ['tapete', 'ceramica', 'lampara'] },
  { id: 'pijao', name: 'Pijao', type: 'std',
    phrase: { es: 'Sencilla y serena, con luz suave y un baño en piedra.', en: 'Simple and serene, with soft light and a stone bathroom.' },
    facts: { bed: { es: 'King', en: 'King' }, guests: 2 }, pieces: ['ceramica', 'banco', 'chinchorro'] },
  { id: 'tukano', name: 'Tukano', type: 'fam',
    phrase: { es: 'Dos camas, un diván de rayas y espacio para viajar en familia.', en: 'Two beds, a striped daybed and room for the whole family.' },
    facts: { bed: { es: '2 camas + diván', en: '2 beds + daybed' }, guests: 3 }, pieces: ['banco', 'lampara', 'tapete'] },
  { id: 'uitoto', name: 'Uitoto', type: 'balc',
    phrase: { es: 'Un balcón con chinchorro entre los árboles de Patio Bonito.', en: 'A balcony with a hammock among the trees of Patio Bonito.' },
    facts: { bed: { es: 'King', en: 'King' }, guests: 2 }, pieces: ['chinchorro', 'escalera', 'ceramica'] },
  { id: 'inga', name: 'Inga', type: 'std', soon: true,
    phrase: { es: 'Estamos tomando sus fotos. Muy pronto la conoces.', en: 'Photos coming soon. You will meet her shortly.' },
    facts: { bed: { es: '—', en: '—' }, guests: 2 }, pieces: [] }
];

const SHOP = [
  { img: 'pz-chinchorro', name: { es: 'Chinchorro wayuu', en: 'Wayuu hammock' }, author: 'Tejedoras wayuu', origin: 'La Guajira', tech: { es: 'Tejido a mano en hilo', en: 'Hand-woven thread' }, price: 'COP 1.450.000', stock: 2, isNew: true },
  { img: 'art-2', name: { es: 'Vasija de corteza', en: 'Bark vessel' }, author: 'Taller Sostenibilismo', origin: 'Medellín', tech: { es: 'Material recuperado', en: 'Reclaimed material' }, price: 'COP 680.000', stock: 1, isNew: true },
  { img: 'pz-lampara', name: { es: 'Lámpara Garza', en: 'Garza lamp' }, author: 'Estudio local', origin: 'Antioquia', tech: { es: 'Fibra y metal', en: 'Fiber and metal' }, price: 'COP 520.000', stock: 4, isNew: true },
  { img: 'pz-ceramica', name: { es: 'Set de platos de barro', en: 'Clay plate set' }, author: 'Alfarería del Tolima', origin: 'Tolima', tech: { es: 'Barro bruñido', en: 'Burnished clay' }, price: 'COP 310.000', stock: 6, isNew: false },
  { img: 'pz-escalera', name: { es: 'Escalera decorativa', en: 'Decor ladder' }, author: 'Taller Sostenibilismo', origin: 'Medellín', tech: { es: 'Madera recuperada', en: 'Reclaimed wood' }, price: 'COP 390.000', stock: 3, isNew: false },
  { img: 'art-3', name: { es: 'Esculturas Semilla', en: 'Seed sculptures' }, author: 'Taller Sostenibilismo', origin: 'Medellín', tech: { es: 'Fibra tejida', en: 'Woven fiber' }, price: 'COP 950.000', stock: 1, isNew: true }
];

const AGENDA = [
  { d: '16', m: { es: 'ENE', en: 'JAN' }, title: { es: 'Abre la temporada: Taller Sostenibilismo', en: 'Season opening: Taller Sostenibilismo' }, info: { es: 'Conversación con el taller y copa de bienvenida · 6:00 p.m.', en: 'Talk with the studio and welcome drink · 6:00 p.m.' } },
  { d: '31', m: { es: 'ENE', en: 'JAN' }, title: { es: 'Venta de diseño colombiano', en: 'Colombian design market' }, info: { es: 'Marcas invitadas en la galería y la terraza · 10 a.m. – 6 p.m.', en: 'Guest brands in the gallery and terrace · 10 a.m. – 6 p.m.' } },
  { d: '14', m: { es: 'FEB', en: 'FEB' }, title: { es: 'Cena a deshoras con Medias Nueves', en: 'Off-hours dinner with Medias Nueves' }, info: { es: 'Menú de cocina colombiana en mesa larga · cupos limitados', en: 'Colombian menu at a long table · limited seats' } }
];

const DISHES = [
  { img: 'mn-plato1', name: { es: 'Costilla & mote', en: 'Ribs & mote' }, desc: { es: 'Costilla glaseada, ensalada fresca y su consomé.', en: 'Glazed ribs, fresh salad and broth.' } },
  { img: 'mn-chef', name: { es: 'La cocina', en: 'The kitchen' }, desc: { es: 'Cocina colombiana, hecha con las manos.', en: 'Colombian cooking, made by hand.' } },
  { img: 'mn-plato2', name: { es: 'Bowl de frutas', en: 'Fruit bowl' }, desc: { es: 'Frutas de temporada, granola y miel de caña.', en: 'Seasonal fruit, granola and cane honey.' } },
  { img: 'mn-terraza', wide: true, name: { es: 'La terraza', en: 'The terrace' }, desc: { es: 'Luz de tarde y granito.', en: 'Afternoon light and granite.' } },
  { img: 'mn-plato3', name: { es: 'Desayuno paisa', en: 'Paisa breakfast' }, desc: { es: 'Chicharrón, huevo, arepa y hogao.', en: 'Pork belly, egg, arepa and hogao.' } },
  { img: 'mn-coctel', name: { es: 'La barra', en: 'The bar' }, desc: { es: 'Cocteles de la casa.', en: 'House cocktails.' } },
  { img: 'mn-cafe', name: { es: 'Tinto de caspete', en: 'Caspete coffee' }, desc: { es: 'Café colombiano servido en barro, como en el pueblo.', en: 'Colombian coffee served in clay, small-town style.' } }
];

const REVIEWS = [
  { q: { es: 'Cada rincón tiene una historia. Nos llevamos una pieza de la galería y la mejor recomendación de cafés del barrio.', en: 'Every corner has a story. We took home a piece from the gallery and the best café tips in the area.' }, who: 'Laura M.', from: 'Bogotá' },
  { q: { es: 'Tranquilo, hermoso y muy bien ubicado. El desayuno de Medias Nueves vale el viaje.', en: 'Quiet, beautiful and well located. The Medias Nueves breakfast is worth the trip.' }, who: 'James R.', from: 'London' },
  { q: { es: 'Un hotel de diseño sin pose. El equipo te hace sentir en casa desde que llegas.', en: 'A design hotel without the attitude. The team makes you feel at home from the start.' }, who: 'Camila P.', from: 'Ciudad de México' },
  { q: { es: 'La suite con chinchorro en el balcón es lo mejor que nos pasó en Medellín.', en: 'The suite with the balcony hammock was the best part of Medellín.' }, who: 'Daniel S.', from: 'Madrid' }
];

const SPOTS = [
  { cat: 'cafe', icon: '☕', name: 'Medias Nueves', note: { es: 'En casa', en: 'In-house' }, min: 0 },
  { cat: 'diseno', icon: '◐', name: 'Sui Galerie', note: { es: 'En casa', en: 'In-house' }, min: 0 },
  { cat: 'verde', icon: '✦', name: 'CicloRuta Las Vegas', deg: 270, note: { es: 'A EAFIT, metro y Ciudad del Río', en: 'To EAFIT, metro and Ciudad del Río' }, min: 3 },
  { cat: 'verde', icon: '✦', name: 'Parque del Poblado', deg: 40, note: { es: 'El parque fundacional', en: 'The founding park' }, min: 10 },
  { cat: 'verde', icon: '✦', name: 'Parque Lineal La Presidenta', deg: 100, note: { es: 'Quebrada y caminata', en: 'Creek-side walk' }, min: 12 },
  { cat: 'comer', icon: '◆', name: 'Parque Lleras', deg: 58, note: { es: 'Restaurantes y vida nocturna', en: 'Restaurants and nightlife' }, min: 16 },
  { cat: 'cafe', icon: '☕', name: 'Pergamino Café', deg: 72, note: { es: 'Café de especialidad', en: 'Specialty coffee' }, min: 18 },
  { cat: 'comer', icon: '◆', name: 'Provenza', deg: 86, note: { es: 'La calle de los restaurantes', en: 'The restaurant street' }, min: 18 },
  { cat: 'diseno', icon: '◐', name: { es: 'Tiendas de Provenza', en: 'Provenza shops' }, deg: 112, note: { es: 'Diseño y moda local', en: 'Local design and fashion' }, min: 19 },
  { cat: 'diseno', icon: '◐', name: 'Universidad EAFIT', deg: 215, note: { es: 'Campus arborizado y cultura', en: 'Leafy campus and culture' }, min: 15 },
  { cat: 'comer', icon: '◆', name: 'Mercado del Río', deg: 325, note: { es: 'Mercado gastronómico', en: 'Food market' }, min: 25 },
  { cat: 'diseno', icon: '◐', name: 'MAMM', deg: 345, note: { es: 'Museo de Arte Moderno', en: 'Modern Art Museum' }, min: 26 },
  { cat: 'verde', icon: '✦', name: 'Parque Ciudad del Río', deg: 305, note: { es: 'Pasto, río y atardecer', en: 'Lawns, river and sunsets' }, min: 25 }
];

const TYPE = {
  patio: { es: 'Con patio', en: 'With patio' }, std: { es: 'Estándar', en: 'Standard' },
  fam: { es: 'Familiar', en: 'Family' }, balc: { es: 'Con balcón', en: 'With balcony' }
};
// foto que representa a cada suite en la colección (lo que la hace distinta)
const COVER = { wayu: 4, kogui: 2, tule: 1, nasa: 2, pijao: 2, tukano: 2, uitoto: 2 };

/* ---------- utilidades ---------- */
let lang = 'es';
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const t = (o) => (typeof o === 'string' ? o : (o[lang] ?? o.es));
const L = (es, en) => (lang === 'en' ? en : es);
const pic = (n, sizes, alt = '') => {
  const set = (e) => (IM[n][1] ? `../img/${n}-m.${e} 1200w, ` : '') + `../img/${n}.${e} ${IM[n][0]}w`;
  return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="../img/${n}.webp" alt="${alt}" loading="lazy" decoding="async"></picture>`;
};
const toast = (msg) => { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.k); toast.k = setTimeout(() => el.classList.remove('on'), 4200); };
const openWA = (text) => window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
// abre una ventana sin dejar seleccionada la ×: el foco queda en la ventana misma
const show = (d) => { d.tabIndex = -1; if (!d.open) d.showModal(); d.focus({ preventScroll: true }); };
const num = (i) => `Suite ${i + 1}`;

/* ---------- contenido ---------- */
function render() {
  $('#pieces').innerHTML = SHOP.map((p, k) => `<li><figure class="fade"><button type="button" class="zoom" data-gal="piezas" data-full="${k}" aria-label="${L('Ver en grande', 'View larger')}: ${t(p.name)}">${pic(p.img, '(max-width:760px) 46vw, 30vw', t(p.name))}</button></figure>
    <h4>${t(p.name)}</h4><p>${p.author}, ${p.origin}<br>${t(p.tech)}<br>${p.stock === 1 ? L('Pieza única', 'One of a kind') : L(`Quedan ${p.stock}`, `${p.stock} left`)}</p>
    <div class="pieces__row"><span>${p.price}</span><button type="button" class="link link--soft" data-piece="${t(p.name)}">${L('Lo quiero', 'I want it')}</button></div></li>`).join('');
  $('#agendaList').innerHTML = AGENDA.map((a) => `<li><time>${a.d} ${t(a.m).toLowerCase()}</time><div><h4>${t(a.title)}</h4><p>${t(a.info)}</p></div><button type="button" class="btn btn--line btn--s" data-event="${t(a.title)}">${L('Reservar cupo', 'Save a spot')}</button></li>`).join('');
  $('#dishes').innerHTML = DISHES.map((d) => `<li${d.wide ? ' class="wide"' : ''}><figure>${pic(d.img, d.wide ? '(max-width:760px) 110vw, 46vw' : '(max-width:760px) 70vw, 26vw', t(d.name))}</figure><h4>${t(d.name)}</h4><p>${t(d.desc)}</p></li>`).join(''); dishAt();
  $('#quotes').innerHTML = REVIEWS.slice(0, 3).map((r) => `<li><blockquote>${t(r.q)}</blockquote><p class="note">${r.who}, ${r.from} · ${L('Texto de ejemplo', 'Sample text')}</p></li>`).join('');
  $('#cGal').innerHTML = `<ul data-photos id="cPhotos">${CONCEPT.map(([n, c], k) => `<li><button type="button" class="zoom" data-gal="concept" data-full="${k}" aria-label="${L('Ver en pantalla completa', 'View full screen')}: ${t(c)}">${pic(n, '(max-width:760px) 92vw, 46vw', t(c))}</button><p class="cap">${t(c)}</p></li>`).join('')}</ul>${pagerHTML()}`;
  pager($('#cGal'));
  $('#rating').innerHTML = CONFIG.google.rating ? `<b>${CONFIG.google.rating}</b> ${CONFIG.google.count} ${L('reseñas en Google', 'Google reviews')}` : L('Calificación de Google por conectar', 'Google rating to be connected');
  works(); spots(); fades(); sync(); near();
}
/* suites: una fila horizontal, con filtro */
let type = 'all';
const bed = (s) => (s.facts.bed.es === 'King' ? L('Cama King', 'King bed') : t(s.facts.bed)).replace(/ /g, '&nbsp;');
function works() {
  const ul = $('#works');
  ul.innerHTML = SUITES.map((s, i) => { if (type !== 'all' && s.type !== type) return ''; const w = WORKS[s.id]; return `<li class="work">
    ${s.soon ? `<div class="work__soon">${L('Fotos próximamente', 'Photos coming soon')}</div>` : `<button type="button" class="work__open" data-suite="${i}" aria-label="${L('Ver', 'View')} ${num(i)}, ${s.name}"><figure>${pic(`${s.id}-${COVER[s.id]}`, '(max-width:760px) 130vw, (max-width:1100px) 90vw, 46vw', `${num(i)}, ${s.name}`)}</figure></button>`}
    <h3>${num(i)}</h3><p class="work__name">${s.name}</p>
    <p class="work__d">${w ? `${w.work} · ${w.artist}` : L('Obra y artista por confirmar', 'Work and artist to be confirmed')}<br>${s.soon ? L('Cama por confirmar', 'Bed to be confirmed') : bed(s)} · ${L(`Hasta&nbsp;${s.facts.guests}&nbsp;personas`, `Up&nbsp;to&nbsp;${s.facts.guests}&nbsp;guests`)} · ${w?.m2 ? `${w.m2}&nbsp;m²` : L('m²&nbsp;por&nbsp;confirmar', 'm²&nbsp;to&nbsp;be&nbsp;confirmed')}</p>
    ${s.soon ? '' : `<div class="work__go"><button type="button" class="btn btn--s" data-book data-for="${s.name}">${L('Reservar esta suite', 'Book this suite')}</button><button type="button" class="link" data-suite="${i}" data-pz>${L('Piezas de esta suite', 'Pieces in this suite')}&nbsp;→</button></div>`}</li>`; }).join('');
  ul.scrollLeft = 0; worksAt();
}
const step = () => { const [a, b] = $('#works').children; return b ? b.offsetLeft - a.offsetLeft : a.offsetWidth; };
function worksAt() {
  const ul = $('#works'), n = ul.children.length, per = Math.max(1, Math.floor((ul.clientWidth + 40) / step())), end = ul.scrollLeft >= ul.scrollWidth - ul.clientWidth - 4;
  const a = end ? Math.max(1, n - per + 1) : Math.round(ul.scrollLeft / step()) + 1, b = Math.min(n, a + per - 1);
  $('#worksNav').hidden = per >= n;
  $('#worksN').textContent = `${a === b ? a : `${a}–${b}`} ${L('de', 'of')} ${n}`;
  $('[data-move="-1"]').disabled = ul.scrollLeft < 4; $('[data-move="1"]').disabled = end;
}
{ let wait = false; const go = () => { if (!wait) { wait = true; requestAnimationFrame(() => { wait = false; worksAt(); }); } };
  $('#works').addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); }
// medias nueves: fila de platos y momentos, y el video de la calle solo mientras se ve
function dishAt() { const u = $('#dishes'); $('[data-dish="-1"]').disabled = u.scrollLeft < 4; $('[data-dish="1"]').disabled = u.scrollLeft >= u.scrollWidth - u.clientWidth - 4; }
$('#dishes').addEventListener('scroll', dishAt, { passive: true }); addEventListener('resize', dishAt);
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  const v = $('#mnVideo'); v.muted = true;
  new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.src ||= v.dataset.src; v.play().catch(() => {}); } else v.pause(); }, { rootMargin: '150px 0px' }).observe(v);
}
// las fotos de las filas que se deslizan se cargan al acercarse, para que no aparezcan vacías al pasar
let nio;
function near() {
  const load = (el) => $$('img', el).forEach((x) => { x.loading = 'eager'; });
  if (!('IntersectionObserver' in window)) return [$('#works'), $('#cPhotos'), $('#dishes')].forEach(load);
  nio?.disconnect();
  nio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { load(e.target); nio.unobserve(e.target); } }), { rootMargin: '700px 0px' });
  [$('#works'), $('#cPhotos'), $('#dishes')].forEach((e) => nio.observe(e));
}
let cat = 'all';
function spots() {
  $('#spots').innerHTML = SPOTS.filter((s) => cat === 'all' || s.cat === cat).sort((a, b) => a.min - b.min).slice(0, 7)
    .map((s) => `<li>${t(s.name)}<span>${s.min ? `${s.min} min` : L('En la casa', 'In the house')}</span></li>`).join('');
}

/* ---------- única animación: las fotos aparecen al llegar ---------- */
let io;
function fades() {
  if (!('IntersectionObserver' in window)) return $$('.fade').forEach((e) => e.classList.add('on'));
  io ||= new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -4% 0px' });
  $$('.fade:not(.on)').forEach((e) => io.observe(e));
}

/* ---------- idioma: el español vive en el HTML y el inglés en data-en ---------- */
function setLang(next) {
  lang = next; document.documentElement.lang = next;
  $$('[data-en]').forEach((el) => { el.dataset.es ??= el.textContent; el.textContent = el.dataset[next]; });
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === next));
  try { localStorage.setItem('sui-lang', next); } catch (e) {}
  render();
}

/* ---------- reserva: un solo panel para todos los botones ---------- */
const day = (d, n = 0) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = day(new Date()), first = new Date(today.getFullYear(), today.getMonth(), 1);
const B = { in: day(today, 1), out: day(today, 3), guests: 2, step: 'in', view: null, suite: '', max: 4 };
const loc = () => L('es-CO', 'en-US');
const fmt = (d) => { if (!d) return '—'; const s = new Intl.DateTimeFormat(loc(), { weekday: 'short', day: 'numeric', month: 'short' }).format(d).replace(/[.,]/g, '').replace(' de ', ' '); return s[0].toUpperCase() + s.slice(1); };
const people = () => `${B.guests} ${B.guests === 1 ? L('huésped', 'guest') : L('huéspedes', 'guests')}`;
function sync() {
  const put = (k, v) => $$(`[data-out=${k}]`).forEach((e) => { e.textContent = v; });
  put('in', fmt(B.in)); put('out', fmt(B.out)); put('guests', people());
  const sh = (d) => (d ? new Intl.DateTimeFormat(loc(), { day: 'numeric', month: 'short' }).format(d).replace(/[.]/g, '').replace(' de ', ' ') : '—');
  put('range', `${sh(B.in)} – ${sh(B.out)}`);
}
function month(m) {
  const n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), lead = (m.getDay() + 6) % 7;
  const name = new Intl.DateTimeFormat(loc(), { month: 'long', year: 'numeric' }).format(m);
  let c = L('LMMJVSD', 'MTWTFSS').split('').map((x) => `<i>${x}</i>`).join('') + '<i></i>'.repeat(lead);
  for (let k = 1; k <= n; k++) {
    const d = new Date(m.getFullYear(), m.getMonth(), k);
    const end = +d === +B.in || +d === +B.out, mid = B.in && B.out && d > B.in && d < B.out;
    c += `<button type="button" data-d="${iso(d)}" aria-label="${fmt(d)}"${d < today ? ' disabled' : ''}${end ? ' class="end" aria-pressed="true"' : mid ? ' class="mid"' : ''}>${k}</button>`;
  }
  return `<div class="cal"><p>${name[0].toUpperCase() + name.slice(1)}</p><div class="cal__g">${c}</div></div>`;
}
function drawBook() {
  const two = innerWidth > 760, nights = B.in && B.out ? Math.round((B.out - B.in) / 864e5) : 0;
  $('#bookIn').innerHTML = `<button type="button" class="x" data-close aria-label="${L('Cerrar', 'Close')}"></button>
    <p class="label">${L('Tu estadía', 'Your stay')}</p>
    <h3 class="big">${B.suite ? `${num(SUITES.findIndex((s) => s.name === B.suite))}, ${B.suite}` : L('Elige tus fechas.', 'Choose your dates.')}</h3>
    ${B.suite ? `<p class="note">${L('La eliges en el siguiente paso, al ver la disponibilidad.', 'You pick it in the next step, with availability.')}</p>` : ''}
    <div class="bk__sel">
      <button type="button" data-step="in"${B.step === 'in' ? ' class="on"' : ''}><span>${L('Llegada', 'Check-in')}</span><b>${fmt(B.in)}</b></button>
      <button type="button" data-step="out"${B.step === 'out' ? ' class="on"' : ''}><span>${L('Salida', 'Check-out')}</span><b>${fmt(B.out)}</b></button>
      <div class="bk__gw"><span>${L('Huéspedes', 'Guests')}</span><div class="bk__g"><b>${B.guests}</b><div><button type="button" data-g="-1" aria-label="${L('Menos', 'Fewer')}"${B.guests <= 1 ? ' disabled' : ''}>−</button> <button type="button" data-g="1" aria-label="${L('Más', 'More')}"${B.guests >= B.max ? ' disabled' : ''}>+</button></div></div></div>
    </div>
    <div class="bk__cals"><button type="button" class="bk__nav bk__nav--p" data-nav="-1" aria-label="${L('Mes anterior', 'Previous month')}"${B.view <= first ? ' disabled' : ''}></button><button type="button" class="bk__nav bk__nav--n" data-nav="1" aria-label="${L('Mes siguiente', 'Next month')}"></button>
      ${month(B.view)}${two ? month(new Date(B.view.getFullYear(), B.view.getMonth() + 1, 1)) : ''}</div>
    <div class="bk__foot"><span class="note">${nights ? `${nights}&nbsp;${nights === 1 ? L('noche', 'night') : L('noches', 'nights')}` : L('Elige la salida', 'Pick check-out')}</span>
      <button type="button" class="btn" data-go${nights ? '' : ' disabled'}>${L('Ver disponibilidad', 'Check availability')}</button></div>`;
}
function openBook(step, suite = '') {
  B.step = step === 'out' ? 'out' : 'in'; B.suite = suite;
  B.max = suite ? SUITES.find((s) => s.name === suite).facts.guests : 4; B.guests = Math.min(B.guests, B.max); sync();
  const v = B.in || today; B.view = new Date(v.getFullYear(), v.getMonth(), 1);
  drawBook(); show($('#book'));
}
function goCloudbeds() {
  if (!B.in || !B.out) return openBook('out');
  const url = `https://hotels.cloudbeds.com/${lang}/reservation/${CONFIG.cloudbeds}?currency=cop#checkin=${iso(B.in)}&checkout=${iso(B.out)}&adults=${B.guests}`;
  const w = window.open(url, '_blank');
  if (w) w.opener = null; else location.href = url; // si bloquean la pestaña nueva, abre aquí mismo
}
$('#bookIn').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.d) {
    const [y, m, k] = d.d.split('-').map(Number), pick = new Date(y, m - 1, k);
    if (B.step === 'out' && B.in && pick > B.in) { B.out = pick; B.step = 'in'; } else { B.in = pick; B.out = null; B.step = 'out'; }
  } else if (d.nav) B.view = new Date(B.view.getFullYear(), B.view.getMonth() + +d.nav, 1);
  else if (d.g) B.guests += +d.g;
  else if (d.step) B.step = d.step;
  else if ('go' in d) { $('#book').close(); return goCloudbeds(); }
  else return;
  drawBook(); sync();
  // al redibujar, el foco vuelve a donde estaba (teclado y lector de pantalla)
  const key = ['d', 'nav', 'g', 'step'].find((x) => d[x]); $(`#bookIn [data-${key}="${d[key]}"]`)?.focus({ preventScroll: true });
});
addEventListener('resize', () => { if ($('#book').open) drawBook(); });
$('#book').addEventListener('close', () => { if (!B.out) { B.out = day(B.in, 1); B.step = 'in'; } sync(); });

/* ---------- ficha de suite ---------- */
// si la información es más alta que la pantalla, baja con la página hasta mostrar su final y ahí se queda
const stick = () => { const e = $('.room__stick'); if (!e) return 0; const top = Math.min(88, innerHeight - e.offsetHeight - 24); e.style.top = `${top}px`; return top; };
addEventListener('resize', stick);
const tbc = () => L('Por confirmar', 'To be confirmed');
function openRoom(i, pz) {
  const s = SUITES[i], c = COVER[s.id], order = [c, ...[1, 2, 3, 4, 5].filter((n) => n !== c)];
  const ok = SUITES.map((x, n) => (x.soon ? -1 : n)).filter((n) => n >= 0), at = ok.indexOf(i), prev = ok[(at - 1 + ok.length) % ok.length], next = ok[(at + 1) % ok.length];
  $('#roomIn').innerHTML = `<button type="button" class="x" data-close aria-label="${L('Cerrar', 'Close')}"></button>
  <div class="wrap grid room__in">
    <ul class="room__photos" data-photos>${order.map((n, k) => `<li><button type="button" data-full="${k}" aria-label="${L('Ver en pantalla completa: foto', 'View full screen: photo')} ${k + 1}">${pic(`${s.id}-${n}`, '(max-width:760px) 190vw, 62vw', `Suite ${s.name}, ${L('foto', 'photo')} ${k + 1}`)}</button></li>`).join('')}</ul>
    ${pagerHTML()}
    <div class="room__info"><div class="room__stick">
      <p class="label">Suites</p><h2>${num(i)}</h2><p class="room__name">${s.name}</p><p class="body">${t(s.phrase)}</p>
      <ul class="facts"><li><span>${L('Obra', 'Work')}</span>${WORKS[s.id]?.work || tbc()}</li><li><span>${L('Artista', 'Artist')}</span>${WORKS[s.id]?.artist || tbc()}</li><li><span>${L('Cama', 'Bed')}</span>${t(s.facts.bed)}</li><li><span>${L('Personas', 'Guests')}</span>${L('Hasta', 'Up to')} ${s.facts.guests}</li><li><span>${L('Área', 'Size')}</span>${WORKS[s.id]?.m2 ? `${WORKS[s.id].m2} m²` : tbc()}</li><li><span>${L('Tipo', 'Type')}</span>${t(TYPE[s.type])}</li><li><span>${L('Baño', 'Bathroom')}</span>${L('Privado', 'Private')}</li></ul>
      <div class="room__go"><button type="button" class="btn" data-book data-for="${s.name}">${L('Reservar esta suite', 'Book this suite')}</button></div>
      <div class="room__pz"><p class="label">${L('Piezas de esta suite', 'Pieces in this suite')}</p><ul>${s.pieces.map((k) => `<li>${pic(PIECES[k].img, '120px')}${t(PIECES[k])}</li>`).join('')}</ul></div>
      <nav class="room__nav" aria-label="${L('Otras suites', 'Other suites')}"><button type="button" data-suite="${prev}"><span>${L('Anterior', 'Previous')}</span>${num(prev)}, ${SUITES[prev].name}</button><button type="button" data-suite="${next}"><span>${L('Siguiente', 'Next')}</span>${num(next)}, ${SUITES[next].name}</button></nav>
    </div></div></div>`;
  const d = $('#room'); show(d); d.scrollTop = 0; stick(); if (pz) innerWidth > 760 ? d.scrollTop = 88 - Math.min(88, stick()) : $('.room__pz').scrollIntoView({ block: 'center', behavior: 'instant' }); gallery = { root: d, items: order.map((n) => [`${s.id}-${n}`, `${num(i)}, ${s.name}`]) }; pager(d);
}

// paginación de fotos: se lee del deslizamiento, así dedo y flechas dicen lo mismo
const pagerHTML = () => `<div class="pager"><button type="button" class="arr arr--p" data-photo="-1" aria-label="${L('Foto anterior', 'Previous photo')}"></button><p class="pager__n"></p><button type="button" class="arr arr--n" data-photo="1" aria-label="${L('Foto siguiente', 'Next photo')}"></button></div>`;
const photoAt = (ul) => Math.round(ul.scrollLeft / (ul.clientWidth || 1));
function pager(root) {
  const ul = $('[data-photos]', root), n = ul.children.length; let at = -1, wait = false;
  const paint = () => {
    wait = false; const k = photoAt(ul); if (k === at) return; at = k;
    $('.pager__n', root).textContent = L(`Foto ${k + 1} de ${n}`, `Photo ${k + 1} of ${n}`);
    $('[data-photo="-1"]', root).disabled = k <= 0; $('[data-photo="1"]', root).disabled = k >= n - 1;
  };
  ul.addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(paint); } }, { passive: true });
  $$('[data-photo]', root).forEach((b) => b.addEventListener('click', () => ul.scrollTo({ left: (at + +b.dataset.photo) * ul.clientWidth, behavior: 'smooth' })));
  paint();
}

/* ---------- foto en pantalla completa: entera, sin recorte ---------- */
let gallery = { root: null, items: [] };
const GAL = {
  concept: () => ({ root: $('#cGal'), items: CONCEPT }), taller: () => ({ root: null, items: TALLER }),
  piezas: () => ({ root: null, items: SHOP.map((p) => [p.img, `${t(p.name)}. ${p.author}`]) })
};
const caption = () => { $('.full__cap').textContent = t(gallery.items[$('#full').k][1]); };
function openFull(k) {
  $('#fullIn').innerHTML = `<button type="button" class="x" data-close aria-label="${L('Cerrar', 'Close')}"></button>
    <ul class="full__photos" data-photos>${gallery.items.map(([n, c], i) => `<li>${pic(n, '(max-width:760px) 200vw, 100vw', `${t(c)}, ${L('foto', 'photo')} ${i + 1}`)}</li>`).join('')}</ul><p class="full__cap"></p><p class="full__tip">${L('Toca la foto para ampliarla', 'Tap the photo to enlarge it')}</p>${pagerHTML()}`;
  const d = $('#full'); show(d);
  const ul = $('[data-photos]', d); ul.scrollLeft = k * ul.clientWidth; pager(d); caption();
}
$('#full').addEventListener('close', () => { // la ficha queda en la misma foto que se estaba viendo
  const ul = gallery.root && $('[data-photos]', gallery.root); if (ul && $('#full').k >= 0) ul.scrollLeft = $('#full').k * ul.clientWidth;
});
$('#full').addEventListener('scroll', (e) => { if (!e.target.matches('[data-photos]')) return; const k = photoAt(e.target); if (k !== $('#full').k) { $('#full').k = k; caption(); if ($('#full .big')) small(); } }, true);
// tocar la foto la agranda a toda la altura (se recorre con el dedo) y otro toque la devuelve; al pasar de foto se devuelve sola
const small = () => { $$('#full .big').forEach((x) => x.classList.remove('big')); tip(); };
const tip = () => { $('.full__tip').textContent = $('#full .big') ? L('Desliza para recorrerla · toca para reducirla', 'Swipe to look around · tap to shrink it') : L('Toca la foto para ampliarla', 'Tap the photo to enlarge it'); };
$('#full').addEventListener('click', (e) => {
  const li = e.target.closest('img')?.closest('li'); if (!li || !matchMedia('(orientation:portrait) and (max-width:760px)').matches) return;
  if (li.classList.contains('big')) return small();
  small(); li.classList.add('big'); li.scrollLeft = (li.scrollWidth - li.clientWidth) / 2; tip();
});
$('#full').addEventListener('keydown', (e) => {
  const b = { ArrowLeft: '-1', ArrowRight: '1' }[e.key]; if (b) { e.preventDefault(); $(`#full [data-photo="${b}"]`).click(); }
});
addEventListener('resize', () => { // al girar el celular se queda en la misma foto
  const d = $('#full'); if (!d.open) return; const ul = $('[data-photos]', d), k = d.k || 0;
  requestAnimationFrame(() => { ul.scrollLeft = k * ul.clientWidth; });
});

/* ---------- clics ---------- */
const MSG = {
  hotel: { es: 'Hola Sui, quiero información para hospedarme.', en: 'Hi Sui, I’d like information about staying with you.' },
  mn: { es: 'Hola Medias Nueves, quiero reservar una mesa.', en: 'Hi Medias Nueves, I’d like to book a table.' },
  eventos: { es: 'Hola Sui, quiero cotizar un evento.', en: 'Hi Sui, I’d like a quote for an event.' }
};
const wa = $('#waMenu'), waOpen = (on) => { wa.hidden = !on; $('#waBtn').setAttribute('aria-expanded', on); };
document.addEventListener('click', (e) => {
  const el = e.target;
  if (el.closest('#waBtn')) return waOpen(wa.hidden);
  if (!wa.hidden) waOpen(false);
  if (el.matches('dialog')) { const r = el.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) el.close(); return; }
  const hit = (s) => el.closest(s); let b;
  if ((b = hit('[data-close]'))) return b.closest('dialog').close();
  if ((b = hit('#menu a'))) return $('#menu').close();
  if ((b = hit('[data-book]'))) return openBook(b.dataset.book, b.dataset.for);
  if ((b = hit('[data-full]'))) { if (b.dataset.gal) gallery = GAL[b.dataset.gal](); $('#full').k = +b.dataset.full; return openFull(+b.dataset.full); }
  if ((b = hit('[data-suite]'))) return openRoom(+b.dataset.suite, 'pz' in b.dataset);
  if ((b = hit('[data-wa]'))) return openWA(t(MSG[b.dataset.wa]));
  if ((b = hit('[data-piece]'))) return openWA(L(`Hola Sui Galerie, me interesa la pieza: ${b.dataset.piece}.`, `Hi Sui Galerie, I’m interested in: ${b.dataset.piece}.`));
  if ((b = hit('[data-event]'))) return openWA(L(`Hola Sui, quiero reservar un cupo para: ${b.dataset.event}.`, `Hi Sui, I’d like to save a spot for: ${b.dataset.event}.`));
  if ((b = hit('[data-quote]'))) { $('#quoteForm').elements.type.value = b.dataset.quote; return show($('#quote')); }
  if ((b = hit('[data-lang]'))) return setLang(b.dataset.lang);
  if ((b = hit('[data-type]'))) { type = b.dataset.type; $$('[data-type]').forEach((x) => x.setAttribute('aria-pressed', x === b)); works(); return near(); }
  if ((b = hit('[data-move]'))) { const ul = $('#works'); return ul.scrollBy({ left: b.dataset.move * step() * Math.max(1, Math.floor((ul.clientWidth + 40) / step())), behavior: 'smooth' }); }
  if ((b = hit('[data-dish]'))) { const u = $('#dishes'); return u.scrollBy({ left: b.dataset.dish * u.clientWidth * .7, behavior: 'smooth' }); }
  if ((b = hit('[data-cat]'))) { cat = b.dataset.cat; $$('[data-cat]').forEach((x) => x.setAttribute('aria-pressed', x === b)); return spots(); }
  if (hit('[data-ig]')) return CONFIG.instagram ? window.open(CONFIG.instagram, '_blank', 'noopener') : toast(L('Instagram de Sui por confirmar', 'Sui Instagram to be confirmed'));
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !wa.hidden) { waOpen(false); $('#waBtn').focus(); } });
$('#burger').addEventListener('click', () => show($('#menu')));
$('#dockGo').addEventListener('click', goCloudbeds);
$('#news').addEventListener('submit', (e) => { e.preventDefault(); toast(L('El newsletter aún no está conectado', 'The newsletter is not connected yet')); });
$('#quoteForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target), type = e.target.elements.type.selectedOptions[0].textContent;
  $('#quote').close();
  openWA(L(`Hola Sui, quiero cotizar: ${type}. Nombre: ${f.get('name')} · Correo: ${f.get('email')} · Fecha: ${f.get('date') || 'por definir'} · Personas: ${f.get('people')}. ${f.get('msg')}`,
    `Hi Sui, quote request: ${type}. Name: ${f.get('name')} · Email: ${f.get('email')} · Date: ${f.get('date') || 'TBD'} · People: ${f.get('people')}. ${f.get('msg')}`).trim());
});

/* ---------- portada: las fotos se relevan con un fundido ---------- */
const box = $('#heroPhoto'), PHOTOS = ['hero-4', 'hero-3', 'hero-1', 'hero-2'];
let seen = true, k = 0, busy = false;
const slide = (n) => { // se crea y se abre un turno antes de mostrarse
  let p = $(`[data-n="${n}"]`, box); if (p) return p;
  const d = document.createElement('div'); d.innerHTML = pic(n, '(max-width:760px) 290vw, 100vw');
  p = d.firstChild; p.dataset.n = n; $('img', p).loading = 'eager'; box.append(p); return p;
};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
if (new URLSearchParams(location.search).get('portada') === 'video') { // prueba: video en lugar de fotos
  const v = document.createElement('video'), src = `../video/portada${innerWidth <= 760 ? '-m' : ''}`;
  Object.assign(v, { muted: true, loop: true, playsInline: true, autoplay: !calm, poster: `${src}.webp`, src: `${src}.mp4` });
  v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
  box.replaceChildren(v); box.classList.add('film');
  new IntersectionObserver(([e]) => { if (calm) return; e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }).observe(box);
} else if (!calm) {
  const start = () => setTimeout(() => {
    slide(PHOTOS[1]);
    setInterval(async () => {
      if (!seen || busy || document.hidden || $('dialog[open]')) return;
      busy = true;
      const now = slide(PHOTOS[k]), next = slide(PHOTOS[(k + 1) % PHOTOS.length]);
      const ok = await $('img', next).decode().then(() => true, () => false); // si no ha llegado, se queda la actual
      if (ok) {
        box.append(next); void next.offsetWidth; next.classList.add('on'); k = (k + 1) % PHOTOS.length;
        setTimeout(() => { now.classList.remove('on'); slide(PHOTOS[(k + 1) % PHOTOS.length]); busy = false; }, 1900);
      } else busy = false;
    }, 6000);
  }, 1000);
  document.readyState === 'complete' ? start() : addEventListener('load', start, { once: true });
}
// el botón de WhatsApp aparece al dejar atrás la portada: ahí no compite con Reservar
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe($('.hero'));
  new IntersectionObserver(([e]) => { const on = !e.isIntersecting; if (!on) waOpen(false); $('#wa').hidden = !on; }).observe($('.hero'));
} else $('#wa').hidden = false;

// el menú no tiene fondo propio: toma el color de la sección que va pasando debajo
if ('IntersectionObserver' in window) {
  let hio; const header = $('.header'), TONES = ['hero', 'cream', 'bone', 'sand', 'ink'];
  const tone = () => {
    hio?.disconnect(); const y = Math.round(header.offsetHeight / 2);
    hio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) header.dataset.tone = TONES.find((c) => e.target.classList.contains(c)) || 'paper'; }), { rootMargin: `-${y}px 0px -${innerHeight - y - 1}px 0px` });
    $$('.hero,.sec,.foot').forEach((e) => hio.observe(e));
  };
  tone(); addEventListener('resize', tone);
  // la reserva acompaña el recorrido: transparente sobre la portada, oscura al bajar, y se retira en el pie
  new IntersectionObserver(([e]) => { $('#dock').classList.toggle('on', !e.isIntersecting); }).observe($('.foot'));
  const hero = $('.hero'), text = $('.hero__text .label');
  const dark = () => {
    $('#dock').classList.toggle('dark', scrollY > 80 || hero.getBoundingClientRect().bottom < innerHeight - 10);
    header.classList.toggle('solid', text.getBoundingClientRect().top < header.offsetHeight + 8); // el título no se cruza con el logo
  };
  dark(); addEventListener('scroll', dark, { passive: true }); addEventListener('resize', dark);
}

let saved; try { saved = localStorage.getItem('sui-lang'); } catch (e) {}
saved === 'en' ? setLang('en') : render();
})();
