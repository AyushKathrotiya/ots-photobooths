/* ============================================================
   OTS PhotoBooths — Interactive Experience & Scroll Engine
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Set current year */
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Toast Helper */
  const toastEl = document.getElementById('toastMsg');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600);
  }

  /* ============================================================
     1. OPENING ANIMATION — Camera Lens Wheel, Iris & Flash
     ============================================================ */
  const introOverlay = document.getElementById('introOverlay');
  const introCountdown = document.getElementById('introCountdown');
  const introStatus = document.getElementById('introStatus');
  const introSkipBtn = document.getElementById('introSkipBtn');
  const replayIntroBtn = document.getElementById('replayIntroBtn');
  const replayIntroMobileBtn = document.getElementById('replayIntroMobileBtn');
  let introTimeouts = [];

  function clearIntroTimers() {
    introTimeouts.forEach((id) => clearTimeout(id));
    introTimeouts = [];
  }

  function finishIntro() {
    clearIntroTimers();
    if (!introOverlay) return;
    introOverlay.classList.add('is-revealing');
    document.body.classList.remove('intro-active');
    setTimeout(() => {
      introOverlay.classList.add('is-hidden');
      introOverlay.classList.remove('phase-spin', 'phase-flash', 'phase-logo', 'is-revealing');
      if (introCountdown) {
        introCountdown.classList.remove('is-pop');
        introCountdown.textContent = '';
      }
    }, 980);
  }

  function playIntroSequence() {
    if (!introOverlay) return;
    clearIntroTimers();

    if (prefersReducedMotion) {
      finishIntro();
      return;
    }

    // Reset SVG animations cleanly
    introOverlay.classList.remove('is-hidden', 'is-revealing', 'phase-flash', 'phase-logo');
    void introOverlay.offsetWidth;
    // Clone inner SVG to restart CSS keyframe spin reliably on replay
    const svgWrap = introOverlay.querySelector('.intro-lens-wrap');
    const oldSvg = svgWrap ? svgWrap.querySelector('.intro-lens-svg') : null;
    if (oldSvg) {
      const cloned = oldSvg.cloneNode(true);
      svgWrap.replaceChild(cloned, oldSvg);
    }

    document.body.classList.add('intro-active');
    introOverlay.classList.add('phase-spin');
    if (introStatus) introStatus.textContent = 'Focusing Lens…';
    if (introCountdown) {
      introCountdown.textContent = '';
      introCountdown.classList.remove('is-pop');
    }

    // Rapid Shutter Countdown 3 → 2 → 1 → Flash → OTS Logo → Iris Reveal
    const steps = [
      { delay: 480, text: '3', status: 'Ready…' },
      { delay: 980, text: '2', status: 'Hold Your Smile…' },
      { delay: 1480, text: '1', status: 'Say Cheese!' },
    ];

    steps.forEach(({ delay, text, status }) => {
      introTimeouts.push(
        setTimeout(() => {
          if (introCountdown) {
            introCountdown.classList.remove('is-pop');
            void introCountdown.offsetWidth;
            introCountdown.textContent = text;
            introCountdown.classList.add('is-pop');
          }
          if (introStatus) introStatus.textContent = status;
        }, delay)
      );
    });

    // Camera Flash & Brand Reveal
    introTimeouts.push(
      setTimeout(() => {
        if (introCountdown) introCountdown.classList.remove('is-pop');
        introOverlay.classList.add('phase-flash');
        if (introStatus) introStatus.textContent = 'Welcome to OTS PhotoBooths';
      }, 1980)
    );

    introTimeouts.push(
      setTimeout(() => {
        introOverlay.classList.add('phase-logo');
      }, 2120)
    );

    // Iris curtain reveal onto the landing page
    introTimeouts.push(
      setTimeout(() => {
        finishIntro();
      }, 3450)
    );
  }

  if (introSkipBtn) introSkipBtn.addEventListener('click', finishIntro);
  if (replayIntroBtn) replayIntroBtn.addEventListener('click', playIntroSequence);
  if (replayIntroMobileBtn) {
    replayIntroMobileBtn.addEventListener('click', () => {
      closeMobileMenu();
      playIntroSequence();
    });
  }

  // Trigger opening lens sequence on load
  playIntroSequence();

  /* ============================================================
     2. HEADER, MOBILE MENU & ACTIVE NAV
     ============================================================ */
  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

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
      const willOpen = !mobileMenu.classList.contains('is-open');
      navToggle.classList.toggle('is-open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
      mobileMenu.classList.toggle('is-open', willOpen);
      mobileMenu.setAttribute('aria-hidden', String(!willOpen));
      if (siteHeader) siteHeader.classList.toggle('menu-open', willOpen);
    });
    mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMobileMenu));
  }

  /* ============================================================
     3. INTERACTIVE HERO PHOTO BOOTH SIMULATOR
        (3-shot interval countdown + flash + physical strip print!)
     ============================================================ */
  const boothMachine = document.getElementById('boothMachine');
  const boothScreen = document.getElementById('boothScreen');
  const boothScreenImg = document.getElementById('boothScreenImg');
  const boothWebcam = document.getElementById('boothWebcam');
  const boothScreenOverlay = document.getElementById('boothScreenOverlay');
  const boothStartBtn = document.getElementById('boothStartBtn');
  const heroTryBoothBtn = document.getElementById('heroTryBoothBtn');
  const boothHudStatus = document.getElementById('boothHudStatus');
  const boothCountdownOverlay = document.getElementById('boothCountdownOverlay');
  const boothCountdownNum = document.getElementById('boothCountdownNum');
  const boothCountdownTip = document.getElementById('boothCountdownTip');
  const boothPrinterLabel = document.getElementById('boothPrinterLabel');
  const boothOutputStrip = document.getElementById('boothOutputStrip');
  const outputStripFrames = document.getElementById('outputStripFrames');
  const webcamToggleBtn = document.getElementById('webcamToggleBtn');
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const hudDots = [
    document.getElementById('hudDot1'),
    document.getElementById('hudDot2'),
    document.getElementById('hudDot3'),
  ];

  let boothRunning = false;
  let soundEnabled = false;
  let webcamStream = null;
  let audioCtx = null;

  function playShutterTone(type = 'tick') {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === 'flash') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(620, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.14);
        gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.17);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(860, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.07, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.09);
      }
    } catch (_) {
      /* Audio blocked gracefully */
    }
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      soundToggleBtn.textContent = soundEnabled ? 'Sound: On' : 'Sound: Off';
      soundToggleBtn.classList.toggle('is-active', soundEnabled);
      soundToggleBtn.setAttribute('aria-pressed', String(soundEnabled));
      if (soundEnabled) playShutterTone('tick');
    });
  }

  if (webcamToggleBtn) {
    webcamToggleBtn.addEventListener('click', async () => {
      if (webcamStream) {
        webcamStream.getTracks().forEach((t) => t.stop());
        webcamStream = null;
        boothScreen.classList.remove('webcam-active');
        webcamToggleBtn.classList.remove('is-active');
        webcamToggleBtn.textContent = 'Use My Camera';
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast('Camera not available — enjoy Studio Demo mode!');
        return;
      }
      try {
        webcamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
        boothWebcam.srcObject = webcamStream;
        boothScreen.classList.add('webcam-active');
        webcamToggleBtn.classList.add('is-active');
        webcamToggleBtn.textContent = 'Camera Active';
        showToast('Live camera on! Tap Start to snap 3 poses.');
      } catch (_) {
        showToast('Camera access skipped — using Studio Demo portraits.');
      }
    });
  }

  function wait(ms) {
    return new Promise((res) => setTimeout(res, ms));
  }

  function captureFrameSnapshot(fallbackSrc) {
    if (webcamStream && boothWebcam.videoWidth > 0) {
      const canvas = document.createElement('canvas');
      canvas.width = 360;
      canvas.height = 270;
      const ctx = canvas.getContext('2d');
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(boothWebcam, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/jpeg', 0.86);
    }
    return fallbackSrc;
  }

  async function runBoothDemo() {
    if (boothRunning || !boothMachine) return;
    boothRunning = true;

    // Pick 3 lively studio portraits for this demo round
    const pool = [...SAMPLE_PHOTOS].sort(() => Math.random() - 0.5).slice(0, 3);
    const captured = [];

    hudDots.forEach((d) => d && d.classList.remove('is-done'));
    boothScreenOverlay.style.opacity = '0';
    boothScreenOverlay.style.pointerEvents = 'none';
    boothMachine.classList.add('is-capturing');
    boothPrinterLabel.textContent = 'Capturing Poses…';

    for (let i = 0; i < 3; i++) {
      boothHudStatus.textContent = `Pose ${i + 1} / 3`;
      if (!webcamStream && boothScreenImg) {
        boothScreenImg.src = pool[i];
      }
      boothCountdownTip.textContent = `Pose ${i + 1} of 3 — Get Ready!`;
      boothCountdownOverlay.classList.add('is-visible');

      for (let count = 3; count >= 1; count--) {
        boothCountdownNum.textContent = String(count);
        playShutterTone('tick');
        await wait(620);
      }

      // Flash!
      boothCountdownOverlay.classList.remove('is-visible');
      boothMachine.classList.remove('is-flashing');
      void boothMachine.offsetWidth;
      boothMachine.classList.add('is-flashing');
      playShutterTone('flash');

      const snap = captureFrameSnapshot(pool[i]);
      captured.push(snap);
      if (hudDots[i]) hudDots[i].classList.add('is-done');
      boothHudStatus.textContent = `Snapped ${i + 1}!`;

      if (i < 2) {
        await wait(520);
        boothHudStatus.textContent = 'Next Pose…';
        await wait(380);
      }
    }

    // Developing & printing phase
    boothHudStatus.textContent = 'Printing…';
    boothPrinterLabel.textContent = 'Printing 2×6 Strip…';
    await wait(680);

    // Update physical emerging strip and animate slide out
    if (outputStripFrames) {
      outputStripFrames.innerHTML = captured
        .map((src, idx) => `<img src="${src}" alt="Your captured pose ${idx + 1}" class="strip-photo" />`)
        .join('');
    }
    boothOutputStrip.classList.remove('is-printing');
    void boothOutputStrip.offsetWidth;
    boothOutputStrip.classList.add('is-printing');

    await wait(950);
    boothMachine.classList.remove('is-capturing');
    boothHudStatus.textContent = 'Printed!';
    boothPrinterLabel.textContent = 'Your Strip Is Ready!';
    boothStartBtn.textContent = 'Snap Another Strip';
    boothScreenOverlay.style.opacity = '1';
    boothScreenOverlay.style.pointerEvents = 'auto';
    showToast('Your 3-pose OTS strip just printed out!');
    boothRunning = false;
  }

  if (boothStartBtn) boothStartBtn.addEventListener('click', runBoothDemo);
  if (heroTryBoothBtn) {
    heroTryBoothBtn.addEventListener('click', () => {
      const target = document.getElementById('heroBoothStage');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(runBoothDemo, 320);
    });
  }
  if (boothOutputStrip) {
    boothOutputStrip.addEventListener('click', () => openLayoutModal('strip-3-vertical'));
    boothOutputStrip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLayoutModal('strip-3-vertical');
      }
    });
  }

  /* ============================================================
     4. SCROLL-DRIVEN "HOW IT WORKS" STORYBOARD
     ============================================================ */
  const stepCards = Array.from(document.querySelectorAll('.process-step'));
  const procScenes = Array.from(document.querySelectorAll('.proc-scene'));
  const procDots = Array.from(document.querySelectorAll('.proc-dot'));
  const procPhaseTag = document.getElementById('procPhaseTag');
  const procSimTitle = document.getElementById('procSimTitle');
  const procSimDesc = document.getElementById('procSimDesc');
  const procFlashOverlay = document.getElementById('procFlashOverlay');
  const simTimerNum = document.getElementById('simTimerNum');
  const simJumpTimerBtn = document.getElementById('simJumpTimerBtn');

  const stepMeta = [
    {
      tag: 'Step 01 of 04',
      title: 'Tap the Touchscreen Display',
      desc: 'Your guest taps Start right on the booth screen — no apps, no waiting, zero confusion.',
    },
    {
      tag: 'Step 02 of 04',
      title: '3-Shot Interval Countdown',
      desc: 'A clear 3 · 2 · 1 timer runs before each of the 3 photos so everyone switches poses comfortably.',
    },
    {
      tag: 'Step 03 of 04',
      title: 'Instant Glossy Thermal Print',
      desc: 'The built-in studio printer arranges your shots into your OTS frame and slides out a crisp print.',
    },
    {
      tag: 'Step 04 of 04',
      title: 'Collect & Keep Forever',
      desc: 'Guests return straight to the party holding a tangible, branded keepsake from your celebration.',
    },
  ];

  let activeStepIdx = -1;
  let simCountdownTimer = null;

  function setActiveProcessStep(idx) {
    if (idx === activeStepIdx || idx < 0 || idx >= stepMeta.length) return;
    activeStepIdx = idx;

    stepCards.forEach((c, i) => c.classList.toggle('is-active', i === idx));
    procScenes.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    procDots.forEach((d, i) => d.classList.toggle('is-active', i === idx));

    if (procPhaseTag) procPhaseTag.textContent = stepMeta[idx].tag;
    if (procSimTitle) procSimTitle.textContent = stepMeta[idx].title;
    if (procSimDesc) procSimDesc.textContent = stepMeta[idx].desc;

    clearInterval(simCountdownTimer);
    if (idx === 1 && simTimerNum) {
      let c = 3;
      simTimerNum.textContent = String(c);
      simCountdownTimer = setInterval(() => {
        c = c > 1 ? c - 1 : 3;
        simTimerNum.textContent = String(c);
        if (c === 3 && procFlashOverlay) {
          procFlashOverlay.classList.remove('is-flash');
          void procFlashOverlay.offsetWidth;
          procFlashOverlay.classList.add('is-flash');
        }
      }, 950);
    }
  }

  stepCards.forEach((card) => {
    const idx = Number(card.dataset.step);
    card.addEventListener('click', () => setActiveProcessStep(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setActiveProcessStep(idx);
      }
    });
  });

  if (simJumpTimerBtn) {
    simJumpTimerBtn.addEventListener('click', () => setActiveProcessStep(1));
  }

  setActiveProcessStep(0);

  /* Activate steps automatically on scroll using IntersectionObserver */
  const processObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.step);
          setActiveProcessStep(idx);
        }
      });
    },
    { rootMargin: '-38% 0px -42% 0px', threshold: 0.1 }
  );
  stepCards.forEach((card) => processObserver.observe(card));

  /* ============================================================
     5. TABBED 15-LAYOUT CATALOGUE & LIGHTBOX MODAL
     ============================================================ */
  const catTabsContainer = document.getElementById('catTabs');
  const catHeading = document.getElementById('catHeading');
  const catSubtitle = document.getElementById('catSubtitle');
  const layoutsGrid = document.getElementById('layoutsGrid');
  const modeBlueprintBtn = document.getElementById('modeBlueprintBtn');
  const modePhotoBtn = document.getElementById('modePhotoBtn');
  const inpLayout = document.getElementById('inpLayout');

  let currentCategory = 'strips';
  let currentViewMode = 'blueprint';
  let modalLayoutId = null;

  /* Populate Booking Dropdown with all 15 exact layouts */
  if (inpLayout) {
    OTS_LAYOUTS.forEach((l) => {
      const cat = LAYOUT_CATEGORIES.find((c) => c.id === l.category);
      const opt = document.createElement('option');
      opt.value = `${cat ? cat.label : l.category} — ${l.name} (${l.size})`;
      opt.textContent = `${cat ? cat.label : l.category}: ${l.name} (${l.size})`;
      inpLayout.appendChild(opt);
    });
  }

  /* Render Category Tabs */
  function renderCategoryTabs() {
    if (!catTabsContainer) return;
    catTabsContainer.innerHTML = LAYOUT_CATEGORIES.map(
      (cat) => `
      <button
        type="button"
        role="tab"
        aria-selected="${cat.id === currentCategory}"
        class="cat-tab ${cat.id === currentCategory ? 'is-active' : ''}"
        data-cat="${cat.id}"
      >
        <span>${cat.label}</span>
        <span class="cat-count">${cat.count}</span>
      </button>`
    ).join('');

    catTabsContainer.querySelectorAll('.cat-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCategory = btn.dataset.cat;
        renderCategoryTabs();
        renderLayoutsGrid();
      });
    });
  }

  /* Render Cards for Selected Category */
  function renderLayoutsGrid() {
    if (!layoutsGrid) return;
    const cat = LAYOUT_CATEGORIES.find((c) => c.id === currentCategory) || LAYOUT_CATEGORIES[0];
    if (catHeading) catHeading.textContent = cat.catalogueTitle;
    if (catSubtitle) catSubtitle.textContent = cat.subtitle;

    const items = currentCategory === 'all'
      ? OTS_LAYOUTS
      : OTS_LAYOUTS.filter((l) => l.category === currentCategory);

    layoutsGrid.className = 'layouts-grid';
    if (items.length === 2) layoutsGrid.classList.add('count-2');
    else if (items.length === 3) layoutsGrid.classList.add('count-3');
    else if (items.length === 4) layoutsGrid.classList.add('count-4');

    layoutsGrid.innerHTML = items
      .map(
        (layout, idx) => `
      <article class="layout-card reveal is-visible" style="transition-delay:${Math.min(idx * 45, 220)}ms;" data-layout-id="${layout.id}" tabindex="0">
        <div class="layout-card-head">
          <div>
            <span class="layout-code">Layout ${layout.code}</span>
            <h4 class="layout-card-title">${layout.name}</h4>
          </div>
          <span class="layout-size-tag">${layout.size}</span>
        </div>

        <div class="layout-preview-stage">
          ${renderPrintFrameHTML(layout, currentViewMode, 1)}
        </div>

        <div class="layout-card-foot">
          <span class="layout-poses-info">${layout.poses} ${layout.poses === 1 ? 'Pose' : 'Poses'} • ${layout.orientation}</span>
          <span class="layout-pick-link">Preview →</span>
        </div>
      </article>`
      )
      .join('');

    layoutsGrid.querySelectorAll('.layout-card').forEach((card) => {
      const id = card.dataset.layoutId;
      card.addEventListener('click', () => openLayoutModal(id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLayoutModal(id);
        }
      });
    });
  }

  function setViewMode(mode) {
    currentViewMode = mode;
    if (modeBlueprintBtn) modeBlueprintBtn.classList.toggle('is-active', mode === 'blueprint');
    if (modePhotoBtn) modePhotoBtn.classList.toggle('is-active', mode === 'photo');
    renderLayoutsGrid();
    if (modalLayoutId && layoutModal.classList.contains('is-open')) {
      updateModalPreview();
    }
  }

  if (modeBlueprintBtn) modeBlueprintBtn.addEventListener('click', () => setViewMode('blueprint'));
  if (modePhotoBtn) modePhotoBtn.addEventListener('click', () => setViewMode('photo'));

  /* Modal Logic */
  const layoutModal = document.getElementById('layoutModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalPreviewBox = document.getElementById('modalPreviewBox');
  const modalCode = document.getElementById('modalCode');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSize = document.getElementById('modalSize');
  const modalPoses = document.getElementById('modalPoses');
  const modalOrient = document.getElementById('modalOrient');
  const modalBrand = document.getElementById('modalBrand');
  const modalIdeal = document.getElementById('modalIdeal');
  const modalBookBtn = document.getElementById('modalBookBtn');
  const modalToggleModeBtn = document.getElementById('modalToggleModeBtn');

  function updateModalPreview() {
    const layout = OTS_LAYOUTS.find((l) => l.id === modalLayoutId);
    if (!layout || !modalPreviewBox) return;
    modalPreviewBox.innerHTML = renderPrintFrameHTML(layout, currentViewMode, 1.06);
    if (modalToggleModeBtn) {
      modalToggleModeBtn.textContent = currentViewMode === 'blueprint' ? 'Switch to Photo View' : 'Switch to Blueprint';
    }
  }

  function openLayoutModal(id) {
    const layout = OTS_LAYOUTS.find((l) => l.id === id);
    if (!layout || !layoutModal) return;
    modalLayoutId = id;
    const cat = LAYOUT_CATEGORIES.find((c) => c.id === layout.category);

    modalCode.textContent = `${cat ? cat.label : layout.category} • Layout ${layout.code}`;
    modalTitle.textContent = layout.name;
    modalDesc.textContent = layout.description;
    modalSize.textContent = layout.size;
    modalPoses.textContent = `${layout.poses} ${layout.poses === 1 ? 'Pose' : 'Poses'}`;
    modalOrient.textContent = layout.orientation;
    modalBrand.textContent = layout.brandSpot;
    modalIdeal.textContent = layout.idealFor;

    updateModalPreview();
    layoutModal.classList.add('is-open');
    layoutModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLayoutModal() {
    if (!layoutModal) return;
    layoutModal.classList.remove('is-open');
    layoutModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeLayoutModal);
  if (layoutModal) {
    layoutModal.addEventListener('click', (e) => {
      if (e.target === layoutModal) closeLayoutModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && layoutModal && layoutModal.classList.contains('is-open')) {
      closeLayoutModal();
    }
  });

  if (modalToggleModeBtn) {
    modalToggleModeBtn.addEventListener('click', () => {
      setViewMode(currentViewMode === 'blueprint' ? 'photo' : 'blueprint');
    });
  }

  if (modalBookBtn) {
    modalBookBtn.addEventListener('click', () => {
      const layout = OTS_LAYOUTS.find((l) => l.id === modalLayoutId);
      if (layout && inpLayout) {
        const cat = LAYOUT_CATEGORIES.find((c) => c.id === layout.category);
        const matchVal = `${cat ? cat.label : layout.category} — ${layout.name} (${layout.size})`;
        inpLayout.value = matchVal;
      }
      closeLayoutModal();
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
      showToast(`${layout ? layout.name : 'Layout'} selected in inquiry form!`);
    });
  }

  renderCategoryTabs();
  renderLayoutsGrid();

  /* ============================================================
     6. CREATIVE ON-SCROLL ENGINE
        (Film progress bar, floating object parallax, rotating dials,
         35mm reel scroll drift, header state, shutter reveal)
     ============================================================ */
  const filmProgressFill = document.getElementById('filmProgressFill');
  const filmReelTrack = document.getElementById('filmReelTrack');
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
  const rotatingDials = Array.from(document.querySelectorAll('[data-rotate]'));

  let ticking = false;
  function updateScrollEffects() {
    const sy = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, sy / docHeight)) : 0;

    // 1. Filmstrip scroll bar
    if (filmProgressFill) {
      filmProgressFill.style.width = `${(progress * 100).toFixed(2)}%`;
    }

    // 2. Header blur/solid transition
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', sy > 36);
    }

    if (!prefersReducedMotion) {
      // 3. Horizontal 35mm film reel drift synced directly to scroll
      if (filmReelTrack) {
        const drift = -(sy * 0.24) % 720;
        filmReelTrack.style.transform = `translate3d(${drift.toFixed(1)}px, 0, 0)`;
      }

      // 4. Tiny floating background objects subtle vertical parallax (preserves spin/bob/tilt transform!)
      parallaxItems.forEach((el) => {
        const factor = parseFloat(el.dataset.parallax) || 0.05;
        const shift = sy * factor;
        el.style.translate = `0 ${shift.toFixed(1)}px`;
      });

      // 5. Rotating camera aperture dials
      rotatingDials.forEach((el) => {
        const rate = parseFloat(el.dataset.rotate) || 0.15;
        el.style.transform = `rotate(${(sy * rate).toFixed(1)}deg)`;
      });
    }

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  /* IntersectionObserver for shutter-focus reveals */
  const revealEls = document.querySelectorAll('.reveal, .reveal-arch');
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ============================================================
     7. COPY BUTTONS & WHATSAPP / EMAIL INQUIRY FORM
     ============================================================ */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy || '';
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied: ${val}`);
      } catch (_) {
        showToast(`Select & copy: ${val}`);
      }
    });
  });

  function buildInquiryMessage() {
    const name = (document.getElementById('inpName').value || 'Guest').trim();
    const phone = (document.getElementById('inpPhone').value || '').trim();
    const date = document.getElementById('inpDate').value || 'To be finalised';
    const eventType = document.getElementById('inpEvent').value;
    const layout = document.getElementById('inpLayout').value;
    const notes = (document.getElementById('inpNotes').value || '').trim();

    return [
      `Hi OTS PhotoBooths! I'd love to book your photo booth in Mumbai.`,
      ``,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Event: ${eventType}`,
      `• Date: ${date}`,
      `• Preferred Layout: ${layout}`,
      notes ? `• Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  }

  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = encodeURIComponent(buildInquiryMessage());
      window.open(`https://wa.me/918779615864?text=${msg}`, '_blank', 'noopener');
      showToast('Opening WhatsApp with your event enquiry!');
    });
  }

  const sendEmailBtn = document.getElementById('sendEmailBtn');
  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', () => {
      const name = (document.getElementById('inpName').value || 'Event Inquiry').trim();
      const subject = encodeURIComponent(`OTS PhotoBooths Booking Inquiry — ${name}`);
      const body = encodeURIComponent(buildInquiryMessage());
      window.location.href = `mailto:ots.photobooths@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email app addressed to ots.photobooths@gmail.com');
    });
  }
});
