/* SUI · Hotel de Diseño — interacción de la landing */
(() => {
'use strict';

/* ---------- fotos: AVIF (o WebP) y tamaño según pantalla ---------- */
const IM = {"gal-cover-soft":[960,0],"art-7-soft":[480,0],"amen-bano":[1200,0],"amen-cafe":[667,0],"amen-minibar":[1000,0],"amen-toalla":[1200,0],"art-1":[933,0],"art-2":[933,0],"art-3":[800,0],"art-4":[800,0],"art-5":[933,0],"art-6":[800,0],"art-7":[933,0],"art-8":[800,0],"br-calle":[2000,1],"br-celosia":[1800,1],"br-jardin":[1600,1],"br-verde":[800,0],"concept-chinchorro":[933,0],"concept-luz":[933,0],"concept-patio":[1600,1],"concept-tejido":[800,0],"ev-buyout":[1600,1],"ev-corp":[1600,1],"ev-mesa":[1600,1],"ev-terraza":[1800,1],"footer":[1026,0],"gal-cover":[2000,1],"gal-libros":[1600,1],"gal-mueble":[1600,1],"gal-sala":[1600,1],"hero-1":[1600,1],"hero-2":[1600,1],"hero-3":[1600,1],"hero-4":[2000,1],"ig-1":[600,0],"ig-2":[600,0],"ig-3":[600,0],"ig-4":[600,0],"ig-5":[600,0],"ig-6":[600,0],"ig-7":[600,0],"ig-8":[600,0],"ig-9":[600,0],"kogui-1":[1600,1],"kogui-2":[1400,1],"kogui-3":[1400,1],"kogui-4":[800,0],"kogui-5":[852,0],"mn-cafe":[800,0],"mn-carta":[933,0],"mn-chef":[800,0],"mn-cocina":[800,0],"mn-coctel":[800,0],"mn-mesa":[1200,0],"mn-plato1":[800,0],"mn-plato2":[800,0],"mn-plato3":[800,0],"mn-plato4":[800,0],"mn-terraza":[2000,1],"nasa-1":[1600,1],"nasa-2":[1400,1],"nasa-3":[1400,1],"nasa-4":[800,0],"nasa-5":[1400,1],"pijao-1":[1600,1],"pijao-2":[1400,1],"pijao-3":[1400,1],"pijao-4":[1400,1],"pijao-5":[1400,1],"pz-banco":[1000,0],"pz-ceramica":[667,0],"pz-chinchorro":[667,0],"pz-escalera":[667,0],"pz-lampara":[667,0],"pz-tapete":[667,0],"tukano-1":[1800,1],"tukano-2":[1400,1],"tukano-3":[1400,1],"tukano-4":[1400,1],"tukano-5":[1400,1],"tule-1":[1600,1],"tule-2":[1400,1],"tule-3":[1400,1],"tule-4":[800,0],"tule-5":[1400,1],"uitoto-1":[1600,1],"uitoto-2":[1400,1],"uitoto-3":[1400,1],"uitoto-4":[1400,1],"uitoto-5":[1400,1],"wayu-1":[1600,1],"wayu-2":[1400,1],"wayu-3":[1400,1],"wayu-4":[1400,1],"wayu-5":[800,0]};
const SZ = {"pz-chinchorro":[44,29],"pz-lampara":[44,29],"mn-cafe":[68,21],"pz-ceramica":[44,29],"concept-tejido":[100,10],"art-2":[82,29],"ig-2":[43,10],"pz-tapete":[100,8],"concept-chinchorro":[90,34],"concept-patio":[90,33],"wayu-1":[157,39],"wayu-2":[157,39],"wayu-3":[157,39],"wayu-4":[157,39],"wayu-5":[157,39],"kogui-1":[157,39],"kogui-2":[157,39],"kogui-3":[157,39],"kogui-4":[157,39],"kogui-5":[157,39],"tule-1":[157,39],"tule-2":[157,39],"tule-3":[157,39],"tule-4":[157,39],"tule-5":[157,39],"nasa-1":[157,39],"nasa-2":[157,39],"nasa-3":[157,39],"nasa-4":[157,39],"nasa-5":[157,39],"pijao-1":[157,39],"pijao-2":[157,39],"pijao-3":[157,39],"pijao-4":[157,39],"pijao-5":[157,39],"tukano-1":[157,39],"tukano-2":[157,39],"tukano-3":[157,39],"tukano-4":[157,39],"tukano-5":[157,39],"uitoto-1":[157,39],"uitoto-2":[157,39],"uitoto-3":[157,39],"uitoto-4":[157,39],"uitoto-5":[157,39],"art-3":[82,54],"art-6":[109,45],"art-4":[90,32],"art-1":[90,46],"art-5":[69,29],"art-7":[90,18],"art-8":[69,20],"pz-escalera":[82,54],"gal-libros":[102,35],"mn-carta":[89,38],"mn-plato1":[137,42],"mn-chef":[135,45],"mn-plato2":[137,42],"mn-terraza":[135,45],"mn-plato3":[137,42],"mn-coctel":[135,45],"ev-mesa":[234,90],"ev-buyout":[234,90],"ev-terraza":[234,90],"br-celosia":[200,62],"br-jardin":[200,62],"br-calle":[200,62],"ig-1":[43,15],"ig-3":[43,15],"ig-4":[43,15],"ig-5":[43,15],"ig-6":[43,15],"ig-7":[43,15],"ig-8":[43,15],"ig-9":[43,15]};
const srcset = (n, ext) => (IM[n] && IM[n][1] ? `img/${n}-m.${ext} 1200w, ` : '') + `img/${n}.${ext} ${IM[n] ? IM[n][0] : 2000}w`;
const pic = (n, attrs = '', big) => {
  const z = SZ[n] || [100, 100], sz = big ? '(max-width:720px) 230vw, 100vw' : `(max-width:720px) ${Math.min(z[0], 300)}vw, ${Math.min(z[1], 200)}vw`;
  return `<picture><source type="image/avif" srcset="${srcset(n, 'avif')}" sizes="${sz}"><source type="image/webp" srcset="${srcset(n, 'webp')}" sizes="${sz}"><img src="img/${n}.webp" ${attrs}></picture>`;
};
let AVIF = false;
const avifReady = new Promise((res) => { const t = new Image(); t.onload = () => { AVIF = t.width > 0; res(); }; t.onerror = () => res(); t.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBIAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAK21kYXQSAAoHOAA2kBDQaTIWGUJjBMPPPPNAAACQQMkY4Jp6ObLjaA=='; });
// url de una foto para un ancho necesario (px reales)
const best = (n, px) => `img/${n}${IM[n] && IM[n][1] && px <= 1250 ? '-m' : ''}.${AVIF ? 'avif' : 'webp'}`;

/* ---------- Datos por conectar (los pone Sui) ---------- */
const CONFIG = {
  whatsapp: '',          // ej. '573001234567' — vacío = modo demo (muestra el mensaje)
  cloudbeds: 'I0ZuHX',   // código del motor de Cloudbeds de Sui (hotels.cloudbeds.com/reservation/I0ZuHX)
  instagram: ''          // ej. 'https://instagram.com/...'
};

let lang = 'es';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const t = (o) => (typeof o === 'string' ? o : (o[lang] ?? o.es));

/* ---------- Contenido ---------- */
const PIECES = {
  chinchorro: { img: 'pz-chinchorro', es: 'Chinchorro wayuu', en: 'Wayuu hammock' },
  escalera:   { img: 'pz-escalera',   es: 'Escalera de guadua', en: 'Bamboo ladder' },
  lampara:    { img: 'pz-lampara',    es: 'Lámpara de mesa', en: 'Table lamp' },
  ceramica:   { img: 'pz-ceramica',   es: 'Platos de barro', en: 'Clay plates' },
  tapete:     { img: 'pz-tapete',     es: 'Tapete en fique', en: 'Fique rug' },
  banco:      { img: 'pz-banco',      es: 'Banco tallado', en: 'Carved stool' }
};

const TYPE = {
  patio: { es: 'Suite de diseño con patio', en: 'Design suite with patio' },
  std: { es: 'Suite de diseño estándar', en: 'Standard design suite' },
  fam: { es: 'Suite de diseño familiar', en: 'Family design suite' },
  balc: { es: 'Suite de diseño con balcón', en: 'Design suite with balcony' }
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
  { img: 'mn-plato2', name: { es: 'Bowl de frutas', en: 'Fruit bowl' }, desc: { es: 'Frutas de temporada, granola y miel de caña.', en: 'Seasonal fruit, granola and cane honey.' } },
  { img: 'mn-plato3', name: { es: 'Desayuno paisa', en: 'Paisa breakfast' }, desc: { es: 'Chicharrón, huevo, arepa y hogao.', en: 'Pork belly, egg, arepa and hogao.' } },
  { img: 'mn-cafe', name: { es: 'Tinto de capete', en: 'Capete coffee' }, desc: { es: 'Café colombiano servido en barro, como en el pueblo.', en: 'Colombian coffee served in clay, small-town style.' } }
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

/* ---------- Traducciones (EN). El español vive en el HTML. ---------- */
const EN = {
  'nav.concept': 'Sui', 'nav.suites': 'Suites', 'nav.events': 'Events', 'nav.hood': 'Neighborhood',
  'cta.book': 'Book',
  'hero.line': 'Design hotel · 8 suites · El Poblado, Medellín',
  'hero.t1': 'The Colombia', 'hero.t2': 'that cannot be', 'hero.t3': 'copied.',
  'book.in': 'Check-in', 'book.out': 'Check-out', 'book.guests': 'Guests', 'book.go': 'Check availability',
  'hero.welcomeEyebrow': 'Patio Bonito · El Poblado', 'hero.welcome': 'Welcome home.', 'hero.hint': 'Step inside',
  'concept.capA': 'Wayuu hammock · main staircase', 'concept.f1': 'design suites', 'concept.f2': 'Colombian design gallery', 'concept.f3': 'off-hours café',
  'concept.weaveT': 'Every piece has a first and last name.', 'concept.weaveS': 'Handmade · Woven fiber',
  'claim.eyebrow': 'Pieces of the house',
  'mk.eyebrow': 'In the house', 'mk.title': 'Brands and hands.', 'mk.m1': 'Medellín · Reclaimed material', 'mk.m2': 'Organic body care', 'mk.n3': 'Wayuu weavers', 'mk.m3': 'La Guajira · Hammocks', 'mk.n4': 'Tolima pottery', 'mk.m4': 'Burnished clay', 'mk.m5': 'Off-hours kitchen',
  'book.perk': 'Book direct: best rate and a welcome coffee at Medias Nueves.',
  'concept.eyebrow': 'Süi · noun',
  'concept.def': 'Hammock, in the Wayuunaiki language. A symbol of origin, pause and home.',
  'concept.lead': 'We are a design hotel inspired by the most authentic Colombia. A place where every space reinterprets what makes our country unique.',
  'concept.body': 'Hand-woven fibers, tiles, ceramics, plants and afternoon light. Colombian artisans and designers in every corner of the house, and almost everything you see, you can take home.',
  'concept.cta': 'See the rooms',
  'man.eyebrow': 'Manifesto', 'man.big': 'A country never fits on a postcard.',
  'man.l1': 'It lives in the texture of a hand-woven fiber.',
  'man.l2': 'In coffee someone brews as if it were a ritual.',
  'man.l3': 'In an unexpected conversation.',
  'man.l4': 'In design born from a centuries-old tradition.',
  'man.l5': 'In the details almost no one notices.',
  'suites.eyebrow': 'The 8 suites', 'suites.title': 'Eight houses inside one house.',
  'suites.sub': 'Each suite is named after a people of Colombia and holds pieces by artisans and designers you can meet, use and take home.',
  'am.bath': 'Piel de Semilla', 'am.bathp': 'Organic bath amenities from a local brand.',
  'am.bar': 'Local minibar', 'am.barp': 'Artisanal, healthy products from here.',
  'am.wifip': 'High-speed throughout the house.', 'am.tvp': 'For nights in.', 'am.hkp': 'Instant hot water and a house always ready.',
  'gal.title': 'The heart of Sui.',
  'gal.sub': 'A gallery and a shop at once. What you see and use in the hotel can also go home with you: Colombian design, craft and art.',
  'gal.shop': 'Shop', 'gal.agenda': 'See events',
  'gal.featured': 'Featured brand · Season 01',
  'gal.featuredp': 'Each season we open the gallery to a Colombian brand: its story, its studio and its pieces. We begin with Taller Sostenibilismo, a studio where craft, material and time matter as much as the finished object.',
  'gal.f1k': 'Origin', 'gal.f2k': 'Technique', 'gal.f2v': 'Carving, assembly and reclaimed material', 'gal.f3k': 'Pieces', 'gal.f3v': 'Limited editions',
  'gal.featuredcta': 'See the studio’s pieces',
  'gal.newEyebrow': 'Latest releases', 'gal.newTitle': 'Pieces that live in the house.',
  'gal.newNote': 'Order any piece on WhatsApp. Limited editions, stock in sight.',
  'gal.agEyebrow': 'Cultural agenda', 'gal.agTitle': 'Something is happening at home.',
  'mn.sticker': 'off-hours kitchen',
  'mn.lead': 'A café celebrating Colombian cooking with a modern twist. Capete coffee, church empanadas, mote arepas… and we truly believe what doesn’t kill you, fattens you.',
  'mn.h1k': 'Monday to Sunday', 'mn.h2k': 'Breakfast all day', 'mn.cta': 'Book a table',
  'ev.eyebrow': 'Events and buyout', 'ev.title': 'The house is yours.',
  'ev.sub': 'Dinners, launches, team retreats or the whole house for your people.',
  'ev.c1': 'Intimate events', 'ev.c1p': 'Dinners, launches and small celebrations in the living room, gallery or terrace.',
  'ev.c2': 'Full hotel buyout', 'ev.c2p': 'All 8 suites, the gallery and Medias Nueves just for you and your guests.',
  'ev.c3': 'Corporate and long stays', 'ev.c3p': 'Teams on business trips, long seasons and agreed nightly rates.',
  'ev.quote': 'Get a quote',
  'rv.eyebrow': 'Google reviews', 'rv.count': 'Based on guest reviews', 'rv.cta': 'See on Google',
  'rv.demo': 'Sample content: the Google Reviews widget plugs in here.',
  'hood.eyebrow': 'Medellín and El Poblado', 'hood.title': 'From the city to the corner.',
  'hood.l1': 'Mild weather all year, the city of eternal spring. Surrounded by mountains, with a lively design, food and music scene.',
  'hood.l2': 'The liveliest area for travelers: restaurants, cafés, bars, design shops and parks. Close to Parque del Poblado, Parque Lleras and Provenza.',
  'hood.l3': 'Residential, leafy and quiet. Calm to rest, a few minutes’ walk from everything and connected to the Las Vegas bike path.',
  'hood.walk': 'Walking guide', 'hood.s1': 'City', 'hood.s2': 'District 14', 'hood.s3': 'Neighborhood', 'hood.v1': 'On foot', 'hood.v2': 'Map', 'hood.note': 'Walking minutes from Sui. Not to scale.', 'hood.cta': 'Get directions',
  'cat.all': 'All', 'cat.cafe': 'Coffee', 'cat.comer': 'Eat', 'cat.diseno': 'Design', 'cat.verde': 'Green',
  'ig.eyebrow': 'On Instagram', 'ig.cta': 'Follow',
  'ft.eyebrow': 'We are waiting for you', 'ft.title': 'Stay at Sui.', 'ft.tag': 'A Colombia through design.',
  'ft.visit': 'Visit us', 'ft.contact': 'Contact', 'ft.news': 'Newsletter',
  'ft.newsp': 'Gallery releases and house events, once a month.', 'ft.sub': 'Subscribe',
  'ft.privacy': 'Privacy', 'ft.terms': 'Terms',
  'wa.q': 'Hotel, Medias Nueves or Events?', 'wa.hotel': 'Hotel', 'wa.events': 'Events',
  'mbar.txt': '8 suites · El Poblado',
  'sm.pieces': 'Pieces in this suite', 'sm.shop': 'See in the gallery', 'sm.book': 'Book this suite', 'sm.stay': 'Your stay', 'sm.change': 'Change',
  'q.eyebrow': 'Event quote', 'q.title': 'Tell us your plan.', 'q.name': 'Name', 'q.email': 'Email', 'q.type': 'Type',
  'q.date': 'Date', 'q.people': 'People', 'q.msg': 'Message', 'q.send': 'Send via WhatsApp'
};
const CHIP = { patio: { es: 'Patio propio', en: 'Private patio' }, balc: { es: 'Balcón', en: 'Balcony' }, fam: { es: 'Familiar', en: 'Family' } };
const FILTERS = [['all', { es: 'Todas', en: 'All' }], ['patio', { es: 'Con patio', en: 'With patio' }], ['std', { es: 'Estándar', en: 'Standard' }], ['fam', { es: 'Familiar', en: 'Family' }], ['balc', { es: 'Con balcón', en: 'With balcony' }]];
const UI = {
  prev: { es: 'Anterior', en: 'Previous' }, next: { es: 'Siguiente', en: 'Next' },
  bed: { es: 'Cama', en: 'Bed' }, type: { es: 'Tipo', en: 'Type' }, soon: { es: 'Próximamente', en: 'Coming soon' }, guests: { es: 'Huéspedes', en: 'Guests' }, extra: { es: 'Lo especial', en: 'Highlight' },
  bath: { es: 'Baño', en: 'Bathroom' }, bathv: { es: 'Privado', en: 'Private' },
  book: { es: 'Reservar', en: 'Book' }, see: { es: 'Ver suite', en: 'View suite' },
  suite: { es: 'Suite', en: 'Suite' }, of: { es: 'de 8', en: 'of 8' },
  want: { es: 'Lo quiero', en: 'I want it' }, left: { es: 'disponibles', en: 'left' }, one: { es: 'Pieza única', en: 'One of a kind' },
  newTag: { es: 'Nuevo', en: 'New' }, signup: { es: 'Inscribirme', en: 'Sign up' },
  by: { es: 'por', en: 'by' }, walk: { es: 'min a pie', en: 'min walk' }, here: { es: 'aquí', en: 'here' },
  sampleTag: { es: 'Ejemplo', en: 'Sample' },
  waDemo: { es: 'Modo demo · WhatsApp por conectar:', en: 'Demo mode · WhatsApp not connected yet:' },
  cbDemo: { es: 'Modo demo · el motor de Cloudbeds se conecta aquí. Buscaste:', en: 'Demo mode · Cloudbeds engine plugs in here. You searched:' },
  dates: { es: 'Elige llegada y salida', en: 'Choose check-in and check-out' },
  thanks: { es: '¡Listo! Te escribiremos pronto.', en: 'Done! We will write to you soon.' },
  igDemo: { es: 'Instagram de Sui por confirmar', en: 'Sui Instagram to be confirmed' }
};
const WA_MSG = {
  hotel: { es: 'Hola Sui, quiero información para hospedarme.', en: 'Hi Sui, I’d like information about staying with you.' },
  mn: { es: 'Hola Medias Nueves, quiero reservar una mesa.', en: 'Hi Medias Nueves, I’d like to book a table.' },
  eventos: { es: 'Hola Sui, quiero cotizar un evento.', en: 'Hi Sui, I’d like a quote for an event.' }
};

/* ---------- utilidades ---------- */
const toast = (msg, ms = 4200) => {
  const el = $('#toast'); el.textContent = msg; el.classList.add('is-on');
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('is-on'), ms);
};
const openWA = (text) => {
  if (!CONFIG.whatsapp) { toast(`${t(UI.waDemo)} «${text}»`, 5200); return; }
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
};

/* ---------- render ---------- */
let sFilter = 'all';
const TOUCH = matchMedia('(hover: none), (pointer: coarse)').matches; // celular y tablet: sin efectos de mouse
function renderSuites() {
  $('#sFilter').innerHTML = FILTERS.map(([k, l]) => `<button type="button" class="sfilter__b${k === sFilter ? ' is-on' : ''}" data-f="${k}">${t(l)}</button>`).join('');
  $('#suitesGrid').innerHTML = SUITES.map((s, i) => s.soon ? `
    <article class="scard scard--soon" data-type="${s.type}" data-name="${s.name}">
      <div class="scard__media">
        <span class="scard__num">${String(i + 1).padStart(2, '0')}</span>
        <div class="scard__soon"><img src="img/symbol-light.webp" alt=""><span>${t(UI.soon)}</span></div>
      </div>
      <h3 class="scard__name">${s.name}</h3>
      <p class="scard__phrase">${t(s.phrase)}</p>
      <div class="scard__meta"><span>${t(TYPE[s.type])}</span></div>
    </article>` : `
    <article class="scard" data-cursor="${t(UI.see)}" data-suite="${i}" data-type="${s.type}" data-name="${s.name}" tabindex="0" role="button" aria-label="${s.name}">
      <div class="scard__media">
        <span class="scard__num">${String(i + 1).padStart(2, '0')}</span>
        ${CHIP[s.type] ? `<span class="scard__chip">${t(CHIP[s.type])}</span>` : ''}
        ${(TOUCH ? [1] : [1, 2, 3, 4, 5]).map((n) => pic(`${s.id}-${n}`, `alt="${n === 1 ? `Suite ${s.name}` : ''}" loading="lazy" decoding="async" fetchpriority="low"${n === 1 ? ' class="is-on"' : ''}`)).join('')}
        <span class="scard__dots">${[0, 1, 2, 3, 4].map((n) => `<i${n ? '' : ' class="is-on"'}></i>`).join('')}</span>
      </div>
      <h3 class="scard__name">${s.name}</h3>
      <p class="scard__phrase">${t(s.phrase)}</p>
      <div class="scard__meta"><span>${t(TYPE[s.type])}</span><span>${t(s.facts.bed)}</span></div>
      <div class="scard__row"><span class="scard__book">${t(UI.see)}</span><button type="button" class="scard__res">${t(UI.book)} <i class="arrow"></i></button></div>
    </article>`).join('');
  markFilter();
  cardSlides();
}
function markFilter() {
  $$('#suitesGrid .scard').forEach((c) => c.classList.toggle('is-dim', sFilter !== 'all' && c.dataset.type !== sFilter));
}
function goSuite(i) {
  if (window.suiSuiteGo && window.suiSuiteGo(i)) return;
  const g = $('#suitesGrid'), c = g.children[i]; if (!c) return;
  g.scrollTo({ left: c.offsetLeft - (g.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' });
}
function mobileCount() {
  const g = $('#suitesGrid'); if (g.dataset.cnt) return; g.dataset.cnt = 1;
  // Una lectura por cuadro y solo se escribe cuando cambia de suite: medir en cada evento trababa el gesto.
  const num = $('#suitesN'), bar = $('#suitesBar'); let on = 0, wait = false;
  const paint = () => {
    wait = false;
    const n = g.children.length, max = g.scrollWidth - g.clientWidth; if (innerWidth >= 900 || !n || max <= 0) return;
    const best = Math.round(Math.min(1, Math.max(0, g.scrollLeft / max)) * (n - 1));
    if (best === on) return; on = best;
    num.textContent = String(best + 1).padStart(2, '0');
    bar.style.transform = `scaleX(${(best + 1) / n})`;
  };
  g.addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(paint); } }, { passive: true });
}
function cardSlides() {
  mobileCount();
  if (TOUCH) return;
  $$('#suitesGrid .scard:not(.scard--soon)').forEach((c) => {
    const imgs = $$('.scard__media img', c), dots = $$('.scard__dots i', c); let k = 0, tm;
    const show = (n) => { imgs[k].classList.remove('is-on'); dots[k].classList.remove('is-on'); k = n; imgs[k].classList.add('is-on'); dots[k].classList.add('is-on'); };
    c.addEventListener('mouseenter', () => { show(1 % imgs.length); tm = setInterval(() => show((k + 1) % imgs.length), 1100); });
    c.addEventListener('mouseleave', () => { clearInterval(tm); show(0); });
  });
}
function renderShop() {
  $('#shopGrid').innerHTML = SHOP.map((p) => `
    <article class="pcard reveal">
      <div class="pcard__media" data-cursor="${t(UI.want)}">
        ${pic(p.img, `alt="${t(p.name)}" loading="lazy" decoding="async"`)}
        ${p.isNew ? `<span class="tag">${t(UI.newTag)}</span>` : ''}
        <span class="pcard__stock">${p.stock === 1 ? t(UI.one) : `${p.stock} ${t(UI.left)}`}</span>
      </div>
      <div class="pcard__top"><h4 class="pcard__name">${t(p.name)}</h4><span class="pcard__price">${p.price}</span></div>
      <p class="pcard__meta">${p.author} · ${p.origin} · ${t(p.tech)}</p>
      <button class="pcard__buy" data-piece="${t(p.name)}">${t(UI.want)} →</button>
    </article>`).join('');
}
function renderAgenda() {
  $('#agendaList').innerHTML = AGENDA.map((a) => `
    <li class="agenda__item">
      <div class="agenda__date"><b>${a.d}</b><span>${t(a.m)} 2027</span></div>
      <div><h4>${t(a.title)}</h4><p>${t(a.info)}</p></div>
      <button class="btn btn--ghost-light btn--sm" data-event="${t(a.title)}">${t(UI.signup)}</button>
    </li>`).join('');
}
const MN_SHOTS = [
  { img: 'mn-chef', at: 1, t: { es: 'La cocina', en: 'The kitchen' }, s: { es: 'Cocina a deshoras', en: 'Cooking at all hours' } },
  { img: 'mn-terraza', at: 3, t: { es: 'La terraza', en: 'The terrace' }, s: { es: 'Luz de tarde y granito', en: 'Afternoon light and granite' } },
  { img: 'mn-coctel', at: 5, t: { es: 'La barra', en: 'The bar' }, s: { es: 'Cócteles de la casa', en: 'House cocktails' } }
];
function renderDishes() {
  const cards = DISHES.map((d, i) => `
    <article class="dish${i % 2 ? ' dish--b' : ''}">
      <figure>${pic(d.img, `alt="${t(d.name)}" loading="lazy" decoding="async"`)}</figure>
      <h4>${t(d.name)}</h4><p>${t(d.desc)}</p>
    </article>`);
  MN_SHOTS.forEach((x) => cards.splice(x.at, 0, `
    <figure class="mnshot">${pic(x.img, `alt="${t(x.t)}" loading="lazy" decoding="async"`)}<figcaption><b>${t(x.t)}</b><span>${t(x.s)}</span></figcaption></figure>`));
  $('#mnDishes').innerHTML = cards.join('');
}
function renderReviews() {
  $('#reviewsTrack').innerHTML = REVIEWS.map((r) => `
    <article class="rcard">
      <p class="rcard__q">${t(r.q)}</p>
      <div class="rcard__who"><span class="rcard__av">${r.who[0]}</span><div>${r.who}<small>${r.from} · ★★★★★ · ${t(UI.sampleTag)}</small></div></div>
    </article>`).join('');
}
let spotCat = 'all';
function renderSpots() {
  const list = SPOTS.filter((s) => spotCat === 'all' || s.cat === spotCat).sort((a, b) => a.min - b.min);
  $('#spots').innerHTML = list.map((s, i) => `
    <li class="spot" data-k="${SPOTS.indexOf(s)}" style="animation-delay:${i * 40}ms">
      <span class="spot__dot">${s.icon}</span>
      <div><b>${t(s.name)}</b><small>${t(s.note)}</small></div>
      <span class="spot__min">${s.min === 0 ? t(UI.here) : `${s.min} <span>${t(UI.walk)}</span>`}</span>
    </li>`).join('');
  const dots = $('#radarDots');
  if (dots) dots.innerHTML = SPOTS.map((s, k) => {
    if (s.min === 0) return '';
    const r = Math.max(11, (s.min / 25) * 46), a = (s.deg - 90) * Math.PI / 180;
    const x = 50 + Math.cos(a) * r, y = 50 + Math.sin(a) * r;
    const off = spotCat !== 'all' && s.cat !== spotCat;
    return `<button class="rdot rdot--${s.cat}${off ? ' is-off' : ''}${x > 62 ? ' is-l' : ''}" data-k="${k}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;--d:${k * 60}ms" aria-label="${t(s.name)}"><i>${s.icon}</i><span><b>${t(s.name)}</b>${s.min} ${t(UI.walk)}</span></button>`;
  }).join('');
}
function hoodUI() {
  const hot = (k) => { $$('#radarDots .rdot, #spots .spot').forEach((el) => el.classList.toggle('is-hot', el.dataset.k === k)); $('#radar')?.classList.toggle('has-hot', !!k); };
  ['#spots', '#radarDots'].forEach((sel) => {
    const box = $(sel); if (!box) return;
    box.addEventListener('mouseover', (e) => { const it = e.target.closest('[data-k]'); if (it) hot(it.dataset.k); });
    box.addEventListener('mouseleave', () => hot(null));
    box.addEventListener('focusin', (e) => { const it = e.target.closest('[data-k]'); if (it) hot(it.dataset.k); });
  });
  $$('.radar__tabs button').forEach((b) => b.addEventListener('click', () => {
    const map = b.dataset.v === 'map', fr = $('.radar__map iframe');
    if (map && fr && !fr.getAttribute('src')) fr.src = fr.dataset.src;
    $('#radar').classList.toggle('is-map', map);
    $$('.radar__tabs button').forEach((x) => x.classList.toggle('is-active', x === b));
  }));
  const zi = $('#zoomin'); if (!zi) return;
  const lvs = $$('.lv', zi), zs = $$('.zs', zi), ticks = $$('.zs__scale span', zi);
  zi.dataset.on = 0;
  window.suiZoom = (n) => {
    if (zi.dataset.on === String(n)) return; zi.dataset.on = n;
    lvs.forEach((l, i) => l.classList.toggle('is-on', i === n));
    zs.forEach((f, i) => { f.classList.toggle('is-on', i === n); f.classList.toggle('is-past', i < n); });
    ticks.forEach((tk, i) => tk.classList.toggle('is-on', i <= n));
  };
  lvs.forEach((l, i) => { l.addEventListener('mouseenter', () => window.suiZoom(i)); l.addEventListener('click', () => window.suiZoom(i)); l.addEventListener('focus', () => window.suiZoom(i)); });
}
function renderAll() { renderSuites(); renderShop(); renderAgenda(); renderDishes(); renderReviews(); renderSpots(); observeReveals(); window.suiPickerSync?.(); document.dispatchEvent(new Event('sui:rendered')); }

/* ---------- i18n ---------- */
function setLang(next) {
  lang = next;
  document.documentElement.lang = next;
  $$('[data-i18n]').forEach((el) => {
    if (!('es' in el.dataset)) el.dataset.es = el.textContent;
    const key = el.dataset.i18n;
    el.textContent = next === 'en' ? (EN[key] ?? el.dataset.es) : el.dataset.es;
  });
  $$('.lang__btn').forEach((b) => b.classList.toggle('is-active', b.dataset.lang === next));
  try { localStorage.setItem('sui-lang', next); } catch (e) {}
  renderAll();
}

/* ---------- reveal on scroll ---------- */
let io;
function observeReveals() {
  if (!io) io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal:not(.is-in)').forEach((el, i) => {
    el.style.transitionDelay = el.closest('.suites__grid,.shop__grid,.mn__dishes,.events__grid,.layers,.amenities') ? `${(i % 4) * 90}ms` : '';
    io.observe(el);
  });
}

/* ---------- hero slideshow ---------- */
let heroOn = false;
function hero() {
  if (heroOn) return; heroOn = true;
  const slides = $$('.hero__slide'), dots = $$('.hero__dots i');
  let i = 0;
  // cada foto se pide un turno antes de mostrarse: al abrir, la conexión es para la primera
  const load = (s) => { if (s && s.dataset.img && !s.firstChild) s.innerHTML = pic(s.dataset.img, 'alt="" decoding="async" fetchpriority="low"', true); };
  const ready = (s) => { const im = $('img', s); return !im || (im.complete && im.naturalWidth > 0); };
  const soon = () => setTimeout(() => load(slides[1]), 1200);
  document.readyState === 'complete' ? soon() : addEventListener('load', soon, { once: true });
  setInterval(() => {
    if (slides[i].closest('.is-away')) return; // portada fuera de pantalla
    const nx = slides[(i + 1) % slides.length]; load(nx);
    if (!ready(nx)) return; // aún no llega: se queda la actual, nunca un cuadro vacío
    slides[i].classList.remove('is-active'); dots[i]?.classList.remove('is-active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('is-active'); load(slides[(i + 1) % slides.length]);
    if (dots[i]) { void dots[i].offsetWidth; dots[i].classList.add('is-active'); }
  }, 6000);
}

/* ---------- header / scroll effects ---------- */
function scrollFx() {
  const header = $('#header'), mbar = $('.mbar');
  const themed = $$('[data-theme]');
  const navLinks = $$('.nav a');
  const sections = navLinks.map((a) => $(a.getAttribute('href')));
  const par = TOUCH ? [] : $$('.parallax'), parBg = TOUCH ? [] : $$('.parallax-bg, .manifesto__bg'); // en celular los fondos van con la página
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, vh = innerHeight;
    header.classList.toggle('is-solid', y > 60);
    const probe = 34; let theme = 'light';
    themed.forEach((s) => { const r = s.getBoundingClientRect(); if (r.top <= probe && r.bottom >= probe) theme = s.dataset.theme; });
    header.classList.toggle('is-dark', theme === 'dark');
    mbar.classList.toggle('is-on', y > vh * 0.8);
    sections.forEach((s, k) => { if (!s) return; const r = s.getBoundingClientRect(); navLinks[k].classList.toggle('is-current', r.top <= vh * 0.4 && r.bottom > vh * 0.4); });
    par.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; el.style.transform = `translate3d(0,${(r.top + r.height / 2 - vh / 2) * +el.dataset.speed}px,0)`; });
    parBg.forEach((el) => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; el.style.transform = `translate3d(0,${(r.top) * -0.12}px,0)`; });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  window.suiHeaderUpdate = onScroll;
  onScroll();
}

