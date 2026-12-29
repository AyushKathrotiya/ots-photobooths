/* ============================================================
   OTS PhotoBooths — Shared Multi-Page Engine
   - ONLY Lens Iris & Flash Intro (NO Skip button! Centered countdown!)
   - Official Locked Theme: Velvet & Ivory
   - Official Locked CTA: Reserve Your Booth
   - Creative Stitched Capsule Navbar + Mobile Touch/Hover Parity
   - Structured Multi-Column Footer with 4 separate icon contact rows
   - Butter-Smooth Scroll Effects + Floating Charms + Toast + Copy Helper
   ============================================================ */

(function () {
  const PAGE = document.body.dataset.page || 'home';
  const CTA_LABEL = 'Reserve Your Booth';

  // Lock official brand theme: Velvet & Ivory
  document.documentElement.setAttribute('data-theme', 'velvet');
  try {
    localStorage.removeItem('ots_theme');
    localStorage.removeItem('ots_cta_label');
  } catch (_) {}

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

  /* Ambient Paper Grain, Scroll Filmstrip Bar & Floating Mini Charms (PC + Mobile!) */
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

  /* ONLY Intro Animation: Lens Iris & Flash (NO Skip Button! Countdown dead-center INSIDE lens!) */
  document.body.insertAdjacentHTML('afterbegin', `
    <div class="intro-overlay is-hidden" id="introOverlay" role="dialog" aria-label="OTS PhotoBooths opening animation">
      <div class="intro-flash" aria-hidden="true"></div>
      <div class="intro-lens-wrap" id="introLensWrap">
        <svg class="intro-lens-svg" viewBox="0 0 240 240" aria-hidden="true">
          <defs>
            <linearGradient id="otsBrassG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f2dc96"/><stop offset="40%" stop-color="#c39842"/><stop offset="100%" stop-color="#91681f"/></linearGradient>
            <radialGradient id="otsGlassG" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#294872"/><stop offset="50%" stop-color="#0d1324"/><stop offset="100%" stop-color="#04050a"/></radialGradient>
            <clipPath id="otsLensClip"><circle cx="120" cy="120" r="66"/></clipPath>
          </defs>
          <g class="lens-wheel-outer"><circle cx="120" cy="120" r="102" fill="url(#otsBrassG)" stroke="#5b3f10" stroke-width="2"/><circle cx="120" cy="120" r="100" fill="none" stroke="#3f2b0b" stroke-width="11" stroke-dasharray="4 7" opacity="0.52"/><circle cx="120" cy="120" r="88" fill="#1b1205"/><circle cx="120" cy="120" r="82" fill="url(#otsBrassG)"/></g>
          <g class="lens-wheel-ticks"><circle cx="120" cy="120" r="76" fill="none" stroke="#2c1d07" stroke-width="2.5" stroke-dasharray="2 10"/><circle cx="120" cy="120" r="72" fill="#070a12"/></g>
          <circle cx="120" cy="120" r="66" fill="url(#otsGlassG)"/>
          <g clip-path="url(#otsLensClip)">
            <g class="iris-blades-group">
              <polygon points="120,64 168,92 168,148 120,176 72,148 72,92" fill="#020307" stroke="#85a6dc" stroke-width="2"/>
              <polygon points="120,82 153,101 153,139 120,158 87,139 87,101" fill="none" stroke="#a77bd4" stroke-width="1.5" opacity="0.65"/>
              <circle cx="120" cy="120" r="32" fill="#010103"/>
            </g>
            <ellipse cx="94" cy="86" rx="18" ry="8" transform="rotate(-32 94 86)" fill="#fff" opacity="0.44"/>
          </g>
        </svg>
        <div class="intro-countdown" id="introCountdown"></div>
      </div>
      <div class="intro-logo-reveal"><div class="intro-medallion"><img src="assets/ots-logo-final.png" alt="OTS PhotoBooths" /></div></div>
      <div class="intro-status" id="introStatus">Focusing Lens…</div>
    </div>
  `);

  const cloak = document.getElementById('otsPreCloak');

  /* Unified Creative Capsule Navbar */
  const navItems = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'booth', label: '360° Booth', href: 'booth.html' },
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
            <button type="button" class="nav-replay-ico" id="replayLensBtn" title="Replay Lens Intro">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
            </button>

            <a href="booking.html" class="btn btn-primary btn-sm" data-cta-target><span class="cta-text">${CTA_LABEL}</span> <span class="btn-arrow">→</span></a>
            <button type="button" class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
          </div>
        </div>
      </header>

      <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
        ${navItems.map((n) => `<a href="${n.href}" class="${PAGE === n.id ? 'is-active' : ''}">${n.label}</a>`).join('')}
        <a href="terms.html" class="${PAGE === 'terms' ? 'is-active' : ''}" style="font-size:1.12rem;opacity:0.86;">Terms &amp; Policy</a>
        <a href="booking.html" class="btn btn-gold mobile-cta-btn" data-cta-target><span class="cta-text">${CTA_LABEL}</span> <span class="btn-arrow">→</span></a>
      </div>
    `;
  }

  /* Unified Structured Footer with Icons & Slogan */
  const ICONS = {
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.88.35 1.74.7 2.55a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.81.35 1.67.58 2.55.7A2 2 0 0 1 22 16.92z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    insta: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  };
  window.OTS_ICONS = ICONS;

  const EXPLORE_ICONS = {
    home:     { cls: 'ico-pop',  svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/></svg>` },
    booth:    { cls: 'ico-spin', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v5h-5"/><circle cx="12" cy="12" r="2.2"/></svg>` },
    layouts:  { cls: 'ico-pop',  svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2"/><rect x="8.5" y="5" width="7" height="4.2" rx="0.5"/><rect x="8.5" y="10.8" width="7" height="4.2" rx="0.5"/><line x1="9" y1="18.2" x2="15" y2="18.2"/></svg>` },
    packages: { cls: 'ico-pop',  svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.3"/></svg>` },
    faqs:     { cls: 'ico-pop',  svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M9.7 9a2.3 2.3 0 0 1 4.4.8c0 1.4-2.1 2-2.1 2"/><circle cx="12" cy="14.6" r="0.6" fill="currentColor"/></svg>` },
    booking:  { cls: 'ico-pop',  svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M9 15.5l2 2 4-4"/></svg>` },
    contact:  { cls: 'ico-pop',  svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>` },
    terms:    { cls: 'ico-pop',  svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>` },
  };
  const footerExploreLink = (id, href, label) => {
    const ic = EXPLORE_ICONS[id] || EXPLORE_ICONS.home;
    return `<li><a href="${href}" class="${PAGE === id ? 'is-current' : ''}"><span class="fi-ico ${ic.cls}" aria-hidden="true">${ic.svg}</span><span>${label}</span></a></li>`;
  };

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
                <div style="font-size:0.65rem;font-weight:800;letter-spacing:0.16em;text-transform:uppercase;color:var(--metal-light);margin:0.12rem 0 0.3rem;">On The Spot</div>
                <div class="footer-slogan"><span class="sw-paper">Paper</span> <span class="sw-holds">holds</span> what phones <span class="sw-forget">forget.</span></div>
                <p style="font-size:0.78rem;color:var(--metal-light);margin-top:0.55rem;">📍 Mumbai, Maharashtra</p>
              </div>
            </div>

            <div class="footer-col">
              <h4>Explore</h4>
              <ul class="footer-nav-list">
                ${navItems.map((n) => footerExploreLink(n.id, n.href, n.label)).join('')}
                ${footerExploreLink('terms', 'terms.html', 'Terms &amp; Policy')}
              </ul>
            </div>

            <div class="footer-col">
              <h4>Get in Touch</h4>
              <ul class="footer-contact-list">
                <li class="footer-contact-item"><span class="footer-contact-icon">${ICONS.phone}</span><div><small>Ayush Patel</small><a href="tel:+918779615864">87796 15864</a></div></li>
                <li class="footer-contact-item"><span class="footer-contact-icon">${ICONS.phone}</span><div><small>Prince Davra</small><a href="tel:+918879242292">88792 42292</a></div></li>
                <li class="footer-contact-item"><span class="footer-contact-icon">${ICONS.mail}</span><div><small>Email ID</small><a href="mailto:ots.photobooths@gmail.com">ots.photobooths@gmail.com</a></div></li>
                <li class="footer-contact-item"><span class="footer-contact-icon">${ICONS.insta}</span><div><small>Instagram</small><a href="https://instagram.com/ots.photobooths" target="_blank" rel="noopener">@ots.photobooths</a></div></li>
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
      if (willOpen) { target.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('click', closeAllDD);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllDD(); });

  function clearMobileMenuFocus() {
    if (!mobileMenu) return;
    if (document.activeElement && mobileMenu.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  }
  function closeMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    if (siteHeader) siteHeader.classList.remove('menu-open');
    clearMobileMenuFocus();
  }
  window.addEventListener('pageshow', closeMobileMenu);
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const open = !mobileMenu.classList.contains('is-open');
      if (open) clearMobileMenuFocus();
      navToggle.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
      if (siteHeader) siteHeader.classList.toggle('menu-open', open);
    });
  }

  /* Apply official locked CTA text to any dynamic targets */
  document.querySelectorAll('[data-cta-target] .cta-text').forEach((el) => { el.textContent = CTA_LABEL; });

  /* Mobile & Touch Hover Parity (only triggers on real taps on display cards, NEVER on form controls or scroll drags!) */
  const touchSelector = '.btn, .hub-card, .rate-card, .moment-tile, .dev-step-card, .faq-item, .terms-card, .term-pill-card, .backdrop-notice, .extra-time-card, .contact-card-dark, .nav-link, .k-pol-card, .k-stamp-seal, .live-strip-frame';
  let touchTarget = null;
  let touchStartY = 0;
  let touchTimer = null;
  document.addEventListener('touchstart', (e) => {
    if (e.target.closest('input, select, textarea, label, [role="dialog"], .ots-cal-popover')) {
      touchTarget = null;
      return;
    }
    const t = e.touches && e.touches[0];
    touchTarget = e.target.closest(touchSelector);
    if (!touchTarget || !t) return;
    touchStartY = t.clientY;
    clearTimeout(touchTimer);
    touchTimer = setTimeout(() => {
      if (touchTarget) touchTarget.classList.add('is-touched');
    }, 65);
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (!touchTarget) return;
    const t = e.touches && e.touches[0];
    if (t && Math.abs(t.clientY - touchStartY) > 8) {
      clearTimeout(touchTimer);
      touchTarget.classList.remove('is-touched');
      touchTarget = null;
    }
  }, { passive: true });
  document.addEventListener('touchend', () => {
    clearTimeout(touchTimer);
    const el = touchTarget;
    touchTarget = null;
    if (el) setTimeout(() => el.classList.remove('is-touched'), 420);
  }, { passive: true });

  /* ONLY Intro Animation: Lens Iris & Flash (NO Skip!) */
  const introOverlay = document.getElementById('introOverlay');
  const introStatus = document.getElementById('introStatus');
  let introTimers = [];
  function clearIntro() { introTimers.forEach(clearTimeout); introTimers = []; }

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

  window.playOTSIntro = function () {
    if (!introOverlay) { finishIntro(); return; }
    clearIntro();
    const wrap = introOverlay.querySelector('#introLensWrap');
    if (wrap) {
      const oldSvg = wrap.querySelector('.intro-lens-svg');
      if (oldSvg) wrap.replaceChild(oldSvg.cloneNode(true), oldSvg);
    }
    const cd = introOverlay.querySelector('#introCountdown');
    if (cd) { cd.textContent = ''; cd.classList.remove('is-pop'); }
    introOverlay.className = 'intro-overlay';
    void introOverlay.offsetWidth;
    document.body.classList.add('intro-active');
    if (cloak) cloak.remove();
    if (introStatus) { introStatus.classList.remove('is-welcome'); introStatus.textContent = 'Focusing Lens…'; }

    [[500, '3', 'Ready…'], [1280, '2', 'Hold Your Smile…'], [2060, '1', 'Say Cheese!']].forEach(([d, n, st]) => {
      introTimers.push(setTimeout(() => {
        if (cd) { cd.classList.remove('is-pop'); void cd.offsetWidth; cd.textContent = n; cd.classList.add('is-pop'); }
        if (introStatus) { introStatus.classList.remove('is-welcome'); introStatus.textContent = st; }
      }, d));
    });
    introTimers.push(setTimeout(() => {
      if (cd) cd.classList.remove('is-pop');
      introOverlay.classList.add('phase-flash');
      if (introStatus) {
        introStatus.classList.add('is-welcome');
        introStatus.innerHTML = '<span class="iw-spark">✦</span> <span class="iw-pre">Welcome to</span> <span class="iw-brand">OTS PhotoBooths</span> <span class="iw-spark">✦</span>';
      }
    }, 2840));
    introTimers.push(setTimeout(() => introOverlay.classList.add('phase-logo'), 3000));
    introTimers.push(setTimeout(finishIntro, 4550));
  };

  const replayBtn = document.getElementById('replayLensBtn');
  if (replayBtn) replayBtn.addEventListener('click', window.playOTSIntro);

  if (PAGE === 'home' && !sessionStorage.getItem('ots_intro_seen_v4')) {
    sessionStorage.setItem('ots_intro_seen_v4', '1');
    window.playOTSIntro();
  } else if (cloak) {
    cloak.remove();
  }

  /* Zero-jank scroll effects (cached layout metrics + GPU translate/scaleX + no per-frame thrashing!) */
  const filmFill = document.getElementById('filmProgressFill');
  const filmTrack = filmFill ? filmFill.parentElement : null;
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
  const dials = Array.from(document.querySelectorAll('[data-rotate]'));
  const revealTargets = Array.from(document.querySelectorAll('.reveal, .reveal-arch, .mask-inner'));

  let cachedMaxScroll = 1;
  let lastScrolled = null;
  function measureScrollMetrics() {
    const docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    cachedMaxScroll = Math.max(1, docH - (window.innerHeight || 1));
  }
  window.otsRefreshScrollMetrics = () => {
    requestAnimationFrame(() => { measureScrollMetrics(); scheduleScroll(); });
  };

  function sweepVisibleReveals() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    revealTargets.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      if (el.getBoundingClientRect().top <= vh + 90) {
        el.classList.add('is-visible');
        el.querySelectorAll('.mask-inner').forEach((m) => m.classList.add('is-visible'));
      }
    });
  }

  const isDesktopScroll = () => window.innerWidth > 1020;

  let ticking = false;
  function onScroll() {
    const sy = window.scrollY || window.pageYOffset || 0;
    const prog = Math.max(0, Math.min(1, sy / cachedMaxScroll));
    if (filmFill) {
      filmFill.style.transform = `translate3d(${((prog - 1) * 100).toFixed(3)}%, 0, 0)`;
    }
    if (filmTrack) {
      filmTrack.classList.toggle('is-progressing', prog > 0.004);
    }
    const isSc = sy > 24;
    if (siteHeader && isSc !== lastScrolled) {
      lastScrolled = isSc;
      siteHeader.classList.toggle('is-scrolled', isSc);
    }
    if (isDesktopScroll()) {
      for (let i = 0; i < parallaxItems.length; i++) {
        const el = parallaxItems[i];
        const f = parseFloat(el.dataset.parallax) || 0.05;
        el.style.translate = `0 ${(sy * f).toFixed(1)}px`;
      }
      for (let i = 0; i < dials.length; i++) {
        const el = dials[i];
        const r = parseFloat(el.dataset.rotate) || 0.16;
        el.style.transform = `rotate(${(sy * r).toFixed(1)}deg)`;
      }
    }
    ticking = false;
  }

  function scheduleScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }

  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('scrollend', sweepVisibleReveals, { passive: true });
  window.addEventListener('resize', () => { measureScrollMetrics(); scheduleScroll(); sweepVisibleReveals(); }, { passive: true });
  window.addEventListener('pageshow', () => { measureScrollMetrics(); scheduleScroll(); sweepVisibleReveals(); });
  window.addEventListener('load', () => { measureScrollMetrics(); scheduleScroll(); sweepVisibleReveals(); });
  if (window.ResizeObserver) {
    new ResizeObserver(() => { measureScrollMetrics(); scheduleScroll(); }).observe(document.body);
  }
  measureScrollMetrics();
  onScroll();

  const revObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        e.target.querySelectorAll('.mask-inner').forEach((m) => m.classList.add('is-visible'));
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 90px 0px' });
  revealTargets.forEach((el) => revObs.observe(el));
  setTimeout(sweepVisibleReveals, 140);

  /* Global Copy Helper */
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    try { await navigator.clipboard.writeText(btn.dataset.copy); window.otsToast(`Copied: ${btn.dataset.copy}`); }
    catch (_) { window.otsToast(`Copy: ${btn.dataset.copy}`); }
  });

  /* Theme-Matched Custom Calendar Date Picker (Enhances all input[type="date"] on PC & Mobile!) */
  const dateInputs = Array.from(document.querySelectorAll('input[type="date"]'));
  if (dateInputs.length) {
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const calIco = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;

    const backdrop = document.createElement('div');
    backdrop.className = 'ots-cal-backdrop';
    backdrop.id = 'otsCalBackdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Choose event date');
    backdrop.innerHTML = `
      <div class="ots-cal-popover" id="otsCalPopover">
        <div class="ots-cal-head">
          <button type="button" class="ots-cal-nav" id="otsCalPrev" aria-label="Previous month">‹</button>
          <span class="ots-cal-title" id="otsCalTitle"></span>
          <button type="button" class="ots-cal-nav" id="otsCalNext" aria-label="Next month">›</button>
        </div>
        <div class="ots-cal-body">
          <div class="ots-cal-weekdays"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
          <div class="ots-cal-days" id="otsCalDays"></div>
        </div>
        <div class="ots-cal-foot">
          <button type="button" class="ots-cal-btn clear" id="otsCalClear">Clear</button>
          <button type="button" class="ots-cal-btn today" id="otsCalToday">Today</button>
        </div>
      </div>`;
    document.body.appendChild(backdrop);

    const calTitle = backdrop.querySelector('#otsCalTitle');
    const calDays = backdrop.querySelector('#otsCalDays');
    const calLegend = document.createElement('div');
    calLegend.className = 'ots-cal-legend';
    calLegend.id = 'otsCalLegend';
    calLegend.style.display = 'none';
    calLegend.innerHTML = '<span class="ots-cal-legend-dot"></span> Already booked (unavailable)';
    backdrop.querySelector('.ots-cal-body').appendChild(calLegend);
    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const lockedDates = new Set();

    let activeInput = null;
    let activeTrigger = null;
    let viewY = now.getFullYear();
    let viewM = now.getMonth();

    window.otsSetLockedDates = function (dates) {
      lockedDates.clear();
      if (Array.isArray(dates)) {
        dates.forEach((d) => {
          const s = String(d || '').trim();
          if (/^\d{4}-\d{2}-\d{2}$/.test(s)) lockedDates.add(s);
        });
      }
      calLegend.style.display = lockedDates.size > 0 ? 'flex' : 'none';
      if (backdrop.classList.contains('is-open')) renderCal();
    };
    window.otsIsDateLocked = function (iso) {
      return lockedDates.has(String(iso || '').trim());
    };

    function parseIso(val) {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(val || '');
      if (!m) return null;
      return { y: Number(m[1]), m: Number(m[2]) - 1, d: Number(m[3]) };
    }
    function toIso(y, m, d) {
      return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }
    const DAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    function fmtPretty(iso) {
      const p = parseIso(iso);
      if (!p) return 'Select event date';
      const dow = new Date(p.y, p.m, p.d).getDay();
      return `${p.d} ${MONTHS_SHORT[p.m]} ${p.y} (${DAYS_LONG[dow]})`;
    }
    window.otsFormatDateWithDay = fmtPretty;
    function syncTrigger(input, trigger) {
      const hasVal = !!input.value;
      trigger.querySelector('.ots-date-label').textContent = hasVal ? fmtPretty(input.value) : 'Select event date';
      trigger.classList.toggle('is-placeholder', !hasVal);
    }
    function closeCal() {
      backdrop.classList.remove('is-open');
      if (activeTrigger) activeTrigger.classList.remove('is-open');
      activeInput = null;
      activeTrigger = null;
    }
    const calPrevBtn = backdrop.querySelector('#otsCalPrev');
    function isAtMinMonth() {
      return viewY < now.getFullYear() || (viewY === now.getFullYear() && viewM <= now.getMonth());
    }
    function renderCal() {
      if (isAtMinMonth()) { viewY = now.getFullYear(); viewM = now.getMonth(); }
      calTitle.textContent = `${MONTHS[viewM]} ${viewY}`;
      if (calPrevBtn) calPrevBtn.disabled = isAtMinMonth();
      const firstDow = new Date(viewY, viewM, 1).getDay();
      const daysInMonth = new Date(viewY, viewM + 1, 0).getDate();
      const prevDays = new Date(viewY, viewM, 0).getDate();
      const selIso = activeInput ? activeInput.value : '';
      let html = '';
      for (let i = firstDow - 1; i >= 0; i--) {
        const d = prevDays - i;
        html += `<button type="button" class="ots-cal-day is-out" disabled aria-disabled="true" tabindex="-1">${d}</button>`;
      }
      for (let d = 1; d <= daysInMonth; d++) {
        const iso = toIso(viewY, viewM, d);
        const isPast = iso < todayIso;
        const isLocked = !isPast && lockedDates.has(iso);
        const cls = ['ots-cal-day'];
        if (iso === todayIso) cls.push('is-today');
        if (iso === selIso && !isPast && !isLocked) cls.push('is-selected');
        if (isPast) {
          cls.push('is-past');
          html += `<button type="button" class="${cls.join(' ')}" disabled aria-disabled="true" tabindex="-1">${d}</button>`;
        } else if (isLocked) {
          cls.push('is-locked');
          html += `<button type="button" class="${cls.join(' ')}" disabled aria-disabled="true" tabindex="-1" title="Already booked — date unavailable">${d}</button>`;
        } else {
          html += `<button type="button" class="${cls.join(' ')}" data-iso="${iso}">${d}</button>`;
        }
      }
      const totalCells = firstDow + daysInMonth;
      const tail = (7 - (totalCells % 7)) % 7;
      for (let d = 1; d <= tail; d++) {
        html += `<button type="button" class="ots-cal-day is-out" disabled aria-disabled="true" tabindex="-1">${d}</button>`;
      }
      calDays.innerHTML = html;
      const todayBtn = backdrop.querySelector('#otsCalToday');
      if (todayBtn) todayBtn.disabled = lockedDates.has(todayIso);
    }
    function openCal(input, trigger) {
      activeInput = input;
      activeTrigger = trigger;
      const p = parseIso(input.value);
      const safeP = p && input.value >= todayIso ? p : null;
      viewY = safeP ? safeP.y : now.getFullYear();
      viewM = safeP ? safeP.m : now.getMonth();
      renderCal();
      trigger.classList.add('is-open');
      backdrop.classList.add('is-open');
    }
    function pickDate(iso) {
      if (!activeInput || !activeTrigger) return;
      if (iso && iso < todayIso) return;
      if (iso && lockedDates.has(iso)) {
        if (window.otsToast) window.otsToast('This date is already locked for another event.');
        return;
      }
      activeInput.value = iso;
      syncTrigger(activeInput, activeTrigger);
      activeInput.dispatchEvent(new Event('input', { bubbles: true }));
      activeInput.dispatchEvent(new Event('change', { bubbles: true }));
      closeCal();
    }

    calPrevBtn.addEventListener('click', () => {
      if (isAtMinMonth()) return;
      viewM -= 1; if (viewM < 0) { viewM = 11; viewY -= 1; } renderCal();
    });
    backdrop.querySelector('#otsCalNext').addEventListener('click', () => {
      viewM += 1; if (viewM > 11) { viewM = 0; viewY += 1; } renderCal();
    });
    backdrop.querySelector('#otsCalClear').addEventListener('click', () => pickDate(''));
    backdrop.querySelector('#otsCalToday').addEventListener('click', () => pickDate(todayIso));
    calDays.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-iso]');
      if (!btn || btn.disabled || btn.classList.contains('is-out') || btn.classList.contains('is-past') || btn.classList.contains('is-locked')) return;
      pickDate(btn.dataset.iso);
    });
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeCal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeCal(); });

    dateInputs.forEach((input) => {
      input.min = todayIso;
      const wrap = document.createElement('div');
      wrap.className = 'ots-date-wrap';
      input.parentNode.insertBefore(wrap, input);
      wrap.appendChild(input);
      input.classList.add('ots-native-date-hidden');
      input.setAttribute('tabindex', '-1');

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'ots-date-trigger is-placeholder';
      trigger.innerHTML = `<span class="ots-date-label">Select event date</span>${calIco}`;
      trigger.setAttribute('aria-label', 'Open calendar to pick date');
      wrap.appendChild(trigger);

      syncTrigger(input, trigger);
      input._otsTrigger = trigger;
      trigger.addEventListener('click', () => openCal(input, trigger));
      input.addEventListener('change', () => syncTrigger(input, trigger));
      if (input.form) {
        input.form.addEventListener('reset', () => setTimeout(() => syncTrigger(input, trigger), 0));
      }
    });
    window.otsFocusDateTrigger = function (input) {
      if (input && input._otsTrigger) {
        input._otsTrigger.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input._otsTrigger.focus({ preventScroll: true });
      }
    };
  }

  /* Theme-Matched Custom Analog Clock Time Picker (Enhances all input[type="time"] on PC & Mobile!) */
  const timeInputs = Array.from(document.querySelectorAll('input[type="time"]'));
  if (timeInputs.length) {
    const clkIco = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`;

    const cBackdrop = document.createElement('div');
    cBackdrop.className = 'ots-cal-backdrop';
    cBackdrop.id = 'otsClkBackdrop';
    cBackdrop.setAttribute('role', 'dialog');
    cBackdrop.setAttribute('aria-modal', 'true');
    cBackdrop.setAttribute('aria-label', 'Choose preferred start time');
    cBackdrop.innerHTML = `
      <div class="ots-cal-popover" id="otsClkPopover">
        <div class="ots-clk-head">
          <div class="ots-clk-readout">
            <button type="button" class="ots-clk-part is-active" id="otsClkHrBtn" aria-label="Pick hour">07</button>
            <span class="ots-clk-colon">:</span>
            <button type="button" class="ots-clk-part" id="otsClkMinBtn" aria-label="Pick minutes">00</button>
          </div>
          <div class="ots-clk-ampm" role="group" aria-label="AM or PM">
            <button type="button" id="otsClkAM">AM</button>
            <button type="button" id="otsClkPM" class="is-active">PM</button>
          </div>
        </div>
        <div class="ots-clk-body">
          <div class="ots-clk-dial" id="otsClkDial">
            <div class="ots-clk-hand" id="otsClkHand"></div>
            <div class="ots-clk-pivot"></div>
            <div id="otsClkNums"></div>
          </div>
          <div class="ots-clk-fine">
            <button type="button" class="ots-clk-nudge" id="otsClkMinSub">−1m</button>
            <span id="otsClkModeHint">Tap an hour</span>
            <button type="button" class="ots-clk-nudge" id="otsClkMinAdd">+1m</button>
          </div>
        </div>
        <div class="ots-cal-foot">
          <button type="button" class="ots-cal-btn clear" id="otsClkClear">Clear</button>
          <button type="button" class="ots-cal-btn today" id="otsClkDone">Set Time</button>
        </div>
      </div>`;
    document.body.appendChild(cBackdrop);

    const hrBtn = cBackdrop.querySelector('#otsClkHrBtn');
    const minBtn = cBackdrop.querySelector('#otsClkMinBtn');
    const amBtn = cBackdrop.querySelector('#otsClkAM');
    const pmBtn = cBackdrop.querySelector('#otsClkPM');
    const handEl = cBackdrop.querySelector('#otsClkHand');
    const numsWrap = cBackdrop.querySelector('#otsClkNums');
    const modeHint = cBackdrop.querySelector('#otsClkModeHint');

    let activeTimeInput = null;
    let activeTimeTrigger = null;
    let clkMode = 'hour'; // 'hour' | 'min'
    let selH12 = 7;
    let selMin = 0;
    let selPM = true;

    function fmt24(h12, m, isPM) {
      let h = h12 % 12;
      if (isPM) h += 12;
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    }
    function fmt12Label(val) {
      if (!val || !val.includes(':')) return '';
      const [hh, mm] = val.split(':').map(Number);
      if (isNaN(hh) || isNaN(mm)) return '';
      const suf = hh >= 12 ? 'PM' : 'AM';
      const h12 = hh % 12 || 12;
      return `${h12}:${String(mm).padStart(2, '0')} ${suf}`;
    }
    function syncTimeTrigger(input, trigger) {
      const labelEl = trigger.querySelector('.ots-date-label');
      const lbl = fmt12Label(input.value);
      if (lbl) {
        labelEl.textContent = lbl;
        trigger.classList.remove('is-placeholder');
      } else {
        labelEl.textContent = 'Select start time';
        trigger.classList.add('is-placeholder');
      }
    }
    function renderClock() {
      hrBtn.textContent = String(selH12).padStart(2, '0');
      minBtn.textContent = String(selMin).padStart(2, '0');
      hrBtn.classList.toggle('is-active', clkMode === 'hour');
      minBtn.classList.toggle('is-active', clkMode === 'min');
      amBtn.classList.toggle('is-active', !selPM);
      pmBtn.classList.toggle('is-active', selPM);
      modeHint.textContent = clkMode === 'hour' ? 'Tap an hour' : 'Tap minutes';

      const angle = clkMode === 'hour' ? ((selH12 % 12) * 30) : (selMin * 6);
      handEl.style.transform = `rotate(${angle}deg)`;

      const R = 86;
      let html = '';
      if (clkMode === 'hour') {
        for (let i = 1; i <= 12; i++) {
          const deg = (i % 12) * 30 - 90;
          const rad = deg * Math.PI / 180;
          const x = Math.round(Math.cos(rad) * R * 10) / 10;
          const y = Math.round(Math.sin(rad) * R * 10) / 10;
          html += `<button type="button" class="ots-clk-num${selH12 === i ? ' is-selected' : ''}" data-val="${i}" style="transform:translate(${x}px,${y}px);">${i}</button>`;
        }
      } else {
        for (let i = 0; i < 12; i++) {
          const m = i * 5;
          const deg = i * 30 - 90;
          const rad = deg * Math.PI / 180;
          const x = Math.round(Math.cos(rad) * R * 10) / 10;
          const y = Math.round(Math.sin(rad) * R * 10) / 10;
          html += `<button type="button" class="ots-clk-num${selMin === m ? ' is-selected' : ''}" data-val="${m}" style="transform:translate(${x}px,${y}px);">${String(m).padStart(2, '0')}</button>`;
        }
      }
      numsWrap.innerHTML = html;
    }
    function closeClock() {
      cBackdrop.classList.remove('is-open');
      if (activeTimeTrigger) activeTimeTrigger.classList.remove('is-open');
    }
    function openClock(input, trigger) {
      activeTimeInput = input;
      activeTimeTrigger = trigger;
      if (input.value && input.value.includes(':')) {
        const [hh, mm] = input.value.split(':').map(Number);
        selPM = hh >= 12;
        selH12 = hh % 12 || 12;
        selMin = isNaN(mm) ? 0 : mm;
      } else {
        selH12 = 7; selMin = 0; selPM = true;
      }
      clkMode = 'hour';
      renderClock();
      trigger.classList.add('is-open');
      cBackdrop.classList.add('is-open');
    }
    function commitTime(val) {
      if (!activeTimeInput || !activeTimeTrigger) return;
      activeTimeInput.value = val;
      syncTimeTrigger(activeTimeInput, activeTimeTrigger);
      activeTimeInput.dispatchEvent(new Event('input', { bubbles: true }));
      activeTimeInput.dispatchEvent(new Event('change', { bubbles: true }));
      closeClock();
    }

    hrBtn.addEventListener('click', () => { clkMode = 'hour'; renderClock(); });
    minBtn.addEventListener('click', () => { clkMode = 'min'; renderClock(); });
    amBtn.addEventListener('click', () => { selPM = false; renderClock(); });
    pmBtn.addEventListener('click', () => { selPM = true; renderClock(); });
    numsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-val]');
      if (!btn) return;
      const v = Number(btn.dataset.val);
      if (clkMode === 'hour') {
        selH12 = v;
        clkMode = 'min';
      } else {
        selMin = v;
      }
      renderClock();
    });
    cBackdrop.querySelector('#otsClkMinSub').addEventListener('click', () => {
      selMin = (selMin + 59) % 60;
      clkMode = 'min';
      renderClock();
    });
    cBackdrop.querySelector('#otsClkMinAdd').addEventListener('click', () => {
      selMin = (selMin + 1) % 60;
      clkMode = 'min';
      renderClock();
    });
    cBackdrop.querySelector('#otsClkClear').addEventListener('click', () => commitTime(''));
    cBackdrop.querySelector('#otsClkDone').addEventListener('click', () => commitTime(fmt24(selH12, selMin, selPM)));
    cBackdrop.addEventListener('click', (e) => { if (e.target === cBackdrop) closeClock(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cBackdrop.classList.contains('is-open')) closeClock(); });

    timeInputs.forEach((input) => {
      const wrap = document.createElement('div');
      wrap.className = 'ots-date-wrap';
      input.parentNode.insertBefore(wrap, input);
      wrap.appendChild(input);
      input.classList.add('ots-native-date-hidden');
      input.setAttribute('tabindex', '-1');

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'ots-date-trigger is-placeholder';
      trigger.innerHTML = `<span class="ots-date-label">Select start time</span>${clkIco}`;
      trigger.setAttribute('aria-label', 'Open clock to pick preferred start time');
      wrap.appendChild(trigger);

      syncTimeTrigger(input, trigger);
      input._otsTimeTrigger = trigger;
      trigger.addEventListener('click', () => openClock(input, trigger));
      input.addEventListener('change', () => syncTimeTrigger(input, trigger));
      if (input.form) {
        input.form.addEventListener('reset', () => setTimeout(() => syncTimeTrigger(input, trigger), 0));
      }
    });
    window.otsFocusTimeTrigger = function (input) {
      if (input && input._otsTimeTrigger) {
        input._otsTimeTrigger.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input._otsTimeTrigger.focus({ preventScroll: true });
      }
    };
  }
})();
