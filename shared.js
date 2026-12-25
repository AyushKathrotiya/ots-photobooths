/* ============================================================
   OTS PhotoBooths — Shared Multi-Page Engine
   - Blocking Intro-First Controller (never flashes site behind!)
   - 6 Intro Animation Options (Lens Iris kept + 5 brand new!)
   - 5 Live Switchable UI Color Palettes (saved in localStorage)
   - Unified Navbar: Home, Demo / Studio, Layouts, Packages, FAQs, Booking
   - Structured Multi-Column Footer with 4 separate icon contact rows
   - Scroll effects + floating tiny charms + toast + copy helper
   ============================================================ */

(function () {
  const PAGE = document.body.dataset.page || 'home';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Apply saved UI Color Theme immediately */
  const THEMES = [
    { id: 'velvet', label: 'Velvet & Ivory', dots: ['#7A1624', '#FAF6F0', '#B88D38'] },
    { id: 'blush', label: 'Blush & Crimson', dots: ['#A11516', '#FCE4E9', '#C76D7E'] },
    { id: 'sage', label: 'Sage & Champagne', dots: ['#365947', '#E8EDE1', '#B59247'] },
    { id: 'espresso', label: 'Espresso & Gold', dots: ['#5C3220', '#F7F1E8', '#C7963A'] },
    { id: 'midnight', label: 'Midnight & Rose', dots: ['#272B4D', '#E9E4F0', '#C67D71'] },
  ];

  const INTROS = [
    { id: 'lens', label: 'Lens Iris & Flash', num: '01' },
    { id: 'polaroid', label: 'Polaroid Drop & Develop', num: '02' },
    { id: 'reel', label: 'Filmstrip Countdown', num: '03' },
    { id: 'slats', label: 'Shutter Slats', num: '04' },
    { id: 'kaleido', label: 'Kaleidoscope Stamp', num: '05' },
    { id: 'neon', label: 'Neon Sign Flicker', num: '06' },
  ];

  const savedTheme = localStorage.getItem('ots_theme') || 'velvet';
  document.documentElement.setAttribute('data-theme', savedTheme);

  /* Toast Helper */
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

  /* Inline Paper Grain + Progress Bar + Ambient Photography Mini-Objects */
  document.body.insertAdjacentHTML('afterbegin', `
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
  `);

  /* 6 Intro Animation Overlay Markup */
  document.body.insertAdjacentHTML('afterbegin', `
    <div class="intro-overlay is-hidden" id="introOverlay" role="dialog" aria-label="OTS PhotoBooths intro">
      <div class="intro-flash" aria-hidden="true"></div>

      <!-- 01. Lens Iris & Flash (KEPT) -->
      <div class="intro-scene intro-scene-lens">
        <div class="intro-lens-wrap">
          <svg class="intro-lens-svg" viewBox="0 0 240 240" aria-hidden="true">
            <defs>
              <linearGradient id="otsBrassG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f2dc96"/><stop offset="40%" stop-color="#c39842"/><stop offset="100%" stop-color="#91681f"/></linearGradient>
              <radialGradient id="otsGlassG" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#294872"/><stop offset="50%" stop-color="#0d1324"/><stop offset="100%" stop-color="#04050a"/></radialGradient>
              <clipPath id="otsLensClip"><circle cx="120" cy="120" r="66"/></clipPath>
            </defs>
            <g class="lens-wheel-outer"><circle cx="120" cy="120" r="102" fill="url(#otsBrassG)" stroke="#5b3f10" stroke-width="2"/><circle cx="120" cy="120" r="100" fill="none" stroke="#3f2b0b" stroke-width="11" stroke-dasharray="4 7" opacity="0.52"/><circle cx="120" cy="120" r="88" fill="#1b1205"/><circle cx="120" cy="120" r="82" fill="url(#otsBrassG)"/></g>
            <g class="lens-wheel-ticks"><circle cx="120" cy="120" r="76" fill="none" stroke="#2c1d07" stroke-width="2.5" stroke-dasharray="2 10"/><circle cx="120" cy="120" r="72" fill="#070a12"/></g>
            <circle cx="120" cy="120" r="66" fill="url(#otsGlassG)"/>
            <g clip-path="url(#otsLensClip)"><g class="iris-blades-group"><polygon points="120,64 168,92 168,148 120,176 72,148 72,92" fill="#020307" stroke="#85a6dc" stroke-width="2"/><polygon points="120,82 153,101 153,139 120,158 87,139 87,101" fill="none" stroke="#a77bd4" stroke-width="1.5" opacity="0.65"/><circle cx="120" cy="120" r="24" fill="#010103"/></g><ellipse cx="94" cy="86" rx="18" ry="8" transform="rotate(-32 94 86)" fill="#fff" opacity="0.46"/></g>
          </svg>
          <div class="intro-countdown" id="introCountdown"></div>
        </div>
        <div class="intro-logo-reveal"><div class="intro-medallion"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" /></div></div>
      </div>

      <!-- 02. Polaroid Drop & Develop -->
      <div class="intro-scene intro-scene-polaroid">
        <div class="pol-slot"></div>
        <div class="pol-drop-card">
          <div class="pol-drop-inner"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" /></div>
          <div class="pol-drop-cap">Hello, Mumbai!</div>
        </div>
      </div>

      <!-- 03. Filmstrip Countdown Reel -->
      <div class="intro-scene intro-scene-reel">
        <div class="reel-intro-frame">
          <div class="reel-sprockets top"></div>
          <div class="reel-crosshair"></div>
          <span class="reel-num" id="reelCountNum">3</span>
          <div class="reel-logo-pop"><div class="intro-medallion" style="padding:0.75rem 0.95rem;"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" style="width:92px;"/></div></div>
          <div class="reel-sprockets bot"></div>
        </div>
      </div>

      <!-- 04. Shimmering Shutter Slats -->
      <div class="intro-scene intro-scene-slats">
        <div class="slats-grid"><div class="shutter-slat"></div><div class="shutter-slat"></div><div class="shutter-slat"></div><div class="shutter-slat"></div><div class="shutter-slat"></div><div class="shutter-slat"></div></div>
        <div class="slats-center"><div class="intro-medallion"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" /></div></div>
      </div>

      <!-- 05. Kaleidoscope Stamp Burst -->
      <div class="intro-scene intro-scene-kaleido">
        <div class="kaleido-stage">
          <div class="k-petal" style="--ang:0deg;"></div><div class="k-petal" style="--ang:60deg;"></div>
          <div class="k-petal" style="--ang:120deg;"></div><div class="k-petal" style="--ang:180deg;"></div>
          <div class="k-petal" style="--ang:240deg;"></div><div class="k-petal" style="--ang:300deg;"></div>
          <div class="k-center"><div class="intro-medallion"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" style="width:128px;"/></div></div>
        </div>
      </div>

      <!-- 06. Vintage Neon Sign Flicker -->
      <div class="intro-scene intro-scene-neon">
        <div class="neon-arch-box">
          <div class="neon-word-big">OTS PhotoBooths</div>
          <div class="neon-word-sub">Instant Print Memories • Mumbai</div>
        </div>
      </div>

      <div class="intro-status" id="introStatus">Focusing Lens…</div>
      <button type="button" class="intro-skip" id="introSkipBtn">Skip Intro →</button>
    </div>
  `);

  /* Remove pre-paint blocking cloak immediately now that intro overlay can take over */
  const cloak = document.getElementById('otsPreCloak');

  /* Unified Navbar */
  const navItems = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'studio', label: 'Studio', href: 'studio.html' },
    { id: 'layouts', label: 'Layouts', href: 'layouts.html' },
    { id: 'packages', label: 'Packages', href: 'packages.html' },
    { id: 'faqs', label: 'FAQs', href: 'faqs.html' },
    { id: 'booking', label: 'Booking', href: 'booking.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' },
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
            <!-- Live UI Color Palette Switcher -->
            <div class="nav-dd" id="themeDd">
              <button type="button" class="nav-dd-btn" data-dd-toggle="themeDd" aria-expanded="false">Colors ▾</button>
              <div class="nav-dd-menu" role="menu">
                <div class="nav-dd-label">Test UI Color Palette</div>
                ${THEMES.map((t) => `
                  <button type="button" class="nav-dd-item" data-theme-pick="${t.id}">
                    <span>${t.label}</span>
                    <span class="theme-dots">${t.dots.map((d) => `<span class="theme-dot" style="background:${d};"></span>`).join('')}</span>
                  </button>`).join('')}
              </div>
            </div>

            <!-- 6 Intro Options Switcher -->
            <div class="nav-dd" id="introDd">
              <button type="button" class="nav-dd-btn" data-dd-toggle="introDd" aria-expanded="false">Intro ▾</button>
              <div class="nav-dd-menu" role="menu">
                <div class="nav-dd-label">Preview 6 Intro Options</div>
                ${INTROS.map((i) => `<button type="button" class="nav-dd-item" data-intro-pick="${i.id}"><span>${i.label}</span><small>${i.num}</small></button>`).join('')}
              </div>
            </div>

            <a href="booking.html" class="btn btn-primary btn-sm">Book Now <span class="btn-arrow">→</span></a>
            <button type="button" class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
          </div>
        </div>
      </header>

      <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
        ${navItems.map((n) => `<a href="${n.href}" class="${PAGE === n.id ? 'is-active' : ''}">${n.label}</a>`).join('')}
        <a href="terms.html" class="${PAGE === 'terms' ? 'is-active' : ''}" style="font-size:1.2rem;opacity:0.85;">Terms &amp; Policy</a>
        <div style="font-size:0.65rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--metal-light);margin-top:0.5rem;">Try UI Color</div>
        <div class="mobile-chip-group">
          ${THEMES.map((t) => `<button type="button" class="btn btn-outline-light btn-sm" style="padding:0.4rem 0.78rem;font-size:0.64rem;" data-theme-pick="${t.id}">${t.label.split(' ')[0]}</button>`).join('')}
        </div>
        <div style="font-size:0.65rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--metal-light);margin-top:0.35rem;">Try Intro</div>
        <div class="mobile-chip-group">
          ${INTROS.map((i) => `<button type="button" class="btn btn-outline-light btn-sm" style="padding:0.4rem 0.78rem;font-size:0.64rem;" data-intro-pick="${i.id}">${i.num}</button>`).join('')}
        </div>
      </div>
    `;
  }

  /* Clean Structured Footer — All 4 Contacts Separate with Crisp SVG Icons! */
  const ICONS = {
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.88.35 1.74.7 2.55a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.81.35 1.67.58 2.55.7A2 2 0 0 1 22 16.92z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    insta: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  };
  window.OTS_ICONS = ICONS;

  const footerSlot = document.getElementById('siteFooterSlot');
  if (footerSlot) {
    footerSlot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <div class="footer-logo-badge"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" /></div>
              <div>
                <strong>OTS PhotoBooths</strong>
                <div class="footer-slogan"><span class="sw-paper">Paper</span> <span class="sw-holds">holds</span> what phones <span class="sw-forget">forget.</span></div>
                <p style="font-size:0.78rem;color:var(--metal-light);margin-top:0.55rem;">📍 Mumbai, Maharashtra</p>
              </div>
            </div>

            <div class="footer-col">
              <h4>Explore</h4>
              <ul class="footer-nav-list">
                ${navItems.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
                <li><a href="terms.html">Terms &amp; Policy</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Get in Touch</h4>
              <ul class="footer-contact-list">
                <li class="footer-contact-item">
                  <span class="footer-contact-icon">${ICONS.phone}</span>
                  <div><small>Ayush Kathrotiya</small><a href="tel:+918779615864">87796 15864</a></div>
                </li>
                <li class="footer-contact-item">
                  <span class="footer-contact-icon">${ICONS.phone}</span>
                  <div><small>Prince Davra</small><a href="tel:+918879242292">88792 42292</a></div>
                </li>
                <li class="footer-contact-item">
                  <span class="footer-contact-icon">${ICONS.mail}</span>
                  <div><small>Email ID</small><a href="mailto:ots.photobooths@gmail.com">ots.photobooths@gmail.com</a></div>
                </li>
                <li class="footer-contact-item">
                  <span class="footer-contact-icon">${ICONS.insta}</span>
                  <div><small>Instagram</small><a href="https://instagram.com/ots.photobooths" target="_blank" rel="noopener">@ots.photobooths</a></div>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} OTS PhotoBooths, Mumbai. All rights reserved.</span>
            <span>Every standard booking is 4 hours • <a href="terms.html" style="text-decoration:underline;color:var(--metal-light);">Terms &amp; Policy</a></span>
          </div>
        </div>
      </footer>
    `;
  }

  /* Dropdowns & Mobile Menu */
  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeAllDD() {
    document.querySelectorAll('.nav-dd').forEach((dd) => {
      dd.classList.remove('is-open');
      const b = dd.querySelector('[data-dd-toggle]');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }

  document.querySelectorAll('[data-dd-toggle]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = document.getElementById(btn.dataset.ddToggle);
      const willOpen = !target.classList.contains('is-open');
      closeAllDD();
      if (willOpen) {
        target.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
  document.addEventListener('click', closeAllDD);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllDD(); });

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

  /* Theme Switcher Logic */
  function applyTheme(id, notify = false) {
    document.documentElement.setAttribute('data-theme', id);
    localStorage.setItem('ots_theme', id);
    document.querySelectorAll('[data-theme-pick]').forEach((b) => b.classList.toggle('is-selected', b.dataset.themePick === id));
    const found = THEMES.find((t) => t.id === id);
    if (notify && found) window.otsToast(`Theme switched to ${found.label}!`);
  }
  applyTheme(savedTheme, false);
  document.querySelectorAll('[data-theme-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllDD();
      closeMobileMenu();
      applyTheme(btn.dataset.themePick, true);
    });
  });

  /* 6 Intro Animation Controller */
  const introOverlay = document.getElementById('introOverlay');
  const introStatus = document.getElementById('introStatus');
  const introSkipBtn = document.getElementById('introSkipBtn');
  let introTimers = [];

  function clearIntro() { introTimers.forEach(clearTimeout); introTimers = []; }
  function markIntro(mode) {
    document.querySelectorAll('[data-intro-pick]').forEach((b) => b.classList.toggle('is-selected', b.dataset.introPick === mode));
  }

  function finishIntro() {
    clearIntro();
    if (cloak) cloak.remove();
    if (!introOverlay) return;
    introOverlay.classList.add('is-revealing');
    document.body.classList.remove('intro-active');
    setTimeout(() => {
      introOverlay.classList.add('is-hidden');
      introOverlay.classList.remove('is-revealing', 'phase-flash', 'phase-logo');
    }, 950);
  }

  window.playOTSIntro = function (mode = 'lens') {
    if (!introOverlay || prefersReduced) { finishIntro(); return; }
    clearIntro();
    localStorage.setItem('ots_intro_style', mode);
    markIntro(mode);

    introOverlay.className = `intro-overlay mode-${mode}`;
    const sceneEl = introOverlay.querySelector(`.intro-scene-${mode}`);
    if (sceneEl) {
      const fresh = sceneEl.cloneNode(true);
      sceneEl.parentNode.replaceChild(fresh, sceneEl);
    }
    void introOverlay.offsetWidth;
    document.body.classList.add('intro-active');
    if (cloak) cloak.remove();

    if (mode === 'lens') {
      const cd = introOverlay.querySelector('#introCountdown');
      if (introStatus) introStatus.textContent = 'Focusing Lens…';
      [[420, '3', 'Ready…'], [880, '2', 'Hold Your Smile…'], [1340, '1', 'Say Cheese!']].forEach(([d, n, st]) => {
        introTimers.push(setTimeout(() => {
          if (cd) { cd.classList.remove('is-pop'); void cd.offsetWidth; cd.textContent = n; cd.classList.add('is-pop'); }
          if (introStatus) introStatus.textContent = st;
        }, d));
      });
      introTimers.push(setTimeout(() => {
        if (cd) cd.classList.remove('is-pop');
        introOverlay.classList.add('phase-flash');
        if (introStatus) introStatus.textContent = 'Welcome to OTS PhotoBooths';
      }, 1780));
      introTimers.push(setTimeout(() => introOverlay.classList.add('phase-logo'), 1920));
      introTimers.push(setTimeout(finishIntro, 3050));
    } else if (mode === 'polaroid') {
      if (introStatus) introStatus.textContent = 'Developing Your Instant Print…';
      introTimers.push(setTimeout(finishIntro, 2650));
    } else if (mode === 'reel') {
      const rn = introOverlay.querySelector('#reelCountNum');
      if (introStatus) introStatus.textContent = 'Rolling 35mm Leader…';
      [[420, '2'], [840, '1']].forEach(([d, n]) => {
        introTimers.push(setTimeout(() => { if (rn) rn.textContent = n; }, d));
      });
      introTimers.push(setTimeout(() => {
        introOverlay.classList.add('phase-flash', 'phase-logo');
        if (introStatus) introStatus.textContent = 'Action!';
      }, 1260));
      introTimers.push(setTimeout(finishIntro, 2450));
    } else if (mode === 'slats') {
      if (introStatus) introStatus.textContent = 'Opening Shutter Slats…';
      introTimers.push(setTimeout(() => introOverlay.classList.add('phase-flash'), 900));
      introTimers.push(setTimeout(finishIntro, 1950));
    } else if (mode === 'kaleido') {
      if (introStatus) introStatus.textContent = 'Blooming Memories…';
      introTimers.push(setTimeout(() => introOverlay.classList.add('phase-flash'), 1250));
      introTimers.push(setTimeout(finishIntro, 2250));
    } else {
      if (introStatus) introStatus.textContent = 'Warming Up the Neon…';
      introTimers.push(setTimeout(() => introOverlay.classList.add('phase-flash'), 1450));
      introTimers.push(setTimeout(finishIntro, 2350));
    }
  };

  if (introSkipBtn) introSkipBtn.addEventListener('click', finishIntro);
  document.querySelectorAll('[data-intro-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllDD();
      closeMobileMenu();
      window.playOTSIntro(btn.dataset.introPick);
    });
  });

  const savedIntro = INTROS.some((i) => i.id === localStorage.getItem('ots_intro_style')) ? localStorage.getItem('ots_intro_style') : 'lens';
  markIntro(savedIntro);
  if (PAGE === 'home' && !sessionStorage.getItem('ots_intro_seen_v3')) {
    sessionStorage.setItem('ots_intro_seen_v3', '1');
    window.playOTSIntro(savedIntro);
  } else if (cloak) {
    cloak.remove();
  }

  /* On-Scroll Effects Engine */
  const filmFill = document.getElementById('filmProgressFill');
  const reelTrack = document.getElementById('filmReelTrack');
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
  const dials = Array.from(document.querySelectorAll('[data-rotate]'));
  let ticking = false;
  function onScroll() {
    const sy = window.scrollY;
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (filmFill) filmFill.style.width = `${Math.min(100, (sy / maxS) * 100).toFixed(2)}%`;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', sy > 28);
    if (!prefersReduced) {
      if (reelTrack) reelTrack.style.transform = `translate3d(${(-(sy * 0.25) % 720).toFixed(1)}px,0,0)`;
      parallaxItems.forEach((el) => { el.style.translate = `0 ${(sy * (parseFloat(el.dataset.parallax) || 0.05)).toFixed(1)}px`; });
      dials.forEach((el) => { el.style.transform = `rotate(${(sy * (parseFloat(el.dataset.rotate) || 0.16)).toFixed(1)}deg)`; });
    }
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Reveal Observer + Above-Viewport Sweep (prevents skipped cards on fast scroll/End key) */
  const revealTargets = Array.from(document.querySelectorAll('.reveal, .reveal-arch, .mask-inner'));
  const revObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        e.target.querySelectorAll('.mask-inner').forEach((m) => m.classList.add('is-visible'));
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });
  revealTargets.forEach((el) => revObs.observe(el));

  function sweepVisibleReveals() {
    const vh = window.innerHeight || 800;
    revealTargets.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      if (el.getBoundingClientRect().top <= vh + 80) {
        el.classList.add('is-visible');
        el.querySelectorAll('.mask-inner').forEach((m) => m.classList.add('is-visible'));
      }
    });
  }
  window.addEventListener('scroll', sweepVisibleReveals, { passive: true });
  setTimeout(sweepVisibleReveals, 120);

  /* Global Copy Helper */
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    try { await navigator.clipboard.writeText(btn.dataset.copy); window.otsToast(`Copied: ${btn.dataset.copy}`); }
    catch (_) { window.otsToast(`Copy: ${btn.dataset.copy}`); }
  });
})();