/* ---------- modals ---------- */
function openModal(m) { window.lenis?.stop(); m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false'); document.body.classList.add('no-scroll'); }
function closeModal(m) { window.lenis?.start(); m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); document.body.classList.remove('no-scroll'); }

let smK = 0, smImgs = [];
function smShow(n) {
  const wrap = $('#smMainWrap'); if (!smImgs.length) return;
  smK = (n + smImgs.length) % smImgs.length;
  const prev = $('img', wrap), img = new Image();
  img.src = smImgs[smK]; img.alt = '';
  wrap.appendChild(img); requestAnimationFrame(() => img.classList.add('is-on'));
  if (prev) setTimeout(() => prev.remove(), 700);
  $('#smIdx').textContent = smK + 1;
  $$('#smThumbs button').forEach((b, k) => b.classList.toggle('is-active', k === smK));
}
function smStay() {
  const ci = $('#ciVal')?.textContent.trim(), co = $('#coVal')?.textContent.trim(), ad = $('#adVal')?.textContent.trim();
  $('#smStay').textContent = ci && co ? `${ci} → ${co} · ${ad}` : t(UI.dates);
}
function openSuite(i) {
  const s = SUITES[i], m = $('#suiteModal');
  smImgs = [1, 2, 3, 4, 5].map((n) => best(`${s.id}-${n}`, innerWidth * (devicePixelRatio || 1) * 0.75));
  $('#smMainWrap').innerHTML = '';
  $('#smTot').textContent = smImgs.length;
  $('#smThumbs').innerHTML = [1, 2, 3, 4, 5].map((n, k) => `<button aria-label="Foto ${k + 1}"><img src="${best(`${s.id}-${n}`, 400)}" alt=""></button>`).join('');
  $$('#smThumbs button').forEach((b, k) => b.addEventListener('click', () => smShow(k)));
  smShow(0);
  $('#smNum').textContent = `${t(UI.suite)} ${String(i + 1).padStart(2, '0')} ${t(UI.of)}`;
  $('#smChip').textContent = CHIP[s.type] ? t(CHIP[s.type]) : '';
  $('#smChip').hidden = !CHIP[s.type];
  $('#smName').textContent = s.name;
  $('#smPhrase').textContent = t(s.phrase);
  $('#smFacts').innerHTML = `
    <li><span>${t(UI.type)}</span><b>${t(TYPE[s.type]).replace(/^Suite de diseño |^Design suite /, '').replace(/^./, (c) => c.toUpperCase())}</b></li>
    <li><span>${t(UI.bed)}</span><b>${t(s.facts.bed)}</b></li>
    <li><span>${t(UI.guests)}</span><b>${s.facts.guests}</b></li>
    <li><span>${t(UI.bath)}</span><b>${t(UI.bathv)}</b></li>`;
  $('#smPieces').innerHTML = s.pieces.map((k) => `<figure>${pic(PIECES[k].img, 'alt=""')}${t(PIECES[k])}</figure>`).join('');
  const ok = SUITES.map((x, k) => (x.soon ? -1 : k)).filter((k) => k >= 0), at = ok.indexOf(i);
  const pv = ok[(at - 1 + ok.length) % ok.length], nx = ok[(at + 1) % ok.length];
  $('#smNav').innerHTML = `<button type="button" data-go="${pv}"><i class="arrow"></i><span><small>${t(UI.prev)}</small>${SUITES[pv].name}</span></button><button type="button" data-go="${nx}"><span><small>${t(UI.next)}</small>${SUITES[nx].name}</span><i class="arrow"></i></button>`;
  smStay();
  m.dataset.suite = s.name;
  const info = $('.sm__info', m); info.scrollTop = 0;
  if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.fromTo(info.children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.05, delay: m.classList.contains('is-open') ? 0 : 0.15 });
  }
  if (!m.classList.contains('is-open')) openModal(m);
}
function suiteModalUI() {
  const m = $('#suiteModal');
  $('#smPrev').addEventListener('click', () => smShow(smK - 1));
  $('#smNext').addEventListener('click', () => smShow(smK + 1));
  $('#smNav').addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) openSuite(+b.dataset.go); });
  document.addEventListener('keydown', (e) => {
    if (!m.classList.contains('is-open')) return;
    if (e.key === 'ArrowRight') smShow(smK + 1);
    if (e.key === 'ArrowLeft') smShow(smK - 1);
  });
  let x0 = null;
  const g = $('.sm__gallery', m);
  g.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  g.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) smShow(smK + (dx < 0 ? 1 : -1)); x0 = null; });
  const toBooker = (then) => {
    closeModal(m);
    if (innerWidth <= 720) openBooker();
    else { const f = $('#reservar'); if (!f.classList.contains('is-dock')) window.lenis ? lenis.scrollTo(0, { duration: 1 }) : scrollTo({ top: 0, behavior: 'smooth' }); }
    setTimeout(then, innerWidth <= 720 ? 60 : 450);
  };
  $('#smDates').addEventListener('click', () => toBooker(() => window.suiOpenPicker?.('in')));
  $('#smGo').addEventListener('click', () => { closeModal(m); const f = $('#reservar'); f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { cancelable: true })); });
}
function lightbox() {
  const lb = $('#lightbox'), im = $('#lbImg'); if (!lb) return;
  const close = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); window.lenis?.start(); };
  $$('.featured__mosaic figure').forEach((f) => f.addEventListener('click', () => {
    const src = $('img', f);
    im.style.maxWidth = ''; im.src = src.currentSrc || src.src; im.alt = src.alt; $('#lbCap').textContent = src.alt;
    const fit = () => { im.style.maxWidth = `min(92vw, ${im.naturalWidth}px)`; im.style.maxHeight = `min(84vh, ${im.naturalHeight}px)`; };
    im.complete ? fit() : (im.onload = fit);
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); window.lenis?.stop();
  }));
  lb.addEventListener('click', (e) => { if (e.target !== im) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ---------- booking ---------- */
function booking() {
  const ci = $('#checkin'), co = $('#checkout'), ad = $('#adults'), form = $('#reservar'), pk = $('#picker');
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const MAXG = 4;
  let sIn = add(today, 1), sOut = add(today, 3), view = new Date(sIn.getFullYear(), sIn.getMonth(), 1), mode = null, step = 'in', hover = null;

  const loc = () => (lang === 'en' ? 'en-US' : 'es-CO');
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const fmt = (d) => d ? cap(new Intl.DateTimeFormat(loc(), { weekday: 'short', day: 'numeric', month: 'short' }).format(d).replace(/\./g, '')) : '—';
  const nights = () => (sIn && sOut ? Math.round((sOut - sIn) / 864e5) : 0);
  const L = (es, en) => (lang === 'en' ? en : es);

  function sync() {
    ci.value = sIn ? iso(sIn) : ''; co.value = sOut ? iso(sOut) : '';
    $('#ciVal').textContent = fmt(sIn); $('#coVal').textContent = fmt(sOut);
    const g = +ad.value; $('#adVal').textContent = `${g} ${g === 1 ? L('huésped', 'guest') : L('huéspedes', 'guests')}`;
    $$('[data-pick]', form).forEach((f) => f.classList.toggle('is-active', !!mode && (f.dataset.pick === (mode === 'guests' ? 'guests' : step))));
  }

  function month(base) {
    const y = base.getFullYear(), m = base.getMonth();
    const first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    const title = cap(new Intl.DateTimeFormat(loc(), { month: 'long', year: 'numeric' }).format(first));
    const end = sOut || (step === 'out' && hover && sIn && hover > sIn ? hover : null);
    let cells = '';
    for (let k = 0; k < lead; k++) cells += '<i></i>';
    for (let d = 1; d <= days; d++) {
      const date = new Date(y, m, d), t0 = +date;
      const past = date < today;
      const isIn = sIn && t0 === +sIn, isOut = end && t0 === +end, inRange = sIn && end && date > sIn && date < end;
      const cls = ['day', past && 'is-off', isIn && 'is-in', isOut && 'is-out', inRange && 'is-range', t0 === +today && 'is-today', isIn && end && 'has-range'].filter(Boolean).join(' ');
      cells += `<button type="button" class="${cls}" data-d="${iso(date)}" ${past ? 'disabled' : ''}><span>${d}</span></button>`;
    }
    return `<div class="cal"><p class="cal__title">${title}</p><div class="cal__wk">${(lang === 'en' ? 'MTWTFSS' : 'LMMJVSD').split('').map((c) => `<b>${c}</b>`).join('')}</div><div class="cal__grid">${cells}</div></div>`;
  }

  function render() {
    if (mode === 'guests') {
      const g = +ad.value;
      pk.innerHTML = `<div class="pk__head"><p class="pk__k">${L('¿Quiénes vienen?', 'Who’s coming?')}</p></div>
        <div class="gst"><div><b>${L('Huéspedes', 'Guests')}</b><small>${L('Adultos y niños mayores de 12', 'Adults and kids over 12')}</small></div>
        <div class="gst__ctl"><button type="button" data-g="-1" ${g <= 1 ? 'disabled' : ''} aria-label="−">−</button><output>${g}</output><button type="button" data-g="1" ${g >= MAXG ? 'disabled' : ''} aria-label="+">+</button></div></div>
        <p class="pk__note">${L('Las suites reciben 2 personas; Tukano hasta 3. Para grupos más grandes, escríbenos y armamos la casa.', 'Suites host 2 guests; Tukano up to 3. For bigger groups, write to us and we’ll set up the house.')}</p>
        <div class="pk__foot"><span></span><button type="button" class="pk__done">${L('Listo', 'Done')}</button></div>`;
      return;
    }
    const two = innerWidth > 760;
    const prevOk = view > new Date(today.getFullYear(), today.getMonth(), 1);
    const n = nights();
    pk.innerHTML = `<div class="pk__head">
        <div class="pk__sel"><div class="${step === 'in' ? 'is-on' : ''}"><small>${L('Llegada', 'Check-in')}</small><b>${fmt(sIn)}</b></div><i class="arrow"></i><div class="${step === 'out' ? 'is-on' : ''}"><small>${L('Salida', 'Check-out')}</small><b>${fmt(sOut)}</b></div></div>
        <div class="pk__nav"><button type="button" data-nav="-1" ${prevOk ? '' : 'disabled'} aria-label="${L('Mes anterior', 'Previous month')}"><i class="arrow"></i></button><button type="button" data-nav="1" aria-label="${L('Mes siguiente', 'Next month')}"><i class="arrow"></i></button></div>
      </div>
      <div class="pk__months">${month(view)}${two ? month(new Date(view.getFullYear(), view.getMonth() + 1, 1)) : ''}</div>
      <div class="pk__foot"><span class="pk__n">${n ? `${n} ${n === 1 ? L('noche', 'night') : L('noches', 'nights')}` : (step === 'out' ? L('Elige la salida', 'Pick check-out') : L('Elige la llegada', 'Pick check-in'))}</span>
      <div><button type="button" class="pk__clear">${L('Borrar', 'Clear')}</button><button type="button" class="pk__done" ${n ? '' : 'disabled'}>${L('Listo', 'Done')}</button></div></div>`;
  }

  function place() {
    const r = form.getBoundingClientRect(), w = Math.min(mode === 'guests' ? 380 : 700, innerWidth - 24);
    pk.style.width = w + 'px';
    const field = $(`[data-pick="${mode === 'guests' ? 'guests' : 'in'}"]`, form).getBoundingClientRect();
    let left = mode === 'guests' ? field.left : r.left; left = Math.max(12, Math.min(left, innerWidth - w - 12));
    pk.style.left = left + 'px';
    const h = pk.offsetHeight, below = innerHeight - r.bottom, up = below < h + 20 && r.top > below;
    pk.style.top = Math.max(12, Math.min(up ? r.top - h - 10 : r.bottom + 10, innerHeight - h - 12)) + 'px'; // nunca se sale de la pantalla
    pk.classList.toggle('is-up', up);
  }

  function open(m) {
    mode = m === 'guests' ? 'guests' : 'dates'; step = m === 'out' && sIn ? 'out' : 'in';
    if (mode === 'dates') { if (step === 'in') { hover = null; } view = new Date((sIn || today).getFullYear(), (sIn || today).getMonth(), 1); }
    document.body.classList.add('pk-open'); render(); pk.classList.add('is-open'); pk.setAttribute('aria-hidden', 'false'); place(); sync();
  }
  function close() { if (!mode) return; mode = null; document.body.classList.remove('pk-open'); pk.classList.remove('is-open'); pk.setAttribute('aria-hidden', 'true'); sync(); }

  form.addEventListener('click', (e) => {
    const f = e.target.closest('[data-pick]'); if (!f) return;
    const m = f.dataset.pick;
    if (mode && ((m === 'guests') === (mode === 'guests')) && (m === 'guests' || m === step)) return close();
    open(m);
  });
  form.addEventListener('keydown', (e) => { const f = e.target.closest('[data-pick]'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(f.dataset.pick); } });

  pk.addEventListener('click', (e) => {
    e.stopPropagation();
    const day = e.target.closest('.day'), nav = e.target.closest('[data-nav]'), g = e.target.closest('[data-g]');
    if (nav) { view = new Date(view.getFullYear(), view.getMonth() + +nav.dataset.nav, 1); render(); return place(); }
    if (g) { ad.value = Math.max(1, Math.min(MAXG, +ad.value + +g.dataset.g)); render(); return sync(); }
    if (e.target.closest('.pk__clear')) { sIn = sOut = null; step = 'in'; render(); return sync(); }
    if (e.target.closest('.pk__done')) return close();
    if (!day || day.disabled) return;
    const d = parse(day.dataset.d);
    if (step === 'in' || !sIn || d <= sIn) { sIn = d; sOut = null; step = 'out'; }
    else { sOut = d; step = 'in'; render(); sync(); return setTimeout(close, 380); }
    render(); sync();
  });
  pk.addEventListener('mouseover', (e) => {
    if (mode !== 'dates' || step !== 'out' || sOut) return;
    const day = e.target.closest('.day:not(.is-off)'); const h = day ? parse(day.dataset.d) : null;
    if (+h === +hover) return; hover = h;
    $$('.day', pk).forEach((b) => { const x = parse(b.dataset.d); b.classList.toggle('is-range', !!(h && sIn && x > sIn && x < h)); b.classList.toggle('is-out', !!(h && +x === +h && h > sIn)); b.classList.toggle('has-range', !!(h && +x === +sIn && h > sIn)); });
  });
  document.addEventListener('click', (e) => { if (mode && !e.target.closest('#reservar') && !e.target.closest('#picker')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  addEventListener('scroll', () => mode && place(), { passive: true });
  addEventListener('resize', () => mode && (render(), place()));
  window.suiPickerSync = () => { sync(); if (mode) render(); };
  window.suiClosePicker = close;
  window.suiOpenPicker = (m) => { open(m); };

  form.addEventListener('submit', (e) => {
    e.preventDefault(); close();
    if (!ci.value || !co.value) { open(ci.value ? 'out' : 'in'); return toast(t(UI.dates)); }
    const adults = ad.value;
    if (!CONFIG.cloudbeds) return toast(`${t(UI.cbDemo)} ${ci.value} → ${co.value} · ${adults}`, 5200);
    const url = `https://hotels.cloudbeds.com/${lang === 'en' ? 'en' : 'es'}/reservation/${CONFIG.cloudbeds}?currency=cop#checkin=${ci.value}&checkout=${co.value}&adults=${adults}`;
    const w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url; // si el navegador bloquea la pestaña nueva, abre aquí mismo
  });
  sync();
}

/* ---------- eventos ---------- */
function bind() {
  $$('.lang__btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  document.addEventListener('click', (e) => {
    const res = e.target.closest('.scard__res'); if (res) { e.preventDefault(); e.stopPropagation(); if (innerWidth <= 720) openBooker(); return setTimeout(() => window.suiOpenPicker?.('in'), 30); }
    const fb = e.target.closest('.sfilter__b'); if (fb) { sFilter = fb.dataset.f; $$('.sfilter__b').forEach((b) => b.classList.toggle('is-on', b === fb)); markFilter(); const idx = sFilter === 'all' ? 0 : SUITES.findIndex((s) => s.type === sFilter); return goSuite(Math.max(0, idx)); }
    const card = e.target.closest('.scard:not(.scard--soon)'); if (card) return openSuite(+card.dataset.suite);
    const wa = e.target.closest('.js-wa'); if (wa) { e.preventDefault(); $('#wa').classList.remove('is-open'); return openWA(t(WA_MSG[wa.dataset.wa])); }
    const piece = e.target.closest('[data-piece]'); if (piece) return openWA(lang === 'es' ? `Hola Sui Galerie, me interesa la pieza: ${piece.dataset.piece}.` : `Hi Sui Galerie, I’m interested in: ${piece.dataset.piece}.`);
    const ev = e.target.closest('[data-event]'); if (ev) return openWA(lang === 'es' ? `Hola Sui, quiero inscribirme a: ${ev.dataset.event}.` : `Hi Sui, I’d like to sign up for: ${ev.dataset.event}.`);
    const q = e.target.closest('.js-quote'); if (q) { $('#quoteForm [name=type]').value = q.dataset.type; return openModal($('#quoteModal')); }
    const ig = e.target.closest('.js-ig'); if (ig) { e.preventDefault(); return CONFIG.instagram ? window.open(CONFIG.instagram, '_blank', 'noopener') : toast(t(UI.igDemo)); }
    if (e.target.closest('[data-close]')) { const m = e.target.closest('.modal'); return closeModal(m); }
    const go = e.target.closest('[data-close-go]'); if (go) closeModal(go.closest('.modal'));
  });
    document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { $$('.modal.is-open').forEach(closeModal); $('#wa').classList.remove('is-open'); }
    if (e.key === 'Enter' && e.target.classList?.contains('scard')) openSuite(+e.target.dataset.suite);
  });

  const waBtn = $('#waBtn');
  waBtn.addEventListener('click', () => { const open = $('#wa').classList.toggle('is-open'); waBtn.setAttribute('aria-expanded', open); });
  $('#mbarWa')?.addEventListener('click', () => waBtn.click());

  const burger = $('#burger'), mm = $('#mmenu');
  const toggleMenu = (force) => { const open = force ?? !mm.classList.contains('is-open'); mm.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); document.body.classList.toggle('no-scroll', open); open ? window.lenis?.stop() : window.lenis?.start(); $('#header').classList.toggle('is-menu', open); };
  burger.addEventListener('click', () => toggleMenu());
  $$('#mmenu a').forEach((a) => a.addEventListener('click', () => toggleMenu(false)));

  $$('#chips .chip').forEach((c) => c.addEventListener('click', () => { spotCat = c.dataset.cat; $$('#chips .chip').forEach((x) => x.classList.toggle('is-active', x === c)); renderSpots(); }));
  hoodUI();

  $('#quoteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target); const typeTxt = e.target.type.selectedOptions[0].textContent;
    const msg = lang === 'es'
      ? `Hola Sui, quiero cotizar: ${typeTxt}. Nombre: ${f.get('name')} · Correo: ${f.get('email')} · Fecha: ${f.get('date') || 'por definir'} · Personas: ${f.get('people')}. ${f.get('msg') || ''}`
      : `Hi Sui, quote request: ${typeTxt}. Name: ${f.get('name')} · Email: ${f.get('email')} · Date: ${f.get('date') || 'TBD'} · People: ${f.get('people')}. ${f.get('msg') || ''}`;
    closeModal($('#quoteModal')); openWA(msg.trim());
  });
  $('#news').addEventListener('submit', (e) => { e.preventDefault(); e.target.reset(); toast(t(UI.thanks)); });

  // drag-scroll para reseñas
  const tr = $('#reviewsTrack'); let down = false, sx = 0, sl = 0;
  tr.addEventListener('pointerdown', (e) => { down = true; sx = e.pageX; sl = tr.scrollLeft; tr.style.scrollSnapType = 'none'; });
  addEventListener('pointerup', () => { down = false; tr.style.scrollSnapType = ''; });
  tr.addEventListener('pointermove', (e) => { if (down) tr.scrollLeft = sl - (e.pageX - sx); });
}

