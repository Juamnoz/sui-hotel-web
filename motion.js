/* SUI · capa de movimiento (GSAP + ScrollTrigger + Lenis)
   Todo es opcional: si falta una librería o el visitante pidió
   "reducir movimiento", la página queda estática y completa. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!window.gsap || !window.ScrollTrigger || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- scroll con peso (solo con mouse) ----------
     Con el dedo manda el scroll nativo: Lenis escucha cada toque y obliga al celular a esperar al código. */
  const touch = matchMedia('(hover: none), (pointer: coarse)').matches;
  if (window.Lenis && !touch) {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, anchors: { offset: -70 } });
    window.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- un día en Sui: el fondo cambia por sección ---------- */
  const day = $('#daylight'), sun = $('#sun');
  $$('[data-bg]').forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec, start: 'top 55%', end: 'bottom 55%',
      onToggle: (st) => st.isActive && gsap.to(day, { backgroundColor: sec.dataset.bg, duration: 1.2, ease: 'power2.out', overwrite: 'auto' }),
    });
  });
  // el sol recorre la página en arco, como la luz de un día
  gsap.set(sun, { xPercent: -50, yPercent: -50 });
  const sunX = gsap.quickTo(sun, 'x', { duration: 0.6, ease: 'power1.out' }), sunY = gsap.quickTo(sun, 'y', { duration: 0.6, ease: 'power1.out' });
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (st) => {
      const p = st.progress;
      sunX(innerWidth * (0.05 + 0.9 * p));
      sunY(innerHeight * (0.85 - Math.sin(p * Math.PI) * 0.75));
    },
  });
  ['#galerie', '.manifesto', '.footer'].forEach((s) => {
    const el = $(s); if (!el) return;
    ScrollTrigger.create({ trigger: el, start: 'top 60%', end: 'bottom 40%',
      onToggle: (st) => gsap.to(sun, { opacity: st.isActive ? 0.25 : 1, duration: 0.8 }) });
  });

  /* ---------- títulos palabra por palabra ---------- */
  function splitWords(el) {
    if (el.dataset.split) return; el.dataset.split = '1';
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.className = 'wi'; i.textContent = part;
            w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
  }
  function words() {
    $$('main h2, .manifesto__big, .makers h3, .footer__cta h2').forEach((h) => {
      if (h.closest('.hero') || h.dataset.split) return;
      h.classList.remove('reveal'); h.classList.add('is-in');
      splitWords(h);
      gsap.fromTo($$('.wi', h), { yPercent: 110, rotate: 4, opacity: 0, ...(touch ? {} : { filter: 'blur(8px)' }) }, {
        yPercent: 0, rotate: 0, opacity: 1, ...(touch ? {} : { filter: 'blur(0px)' }), duration: 1.1, ease: 'power4.out', stagger: 0.06, clearProps: 'all',
        scrollTrigger: { trigger: h, start: 'top 86%', once: true },
      });
    });
  }

  /* ---------- fotos que se descubren como cortina ---------- */
  function curtains() {
    $$('main figure:not(.hcard):not([data-curtain])').forEach((f) => {
      if (f.closest('.ecard, .scard, .hero, .rcard, .claim')) return;
      f.dataset.curtain = '1';
      // celular: misma entrada, solo con transform y opacidad (recortar la foto en cada cuadro tiraba el scroll)
      if (touch) {
        gsap.fromTo(f, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: f, start: 'top 92%', once: true } });
        return;
      }
      const img = $('img, video', f);
      const tl = gsap.timeline({ scrollTrigger: { trigger: f, start: 'top 88%', toggleActions: 'play none none none' } });
      tl.fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath' });
      if (img) tl.fromTo(img, { scale: 1.35 }, { scale: 1, duration: 1.8, ease: 'expo.out', clearProps: 'transform' }, 0.15);
    });
  }

  /* ---------- PORTADA: foto + nombre + motor ---------- */
  const hero = $('.hero'), stage = $('.hero__stage'), frame = $('#heroFrame');
  const slides = $('.hero__frame .hero__slides'), brand = $('.hero__brand'), bottom = $('.hero__bottom');
  const form = $('#reservar'), formHome = form.parentElement, formNext = $('#openBooker');
  const mobile = matchMedia('(max-width: 720px)').matches;

  if (mobile) {
    // celular: sin pin (evita el vacío); la foto se aleja y redondea mientras sale.
    // Solo transform: recortar con clip-path repintaba la foto entera en cada cuadro.
    gsap.set(frame, { transformOrigin: '50% 100%' });
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: hero, start: 'top top', end: 'bottom top', scrub: true,
        onUpdate: (st) => {
          frame.classList.toggle('is-round', st.progress > 0.01);
          const t = st.progress > 0.88 ? 'light' : 'dark';
          if (hero.dataset.theme !== t) { hero.dataset.theme = t; window.suiHeaderUpdate?.(); }
        },
      },
    })
      .fromTo(brand, { y: 0, opacity: 1 }, { y: -80, opacity: 0, duration: 0.5 }, 0)
      .fromTo(bottom, { y: 0, opacity: 1 }, { y: 40, opacity: 0, duration: 0.3 }, 0)
      .fromTo(frame, { scale: 1 }, { scale: 0.94, duration: 0.6 }, 0)
      .fromTo(slides, { yPercent: 0 }, { yPercent: 4, duration: 1 }, 0);
  } else
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: hero, start: 'top top', end: '+=90%', pin: stage, scrub: 1, anticipatePin: 1, refreshPriority: 10,
      onUpdate: (st) => {
        const t = st.progress > 0.45 ? 'light' : 'dark';
        if (hero.dataset.theme !== t) { hero.dataset.theme = t; window.suiHeaderUpdate?.(); }
      },
    },
  })
    .fromTo(brand, { y: 0, opacity: 1 }, { y: -120, opacity: 0, duration: 0.45 }, 0)
    .fromTo(bottom, { y: 0, opacity: 1 }, { y: 60, opacity: 0, duration: 0.35 }, 0)
    .fromTo(frame, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: mobile ? 'inset(5% 4% 5% 4% round 22px)' : 'inset(12% 9% 12% 9% round 28px)', duration: 1, ease: 'power2.inOut' }, 0)
    .fromTo(slides, { scale: 1 }, { scale: 1.12, duration: 1 }, 0);

  // el motor se queda a mano: se ancla arriba al salir de la portada
  if (!mobile) {
    ScrollTrigger.create({
      trigger: hero, start: () => 'top+=' + innerHeight * 0.55 + ' top',
      onEnter: () => { document.body.appendChild(form); form.classList.add('is-dock'); },
      onLeaveBack: () => { form.classList.remove('is-dock'); formHome.insertBefore(form, formNext); },
    });
  }

  // la foto respira con el mouse
  if (fine) {
    const sx = gsap.quickTo(slides, 'x', { duration: 1.6, ease: 'power3' }), sy = gsap.quickTo(slides, 'y', { duration: 1.6, ease: 'power3' });
    const bx = gsap.quickTo('.hero__name', 'x', { duration: 1.4, ease: 'power3' }), by = gsap.quickTo('.hero__name', 'y', { duration: 1.4, ease: 'power3' });
    stage.addEventListener('mousemove', (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      sx(nx * -26); sy(ny * -18); bx(nx * 14); by(ny * 10);
    });
  }

  /* ---------- LA FRASE: piezas de la casa en capas ---------- */
  const claim = $('.claim');
  const cardEls = $$('.hcard').filter((c) => getComputedStyle(c).display !== 'none'), faces = cardEls.map((c) => $('.hcard__f', c));
  gsap.fromTo(faces, { opacity: 0, scale: 0.4, y: 160, rotation: (i) => (i % 2 ? 18 : -18) }, {
    opacity: 1, scale: 1, y: 0, rotation: 0, duration: touch ? 0.9 : 1.6, ease: touch ? 'back.out(1.4)' : 'elastic.out(1, 0.75)', stagger: { each: 0.07, from: 'center' }, clearProps: touch ? 'all' : '',
    scrollTrigger: { trigger: claim, start: 'top 65%', once: true },
  });
  if (!touch) cardEls.forEach((c) => {
    const d = +c.dataset.depth || 1;
    gsap.fromTo($('.hcard__m', c), { y: (mobile ? 40 : 120) * d }, { y: (mobile ? -40 : -120) * d, ease: 'none', scrollTrigger: { trigger: claim, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  if (fine) {
    const movers = cardEls.map((c) => ({ d: +c.dataset.depth || 1, x: gsap.quickTo($('.hcard__p', c), 'x', { duration: 1.2, ease: 'power3' }), y: gsap.quickTo($('.hcard__p', c), 'y', { duration: 1.2, ease: 'power3' }) }));
    claim.addEventListener('mousemove', (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      movers.forEach((m) => { m.x(nx * -46 * m.d); m.y(ny * -36 * m.d); });
    });
  }

  /* ---------- MANIFIESTO: video + frases que entran una a una ---------- */
  (() => {
    const man = $('.manifesto'); if (!man) return;
    man.classList.add('is-live');
    gsap.fromTo($$('.manifesto__lines li', man), { x: 0, y: 26, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.14, scrollTrigger: { trigger: man, start: 'top 45%', once: true } });
    if (!touch) gsap.fromTo($('.man__video', man), { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: man, start: 'top bottom', end: 'bottom top', scrub: true } });
  })();

  /* ---------- SUITES: arco que gira con el scroll ---------- */
  const suites = $('#suites'), grid = $('#suitesGrid'), bar = $('#suitesBar');
  let arcST = null;
  function arc() {
    arcST?.kill(); arcST = null;
    if (innerWidth < 900) { window.suiSuiteGo = null; suites.classList.remove('is-arc'); gsap.set(grid, { clearProps: 'x' }); $$('.scard', grid).forEach((c) => gsap.set(c, { clearProps: 'all' })); return; }
    suites.classList.add('is-arc');
    const scs = $$('.scard', grid);
    const ghost = $('#suitesGhost'), num = $('#suitesN');
    let act = -1;
    const bend = () => {
      const mid = innerWidth / 2; let best = 0, bd = 9;
      scs.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = gsap.utils.clamp(-1.6, 1.6, (r.left + r.width / 2 - mid) / mid);
        if (Math.abs(d) < bd) { bd = Math.abs(d); best = i; }
        gsap.set(c, { rotation: d * 7, rotationY: d * -12, y: d * d * 70, scale: 1.05 - Math.abs(d) * 0.14, transformOrigin: '50% 120%' });
      });
      if (best !== act) {
        act = best; scs.forEach((c, i) => c.classList.toggle('is-center', i === best));
        num.textContent = String(best + 1).padStart(2, '0');
        const nm = scs[best]?.dataset.name || '';
        gsap.timeline().to(ghost, { yPercent: -18, opacity: 0, duration: 0.22, ease: 'power2.in', onComplete: () => { ghost.textContent = nm; } })
          .fromTo(ghost, { yPercent: 18, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
      }
    };
    const dist = () => grid.scrollWidth - innerWidth;
    const tw = gsap.to(grid, { x: () => -dist(), ease: 'none', onUpdate: bend });
    arcST = ScrollTrigger.create({
      animation: tw, trigger: suites, pin: $('.suites__stage'), start: 'top top', end: () => '+=' + dist(), scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 5,
      onUpdate: (st) => gsap.set(bar, { scaleX: st.progress }),
      onToggle: (st) => document.body.classList.toggle('dock-hide', st.isActive),
      onRefresh: bend,
    });
    bend();
    window.suiSuiteGo = (i) => {
      const c = scs[i]; if (!c || !arcST) return false;
      const padL = parseFloat(getComputedStyle(grid).paddingLeft);
      const target = arcST.start + Math.max(0, Math.min(dist(), c.offsetLeft - padL));
      window.lenis ? window.lenis.scrollTo(target, { duration: 1.4 }) : scrollTo({ top: target, behavior: 'smooth' });
      return true;
    };
  }

  /* ---------- EVENTOS: tarjetas que se apilan ---------- */
  function stack() {
    const ec = $$('.ecard');
    ec.forEach((c, i) => {
      c.style.setProperty('--i', i);
      const img = $('img', c), body = $('.ecard__body', c);
      gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 20%', scrub: true } });
      gsap.fromTo(body.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: c, start: 'top 60%', once: true } });
      const next = ec[i + 1]; if (!next) return;
      gsap.to(c, { scale: innerWidth < 720 ? 0.95 : 0.92, '--dim': innerWidth < 720 ? 0.4 : 0.7, ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true } });
    });
  }

  /* ---------- GALERIE: la foto sigue al cursor ---------- */
  function makers() {
    const list = $('.makers__list'), fl = $('#makersFloat'); if (!list || !fl || !fine) return;
    const img = $('img', fl);
    const qx = gsap.quickTo(fl, 'x', { duration: 0.7, ease: 'power3' }), qy = gsap.quickTo(fl, 'y', { duration: 0.7, ease: 'power3' });
    const qr = gsap.quickTo(fl, 'rotation', { duration: 0.9, ease: 'power3' });
    let lx = 0;
    list.addEventListener('mousemove', (e) => { qx(e.clientX + 30); qy(e.clientY - 160); qr(gsap.utils.clamp(-12, 12, (e.clientX - lx) * 0.6)); lx = e.clientX; });
    $$('.maker', list).forEach((m) => m.addEventListener('mouseenter', () => {
      if (!img.src.endsWith(m.dataset.img)) img.src = m.dataset.img;
      gsap.to(fl, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.6)' });
    }));
    const hide = () => gsap.to(fl, { opacity: 0, scale: 0.6, duration: 0.3, overwrite: 'auto' });
    list.addEventListener('mouseleave', hide);
    addEventListener('scroll', hide, { passive: true });
    list.addEventListener('mousemove', (e) => { const m = e.target.closest('.maker'); if (m && +gsap.getProperty(fl, 'opacity') < 0.5) m.dispatchEvent(new Event('mouseenter')); });
  }

  /* ---------- profundidad suave en fotos de fondo ---------- */
  function mnRow() {
    const row = $('#mnDishes'); if (!row || innerWidth <= 900 || row.dataset.mv) return;
    row.dataset.mv = 1;
    const dist = () => Math.max(0, row.scrollWidth - innerWidth + 120);
    gsap.fromTo(row, { x: () => innerWidth * 0.04 }, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.mn__band', start: () => $('.mn__band').offsetHeight > innerHeight - 90 ? 'top top+=80' : 'center 54%', end: () => '+=' + (dist() + innerWidth * 0.04), pin: true, anticipatePin: 1, scrub: 0.6, invalidateOnRefresh: true } });
    gsap.fromTo('.mn__mq', { xPercent: 0 }, { xPercent: -25, ease: 'none', scrollTrigger: { trigger: '.mn__band', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  function galerie() {
    const gh = $('.galerie__hero'); if (!gh) return;
    const cards = $$('.gcard', gh);
    // celular: entran una vez y luego bajan con la página. Moverlas por código con el scroll llega un cuadro tarde y tiembla
    if (touch) {
      gsap.fromTo(cards, { y: 56, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity', scrollTrigger: { trigger: gh, start: 'top 80%', once: true } });
      return;
    }
    gsap.fromTo(cards, { y: 120, opacity: 0, rotate: (i) => [-8, 6, -4][i] }, { y: 0, opacity: 1, rotate: 0, duration: 1.4, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: gh, start: 'top 70%', once: true } });
    cards.forEach((c) => {
      const d = +c.dataset.depth;
      gsap.fromTo($('.gcard__m', c), { y: 90 * d }, { y: -90 * d, ease: 'none', scrollTrigger: { trigger: gh, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    if (fine) {
      const qs = cards.map((c) => [gsap.quickTo($('.gcard__p', c), 'x', { duration: 0.9, ease: 'power3' }), gsap.quickTo($('.gcard__p', c), 'y', { duration: 0.9, ease: 'power3' }), +c.dataset.depth]);
      gh.addEventListener('mousemove', (e) => { const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5; qs.forEach(([x, y, d]) => { x(nx * -34 * d); y(ny * -24 * d); }); });
      gh.addEventListener('mouseleave', () => qs.forEach(([x, y]) => { x(0); y(0); }));
    }
  }

  function drift() {
    const mos = $('.featured__mosaic');
    if (mos && innerWidth > 900) {
      const figs = $$('figure', mos);
      figs.forEach((f) => {
        const d = +f.dataset.depth;
        gsap.fromTo($('.fm__m', f), { y: 80 * d }, { y: -80 * d, ease: 'none', scrollTrigger: { trigger: mos, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      if (fine) {
        const zone = $('.featured');
        const qs = figs.map((f) => [gsap.quickTo($('.fm__p', f), 'x', { duration: 0.9, ease: 'power3' }), gsap.quickTo($('.fm__p', f), 'y', { duration: 0.9, ease: 'power3' }), +f.dataset.depth]);
        zone.addEventListener('mousemove', (e) => { const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5; qs.forEach(([x, y, d]) => { x(nx * -30 * d); y(ny * -22 * d); }); });
        zone.addEventListener('mouseleave', () => qs.forEach(([x, y]) => { x(0); y(0); }));
      }
    }
    $$('.mn__strip, .layers figure').forEach((el, i) => {
      gsap.fromTo(el, { y: 40 + (i % 3) * 25 }, { y: -(40 + (i % 3) * 25), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  function hood() {
    const zi = document.getElementById('zoomin');
    if (zi && innerWidth > 900) {
      gsap.fromTo($$('.lv', zi), { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: zi, start: 'top 80%', once: true } });
      let touched = false;
      zi.addEventListener('mouseenter', () => { touched = true; }, { once: true });
      ScrollTrigger.create({ trigger: zi, start: 'top 70%', end: 'bottom 20%', onUpdate: (st) => { if (!touched && window.suiZoom) window.suiZoom(Math.min(2, Math.floor(st.progress * 3))); } });
    }
    const rd = document.getElementById('radar'); if (!rd) return;
    gsap.fromTo($$('.radar__ring', rd), { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: rd, start: 'top 75%', once: true } });
    gsap.fromTo('#radarDots', { scale: 0.6, opacity: 0, rotate: -25 }, { scale: 1, opacity: 1, rotate: 0, duration: 1.6, ease: 'expo.out', delay: 0.3, scrollTrigger: { trigger: rd, start: 'top 75%', once: true } });
  }

  /* ---------- cursor con etiqueta + botones magnéticos ---------- */
  function cursor() {
    if (!fine) return;
    const cur = $('#cursor'), lab = $('#cursorLabel');
    const cx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' }), cy = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
    addEventListener('mousemove', (e) => { cx(e.clientX); cy(e.clientY); cur.classList.add('is-on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.remove('is-on'));
    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('[data-cursor]');
      if (t && !t.closest('.scard--soon')) { lab.textContent = t.dataset.cursor; cur.classList.add('is-label'); }
      else cur.classList.remove('is-label');
      cur.style.opacity = e.target.closest('a, button, input, select, textarea, label') && !t ? '0' : '';
    });
    $$('.btn').forEach((b) => {
      const qx = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'elastic.out(1,.4)' }), qy = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'elastic.out(1,.4)' });
      b.addEventListener('mousemove', (e) => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.28); qy((e.clientY - r.top - r.height / 2) * 0.35); });
      b.addEventListener('mouseleave', () => { qx(0); qy(0); });
    });
  }

  /* ---------- arranque ---------- */
  words(); curtains(); stack(); makers(); galerie(); mnRow(); hood(); drift(); cursor(); arc();
  const reflow = () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); };
  reflow();
  document.addEventListener('sui:rendered', () => { words(); curtains(); arc(); reflow(); });
  let rw = innerWidth;
  addEventListener('resize', () => { if (Math.abs(innerWidth - rw) > 80) { rw = innerWidth; arc(); reflow(); } });
  addEventListener('load', reflow);
  // fotos diferidas: si al cargar cambian la altura de la página, se recalculan los pines (sin saltos)
  let lastH = document.documentElement.scrollHeight, rt;
  document.addEventListener('load', (e) => {
    if (e.target.tagName !== 'IMG') return;
    clearTimeout(rt);
    rt = setTimeout(() => { const h = document.documentElement.scrollHeight; if (Math.abs(h - lastH) > 2) { lastH = h; ScrollTrigger.refresh(true); } }, 250); // true: si está deslizando, espera a que termine
  }, true);
})();
