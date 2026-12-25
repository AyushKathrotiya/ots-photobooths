/* ============================================================
   OTS PhotoBooths — Interactive 3D Model: B3 · Mahogany Victorian
   Faithfully modelled from the attached real booth photograph:
   - Curved Victorian crown-top mahogany cabinet with raised bevels
   - Square brushed-brass camera lens plate + optical glass + hex iris
   - Live glowing "Tap to Start" touchscreen display
   - Rear arched dark-walnut door with warm glowing "Photo Booth" neon
   - Rear brass hinges (2), brass keyhole plate & bottom eyelet port
   - Bottom L-shaped brass corner brackets
   - 4 splayed turned Victorian mahogany legs (LatheGeometry with beads),
     horizontal stretcher rails & brushed brass ferrule feet
   ============================================================ */

(function initBooth3D() {
  const mount = document.getElementById('booth3dCanvas');
  if (!mount) return;

  function renderFallback() {
    mount.innerHTML = `
      <div class="booth3d-fallback">
        <img src="assets/booth-b3-reference.jpg" alt="OTS B3 Mahogany Victorian Photo Booth" />
      </div>`;
  }

  if (typeof THREE === 'undefined') {
    renderFallback();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (_) {
    renderFallback();
    return;
  }

  const width = mount.clientWidth || 460;
  const height = mount.clientHeight || 540;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  mount.innerHTML = '';
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
  camera.position.set(0.35, 1.05, 8.6);
  camera.lookAt(0, -0.15, 0);

  /* ---- Warm Editorial Studio Lighting ---- */
  scene.add(new THREE.AmbientLight(0xfff1dc, 0.72));

  const keyLight = new THREE.DirectionalLight(0xffe9c7, 1.85);
  keyLight.position.set(4.5, 6.2, 6.0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.radius = 4;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffcf91, 1.15);
  rimLight.position.set(-5.0, 3.8, -5.5);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xf3d8c4, 0.65);
  fillLight.position.set(-4.0, 1.0, 4.5);
  scene.add(fillLight);

  const rearGlowLight = new THREE.PointLight(0xffb454, 1.15, 5.2, 2);
  rearGlowLight.position.set(0, 0.72, -1.35);
  scene.add(rearGlowLight);

  /* ---- Procedural Canvas Textures ---- */
  function createMahoganyTexture(darkTone = false) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    if (darkTone) {
      grad.addColorStop(0, '#2b130a');
      grad.addColorStop(0.5, '#3b1a0e');
      grad.addColorStop(1, '#240f08');
    } else {
      grad.addColorStop(0, '#6a2d18');
      grad.addColorStop(0.35, '#81381f');
      grad.addColorStop(0.68, '#622715');
      grad.addColorStop(1, '#78331c');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Organic vertical grain streaks
    for (let i = 0; i < 420; i++) {
      const x = Math.random() * 512;
      const w = 0.6 + Math.random() * 2.4;
      const alpha = darkTone ? 0.04 + Math.random() * 0.08 : 0.05 + Math.random() * 0.12;
      ctx.strokeStyle = i % 3 === 0 ? `rgba(28, 8, 3, ${alpha})` : `rgba(148, 72, 38, ${alpha * 0.75})`;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      const wobble = (Math.random() - 0.5) * 14;
      ctx.bezierCurveTo(x + wobble, 170, x - wobble, 340, x + (Math.random() - 0.5) * 8, 512);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function createBrassTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, '#e8cb7a');
    grad.addColorStop(0.35, '#c1963c');
    grad.addColorStop(0.65, '#edd58e');
    grad.addColorStop(1, '#9d7222');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      ctx.fillStyle = `rgba(255, 245, 210, ${Math.random() * 0.08})`;
      ctx.fillRect(0, y, 256, 1);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createTouchscreenTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 420;
    const ctx = c.getContext('2d');
    // Subtle satin glass screen gradient matching photo-1.jpg
    const g = ctx.createLinearGradient(0, 0, 512, 420);
    g.addColorStop(0, '#9fa2a7');
    g.addColorStop(0.45, '#7e8186');
    g.addColorStop(1, '#585a5e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 420);

    // Subtle soft diagonal reflection sheen
    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(290, 0);
    ctx.lineTo(140, 420);
    ctx.lineTo(0, 420);
    ctx.closePath();
    ctx.fill();

    // Fine inner glow border
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, 484, 392);

    // OTS micro watermark
    ctx.fillStyle = 'rgba(255, 248, 232, 0.72)';
    ctx.font = '600 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('OTS PhotoBooths', 256, 128);

    // Crisp "Tap to Start" centered label matching booth photo
    ctx.fillStyle = '#fffdf8';
    ctx.font = '600 44px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('Tap to Start', 256, 224);

    // Underline bar
    ctx.fillStyle = 'rgba(255, 250, 235, 0.85)';
    ctx.fillRect(194, 248, 124, 3.5);

    // Tiny hint below
    ctx.fillStyle = 'rgba(255, 245, 225, 0.78)';
    ctx.font = '500 18px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('3 Poses  •  Instant Print', 256, 304);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createRearNeonTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 680;
    const ctx = c.getContext('2d');
    // Dark espresso-walnut inset door background
    const g = ctx.createRadialGradient(256, 290, 40, 256, 340, 380);
    g.addColorStop(0, '#361a0e');
    g.addColorStop(1, '#180a04');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 680);

    // Warm golden-amber neon Camera Icon
    ctx.save();
    ctx.strokeStyle = '#ffd991';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = '#ffae42';
    ctx.shadowBlur = 28;

    // Camera body rounded rect
    const rx = 186, ry = 148, rw = 140, rh = 98, rad = 18;
    ctx.beginPath();
    ctx.moveTo(rx + rad, ry);
    ctx.lineTo(rx + rw - rad, ry);
    ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rad);
    ctx.lineTo(rx + rw, ry + rh - rad);
    ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rad, ry + rh);
    ctx.lineTo(rx + rad, ry + rh);
    ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rad);
    ctx.lineTo(rx, ry + rad);
    ctx.quadraticCurveTo(rx, ry, rx + rad, ry);
    ctx.closePath();
    ctx.stroke();

    // Camera top viewfinder bump
    ctx.beginPath();
    ctx.moveTo(222, ry);
    ctx.lineTo(234, ry - 20);
    ctx.lineTo(278, ry - 20);
    ctx.lineTo(290, ry);
    ctx.stroke();

    // Camera lens ring
    ctx.beginPath();
    ctx.arc(256, ry + 50, 28, 0, Math.PI * 2);
    ctx.stroke();

    // Tiny flash dot
    ctx.fillStyle = '#ffe9ba';
    ctx.beginPath();
    ctx.arc(302, ry + 24, 5, 0, Math.PI * 2);
    ctx.fill();

    // Neon cursive "Photo" / "Booth"
    ctx.fillStyle = '#fff5dc';
    ctx.shadowColor = '#ffae42';
    ctx.shadowBlur = 32;
    ctx.font = 'italic 700 84px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.fillText('Photo', 256, 368);
    ctx.fillText('Booth', 256, 466);

    // Extra soft white core pass
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#fffdf7';
    ctx.fillText('Photo', 256, 368);
    ctx.fillText('Booth', 256, 466);
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createLensGlassTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(112, 104, 12, 128, 128, 124);
    g.addColorStop(0, '#04050a');
    g.addColorStop(0.28, '#131d36');
    g.addColorStop(0.45, '#2b4d7c');
    g.addColorStop(0.68, '#0c1220');
    g.addColorStop(1, '#020307');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    // Hexagonal aperture lines
    ctx.strokeStyle = 'rgba(155, 190, 238, 0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const x = 128 + Math.cos(a) * 56;
      const y = 128 + Math.sin(a) * 56;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    // Specular pill highlight
    ctx.fillStyle = 'rgba(255,255,255,0.58)';
    ctx.save();
    ctx.translate(88, 86);
    ctx.rotate(-0.6);
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /* ---- Materials ---- */
  const mahoganyTex = createMahoganyTexture(false);
  const darkWalnutTex = createMahoganyTexture(true);
  const brassTex = createBrassTexture();
  const screenTex = createTouchscreenTexture();
  const neonBackTex = createRearNeonTexture();
  const lensTex = createLensGlassTexture();

  const matMahogany = new THREE.MeshStandardMaterial({
    map: mahoganyTex,
    roughness: 0.42,
    metalness: 0.08,
  });

  const matMahoganyDark = new THREE.MeshStandardMaterial({
    map: darkWalnutTex,
    roughness: 0.48,
    metalness: 0.06,
  });

  const matBrass = new THREE.MeshStandardMaterial({
    map: brassTex,
    color: 0xe6c873,
    roughness: 0.26,
    metalness: 0.86,
  });

  const matDarkMetal = new THREE.MeshStandardMaterial({
    color: 0x161414,
    roughness: 0.38,
    metalness: 0.72,
  });

  const matScreen = new THREE.MeshStandardMaterial({
    map: screenTex,
    roughness: 0.16,
    metalness: 0.1,
    emissive: 0x262426,
    emissiveIntensity: 0.28,
  });

  const matRearNeon = new THREE.MeshStandardMaterial({
    map: neonBackTex,
    emissiveMap: neonBackTex,
    emissive: 0xffd28c,
    emissiveIntensity: 0.92,
    roughness: 0.32,
  });

  const matLensGlass = new THREE.MeshStandardMaterial({
    map: lensTex,
    roughness: 0.08,
    metalness: 0.35,
  });

  /* ---- Root Booth Group ---- */
  const booth = new THREE.Group();
  booth.position.y = -0.15;
  scene.add(booth);

  /* ---- 1. Curved Victorian Crown-Top Mahogany Cabinet ---- */
  const cabW = 2.08;
  const halfW = cabW / 2;
  const cabShape = new THREE.Shape();
  cabShape.moveTo(-halfW, 0);
  cabShape.lineTo(halfW, 0);
  cabShape.lineTo(halfW, 2.38);
  // Sweeping Victorian ogee crown curve across top
  cabShape.bezierCurveTo(halfW * 0.62, 2.42, halfW * 0.38, 2.84, 0, 2.88);
  cabShape.bezierCurveTo(-halfW * 0.38, 2.84, -halfW * 0.62, 2.42, -halfW, 2.38);
  cabShape.closePath();

  const cabGeo = new THREE.ExtrudeGeometry(cabShape, {
    depth: 0.94,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.04,
    bevelSegments: 4,
    curveSegments: 28,
  });
  cabGeo.center();
  // Normalize texture UV scaling for ExtrudeGeometry so mahogany grain looks crisp
  const cabPos = cabGeo.attributes.position;
  const cabUv = cabGeo.attributes.uv;
  for (let i = 0; i < cabPos.count; i++) {
    cabUv.setXY(i, cabPos.getX(i) * 0.35 + 0.5, cabPos.getY(i) * 0.28 + 0.5);
  }
  const cabinet = new THREE.Mesh(cabGeo, matMahogany);
  cabinet.position.y = 1.24;
  cabinet.castShadow = true;
  cabinet.receiveShadow = true;
  booth.add(cabinet);

  /* Subtle Front Raised Molding Arch */
  const moldShape = new THREE.Shape();
  const mw = 0.88;
  moldShape.moveTo(-mw, 0.14);
  moldShape.lineTo(mw, 0.14);
  moldShape.lineTo(mw, 2.18);
  moldShape.bezierCurveTo(mw * 0.55, 2.22, mw * 0.35, 2.58, 0, 2.62);
  moldShape.bezierCurveTo(-mw * 0.35, 2.58, -mw * 0.55, 2.22, -mw, 2.18);
  moldShape.closePath();
  const moldGeo = new THREE.ExtrudeGeometry(moldShape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 2,
    curveSegments: 24,
  });
  moldGeo.center();
  const moldPos = moldGeo.attributes.position;
  const moldUv = moldGeo.attributes.uv;
  for (let i = 0; i < moldPos.count; i++) {
    moldUv.setXY(i, moldPos.getX(i) * 0.4 + 0.5, moldPos.getY(i) * 0.32 + 0.5);
  }
  const frontMold = new THREE.Mesh(moldGeo, matMahogany);
  frontMold.position.set(0, 1.2, 0.51);
  booth.add(frontMold);

  /* ---- 2. Brass Plate Camera Lens (Front Upper) ---- */
  const lensGroup = new THREE.Group();
  lensGroup.position.set(0, 1.88, 0.56);
  booth.add(lensGroup);

  const plateGeo = new THREE.BoxGeometry(0.62, 0.62, 0.045);
  const plate = new THREE.Mesh(plateGeo, matBrass);
  lensGroup.add(plate);

  // 4 corner brass screws
  const screwGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.022, 12);
  screwGeo.rotateX(Math.PI / 2);
  [[-0.24, 0.24], [0.24, 0.24], [-0.24, -0.24], [0.24, -0.24]].forEach(([sx, sy]) => {
    const screw = new THREE.Mesh(screwGeo, matBrass);
    screw.position.set(sx, sy, 0.028);
    lensGroup.add(screw);
  });

  // Outer brass bezel ring around lens
  const bezelRing = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.028, 16, 40), matBrass);
  bezelRing.position.z = 0.032;
  lensGroup.add(bezelRing);

  // Stepped black lens barrel
  const barrel1 = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.215, 0.09, 36), matDarkMetal);
  barrel1.rotation.x = Math.PI / 2;
  barrel1.position.z = 0.055;
  lensGroup.add(barrel1);

  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.012, 12, 32), matBrass);
  innerRing.position.z = 0.102;
  lensGroup.add(innerRing);

  // Coated optical glass face
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.162, 36), matLensGlass);
  glass.position.z = 0.103;
  lensGroup.add(glass);

  /* ---- 3. Recessed Touchscreen Display (Front Lower) ---- */
  const bezelGeo = new THREE.BoxGeometry(1.6, 1.3, 0.05);
  const screenBezel = new THREE.Mesh(bezelGeo, matDarkMetal);
  screenBezel.position.set(0, 0.72, 0.528);
  booth.add(screenBezel);

  const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.46, 1.16), matScreen);
  screenPlane.position.set(0, 0.72, 0.556);
  booth.add(screenPlane);

  // Thin warm-gold accent strip inside screen top bezel
  const bezelAccent = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.018, 0.056), matBrass);
  bezelAccent.position.set(0, 1.365, 0.529);
  booth.add(bezelAccent);

  /* ---- 4. Rear Arched Dark Door + Glowing "Photo Booth" Neon ---- */
  const doorW = 1.48;
  const dwHalf = doorW / 2;
  const doorShape = new THREE.Shape();
  doorShape.moveTo(-dwHalf, 0);
  doorShape.lineTo(dwHalf, 0);
  doorShape.lineTo(dwHalf, 1.66);
  doorShape.bezierCurveTo(dwHalf * 0.55, 1.98, -dwHalf * 0.55, 1.98, -dwHalf, 1.66);
  doorShape.closePath();

  // Outer carved dark-mahogany arch frame behind cabinet back
  const rearFrame = new THREE.Mesh(
    new THREE.ExtrudeGeometry(doorShape, { depth: 0.024, bevelEnabled: false }),
    matMahoganyDark
  );
  rearFrame.rotation.y = Math.PI;
  rearFrame.scale.set(1.06, 1.04, 1);
  rearFrame.position.set(0, 0.125, -0.506);
  booth.add(rearFrame);

  // Glowing neon door panel positioned cleanly on the exterior face (-Z beyond frame)
  const doorGeo = new THREE.ShapeGeometry(doorShape, 24);
  const dPos = doorGeo.attributes.position;
  const dUv = doorGeo.attributes.uv;
  for (let i = 0; i < dPos.count; i++) {
    const u = (dPos.getX(i) + dwHalf) / doorW;
    const v = dPos.getY(i) / 1.98;
    dUv.setXY(i, u, v);
  }
  const rearDoor = new THREE.Mesh(doorGeo, matRearNeon);
  rearDoor.rotation.y = Math.PI;
  rearDoor.position.set(0, 0.16, -0.538);
  booth.add(rearDoor);

  // Rear Brass Hinges (2 on left side when viewed from behind -> +X in world)
  [0.52, 1.56].forEach((hy) => {
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.19, 14), matBrass);
    hinge.position.set(0.76, hy, -0.548);
    booth.add(hinge);
  });

  // Rear Brass Keyhole Lock Plate (right side when viewed from behind -> -X in world)
  const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.22, 0.028), matBrass);
  lockPlate.position.set(-0.62, 1.06, -0.546);
  booth.add(lockPlate);
  const keyhole = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.034, 12), matDarkMetal);
  keyhole.rotation.x = Math.PI / 2;
  keyhole.position.set(-0.62, 1.09, -0.556);
  booth.add(keyhole);

  // Rear Bottom Brass Eyelet / Power Port
  const eyeletOuter = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.015, 12, 24), matBrass);
  eyeletOuter.position.set(0, -0.02, -0.542);
  booth.add(eyeletOuter);
  const eyeletInner = new THREE.Mesh(new THREE.CircleGeometry(0.056, 20), matDarkMetal);
  eyeletInner.rotation.y = Math.PI;
  eyeletInner.position.set(0, -0.02, -0.54);
  booth.add(eyeletInner);

  /* ---- 5. Brass Corner Brackets (Bottom Left & Right, Front & Back) ---- */
  function addCornerBracket(xSign, zSign) {
    const g = new THREE.Group();
    const a = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.055, 0.04), matBrass);
    a.position.set(xSign * -0.055, 0, 0);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.16, 0.04), matBrass);
    b.position.set(0, 0.055, 0);
    g.add(a, b);
    g.position.set(xSign * 1.055, -0.17, zSign * 0.515);
    booth.add(g);
  }
  addCornerBracket(-1, 1);
  addCornerBracket(1, 1);
  addCornerBracket(-1, -1);
  addCornerBracket(1, -1);

  /* ---- 6. Beveled Mahogany Platform Base ---- */
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.14, 0.96), matMahoganyDark);
  plinth.position.y = -0.28;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  booth.add(plinth);

  /* ---- 7. 4 Splayed Turned Victorian Mahogany Legs (LatheGeometry!) ---- */
  const legPoints = [
    new THREE.Vector2(0.055, 0.0),    // bottom brass meets wood
    new THREE.Vector2(0.068, 0.08),
    new THREE.Vector2(0.088, 0.18),   // lower bead start
    new THREE.Vector2(0.118, 0.24),   // lower decorative bobbin ring
    new THREE.Vector2(0.082, 0.30),
    new THREE.Vector2(0.066, 0.72),   // mid taper
    new THREE.Vector2(0.078, 1.38),
    new THREE.Vector2(0.112, 1.54),   // upper decorative bobbin ring
    new THREE.Vector2(0.078, 1.66),
    new THREE.Vector2(0.088, 1.92),
    new THREE.Vector2(0.122, 2.02),   // top collar bead
    new THREE.Vector2(0.095, 2.18),
    new THREE.Vector2(0.095, 2.38),
  ];
  const legGeo = new THREE.LatheGeometry(legPoints, 20);
  const footGeo = new THREE.CylinderGeometry(0.064, 0.058, 0.11, 18);

  const legConfigs = [
    { top: [-0.62, -0.34, 0.26], bot: [-1.14, -2.62, 0.62] },
    { top: [0.62, -0.34, 0.26], bot: [1.14, -2.62, 0.62] },
    { top: [-0.62, -0.34, -0.26], bot: [-1.14, -2.62, -0.62] },
    { top: [0.62, -0.34, -0.26], bot: [1.14, -2.62, -0.62] },
  ];

  const legMidPoints = [];
  legConfigs.forEach(({ top, bot }) => {
    const start = new THREE.Vector3(...bot);
    const end = new THREE.Vector3(...top);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();

    const legGroup = new THREE.Group();
    const legMesh = new THREE.Mesh(legGeo, matMahogany);
    legMesh.scale.y = len / 2.38;
    legMesh.castShadow = true;
    legGroup.add(legMesh);

    // Brass ferrule foot
    const foot = new THREE.Mesh(footGeo, matBrass);
    foot.position.y = -0.04;
    legGroup.add(foot);

    legGroup.position.copy(start);
    legGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    booth.add(legGroup);

    // Save rail anchor at ~32% height from bottom
    legMidPoints.push(new THREE.Vector3().lerpVectors(start, end, 0.34));
  });

  // Horizontal stretcher crossbars between all 4 legs
  function addRail(p1, p2) {
    const diff = new THREE.Vector3().subVectors(p2, p1);
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, diff.length(), 14), matMahogany);
    rail.position.copy(new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5));
    rail.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), diff.clone().normalize());
    rail.castShadow = true;
    booth.add(rail);
  }
  addRail(legMidPoints[0], legMidPoints[1]); // front
  addRail(legMidPoints[2], legMidPoints[3]); // back
  addRail(legMidPoints[0], legMidPoints[2]); // left side
  addRail(legMidPoints[1], legMidPoints[3]); // right side

  // Soft studio contact shadow disc on the floor
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext('2d');
  const sg = sctx.createRadialGradient(128, 128, 18, 128, 128, 120);
  sg.addColorStop(0, 'rgba(43, 8, 14, 0.36)');
  sg.addColorStop(0.55, 'rgba(43, 8, 14, 0.14)');
  sg.addColorStop(1, 'rgba(43, 8, 14, 0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 256, 256);
  const shadowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 3.0),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -2.72;
  booth.add(shadowDisc);

  /* ---- Interactive Orbit / Drag / Preset View Controls ---- */
  let targetRotY = -0.34;
  let currentRotY = -0.34;
  let targetRotX = 0.05;
  let currentRotX = 0.05;
  let autoSpin = true;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let idleTimer = null;

  const dom = renderer.domElement;
  dom.style.cursor = 'grab';
  dom.style.touchAction = 'pan-y';

  dom.addEventListener('pointerdown', (e) => {
    dragging = true;
    autoSpin = false;
    lastX = e.clientX;
    lastY = e.clientY;
    dom.style.cursor = 'grabbing';
    dom.setPointerCapture(e.pointerId);
    updateSpinBtnState();
    clearTimeout(idleTimer);
  });

  dom.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    targetRotY += dx * 0.009;
    targetRotX = Math.max(-0.22, Math.min(0.28, targetRotX + dy * 0.004));
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    dom.style.cursor = 'grab';
  }
  dom.addEventListener('pointerup', endDrag);
  dom.addEventListener('pointercancel', endDrag);

  /* Quick View Preset Buttons */
  const viewBtns = document.querySelectorAll('[data-booth-view]');
  function updateSpinBtnState() {
    const spinBtn = document.querySelector('[data-booth-view="spin"]');
    if (spinBtn) spinBtn.classList.toggle('is-active', autoSpin);
  }

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.boothView;
      viewBtns.forEach((b) => {
        if (b.dataset.boothView !== 'spin') b.classList.remove('is-active');
      });
      if (mode === 'front') {
        autoSpin = false;
        targetRotY = 0;
        targetRotX = 0.03;
        btn.classList.add('is-active');
      } else if (mode === 'back') {
        autoSpin = false;
        targetRotY = Math.PI;
        targetRotX = 0.03;
        btn.classList.add('is-active');
      } else if (mode === 'angle') {
        autoSpin = false;
        targetRotY = -0.45;
        targetRotX = 0.06;
        btn.classList.add('is-active');
      } else if (mode === 'spin') {
        autoSpin = !autoSpin;
      }
      updateSpinBtnState();
    });
  });
  updateSpinBtnState();

  /* Gentle Scroll-Reactive Subtle Tilt */
  let scrollYawOffset = 0;
  window.addEventListener(
    'scroll',
    () => {
      const sy = window.scrollY;
      scrollYawOffset = Math.min(0.42, sy * 0.00075);
    },
    { passive: true }
  );

  /* Responsive Resize */
  function onResize() {
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    if (w < 10 || h < 10) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', onResize);

  /* Animation Loop */
  let clockT = 0;
  function animate() {
    requestAnimationFrame(animate);
    clockT += 0.014;
    if (autoSpin && !dragging) {
      targetRotY += 0.0055;
    }
    const desiredY = targetRotY + (autoSpin ? 0 : scrollYawOffset);
    currentRotY += (desiredY - currentRotY) * 0.075;
    currentRotX += (targetRotX - currentRotX) * 0.075;

    booth.rotation.y = currentRotY;
    booth.rotation.x = currentRotX;
    // Soft buoyant hover breathing
    booth.position.y = -0.15 + Math.sin(clockT * 1.1) * 0.045;
    // Subtle neon pulse on back sign
    matRearNeon.emissiveIntensity = 0.88 + Math.sin(clockT * 2.2) * 0.14;

    renderer.render(scene, camera);
  }
  animate();
})();