/* ---------- motor en celular: hoja que sube ---------- */
// vive dentro de la portada, que se mueve y se desvanece al bajar: para verse desde cualquier sección, sale al body mientras está abierta
let bookerHome = null; const bookerBack = document.createElement('div');
function openBooker() {
  const form = $('#reservar');
  if (form.parentElement !== document.body) { bookerHome = document.createComment('reserva'); form.replaceWith(bookerHome); document.body.appendChild(form); }
  form.classList.add('is-open'); bookerBack.classList.add('is-on');
}
function closeBooker() {
  const form = $('#reservar'); if (!form.classList.contains('is-open')) return;
  form.classList.remove('is-open'); bookerBack.classList.remove('is-on'); window.suiClosePicker?.();
  if (bookerHome) { bookerHome.replaceWith(form); bookerHome = null; }
}
function mobileBooker() {
  const form = $('#reservar');
  const open = (e) => { if (innerWidth > 720) return; e?.preventDefault(); openBooker(); };
  $('#openBooker')?.addEventListener('click', open);
  $$('.js-book').forEach((b) => b.addEventListener('click', open));
  $('.booker__close')?.addEventListener('click', closeBooker);
  // tocar fuera (con fondo propio, para no accionar lo que está detrás), Escape o girar el celular también la cierran
  bookerBack.className = 'bookback'; document.body.appendChild(bookerBack);
  bookerBack.addEventListener('click', () => { if (!document.body.classList.contains('pk-open')) closeBooker(); }); // con el calendario abierto, primero se cierra ese
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBooker(); });
  addEventListener('resize', () => { if (innerWidth > 720) closeBooker(); });
}

