/* Pasticceria Morabito · interazioni (vanilla JS, nessuna libreria) */
(() => {
  'use strict';

  /* ===== CONFIGURAZIONE: modifica qui i contatti ===== */
  const CONFIG = {
    whatsapp: '393396940004',          // numero WhatsApp con prefisso, senza + né spazi
    phone: '+393396940004',
    phoneLabel: '+39 339 694 0004',
    defaultMessage: 'Ciao! Vorrei qualche informazione.'
  };

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Contatti
  $$('.js-wa').forEach(a => {
    const msg = a.dataset.msg || CONFIG.defaultMessage;
    a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    a.target = '_blank';
    a.rel = 'noopener';
  });
  $$('.js-tel').forEach(a => { a.href = `tel:${CONFIG.phone}`; });
  $$('.js-phone').forEach(el => { el.textContent = CONFIG.phoneLabel; });
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  // Orari: giorno di oggi evidenziato + stato "aperti ora" (ora italiana)
  const hoursList = $('#hours');
  const openState = $('#openState');
  if (hoursList) {
    const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
    const slots = {};
    $$('li', hoursList).forEach(li => {
      slots[li.dataset.d] = (li.dataset.h || '').split(',').filter(Boolean).map(r => r.split('-').map(toMin));
    });
    let now;
    try {
      const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
        .formatToParts(new Date()).map(x => [x.type, x.value]));
      now = { d: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), m: +p.hour * 60 + +p.minute };
    } catch (e) { const d = new Date(); now = { d: d.getDay(), m: d.getHours() * 60 + d.getMinutes() }; }
    const fmt = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    const today = hoursList.querySelector(`li[data-d="${now.d}"]`);
    if (today) today.classList.add('is-today');

    if (openState) {
      const cur = (slots[now.d] || []).find(([a, b]) => now.m >= a && now.m < b);
      let text, cls;
      if (cur) { text = `Aperti ora · fino alle ${fmt(cur[1])}`; cls = 'is-open'; }
      else {
        const names = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
        let next = null;
        for (let k = 0; k < 8 && !next; k++) {
          const d = (now.d + k) % 7;
          const s = (slots[d] || []).find(([a]) => k > 0 || a > now.m);
          if (s) next = { k, d, a: s[0] };
        }
        text = next ? `Chiusi · riapriamo ${next.k === 0 ? 'alle' : next.k === 1 ? 'domani alle' : names[next.d] + ' alle'} ${fmt(next.a)}` : 'Chiusi';
        cls = 'is-closed';
      }
      openState.classList.add(cls);
      openState.querySelector('span').textContent = text;
    }
  }

  // Ingresso
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('is-loaded')));

  // Nav: solida dopo lo scroll + pillola che segue l'hover / la sezione attiva
  const nav = $('#nav');
  const pill = $('.nav__pill');
  const slider = $('.nav__slider');
  const links = $$('.nav__pill a');
  let activeLink = null;

  const moveSlider = (a) => {
    if (!a) { slider.style.opacity = 0; return; }
    slider.style.opacity = 1;
    slider.style.width = a.offsetWidth + 'px';
    slider.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  links.forEach(a => a.addEventListener('mouseenter', () => moveSlider(a)));
  pill.addEventListener('mouseleave', () => moveSlider(activeLink));

  const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const a = links.find(l => l.getAttribute('href') === '#' + e.target.id);
      links.forEach(l => l.classList.toggle('is-active', l === a));
      activeLink = a; moveSlider(a);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  // Menu mobile
  const burger = $('#burger');
  const drawer = $('#drawer');
  const toggleDrawer = (open) => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    if (open) { drawer.hidden = false; requestAnimationFrame(() => drawer.classList.add('is-open')); }
    else { drawer.classList.remove('is-open'); setTimeout(() => { if (!drawer.classList.contains('is-open')) drawer.hidden = true; }, 700); }
    document.body.style.overflow = open ? 'hidden' : '';
    nav.classList.toggle('on-dark', open);
    if (open) nav.classList.remove('is-solid'); else nav.classList.toggle('is-solid', window.scrollY > 40);
  };
  burger.addEventListener('click', () => toggleDrawer(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', drawer).forEach(a => a.addEventListener('click', () => toggleDrawer(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) toggleDrawer(false); });

  // Reveal allo scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const siblings = $$('.reveal', e.target.parentElement);
      e.target.style.transitionDelay = (Math.max(0, siblings.indexOf(e.target)) % 4) * 90 + 'ms';
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  // Contatori
  const counters = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, to = +el.dataset.to;
      counters.unobserve(el);
      if (reduce || to === 0) { el.textContent = to; return; }
      const from = to > 1000 ? to - 60 : 0;
      const t0 = performance.now(), dur = 1600;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(from + (to - from) * k);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: .6 });
  $$('.count').forEach(el => counters.observe(el));

  // Manifesto: le parole si accendono mentre scorri
  const mText = $('#manifestoText');
  let words = [];
  if (mText) {
    mText.innerHTML = mText.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
    words = $$('.w', mText);
    if (reduce) words.forEach(w => w.classList.add('on'));
  }

  // HERO: l'insegna. Zoom d'ingresso quando la foto è pronta
  const hero = $('.hero');
  const heroImg = $('.hero__img');
  const heroMedia = $('#heroMedia');
  const heroInner = $('.hero__inner');
  const stacked = window.matchMedia('(max-width: 900px), (max-aspect-ratio: 1/1)');
  if (hero && heroImg) {
    const ready = () => hero.classList.add('is-ready');
    if (heroImg.complete && heroImg.naturalWidth) ready();
    else { heroImg.addEventListener('load', ready, { once: true }); heroImg.addEventListener('error', ready, { once: true }); setTimeout(ready, 2500); }
  }

  // Parallasse col mouse (solo desktop)
  let mx = 0, my = 0;
  if (hero && !reduce && window.matchMedia('(hover: hover)').matches) {
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5;
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    });
  }

  // Zucchero a velo che scende sulla foto
  const sugar = $('#heroSugar');
  if (sugar && !reduce) {
    const ctx = sugar.getContext('2d');
    let W = 0, H = 0, parts = [], running = false, raf = 0;
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    const make = (initial) => ({
      x: Math.random() * W, y: initial ? Math.random() * H : -6,
      r: .5 + Math.random() * 1.5, vy: .18 + Math.random() * .45,
      ph: Math.random() * 6.28, sw: .2 + Math.random() * .5, a: .25 + Math.random() * .5
    });
    const size = () => {
      W = sugar.clientWidth; H = sugar.clientHeight;
      sugar.width = W * DPR; sugar.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const n = Math.min(90, Math.round(W * H / 15000));
      parts = Array.from({ length: n }, () => make(true));
    };
    const tick = (t) => {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.y += p.vy; p.x += Math.sin(t / 1400 + p.ph) * p.sw * .3;
        if (p.y > H + 6) Object.assign(p, make(false));
        ctx.globalAlpha = p.a; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    ctx.fillStyle = '#fffaf0';
    size(); window.addEventListener('resize', () => { size(); ctx.fillStyle = '#fffaf0'; });
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(tick); }
      else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
    }).observe(sugar);
  }

  // Foto in 4K a tutto schermo: subito la versione già scaricata, poi il 4K quando arriva
  const lb = $('#lightbox');
  if (lb && typeof lb.showModal === 'function') {
    const stage = $('#lightboxStage');
    const lbImg = lb.querySelector('.lightbox__img');
    const badge = lb.querySelector('.lightbox__badge');
    const cap = lb.querySelector('.lightbox__cap');
    let opener = null;
    const openPhoto = img => {
      opener = img;
      lb.classList.remove('is-hd', 'is-zoom');
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      cap.textContent = img.alt;
      badge.textContent = 'Carico il 4K…';
      lb.showModal();
      const hd = new Image();
      hd.onload = () => {
        if (!lb.open || opener !== img) return;
        lbImg.src = hd.src;
        lb.classList.add('is-hd');
        badge.textContent = '4K · tocca per ingrandire';
      };
      hd.src = img.dataset.full;
    };
    document.querySelectorAll('img[data-full]').forEach(img => {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Apri la foto in 4K: ' + img.alt);
      img.addEventListener('click', () => openPhoto(img));
      img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPhoto(img); } });
    });
    // tocco sulla foto: zoom al 100% sul punto toccato; tocco fuori: chiude
    lbImg.addEventListener('click', e => {
      e.stopPropagation();
      const r = lbImg.getBoundingClientRect();
      const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      const zoom = !lb.classList.contains('is-zoom');
      lb.classList.toggle('is-zoom', zoom);
      if (lb.classList.contains('is-hd')) badge.textContent = zoom ? '4K · tocca per tornare' : '4K · tocca per ingrandire';
      if (zoom) {
        stage.scrollLeft = fx * lbImg.offsetWidth - stage.clientWidth / 2;
        stage.scrollTop = fy * lbImg.offsetHeight - stage.clientHeight / 2;
      }
    });
    lb.addEventListener('click', e => { if (e.target !== lbImg) lb.close(); });
    lb.addEventListener('close', () => {
      lb.classList.remove('is-zoom');
      if (opener) opener.focus({ preventScroll: true });
      opener = null;
    });
  }

  // Loop di scroll (parallax, frame, manifesto, nav)
  const labFrame = $('#labFrame');
  const wa = $('.wa-float');
  let ticking = false;

  const onScroll = () => {
    ticking = false;
    const sy = window.scrollY, vh = window.innerHeight;
    nav.classList.toggle('is-solid', sy > 40 && !drawer.classList.contains('is-open'));
    wa.classList.toggle('is-in', sy > vh * .6);

    if (reduce) return;
    if (heroMedia && sy < vh * 1.2) {
      if (stacked.matches) { heroMedia.style.transform = ''; heroInner.style.transform = ''; heroInner.style.opacity = ''; }
      else {
        heroMedia.style.transform = `translate3d(${mx * -18}px, ${sy * .22 + my * -12}px, 0)`;
        heroInner.style.transform = `translate3d(0, ${sy * -.12}px, 0)`;
        heroInner.style.opacity = String(Math.max(0, 1 - sy / (vh * .7)));
      }
    }

    if (labFrame) {
      const r = labFrame.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * .9)));
      labFrame.style.transform = `scale(${.9 + .1 * p})`;
    }

    if (words.length) {
      const r = mText.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    }
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', () => { moveSlider(activeLink); onScroll(); });
  onScroll();
})();
