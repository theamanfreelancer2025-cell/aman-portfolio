(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // Active section, progress bar, back-to-top
  const links = $$('#nav a'), sections = links.map(a => $(a.getAttribute('href')));
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    let current = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) current = i; });
    if (scrollY >= max - 4) current = sections.length - 1;
    links.forEach((a, i) => i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    const cn = $('#casenav');
    cn.classList.toggle('stuck', cn.getBoundingClientRect().top <= parseFloat(getComputedStyle(cn).top) + 1);
    document.documentElement.style.setProperty('--p', max > 0 ? scrollY / max : 0);
    $('#up').classList.toggle('show', scrollY > 600);
    $('.top').classList.toggle('scrolled', scrollY > 12);

    // Stacked overlapping section depth on desktop
    if (!calm && innerWidth >= 900) {
      sections.forEach((sec, idx) => {
        const next = sections[idx + 1];
        if (!next) {
          sec.style.transform = '';
          sec.style.opacity = '';
          return;
        }
        const nextTop = next.getBoundingClientRect().top;
        if (nextTop < innerHeight && nextTop > 0) {
          const progress = 1 - nextTop / innerHeight;
          const scale = 1 - progress * 0.04;
          const opacity = 1 - progress * 0.35;
          sec.style.transform = `scale(${scale.toFixed(4)})`;
          sec.style.opacity = opacity.toFixed(3);
        } else if (nextTop <= 0) {
          sec.style.transform = 'scale(0.96)';
          sec.style.opacity = '0.65';
        } else {
          sec.style.transform = 'scale(1)';
          sec.style.opacity = '1';
        }
      });
    } else {
      sections.forEach(sec => {
        sec.style.transform = '';
        sec.style.opacity = '';
      });
    }

    // Sticky stacked experience cards subtle scale-down as next card overlaps
    if (!calm) {
      const xpCards = $$('.xp-list .xp-entry');
      xpCards.forEach((card, idx) => {
        const next = xpCards[idx + 1];
        if (!next) return;
        const nextTop = next.getBoundingClientRect().top;
        const cardTop = parseFloat(getComputedStyle(card).top) || 76;
        const overlap = Math.max(0, Math.min(1, (innerHeight * 0.92 - nextTop) / (innerHeight * 0.22)));
        const scale = 1 - overlap * 0.04;
        card.style.transform = nextTop < innerHeight ? `scale(${scale.toFixed(3)})` : 'scale(1)';
        card.style.opacity = nextTop < innerHeight ? (1 - overlap).toFixed(3) : '1';
      });
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
  document.fonts && document.fonts.ready.then(onScroll);

  // Mobile menu
  const menu = $('#menu'), nav = $('#nav');
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Reveal on first sight (content is visible even if this never runs)
  if ('IntersectionObserver' in window && !calm) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    $$('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) io.observe(el);
      else el.classList.add('in');
    });
  }

  // Case-study tabs
  const tabs = $$('#casenav [role="tab"]'), strip = $('.tabs'), slide = $('#slide');
  const place = () => {
    const t = tabs.find(t => t.getAttribute('aria-selected') === 'true');
    slide.style.width = `${t.offsetWidth}px`;
    slide.style.transform = `translateX(${t.offsetLeft}px)`;
  };
  const select = (tab, byUser) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    place();
    if (!byUser) return;
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
    // If the bar is stuck, bring the top of the new panel into view
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    if (panel.getBoundingClientRect().top < $('#casenav').getBoundingClientRect().bottom) panel.scrollIntoView({ block: 'start' });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t, true));
    t.addEventListener('keydown', e => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      select(next, true); next.focus({ preventScroll: true });
    });
  });
  select(tabs[0]);
  addEventListener('resize', place);
  document.fonts && document.fonts.ready.then(place);

  // Skills category filter tabs
  const skillTabs = $$('.skill-tab');
  const skillCards = $$('#skills-grid .bento-card');
  if (skillTabs.length && skillCards.length) {
    const filterSkills = tab => {
      const cat = tab.dataset.filter;
      skillTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active);
      });
      skillCards.forEach(card => {
        card.hidden = cat !== 'all' && card.dataset.category !== cat;
      });
    };
    skillTabs.forEach(tab => tab.addEventListener('click', () => filterSkills(tab)));
  }

  // Gallery prev/next buttons
  const gal = $('.gallery');
  if (gal) {
    $('.gal-prev').addEventListener('click', () => gal.scrollBy({ left: -gal.clientWidth, behavior: calm ? 'auto' : 'smooth' }));
    $('.gal-next').addEventListener('click', () => gal.scrollBy({ left: gal.clientWidth, behavior: calm ? 'auto' : 'smooth' }));
  }

  $('#copy').addEventListener('click', () => {
    const el = $('#email');
    const fallback = () => { getSelection().selectAllChildren(el); toast('Email selected. Press copy.'); };
    navigator.clipboard ? navigator.clipboard.writeText(el.textContent).then(() => toast('Email copied'), fallback) : fallback();
  });

  // Lightweight 3D Emerald Wireframe Mesh Background
  const cv = $('#mesh-bg');
  if (cv) {
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    const cols = 28, rows = 18;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener('resize', resize);

    let last = 0;
    const drawMesh = (ms = 0) => {
      if (!calm) requestAnimationFrame(drawMesh);
      if (!calm && ms - last < 33) return;
      last = ms;

      const t = ms * 0.00055;
      ctx.clearRect(0, 0, w, h);

      const fov = Math.min(w, h) * 0.9;
      const camY = -120;
      const camZ = 340;
      const gridW = w * 1.65;
      const gridD = 920;

      const pts = [];
      for (let r = 0; r <= rows; r++) {
        const rowPts = [];
        const vz = (r / rows) * gridD;
        for (let c = 0; c <= cols; c++) {
          const vx = (c / cols - 0.5) * gridW;
          const wave =
            Math.sin(c * 0.35 + t) * 26 +
            Math.cos(r * 0.42 - t * 0.85) * 22 +
            Math.sin((c + r) * 0.22 + t * 0.6) * 14;
          const vy = 110 + wave;

          const dz = vz + camZ;
          const scale = fov / Math.max(dz, 1);
          const sx = w * 0.5 + vx * scale;
          const sy = h * 0.54 + (vy - camY) * scale;
          rowPts.push({ x: sx, y: sy, depth: r / rows });
        }
        pts.push(rowPts);
      }

      ctx.lineWidth = 1;
      for (let r = 0; r <= rows; r++) {
        const depthFade = Math.sin((r / rows) * Math.PI);
        const alpha = 0.06 + depthFade * 0.16;
        ctx.strokeStyle = `rgba(16, 185, 129, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const p = pts[r][c];
          if (c === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      for (let c = 0; c <= cols; c++) {
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.11)';
        ctx.beginPath();
        for (let r = 0; r <= rows; r++) {
          const p = pts[r][c];
          if (r === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
    };
    drawMesh();
  }
})();
