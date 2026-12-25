/* ============================================================
   OTS PhotoBooths — Shared Multi-Page Engine
   Handles:
   - Unified Navbar (Home, Studio, Layouts, Rate Cards, Booking)
   - Intro Animation Style Dropdown (Lens Iris | Velvet Curtain | Darkroom)
   - Unified Dark Velvet Footer
   - Floating Photography Mini-Objects + Filmstrip Progress Bar
   - Rich On-Scroll Effects (masked headlines, film drift, dials,
     sticky "Watch It Develop" photostrip scrubber, arch reveals)
   - Toast & Copy-to-Clipboard utilities
   ============================================================ */

(function () {
  const PAGE = document.body.dataset.page || 'home';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast ---------- */
  let toastEl = document.getElementById('toastMsg');
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = 'toastMsg';
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    document.body.appendChild(toastEl);
  }
  let toastT = null;
  window.otsToast = function (msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-show'), 2700);
  };

  /* ---------- Inject Paper Grain & Film Progress Bar ---------- */
  const chromeTop = `
    <div class="paper-grain" aria-hidden="true"></div>
    <div class="film-progress-track" aria-hidden="true"><div class="film-progress-fill" id="filmProgressFill"></div></div>
    <div class="ambient-objects" aria-hidden="true">
      <svg class="ambient-item a-1" data-parallax="0.06" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2"><circle cx="30" cy="30" r="24"/><circle cx="30" cy="30" r="18" stroke-dasharray="3 4"/><polygon points="30,17 41,23.5 41,36.5 30,43 19,36.5 19,23.5"/></svg>
      <svg class="ambient-item gold a-2" data-parallax="-0.08" viewBox="0 0 28 28" fill="currentColor"><path d="M14 0L17.2 10.8L28 14L17.2 17.2L14 28L10.8 17.2L0 14L10.8 10.8L14 0Z"/></svg>
      <svg class="ambient-item a-3" data-parallax="0.09" viewBox="0 0 40 58" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="34" height="52" rx="4"/><rect x="12" y="10" width="16" height="11" rx="1"/><rect x="12" y="25" width="16" height="11" rx="1"/><rect x="12" y="40" width="16" height="10" rx="1"/></svg>
      <svg class="ambient-item gold a-4" data-parallax="-0.06" viewBox="0 0 54 64" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="48" height="58" rx="3"/><rect x="9" y="9" width="36" height="36" rx="1.5"/><line x1="16" y1="53" x2="38" y2="53" stroke-linecap="round"/></svg>
      <svg class="ambient-item gold a-5" data-parallax="-0.05" viewBox="0 0 28 28" fill="currentColor"><path d="M14 0L16.8 11.2L28 14L16.8 16.8L14 28L11.2 16.8L0 14L11.2 11.2L14 0Z"/></svg>
      <svg class="ambient-item a-6" data-parallax="0.05" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2"><circle cx="30" cy="30" r="22" stroke-dasharray="2 5"/><circle cx="30" cy="30" r="14"/><circle cx="30" cy="30" r="5"/></svg>
    </div>
  `;
  document.body.insertAdjacentHTML('afterbegin', chromeTop);

  /* ---------- Intro Overlay (3 Selectable Animations) ---------- */
  const introHTML = `
    <div class="intro-overlay is-hidden" id="introOverlay" role="dialog" aria-label="OTS PhotoBooths opening animation">
      <div class="curtain-panel curtain-left" aria-hidden="true"></div>
      <div class="curtain-panel curtain-right" aria-hidden="true"></div>
      <div class="curtain-spotlight" aria-hidden="true"></div>
      <div class="intro-flash" aria-hidden="true"></div>

      <!-- Option 1: Camera Lens Iris & Flash -->
      <div class="intro-scene intro-scene-lens">
        <div class="intro-lens-wrap">
          <svg class="intro-lens-svg" viewBox="0 0 240 240" aria-hidden="true">
            <defs>
              <linearGradient id="otsBrassG" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f2dc96"/><stop offset="40%" stop-color="#c39842"/><stop offset="100%" stop-color="#91681f"/>
              </linearGradient>
              <radialGradient id="otsGlassG" cx="38%" cy="32%" r="65%">
                <stop offset="0%" stop-color="#294872"/><stop offset="50%" stop-color="#0d1324"/><stop offset="100%" stop-color="#04050a"/>
              </radialGradient>
              <clipPath id="otsLensClip"><circle cx="120" cy="120" r="66"/></clipPath>
            </defs>
            <g class="lens-wheel-outer">
              <circle cx="120" cy="120" r="102" fill="url(#otsBrassG)" stroke="#5b3f10" stroke-width="2"/>
              <circle cx="120" cy="120" r="100" fill="none" stroke="#3f2b0b" stroke-width="11" stroke-dasharray="4 7" opacity="0.52"/>
              <circle cx="120" cy="120" r="88" fill="#1b1205"/><circle cx="120" cy="120" r="82" fill="url(#otsBrassG)"/>
            </g>
            <g class="lens-wheel-ticks">
              <circle cx="120" cy="120" r="76" fill="none" stroke="#2c1d07" stroke-width="2.5" stroke-dasharray="2 10"/>
              <circle cx="120" cy="120" r="72" fill="#070a12"/>
            </g>
            <circle cx="120" cy="120" r="66" fill="url(#otsGlassG)"/>
            <g clip-path="url(#otsLensClip)">
              <g class="iris-blades-group">
                <polygon points="120,64 168,92 168,148 120,176 72,148 72,92" fill="#020307" stroke="#85a6dc" stroke-width="2"/>
                <polygon points="120,82 153,101 153,139 120,158 87,139 87,101" fill="none" stroke="#a77bd4" stroke-width="1.5" opacity="0.65"/>
                <circle cx="120" cy="120" r="24" fill="#010103"/>
              </g>
              <ellipse cx="94" cy="86" rx="18" ry="8" transform="rotate(-32 94 86)" fill="#fff" opacity="0.46"/>
            </g>
          </svg>
          <div class="intro-countdown" id="introCountdown"></div>
        </div>
        <div class="intro-logo-reveal">
          <div class="intro-medallion"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" /></div>
        </div>
      </div>

      <!-- Option 2: Velvet Curtain & Spotlight -->
      <div class="intro-scene intro-scene-curtain">
        <div class="intro-medallion"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" /></div>
        <p style="font-family:var(--font-italic);font-style:italic;font-size:1.3rem;color:var(--gold);margin-top:0.9rem;">Step behind the velvet arch…</p>
      </div>

      <!-- Option 3: Darkroom Print Develop -->
      <div class="intro-scene intro-scene-develop">
        <div class="develop-card">
          <div class="develop-photo-box"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" /></div>
          <div class="develop-caption">Developing…</div>
        </div>
        <div class="develop-bar"><div class="develop-bar-fill"></div></div>
      </div>

      <div class="intro-status" id="introStatus">Focusing Lens…</div>
      <button type="button" class="intro-skip" id="introSkipBtn">Skip Intro →</button>
    </div>
  `;
  document.body.insertAdjacentHTML('afterbegin', introHTML);

  /* ---------- Inject Unified Navbar ---------- */
  const navItems = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'studio', label: 'Demo / Studio', href: 'studio.html' },
    { id: 'layouts', label: 'Layouts', href: 'layouts.html' },
    { id: 'rates', label: 'Rate Cards', href: 'rates.html' },
    { id: 'booking', label: 'Booking', href: 'booking.html' },
  ];

  const headerSlot = document.getElementById('siteHeaderSlot');
  if (headerSlot) {
    headerSlot.innerHTML = `
      <header class="site-header" id="siteHeader">
        <div class="container nav-inner">
          <a href="index.html" class="nav-brand" aria-label="OTS PhotoBooths Home">
            <img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" class="nav-brand-logo" />
            <div class="nav-brand-text">
              <span class="nav-brand-title">OTS PhotoBooths</span>
              <span class="nav-brand-sub">Mumbai • Est. Memories</span>
            </div>
          </a>

          <nav aria-label="Main navigation">
            <ul class="nav-links">
              ${navItems.map((n) => `<li><a href="${n.href}" class="nav-link ${PAGE === n.id ? 'is-active' : ''}">${n.label}</a></li>`).join('')}
            </ul>
          </nav>

          <div class="nav-actions">
            <div class="intro-dd" id="introDd">
              <button type="button" class="intro-dd-btn" id="introDdBtn" aria-expanded="false">
                Intro ▾
              </button>
              <div class="intro-dd-menu" role="menu">
                <div class="intro-dd-label">Preview Intro Style</div>
                <button type="button" class="intro-dd-item" data-intro-pick="lens">Lens Iris &amp; Flash <small>01</small></button>
                <button type="button" class="intro-dd-item" data-intro-pick="curtain">Velvet Curtain <small>02</small></button>
                <button type="button" class="intro-dd-item" data-intro-pick="develop">Darkroom Develop <small>03</small></button>
              </div>
            </div>
            <a href="booking.html" class="btn btn-primary btn-sm">Book Now <span class="btn-arrow">→</span></a>
            <button type="button" class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
        ${navItems.map((n) => `<a href="${n.href}" class="${PAGE === n.id ? 'is-active' : ''}">${n.label}</a>`).join('')}
        <div class="mobile-intro-row">
          <button type="button" class="btn btn-outline-light btn-sm" data-intro-pick="lens">Lens Intro</button>
          <button type="button" class="btn btn-outline-light btn-sm" data-intro-pick="curtain">Curtain</button>
          <button type="button" class="btn btn-outline-light btn-sm" data-intro-pick="develop">Develop</button>
        </div>
      </div>
    `;
  }

  /* ---------- Inject Unified Footer ---------- */
  const footerSlot = document.getElementById('siteFooterSlot');
  if (footerSlot) {
    footerSlot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-inner">
            <div class="footer-brand">
              <div class="footer-logo-badge"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" /></div>
              <div>
                <strong>OTS PhotoBooths</strong>
                <span>📍 Mumbai • Instant Print Memories</span>
              </div>
            </div>
            <nav class="footer-links" aria-label="Footer navigation">
              ${navItems.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}
              <a href="assets/OTS_PhotoBooths_Layout_Catalogue.pdf" target="_blank" rel="noopener">Catalogue PDF</a>
            </nav>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} OTS PhotoBooths, Mumbai.</span>
            <span>ots.photobooths@gmail.com • Ayush: 87796 15864 • Prince: 88792 42292</span>
          </div>
        </div>
      </footer>
    `;
  }

  /* ---------- Header & Mobile Menu Logic ---------- */
  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const introDd = document.getElementById('introDd');
  const introDdBtn = document.getElementById('introDdBtn');

  function closeMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    if (siteHeader) siteHeader.classList.remove('menu-open');
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const open = !mobileMenu.classList.contains('is-open');
      navToggle.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
      if (siteHeader) siteHeader.classList.toggle('menu-open', open);
    });
  }

  if (introDd && introDdBtn) {
    introDdBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = introDd.classList.toggle('is-open');
      introDdBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', () => {
      introDd.classList.remove('is-open');
      introDdBtn.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        introDd.classList.remove('is-open');
        introDdBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Intro Animation Engine (3 Styles) ---------- */
  const introOverlay = document.getElementById('introOverlay');
  const introCountdown = document.getElementById('introCountdown');
  const introStatus = document.getElementById('introStatus');
  const introSkipBtn = document.getElementById('introSkipBtn');
  let introTimers = [];

  function clearIntro() { introTimers.forEach(clearTimeout); introTimers = []; }
  function markIntroChoice(mode) {
    document.querySelectorAll('[data-intro-pick]').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.introPick === mode);
    });
  }

  function finishIntro() {
    clearIntro();
    if (!introOverlay) return;
    introOverlay.classList.add('is-revealing');
    document.body.classList.remove('intro-active');
    setTimeout(() => {
      introOverlay.classList.add('is-hidden');
      introOverlay.classList.remove('is-revealing', 'phase-flash', 'phase-logo');
    }, 980);
  }

  window.playOTSIntro = function (mode = 'lens') {
    if (!introOverlay || prefersReduced) { finishIntro(); return; }
    clearIntro();
    localStorage.setItem('ots_intro_style', mode);
    markIntroChoice(mode);

    // Restart CSS keyframes cleanly by cloning inner animated content
    introOverlay.className = `intro-overlay mode-${mode}`;
    const activeScene = introOverlay.querySelector(`.intro-scene-${mode}`);
    if (activeScene) {
      const fresh = activeScene.cloneNode(true);
      activeScene.parentNode.replaceChild(fresh, activeScene);
    }
    void introOverlay.offsetWidth;
    document.body.classList.add('intro-active');

    if (mode === 'lens') {
      const cd = introOverlay.querySelector('#introCountdown');
      if (introStatus) introStatus.textContent = 'Focusing Lens…';
      [
        [450, '3', 'Ready…'],
        [920, '2', 'Hold Your Smile…'],
        [1390, '1', 'Say Cheese!'],
      ].forEach(([d, n, st]) => {
        introTimers.push(setTimeout(() => {
          if (cd) { cd.classList.remove('is-pop'); void cd.offsetWidth; cd.textContent = n; cd.classList.add('is-pop'); }
          if (introStatus) introStatus.textContent = st;
        }, d));
      });
      introTimers.push(setTimeout(() => {
        if (cd) cd.classList.remove('is-pop');
        introOverlay.classList.add('phase-flash');
        if (introStatus) introStatus.textContent = 'Welcome to OTS PhotoBooths';
      }, 1860));
      introTimers.push(setTimeout(() => introOverlay.classList.add('phase-logo'), 2000));
      introTimers.push(setTimeout(finishIntro, 3150));
    } else if (mode === 'curtain') {
      if (introStatus) introStatus.textContent = 'Opening the Velvet Arch…';
      introTimers.push(setTimeout(finishIntro, 1850));
    } else {
      if (introStatus) introStatus.textContent = 'Developing Your Experience…';
      introTimers.push(setTimeout(finishIntro, 2550));
    }
  };

  if (introSkipBtn) introSkipBtn.addEventListener('click', finishIntro);
  document.querySelectorAll('[data-intro-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (introDd) introDd.classList.remove('is-open');
      closeMobileMenu();
      window.playOTSIntro(btn.dataset.introPick);
    });
  });

  const savedIntro = localStorage.getItem('ots_intro_style') || 'lens';
  markIntroChoice(savedIntro);
  if (PAGE === 'home' && !sessionStorage.getItem('ots_intro_seen')) {
    sessionStorage.setItem('ots_intro_seen', '1');
    window.playOTSIntro(savedIntro);
  }

  /* ---------- On-Scroll Engine ---------- */
  const filmFill = document.getElementById('filmProgressFill');
  const reelTrack = document.getElementById('filmReelTrack');
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
  const dials = Array.from(document.querySelectorAll('[data-rotate]'));
  const tiltCards = Array.from(document.querySelectorAll('[data-scroll-tilt]'));

  let ticking = false;
  function onScrollFrame() {
    const sy = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (filmFill) filmFill.style.width = `${Math.min(100, (sy / maxScroll) * 100).toFixed(2)}%`;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', sy > 32);

    if (!prefersReduced) {
      if (reelTrack) {
        const drift = -(sy * 0.25) % 720;
        reelTrack.style.transform = `translate3d(${drift.toFixed(1)}px, 0, 0)`;
      }
      parallaxItems.forEach((el) => {
        const f = parseFloat(el.dataset.parallax) || 0.05;
        el.style.translate = `0 ${(sy * f).toFixed(1)}px`;
      });
      dials.forEach((el) => {
        const r = parseFloat(el.dataset.rotate) || 0.16;
        el.style.transform = `rotate(${(sy * r).toFixed(1)}deg)`;
      });
      tiltCards.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerDiff = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const rotX = Math.max(-5, Math.min(5, centerDiff * 5));
        el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg)`;
      });
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScrollFrame); }
  }, { passive: true });
  onScrollFrame();

  /* Reveal Observers (Masked headlines + standard reveals + arch clips) */
  const revObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        e.target.querySelectorAll('.mask-inner').forEach((m) => m.classList.add('is-visible'));
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });

  document.querySelectorAll('.reveal, .reveal-arch, .mask-inner').forEach((el) => revObs.observe(el));

  /* Global Copy Buttons */
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      window.otsToast(`Copied: ${val}`);
    } catch (_) {
      window.otsToast(`Copy: ${val}`);
    }
  });
})();