/* ---------- arranque ---------- */
let saved = 'es'; try { saved = localStorage.getItem('sui-lang') || 'es'; } catch (e) {}
bind(); booking(); scrollFx(); mobileBooker(); suiteModalUI(); lightbox();
saved === 'en' ? setLang('en') : renderAll();
// arranque: basta con la primera foto de la portada (no esperamos todo el sitio)
let started = false;
const start = () => {
  if (started) return; started = true;
  $('#loader').classList.add('is-done'); document.body.classList.add('is-loaded'); hero(); document.dispatchEvent(new Event('sui:ready'));
};
const first = $('.hero__slide.is-active img');
if (!first || first.complete) setTimeout(start, 120);
else first.addEventListener('load', () => setTimeout(start, 120), { once: true }), first.addEventListener('error', () => start(), { once: true });
setTimeout(start, 900); // si la foto demora, se entra con su vista previa suave
// fondos de sección: se piden cuando la sección se acerca
const bgs = $$('[data-lazybg]');
const setBg = (el) => { const r = el.getBoundingClientRect(); const px = Math.max(r.width, r.height * 1.5) * (devicePixelRatio || 1); el.style.setProperty(el.dataset.bgvar || '--img', `url(${best(el.dataset.lazybg, px)})`); };
if ('IntersectionObserver' in window) {
  const bio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setBg(e.target); bio.unobserve(e.target); } }), { rootMargin: '800px 0px' });
  avifReady.then(() => bgs.forEach((el) => bio.observe(el)));
} else bgs.forEach(setBg);
// fotos listas antes de verse: se piden y se abren de a una, unas dos pantallas antes, para que no frenen el scroll
if ('IntersectionObserver' in window) {
  const jobs = new Map(); let queue = Promise.resolve();
  const open = (im) => { im.loading = 'eager'; queue = queue.then(() => Promise.race([im.decode ? im.decode().catch(() => {}) : 0, new Promise((r) => setTimeout(r, 1500))])); };
  const pre = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; pre.unobserve(e.target); (jobs.get(e.target) || []).forEach(open); jobs.delete(e.target); }), { rootMargin: '1600px 0px' });
  const watch = () => $$('main img[loading="lazy"], .footer img[loading="lazy"]').forEach((im) => {
    if (im.dataset.pre || (im.closest('.scard__media') && !im.classList.contains('is-on'))) return; im.dataset.pre = 1;
    const at = im.closest('.suites__grid, .mn__row, .zoomin') || im; // en un carrusel se preparan todas juntas
    jobs.has(at) ? jobs.get(at).push(im) : jobs.set(at, [im]); pre.observe(at);
  });
  const go = () => setTimeout(() => { watch(); document.addEventListener('sui:rendered', watch); }, 400); // primero la portada
  document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true });
}
// lo que no se ve no se anima
if ('IntersectionObserver' in window) {
  const away = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-away', !e.isIntersecting)), { rootMargin: '120px 0px' });
  $$('main > *, .footer').forEach((el) => away.observe(el));
}
// videos: se cargan y reproducen solo cuando están cerca de verse
const vids = $$('video.js-lazyvid');
const setPoster = (v) => { if (v.dataset.poster) { v.poster = v.dataset.poster; delete v.dataset.poster; } };
if ('IntersectionObserver' in window) {
  const pio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setPoster(e.target); pio.unobserve(e.target); } }), { rootMargin: '1200px 0px' });
  vids.forEach((v) => pio.observe(v));
} else vids.forEach(setPoster);
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) { v.src = v.dataset.src; } v.play().catch(() => {}); }
    else if (v.src) v.pause();
  }), { rootMargin: '300px 0px' });
  vids.forEach((v) => io.observe(v));
} else vids.forEach((v) => { v.src = v.dataset.src; v.play().catch(() => {}); });
})();
