/* =========================================================================
   OTS PhotoBooths — Interactive 360° Mahogany Victorian Booth (Pure Canvas 2D)
   Zero WebGL required — runs smoothly on every mobile & desktop browser.
   Preserves exact 0.40 rad/sec default auto-spin speed.
   ========================================================================= */
(function () {
  'use strict';

  function mountBooth360(host) {
    const mode = host.getAttribute('data-booth-360') || 'full'; // 'full' | 'compact'
    const isCompact = mode === 'compact';

    host.innerHTML = `
      <div class="b360-shell${isCompact ? ' is-compact' : ''}" data-mood="day">
        <div class="b360-canvas-wrap">
          <canvas class="b360-canvas" aria-label="Interactive 3D 360 degree view of the OTS Mahogany Victorian Photo Booth"></canvas>
          <div class="b360-flash-veil" aria-hidden="true"></div>
          <div class="b360-top-bar">
            <span class="b360-live-badge"><i class="b360-dot"></i> Live 360°</span>
            <div class="b360-zoom-group">
              <button type="button" class="b360-ico-btn" data-act="zout" title="Zoom out" aria-label="Zoom out">−</button>
              <button type="button" class="b360-ico-btn" data-act="zin" title="Zoom in" aria-label="Zoom in">+</button>
              <button type="button" class="b360-ico-btn" data-act="reset" title="Reset view" aria-label="Reset view">↺</button>
            </div>
          </div>
          <div class="b360-angle-pill" data-role="angle">31° · 3/4 View</div>
          <div class="b360-hint" data-role="hint">↔ Drag to rotate 360° · Pinch/scroll to zoom</div>
        </div>
        <div class="b360-dock" role="toolbar" aria-label="Booth 360 controls">
          <button type="button" class="b360-pill is-active" data-view="hero">3/4 View</button>
          <button type="button" class="b360-pill" data-view="front">Front</button>
          <button type="button" class="b360-pill" data-view="back">Back · Neon</button>
          <button type="button" class="b360-pill" data-view="side">Side</button>
          ${isCompact ? '' : '<button type="button" class="b360-pill" data-view="top">Top</button>'}
          <span class="b360-sep" aria-hidden="true"></span>
          <button type="button" class="b360-pill is-active" data-act="spin">⟳ Auto-Spin</button>
          <button type="button" class="b360-pill" data-act="door">Open Door</button>
          <button type="button" class="b360-pill" data-act="mood">Evening Neon</button>
          <button type="button" class="b360-pill" data-act="flash">Test Shutter</button>
        </div>
      </div>
    `;

    const shell = host.querySelector('.b360-shell');
    const canvas = host.querySelector('.b360-canvas');
    const ctx = canvas.getContext('2d');
    const veil = host.querySelector('.b360-flash-veil');
    const angleEl = host.querySelector('[data-role="angle"]');
    const hintEl = host.querySelector('[data-role="hint"]');
    const spinBtn = host.querySelector('[data-act="spin"]');
    const doorBtn = host.querySelector('[data-act="door"]');
    const moodBtn = host.querySelector('[data-act="mood"]');

    // --- Vector math helpers ---
    const sub = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
    const mul = (a, s) => [a[0]*s, a[1]*s, a[2]*s];
    const dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
    const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
    const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0]/l, a[1]/l, a[2]/l]; };
    const clamp = (v, a, b) => v < a ? a : (v > b ? b : v);
    const lerp = (a, b, t) => a + (b - a) * t;

    // --- Exact Booth Proportions ---
    const HW = 0.50, HD = 0.215;
    const CAB_Y0 = 1.71, CAB_SH = 2.91, CAB_PK = 3.16;
    const LENS_Y = 2.665, SCR_Y = 2.095;
    const DOOR_HW = 0.345, DOOR_Y0 = 1.885, DOOR_SP = 2.710, DOOR_PK = 2.865;
    const PIVOT_X = +DOOR_HW, PIVOT_Z = -HD - 0.004;

    // --- Lighting rig ---
    const L_KEY = norm([-0.55, 0.72, 0.72]);
    const L_FILL = norm([0.75, 0.42, 0.40]);
    const L_BACK = norm([0.35, 0.65, -0.78]);

    // --- Camera & Animation State (EXACT 0.40 rad/sec auto-spin!) ---
    const TARGET = [0, 1.84, 0];
    const BASE_RADIUS = isCompact ? 7.65 : 8.30;
    let theta = 0.54, phi = 1.45, radius = BASE_RADIUS;
    let tTheta = theta, tPhi = phi, tRadius = radius;
    let autoSpin = true;
    const AUTO_SPIN_SPEED = 0.40;
    let doorTarget = 0, doorAngle = 0;
    let eveningTarget = 0, evening = 0;
    let screenMode = 'idle', screenNum = '';
    let lensFlash = 0;
    let userInteracted = false;

    function shadeRGB(r, g, b, k) {
      return `rgb(${clamp(Math.round(r*k),0,255)},${clamp(Math.round(g*k),0,255)},${clamp(Math.round(b*k),0,255)})`;
    }
    function litFactor(n) {
      const nn = norm(n);
      const dk = Math.max(0, dot(nn, L_KEY));
      const df = Math.max(0, dot(nn, L_FILL));
      const db = Math.max(0, dot(nn, L_BACK));
      return lerp(0.56, 0.28, evening) + dk*lerp(0.50,0.26,evening) + df*lerp(0.22,0.14,evening) + db*lerp(0.26,0.34,evening);
    }

    // --- Procedural Mahogany Wood Grain ---
    const woodCanvas = document.createElement('canvas');
    woodCanvas.width = 256; woodCanvas.height = 256;
    {
      const wctx = woodCanvas.getContext('2d');
      const img = wctx.createImageData(256, 256);
      const d = img.data;
      for (let y = 0; y < 256; y++) {
        for (let x = 0; x < 256; x++) {
          const u = x / 256 * Math.PI * 2, v = y / 256 * Math.PI * 2;
          const warp = Math.sin(v * 2 + Math.sin(u * 2) * 0.7) * 0.6;
          const rings = Math.sin(u * 16 + warp * 4.5 + Math.sin(u * 3) * 2.0) * 0.5 + 0.5;
          const fine = Math.sin(u * 54 + Math.sin(v * 4) * 1.4) * 0.5 + 0.5;
          const grain = rings * 0.62 + fine * 0.38;
          const i = (y * 256 + x) * 4;
          d[i] = 112 + grain * 42; d[i+1] = 52 + grain * 24; d[i+2] = 27 + grain * 14; d[i+3] = 255;
        }
      }
      wctx.putImageData(img, 0, 0);
    }

    // --- Touchscreen Canvas ("Tap to Start") ---
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 360; screenCanvas.height = 280;
    function updateScreen() {
      const sc = screenCanvas.getContext('2d');
      const w = 360, h = 280;
      const g = sc.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#8d9299'); g.addColorStop(0.55, '#82878e'); g.addColorStop(1, '#737880');
      sc.fillStyle = g; sc.fillRect(0, 0, w, h);
      sc.beginPath(); sc.moveTo(w*0.08, h); sc.lineTo(w*0.72, 0); sc.lineTo(w, 0); sc.lineTo(w*0.36, h); sc.closePath();
      sc.fillStyle = 'rgba(255,255,255,0.07)'; sc.fill();
      sc.textAlign = 'center'; sc.textBaseline = 'middle';
      if (screenMode === 'idle') {
        sc.fillStyle = 'rgba(255,255,255,0.92)';
        sc.font = '500 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        sc.fillText('Tap to Start', w/2, h*0.465);
        sc.fillStyle = 'rgba(255,255,255,0.52)';
        sc.fillRect(w*0.38, h*0.545, w*0.24, 1.8);
      } else if (screenMode === 'count') {
        sc.fillStyle = 'rgba(255,255,255,0.78)';
        sc.font = '600 13px -apple-system, sans-serif';
        sc.fillText('GET READY', w/2, h*0.26);
        sc.strokeStyle = 'rgba(255,255,255,0.48)'; sc.lineWidth = 3;
        sc.beginPath(); sc.arc(w/2, h*0.55, 50, 0, Math.PI*2); sc.stroke();
        sc.fillStyle = '#ffffff'; sc.font = '700 60px Georgia, serif';
        sc.fillText(screenNum, w/2, h*0.56);
      } else if (screenMode === 'flash') {
        sc.fillStyle = '#fffdf5'; sc.fillRect(0, 0, w, h);
      } else {
        sc.fillStyle = 'rgba(255,255,255,0.95)'; sc.font = '600 20px Georgia, serif';
        sc.fillText('Captured! Printing…', w/2, h*0.46);
        sc.fillStyle = 'rgba(255,255,255,0.72)'; sc.font = '500 12px -apple-system, sans-serif';
        sc.fillText('Collect your print at the table', w/2, h*0.58);
      }
    }
    updateScreen();

    // --- Glowing Amber Neon "Photo Booth" Rear Panel ---
    const neonCanvas = document.createElement('canvas');
    neonCanvas.width = 360; neonCanvas.height = 480;
    {
      const nc = neonCanvas.getContext('2d');
      const bg = nc.createLinearGradient(0, 0, 0, 480);
      bg.addColorStop(0, '#2a1308'); bg.addColorStop(0.5, '#210e05'); bg.addColorStop(1, '#170903');
      nc.fillStyle = bg; nc.fillRect(0, 0, 360, 480);
      nc.fillStyle = 'rgba(255,180,120,0.02)';
      for (let x = 0; x < 360; x += 6) if ((x * 13) % 5 === 0) nc.fillRect(x, 0, 2, 480);
      const glow = nc.createRadialGradient(180, 190, 12, 180, 196, 165);
      glow.addColorStop(0, 'rgba(248,178,72,0.28)'); glow.addColorStop(0.45, 'rgba(218,130,38,0.12)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
      nc.fillStyle = glow; nc.fillRect(0, 0, 360, 480);
      const drawNeon = (pathFn, lw) => {
        nc.lineCap = 'round'; nc.lineJoin = 'round';
        [[lw*4,'rgba(220,128,32,0.20)',22],[lw*2.3,'rgba(248,172,64,0.38)',12],[lw*1.35,'rgba(255,214,122,0.78)',5],[lw*0.65,'#fff9e6',1.5]]
          .forEach(([w, col, b]) => {
            nc.save(); nc.strokeStyle = col; nc.lineWidth = w; nc.shadowColor = '#f4a940'; nc.shadowBlur = b;
            nc.beginPath(); pathFn(nc); nc.stroke(); nc.restore();
          });
      };
      drawNeon((c) => {
        const x = 130, y = 78, w = 100, h = 66, r = 13;
        c.moveTo(x+r,y); c.lineTo(x+26,y); c.lineTo(x+34,y-14); c.lineTo(x+66,y-14); c.lineTo(x+74,y);
        c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r);
        c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
        c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r);
        c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath();
      }, 5.5);
      drawNeon((c) => { c.arc(180, 111, 20, 0, Math.PI*2); }, 5.5);
      drawNeon((c) => { c.arc(213, 92, 3, 0, Math.PI*2); }, 3.8);
      const drawWord = (txt, yp, sz) => {
        nc.textAlign = 'center'; nc.textBaseline = 'middle';
        nc.font = `italic 600 ${sz}px "Brush Script MT", "Snell Roundhand", "Apple Chancery", Georgia, serif`;
        [[26,'rgba(220,125,28,0.32)','rgba(220,125,28,0.48)',0],[14,'rgba(250,178,68,0.58)','rgba(250,178,68,0.82)',0],[6,'rgba(255,224,140,0.92)','rgba(255,204,102,0.95)',0],[1.5,'#fffaf0','#fffaf0',1]]
          .forEach(([b, sc, fc, core]) => {
            nc.save(); nc.shadowColor = sc; nc.shadowBlur = b; nc.fillStyle = fc;
            nc.strokeStyle = core ? '#fffaf0' : sc; nc.lineWidth = core ? 0.8 : 2;
            nc.strokeText(txt, 180, yp); nc.fillText(txt, 180, yp); nc.restore();
          });
      };
      drawWord('Photo', 214, 78);
      drawWord('Booth', 298, 78);
    }

    // --- DSLR Multi-Coated Sapphire Lens ---
    const lensCanvas = document.createElement('canvas');
    lensCanvas.width = 256; lensCanvas.height = 256;
    {
      const lc = lensCanvas.getContext('2d');
      const cx = 128, cy = 128;
      lc.fillStyle = '#0f1014'; lc.beginPath(); lc.arc(cx, cy, 126, 0, Math.PI*2); lc.fill();
      [[118,'#202226'],[106,'#332d22'],[98,'#15171b'],[88,'#a3803c'],[83,'#171a22']].forEach(([r,col]) => {
        lc.fillStyle = col; lc.beginPath(); lc.arc(cx, cy, r, 0, Math.PI*2); lc.fill();
      });
      const g = lc.createRadialGradient(cx-16, cy-18, 10, cx, cy, 76);
      g.addColorStop(0,'#324886'); g.addColorStop(0.35,'#152348'); g.addColorStop(0.70,'#0a0f22'); g.addColorStop(0.92,'#222d58'); g.addColorStop(1,'#070910');
      lc.fillStyle = g; lc.beginPath(); lc.arc(cx, cy, 76, 0, Math.PI*2); lc.fill();
      lc.save(); lc.translate(cx, cy); lc.strokeStyle = 'rgba(130,170,255,0.22)'; lc.lineWidth = 2; lc.beginPath();
      for (let i = 0; i < 8; i++) { const a = i*Math.PI/4+0.2; if (i===0) lc.moveTo(Math.cos(a)*32,Math.sin(a)*32); else lc.lineTo(Math.cos(a)*32,Math.sin(a)*32); }
      lc.closePath(); lc.stroke(); lc.restore();
      lc.fillStyle = '#05070e'; lc.beginPath(); lc.arc(cx, cy, 24, 0, Math.PI*2); lc.fill();
      const gl1 = lc.createRadialGradient(cx+22, cy+22, 2, cx+22, cy+22, 24);
      gl1.addColorStop(0,'rgba(115,175,255,0.62)'); gl1.addColorStop(0.6,'rgba(115,85,225,0.22)'); gl1.addColorStop(1,'rgba(0,0,0,0)');
      lc.fillStyle = gl1; lc.beginPath(); lc.arc(cx+22, cy+22, 24, 0, Math.PI*2); lc.fill();
      lc.fillStyle = 'rgba(255,252,240,0.88)'; lc.beginPath(); lc.ellipse(cx-24, cy-22, 13, 7.5, -0.65, 0, Math.PI*2); lc.fill();
      lc.fillStyle = 'rgba(210,232,255,0.58)'; lc.beginPath(); lc.arc(cx-10, cy-34, 4, 0, Math.PI*2); lc.fill();
      lc.fillStyle = 'rgba(170,210,255,0.48)'; lc.beginPath(); lc.arc(cx+27, cy+26, 4.5, 0, Math.PI*2); lc.fill();
    }

    // --- Projection ---
    let cam = null, projScale = 1, viewW = 1, viewH = 1;
    function updateCamera() {
      const eye = [
        TARGET[0] + radius * Math.sin(phi) * Math.sin(theta),
        TARGET[1] + radius * Math.cos(phi),
        TARGET[2] + radius * Math.sin(phi) * Math.cos(theta)
      ];
      const fwd = norm(sub(TARGET, eye));
      const right = norm(cross(fwd, [0, 1, 0]));
      const up = cross(right, fwd);
      cam = { eye, fwd, right, up };
      const fov = viewW / viewH < 0.78 ? 0.72 : 0.56;
      projScale = (viewH * 0.5) / Math.tan(fov * 0.5);
    }
    function project(p) {
      const d = sub(p, cam.eye);
      const cz = dot(d, cam.fwd);
      if (cz <= 0.15) return null;
      return {
        x: viewW * 0.5 + (dot(d, cam.right) / cz) * projScale,
        y: viewH * 0.5 - (dot(d, cam.up) / cz) * projScale,
        z: cz,
        s: projScale / cz
      };
    }
    function doorXf(lx, ly, lz) {
      const ang = -doorAngle * 1.48, c = Math.cos(ang), s = Math.sin(ang);
      return [PIVOT_X + lx*c + lz*s, ly, PIVOT_Z - lx*s + lz*c];
    }
    function doorNorm(nx, ny, nz) {
      const ang = -doorAngle * 1.48, c = Math.cos(ang), s = Math.sin(ang);
      return [nx*c + nz*s, ny, -nx*s + nz*c];
    }

    // --- Profiles ---
    function crownProfile(hw, yb, ys, yp, inset = 0, ears = true) {
      const w = hw - inset, y0 = yb + inset*0.9, y1 = ys - inset*0.45, y2 = yp - inset*0.88;
      const pts = [[-w, y0], [w, y0], [w, y1]];
      if (ears && inset === 0) pts.push([w+0.015, y1+0.011], [w+0.015, y1+0.024], [w-0.008, y1+0.036]);
      const aStart = (ears && inset === 0) ? y1+0.036 : y1;
      const aHW = (ears && inset === 0) ? w-0.008 : w;
      for (let i = 0; i <= 26; i++) {
        const u = (i/26 - 0.5)*2;
        const dome = Math.pow(Math.cos(u*Math.PI*0.5), 1.85);
        const lift = 0.06 * Math.sin((1 - Math.abs(u))*Math.PI*0.5);
        pts.push([-u*aHW, aStart + (y2 - aStart)*(0.94*dome + 0.06*lift)]);
      }
      if (ears && inset === 0) pts.push([-w-0.015, y1+0.024], [-w-0.015, y1+0.011], [-w, y1]);
      return pts;
    }
    function archProfile(hw, yb, ysp, yp) {
      const pts = [[-hw, yb], [hw, yb], [hw, ysp]];
      for (let i = 0; i <= 22; i++) {
        const a = (i/22)*Math.PI;
        pts.push([Math.cos(a)*hw, ysp + Math.sin(a)*(yp - ysp)]);
      }
      return pts;
    }
    function roundRect(cx, cy, w, h, r, segs = 4) {
      const pts = [], hw = w/2, hh = h/2, rad = Math.min(r, hw, hh);
      [[cx+hw-rad,cy-hh+rad,-Math.PI/2,0],[cx+hw-rad,cy+hh-rad,0,Math.PI/2],
       [cx-hw+rad,cy+hh-rad,Math.PI/2,Math.PI],[cx-hw+rad,cy-hh+rad,Math.PI,Math.PI*1.5]]
        .forEach(([qx,qy,a0,a1]) => { for (let i=0;i<=segs;i++) { const a=lerp(a0,a1,i/segs); pts.push([qx+Math.cos(a)*rad,qy+Math.sin(a)*rad]); } });
      return pts;
    }

    const CAB_OUTER = crownProfile(HW, CAB_Y0, CAB_SH, CAB_PK, 0, true);
    const CAB_MOULD_OUT = crownProfile(HW, CAB_Y0, CAB_SH, CAB_PK, 0, false);
    const CAB_MOULD_IN  = crownProfile(HW, CAB_Y0, CAB_SH, CAB_PK, 0.036, false);
    const DOOR_LOCAL = archProfile(DOOR_HW, DOOR_Y0, DOOR_SP, DOOR_PK).map(([x, y]) => [x - PIVOT_X, y]);
    const DOOR_NEON_LOCAL = archProfile(DOOR_HW-0.018, DOOR_Y0+0.018, DOOR_SP-0.006, DOOR_PK-0.018).map(([x,y]) => [x-PIVOT_X,y]);
    const CAVITY_ARCH = archProfile(DOOR_HW-0.006, DOOR_Y0+0.006, DOOR_SP-0.002, DOOR_PK-0.006);
    const LEGS = [
      { top: [-0.345, 1.662,  0.155], bot: [-0.565, 0,  0.295] },
      { top: [ 0.345, 1.662,  0.155], bot: [ 0.565, 0,  0.295] },
      { top: [-0.345, 1.662, -0.155], bot: [-0.565, 0, -0.295] },
      { top: [ 0.345, 1.662, -0.155], bot: [ 0.565, 0, -0.295] }
    ];
    const legAt = (l, t) => [lerp(l.bot[0],l.top[0],t), lerp(l.bot[1],l.top[1],t), lerp(l.bot[2],l.top[2],t)];
    const ST_T = 0.365;

    function drawPoly(pts3D, fill, stroke = null, lw = 0.6) {
      const pp = [];
      for (const p of pts3D) { const q = project(p); if (!q) return false; pp.push(q); }
      ctx.beginPath(); ctx.moveTo(pp[0].x, pp[0].y);
      for (let i = 1; i < pp.length; i++) ctx.lineTo(pp[i].x, pp[i].y);
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
      return true;
    }
    function drawTexTri(img, sx0, sy0, sx1, sy1, sx2, sy2, p0, p1, p2) {
      if (!p0 || !p1 || !p2) return;
      ctx.save();
      const cx = (p0.x+p1.x+p2.x)/3, cy = (p0.y+p1.y+p2.y)/3;
      const ex = (p) => { const vx=p.x-cx, vy=p.y-cy, l=Math.hypot(vx,vy)||1; return [p.x+(vx/l)*1.15, p.y+(vy/l)*1.15]; };
      const q0=ex(p0), q1=ex(p1), q2=ex(p2);
      ctx.beginPath(); ctx.moveTo(q0[0],q0[1]); ctx.lineTo(q1[0],q1[1]); ctx.lineTo(q2[0],q2[1]); ctx.closePath(); ctx.clip();
      const den = sx0*(sy1-sy2)+sx1*(sy2-sy0)+sx2*(sy0-sy1);
      if (Math.abs(den) < 1e-4) { ctx.restore(); return; }
      ctx.transform(
        (p0.x*(sy1-sy2)+p1.x*(sy2-sy0)+p2.x*(sy0-sy1))/den,
        (p0.y*(sy1-sy2)+p1.y*(sy2-sy0)+p2.y*(sy0-sy1))/den,
        (p0.x*(sx2-sx1)+p1.x*(sx0-sx2)+p2.x*(sx1-sx0))/den,
        (p0.y*(sx2-sx1)+p1.y*(sx0-sx2)+p2.y*(sx1-sx0))/den,
        (p0.x*(sx1*sy2-sx2*sy1)+p1.x*(sx2*sy0-sx0*sy2)+p2.x*(sx0*sy1-sx1*sy0))/den,
        (p0.y*(sx1*sy2-sx2*sy1)+p1.y*(sx2*sy0-sx0*sy2)+p2.y*(sx0*sy1-sx1*sy0))/den
      );
      ctx.drawImage(img, 0, 0);
      ctx.restore();
    }
    function drawTexturedQuad(img, pTL, pTR, pBR, pBL, alpha = 1, clipPts = null) {
      const tl=project(pTL), tr=project(pTR), br=project(pBR), bl=project(pBL);
      if (!tl || !tr || !br || !bl) return;
      ctx.save(); ctx.globalAlpha = alpha;
      if (clipPts) {
        ctx.beginPath();
        for (let i=0;i<clipPts.length;i++) {
          const q=project(clipPts[i]); if (!q) { ctx.restore(); return; }
          if (i===0) ctx.moveTo(q.x,q.y); else ctx.lineTo(q.x,q.y);
        }
        ctx.closePath(); ctx.clip();
      }
      drawTexTri(img, 0, 0, img.width, 0, img.width, img.height, tl, tr, br);
      drawTexTri(img, 0, 0, img.width, img.height, 0, img.height, tl, br, bl);
      ctx.restore();
    }

    function drawTurnedLeg(def) {
      const segs = [
        [0.000,0.036,0.033,0.036,true],[0.036,0.102,0.033,0.037,false],
        [0.102,0.120,0.037,0.054,false],[0.120,0.138,0.054,0.038,false],
        [0.138,0.656,0.038,0.050,false],[0.656,0.676,0.050,0.070,false],
        [0.676,0.696,0.070,0.053,false],[0.696,0.810,0.053,0.057,false],
        [0.810,0.831,0.057,0.073,false],[0.831,0.852,0.073,0.057,false],
        [0.852,1.000,0.057,0.064,false]
      ];
      const ev = lerp(1.0, 0.56, evening);
      segs.forEach(([t0,t1,r0,r1,isBrass]) => {
        const a=project(legAt(def,t0)), b=project(legAt(def,t1));
        if (!a || !b) return;
        const dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy)||1;
        const nx=-dy/len, ny=dx/len, w0=r0*a.s, w1=r1*b.s;
        const g = ctx.createLinearGradient((a.x+b.x)*0.5-nx*(w0+w1)*0.5,(a.y+b.y)*0.5-ny*(w0+w1)*0.5,(a.x+b.x)*0.5+nx*(w0+w1)*0.5,(a.y+b.y)*0.5+ny*(w0+w1)*0.5);
        if (isBrass) { g.addColorStop(0,shadeRGB(132,96,36,ev)); g.addColorStop(0.32,shadeRGB(238,205,120,ev)); g.addColorStop(0.60,shadeRGB(214,175,86,ev)); g.addColorStop(1,shadeRGB(110,78,28,ev)); }
        else { g.addColorStop(0,shadeRGB(84,36,18,ev)); g.addColorStop(0.34,shadeRGB(172,90,49,ev)); g.addColorStop(0.64,shadeRGB(138,67,34,ev)); g.addColorStop(1,shadeRGB(72,30,15,ev)); }
        ctx.beginPath(); ctx.moveTo(a.x-nx*w0,a.y-ny*w0); ctx.lineTo(b.x-nx*w1,b.y-ny*w1); ctx.lineTo(b.x+nx*w1,b.y+ny*w1); ctx.lineTo(a.x+nx*w0,a.y+ny*w0); ctx.closePath();
        ctx.fillStyle = g; ctx.fill();
      });
      [[0.120,0.054,0.015],[0.676,0.070,0.017],[0.831,0.073,0.018]].forEach(([bt,br,bh]) => {
        const c=project(legAt(def,bt)); if (!c) return;
        const rg = ctx.createRadialGradient(c.x-br*c.s*0.32,c.y-bh*c.s*0.28,1,c.x,c.y,br*c.s*1.12);
        rg.addColorStop(0,shadeRGB(190,104,58,ev)); rg.addColorStop(0.55,shadeRGB(138,66,34,ev)); rg.addColorStop(1,shadeRGB(74,30,14,ev));
        ctx.beginPath(); ctx.ellipse(c.x,c.y,br*c.s*1.04,Math.max(2,bh*c.s*0.86),0,0,Math.PI*2);
        ctx.fillStyle=rg; ctx.fill(); ctx.strokeStyle=`rgba(42,16,6,${lerp(0.32,0.5,evening)})`; ctx.lineWidth=0.8; ctx.stroke();
      });
      const fc=project(legAt(def,0.036));
      if (fc) { ctx.fillStyle='rgba(55,32,10,0.45)'; ctx.fillRect(fc.x-0.036*fc.s, fc.y-0.8, 0.072*fc.s, 1.6); }
    }
    function drawStretcher(pA, pB, r) {
      const a=project(pA), b=project(pB); if (!a || !b) return;
      const dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy)||1;
      const nx=-dy/len, ny=dx/len, wa=r*a.s, wb=r*b.s, ev=lerp(1,0.56,evening);
      const g = ctx.createLinearGradient((a.x+b.x)*0.5-nx*wa,(a.y+b.y)*0.5-ny*wa,(a.x+b.x)*0.5+nx*wa,(a.y+b.y)*0.5+ny*wa);
      g.addColorStop(0,shadeRGB(172,92,50,ev)); g.addColorStop(0.5,shadeRGB(132,62,32,ev)); g.addColorStop(1,shadeRGB(70,28,14,ev));
      ctx.beginPath(); ctx.moveTo(a.x-nx*wa,a.y-ny*wa); ctx.lineTo(b.x-nx*wb,b.y-ny*wb); ctx.lineTo(b.x+nx*wb,b.y+ny*wb); ctx.lineTo(a.x+nx*wa,a.y+ny*wa); ctx.closePath();
      ctx.fillStyle=g; ctx.fill();
    }
    function drawBox(x0,x1,y0,y1,z0,z1,rgb,stroke=true) {
      const faces = [
        {n:[0,0,1],p:[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]},
        {n:[0,0,-1],p:[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]]},
        {n:[1,0,0],p:[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]]},
        {n:[-1,0,0],p:[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]]},
        {n:[0,1,0],p:[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]]},
        {n:[0,-1,0],p:[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]]}
      ];
      faces.map(f => {
        const c=f.p.reduce((a,p)=>[a[0]+p[0]*0.25,a[1]+p[1]*0.25,a[2]+p[2]*0.25],[0,0,0]);
        return {f, vis:dot(f.n,sub(cam.eye,c))>0, z:dot(sub(c,cam.eye),cam.fwd)};
      }).filter(x=>x.vis).sort((a,b)=>b.z-a.z).forEach(({f}) => {
        drawPoly(f.p, shadeRGB(rgb[0],rgb[1],rgb[2],litFactor(f.n)), stroke?'rgba(35,14,6,0.22)':null, 0.7);
      });
    }
    function drawBrassBracket(sx, sz) {
      const bw=0.078, bh=0.080, bt=0.008;
      const xOut=sx*(HW+0.004), xIn=sx*(HW-bw+0.004);
      const zOut=sz*(HD+0.018), zIn=sz*(HD-0.056+0.018);
      const y0=CAB_Y0-0.003, y1=CAB_Y0+bh-0.003, col=[224,186,94];
      drawBox(Math.min(xOut,xIn),Math.max(xOut,xIn),y0,y1,sz>0?zOut-bt:zOut,sz>0?zOut:zOut+bt,col,false);
      drawBox(sx>0?xOut-bt:xOut,sx>0?xOut:xOut+bt,y0,y1,Math.min(zOut,zIn),Math.max(zOut,zIn),col,false);
    }

    function drawFrontFace() {
      const fZ = HD + 0.003, k = litFactor([0,0,1]), ev = lerp(1,0.58,evening);
      drawTexturedQuad(woodCanvas,[-HW,CAB_PK,fZ],[HW,CAB_PK,fZ],[HW,CAB_Y0,fZ],[-HW,CAB_Y0,fZ],lerp(0.86,0.58,evening),CAB_OUTER.map(([x,y])=>[x,y,fZ]));
      const mOut=CAB_MOULD_OUT.map(([x,y])=>project([x,y,fZ+0.014])), mIn=CAB_MOULD_IN.map(([x,y])=>project([x,y,fZ+0.014]));
      if (mOut.every(Boolean) && mIn.every(Boolean)) {
        ctx.save(); ctx.beginPath();
        ctx.moveTo(mOut[0].x,mOut[0].y); for (let i=1;i<mOut.length;i++) ctx.lineTo(mOut[i].x,mOut[i].y); ctx.closePath();
        ctx.moveTo(mIn[mIn.length-1].x,mIn[mIn.length-1].y); for (let i=mIn.length-2;i>=0;i--) ctx.lineTo(mIn[i].x,mIn[i].y); ctx.closePath();
        ctx.fillStyle=shadeRGB(92,38,18,k); ctx.fill('evenodd'); ctx.strokeStyle='rgba(38,14,5,0.42)'; ctx.lineWidth=1; ctx.stroke(); ctx.restore();
      }
      const lpZ=fZ+0.020, lpProf=roundRect(0,LENS_Y,0.285,0.285,0.022,4);
      drawPoly(lpProf.map(([x,y])=>[x,y-0.008,lpZ-0.010]),'rgba(30,10,4,0.34)');
      const lpTL=project([-0.14,LENS_Y+0.14,lpZ]), lpBR=project([0.14,LENS_Y-0.14,lpZ]);
      if (lpTL && lpBR) {
        const bg=ctx.createLinearGradient(lpTL.x,lpTL.y,lpBR.x,lpBR.y);
        bg.addColorStop(0,shadeRGB(242,212,132,ev)); bg.addColorStop(0.38,shadeRGB(214,176,84,ev)); bg.addColorStop(0.7,shadeRGB(238,208,128,ev)); bg.addColorStop(1,shadeRGB(170,132,52,ev));
        drawPoly(lpProf.map(([x,y])=>[x,y,lpZ]),bg,shadeRGB(122,88,28,ev),1.0);
      }
      [[-0.112,-0.112],[0.112,-0.112],[-0.112,0.112],[0.112,0.112]].forEach(([sx,sy]) => {
        const sp=project([sx,LENS_Y+sy,lpZ+0.004]); if (!sp) return;
        ctx.beginPath(); ctx.arc(sp.x,sp.y,Math.max(1.4,0.011*sp.s),0,Math.PI*2);
        ctx.fillStyle=shadeRGB(145,108,38,ev); ctx.fill(); ctx.strokeStyle='rgba(70,48,14,0.55)'; ctx.lineWidth=0.6; ctx.stroke();
      });
      const lBase=project([0,LENS_Y,lpZ+0.005]), lTip=project([0,LENS_Y,lpZ+0.056]);
      if (lBase && lTip) {
        const fh=clamp(Math.abs(dot([0,0,1],cam.fwd)),0.14,1.0);
        const ell=(cp,r,col,st=null,lw=0.8)=>{ ctx.beginPath(); ctx.ellipse(cp.x,cp.y,Math.max(1,r*cp.s*fh),Math.max(1,r*cp.s),0,0,Math.PI*2); ctx.fillStyle=col; ctx.fill(); if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke();} };
        ell(lBase,0.112,shadeRGB(196,158,72,ev),'rgba(65,42,10,0.45)',0.9);
        const w=0.098*lTip.s;
        ctx.fillStyle='#18181c';
        ctx.fillRect(Math.min(lBase.x,lTip.x)-(fh*0.098*lBase.s)*0.15, lTip.y-w, Math.abs(lTip.x-lBase.x)+w*fh*0.2, w*2);
        ell(lTip,0.098,'#17171c','#3d362a',0.9);
        ell(lTip,0.088,'#a88740');
        const rx=Math.max(2,0.084*lTip.s*fh), ry=Math.max(2,0.084*lTip.s);
        ctx.save(); ctx.beginPath(); ctx.ellipse(lTip.x,lTip.y,rx,ry,0,0,Math.PI*2); ctx.clip();
        ctx.drawImage(lensCanvas, lTip.x-rx, lTip.y-ry, rx*2, ry*2);
        if (lensFlash>0.01) { ctx.fillStyle=`rgba(255,252,235,${clamp(lensFlash,0,1)})`; ctx.fillRect(lTip.x-rx,lTip.y-ry,rx*2,ry*2); }
        ctx.restore();
      }
      const bzZ=fZ+0.016, bzP=roundRect(0,SCR_Y,0.785,0.625,0.036,5), bzI=roundRect(0,SCR_Y,0.728,0.568,0.020,4);
      drawPoly(bzP.map(([x,y])=>[x,y-0.008,bzZ-0.008]),'rgba(24,8,3,0.36)');
      drawPoly(bzP.map(([x,y])=>[x,y,bzZ]),'#232122','#0f0e0f',1.0);
      drawPoly(bzI.map(([x,y])=>[x,y,bzZ+0.004]),'#141416');
      const scZ=bzZ+0.006;
      drawTexturedQuad(screenCanvas,[-0.355,SCR_Y+0.276,scZ],[0.355,SCR_Y+0.276,scZ],[0.355,SCR_Y-0.276,scZ],[-0.355,SCR_Y-0.276,scZ],1,roundRect(0,SCR_Y,0.710,0.552,0.014,4).map(([x,y])=>[x,y,scZ]));
    }

    function drawBackFace() {
      const bZ = -HD - 0.003, k = litFactor([0,0,-1]);
      drawTexturedQuad(woodCanvas,[HW,CAB_PK,bZ],[-HW,CAB_PK,bZ],[-HW,CAB_Y0,bZ],[HW,CAB_Y0,bZ],lerp(0.84,0.56,evening),CAB_OUTER.map(([x,y])=>[x,y,bZ]));
      const gc=project([0,2.38,bZ-0.005]);
      if (gc) {
        const gr=0.62*gc.s, ng=ctx.createRadialGradient(gc.x,gc.y,gr*0.12,gc.x,gc.y,gr);
        ng.addColorStop(0,`rgba(248,168,58,${lerp(0.14,0.38,evening)})`); ng.addColorStop(0.6,`rgba(220,122,30,${lerp(0.05,0.14,evening)})`); ng.addColorStop(1,'rgba(0,0,0,0)');
        ctx.save(); ctx.fillStyle=ng; ctx.beginPath(); ctx.arc(gc.x,gc.y,gr,0,Math.PI*2); ctx.fill(); ctx.restore();
      }
      const mOut=CAB_MOULD_OUT.map(([x,y])=>project([x,y,bZ-0.013])), mIn=CAB_MOULD_IN.map(([x,y])=>project([x,y,bZ-0.013]));
      if (mOut.every(Boolean) && mIn.every(Boolean)) {
        ctx.save(); ctx.beginPath();
        ctx.moveTo(mOut[0].x,mOut[0].y); for (let i=1;i<mOut.length;i++) ctx.lineTo(mOut[i].x,mOut[i].y); ctx.closePath();
        ctx.moveTo(mIn[mIn.length-1].x,mIn[mIn.length-1].y); for (let i=mIn.length-2;i>=0;i--) ctx.lineTo(mIn[i].x,mIn[i].y); ctx.closePath();
        ctx.fillStyle=shadeRGB(88,36,17,k); ctx.fill('evenodd'); ctx.strokeStyle='rgba(38,14,5,0.42)'; ctx.lineWidth=1; ctx.stroke(); ctx.restore();
      }
      drawPoly(CAVITY_ARCH.map(([x,y])=>[x,y,bZ-0.002]),'#1a0a04','#3d1c0c',1.2);
      const gp=project([0,1.800,bZ-0.014]);
      if (gp) {
        const fh=clamp(Math.abs(dot([0,0,-1],cam.fwd)),0.14,1.0);
        ctx.beginPath(); ctx.ellipse(gp.x,gp.y,0.036*gp.s*fh,0.036*gp.s,0,0,Math.PI*2);
        ctx.fillStyle=shadeRGB(222,182,92,lerp(1,0.68,evening)); ctx.fill(); ctx.strokeStyle='rgba(72,46,12,0.55)'; ctx.lineWidth=0.9; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(gp.x,gp.y,0.020*gp.s*fh,0.020*gp.s,0,0,Math.PI*2); ctx.fillStyle='#120804'; ctx.fill();
      }
      [2.615,2.095].forEach(hy => {
        const hp=project([PIVOT_X+0.006,hy,bZ-0.018]); if (!hp) return;
        const hw=Math.max(2,0.017*hp.s), hh=Math.max(6,0.042*hp.s);
        ctx.fillStyle=shadeRGB(228,190,96,lerp(1,0.68,evening)); ctx.fillRect(hp.x-hw,hp.y-hh,hw*2,hh*2);
        ctx.strokeStyle='rgba(72,48,14,0.6)'; ctx.lineWidth=0.8; ctx.strokeRect(hp.x-hw,hp.y-hh,hw*2,hh*2);
      });
    }

    function drawDoor() {
      const outN=doorNorm(0,0,-1), showOut=dot(outN,sub(cam.eye,doorXf(-DOOR_HW,2.38,-0.016)))>0;
      const pF=DOOR_LOCAL.map(([lx,ly])=>doorXf(lx,ly,-0.018)), pB=DOOR_LOCAL.map(([lx,ly])=>doorXf(lx,ly,0.004));
      if (showOut) {
        drawPoly(pB,'#3b190b','#261006',0.8);
        drawPoly(pF,'#461e0e','#1c0b04',1.1);
        drawTexturedQuad(neonCanvas,doorXf(-0.018,DOOR_PK-0.018,-0.021),doorXf(-DOOR_HW*2+0.018,DOOR_PK-0.018,-0.021),doorXf(-DOOR_HW*2+0.018,DOOR_Y0+0.018,-0.021),doorXf(-0.018,DOOR_Y0+0.018,-0.021),1,DOOR_NEON_LOCAL.map(([lx,ly])=>doorXf(lx,ly,-0.020)));
        const kLX=-DOOR_HW*2+0.056, ev=lerp(1,0.72,evening);
        drawPoly(roundRect(kLX,2.340,0.044,0.132,0.022,4).map(([lx,ly])=>doorXf(lx,ly,-0.023)),shadeRGB(232,194,100,ev),shadeRGB(115,82,24,ev),0.9);
        drawPoly(roundRect(kLX,2.332,0.009,0.040,0.004,2).map(([lx,ly])=>doorXf(lx,ly,-0.025)),'#180c06');
        const kd=project(doorXf(kLX,2.356,-0.025));
        if (kd) { ctx.beginPath(); ctx.arc(kd.x,kd.y,Math.max(1.2,0.010*kd.s),0,Math.PI*2); ctx.fillStyle='#180c06'; ctx.fill(); }
      } else {
        drawPoly(pB,shadeRGB(108,48,22,litFactor(mul(outN,-1))),'#3b190b',1.1);
        drawTexturedQuad(woodCanvas,doorXf(-0.02,DOOR_PK-0.02,0.005),doorXf(-DOOR_HW*2+0.02,DOOR_PK-0.02,0.005),doorXf(-DOOR_HW*2+0.02,DOOR_Y0+0.02,0.005),doorXf(-0.02,DOOR_Y0+0.02,0.005),lerp(0.65,0.42,evening),pB);
      }
    }

    function drawCabBody() {
      const N=CAB_OUTER.length, sides=[];
      for (let i=0;i<N;i++) {
        const a=CAB_OUTER[i], b=CAB_OUTER[(i+1)%N], dx=b[0]-a[0], dy=b[1]-a[1], l=Math.hypot(dx,dy)||1;
        const n=[dy/l,-dx/l,0], mid=[(a[0]+b[0])*0.5,(a[1]+b[1])*0.5,0];
        if (dot(n,sub(cam.eye,mid))<=0) continue;
        sides.push({a,b,n,z:dot(sub(mid,cam.eye),cam.fwd)});
      }
      sides.sort((p,q)=>q.z-p.z).forEach(({a,b,n}) => {
        const k=litFactor(n);
        drawPoly([[a[0],a[1],HD],[b[0],b[1],HD],[b[0],b[1],-HD],[a[0],a[1],-HD]],shadeRGB(118,52,26,k),shadeRGB(72,30,14,k*0.8),0.45);
        if (Math.abs(n[0])>0.92 && Math.abs(b[1]-a[1])>0.5) {
          const sx=n[0]>0?HW:-HW;
          drawTexturedQuad(woodCanvas,[sx,CAB_SH,HD],[sx,CAB_SH,-HD],[sx,CAB_Y0,-HD],[sx,CAB_Y0,HD],lerp(0.68,0.45,evening));
        }
      });
      drawBox(-0.45,0.45,1.682,1.710,-0.205,0.205,[104,44,22]);
      drawBox(-0.42,0.42,1.648,1.682,-0.185,0.185,[118,52,26]);
    }

    function drawShadows() {
      const fc=project([0,0,0]);
      if (fc) {
        const rx=1.42*fc.s, ry=Math.max(8,rx*Math.max(0.14,Math.abs(Math.cos(phi))+0.16));
        const g=ctx.createRadialGradient(fc.x,fc.y,rx*0.05,fc.x,fc.y,rx);
        g.addColorStop(0,evening>0.5?`rgba(0,0,0,${0.48*evening})`:'rgba(42,18,8,0.18)');
        g.addColorStop(1,'rgba(0,0,0,0)');
        ctx.save(); ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(fc.x,fc.y,rx,ry,0,0,Math.PI*2); ctx.fill(); ctx.restore();
      }
      LEGS.forEach(l => {
        const p=project(l.bot); if (!p) return;
        const r=0.14*p.s, ry=Math.max(3,r*Math.max(0.22,Math.abs(Math.cos(phi))+0.22));
        const g=ctx.createRadialGradient(p.x,p.y,1,p.x,p.y,r);
        g.addColorStop(0,'rgba(22,9,4,0.46)'); g.addColorStop(0.5,'rgba(22,9,4,0.18)'); g.addColorStop(1,'rgba(0,0,0,0)');
        ctx.save(); ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(p.x,p.y,r,ry,0,0,Math.PI*2); ctx.fill(); ctx.restore();
      });
    }

    // --- Brushed-Brass Mounted Studio Light Above the Crown ---
    function drawTopLight() {
      const ev = lerp(1.0, 0.72, evening);
      const basePt = [0, 3.12, 0];
      const stemTop = [0, 3.43, 0];
      const headBack = [0, 3.58, -0.095];
      const headMid  = [0, 3.57,  0.00];
      const headFront = [0, 3.568, 0.016];

      const pb = project(basePt);
      const pt = project(stemTop);
      const pHB = project(headBack);
      const pHM = project(headMid);
      const pHF = project(headFront);
      if (!pb || !pt || !pHB || !pHM || !pHF) return;

      // 1. Subtle warm studio lamp halo behind diffuser in Evening Neon / flash
      const glowAmt = Math.max(evening * 0.42, lensFlash * 0.85);
      if (glowAmt > 0.02) {
        const hr = 0.78 * pHF.s;
        const hg = ctx.createRadialGradient(pHF.x, pHF.y, hr * 0.06, pHF.x, pHF.y, hr);
        hg.addColorStop(0.0, `rgba(255,244,210,${clamp(glowAmt * 0.75, 0, 0.85)})`);
        hg.addColorStop(0.42, `rgba(246,192,102,${clamp(glowAmt * 0.28, 0, 0.4)})`);
        hg.addColorStop(1.0, 'rgba(0,0,0,0)');
        ctx.save(); ctx.fillStyle = hg;
        ctx.beginPath(); ctx.arc(pHF.x, pHF.y, hr, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // 2. Brass mounting flange bolted into crown peak
      ctx.beginPath();
      ctx.ellipse(pb.x, pb.y, 0.098 * pb.s, Math.max(3, 0.026 * pb.s), 0, 0, Math.PI * 2);
      ctx.fillStyle = shadeRGB(216, 178, 86, ev);
      ctx.fill();
      ctx.strokeStyle = 'rgba(72,46,12,0.55)'; ctx.lineWidth = 0.9; ctx.stroke();

      // 3. Vertical antique brass riser neck pole
      const wStem = Math.max(3, 0.025 * pt.s);
      const sg = ctx.createLinearGradient(pt.x - wStem, pt.y, pt.x + wStem, pt.y);
      sg.addColorStop(0.0, shadeRGB(115, 82, 26, ev));
      sg.addColorStop(0.35, shadeRGB(238, 206, 122, ev));
      sg.addColorStop(0.70, shadeRGB(196, 156, 68, ev));
      sg.addColorStop(1.0, shadeRGB(96, 66, 20, ev));
      ctx.fillStyle = sg;
      ctx.fillRect(pt.x - wStem, pt.y, wStem * 2, pb.y - pt.y);

      // Decorative turned brass locking collar mid-stem
      const pCol = project([0, 3.26, 0]);
      if (pCol) {
        ctx.beginPath();
        ctx.ellipse(pCol.x, pCol.y, 0.044 * pCol.s, Math.max(2, 0.015 * pCol.s), 0, 0, Math.PI * 2);
        ctx.fillStyle = shadeRGB(230, 194, 102, ev);
        ctx.fill();
        ctx.strokeStyle = 'rgba(72,46,12,0.45)'; ctx.lineWidth = 0.7; ctx.stroke();
      }

      // 4. U-shaped brass tilt yoke bracket + side thumb knob
      const yokeL = project([-0.245, 3.57, 0.0]);
      const yokeR = project([ 0.245, 3.57, 0.0]);
      const yokeBL = project([-0.235, 3.43, 0.0]);
      const yokeBR = project([ 0.235, 3.43, 0.0]);
      if (yokeL && yokeR && yokeBL && yokeBR) {
        ctx.save();
        ctx.strokeStyle = shadeRGB(214, 174, 82, ev);
        ctx.lineWidth = Math.max(2.2, 0.022 * pt.s);
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(yokeL.x, yokeL.y);
        ctx.lineTo(yokeBL.x, yokeBL.y);
        ctx.lineTo(yokeBR.x, yokeBR.y);
        ctx.lineTo(yokeR.x, yokeR.y);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Lamp head 3D orientation (front vs back shell sorted by camera dot!)
      const frontN = norm([0, -0.14, 0.99]);
      const frontVis = dot(frontN, sub(cam.eye, headMid)) > 0;
      const fh = clamp(Math.abs(dot(frontN, cam.fwd)), 0.14, 1.0);
      const rOuter = 0.228;
      const rRear  = 0.105;

      const drawBackShell = () => {
        // Tapered dark-bronze cylindrical/conical lamp body connecting rear cap to rim
        const dx = pHM.x - pHB.x, dy = pHM.y - pHB.y;
        const rxF = Math.max(2, rOuter * pHM.s * fh), ryF = Math.max(2, rOuter * pHM.s);
        const rxB = Math.max(2, rRear * pHB.s * fh),  ryB = Math.max(2, rRear * pHB.s);

        ctx.save();
        const bodyG = ctx.createLinearGradient(pHM.x, pHM.y - ryF, pHM.x, pHM.y + ryF);
        bodyG.addColorStop(0.0, shadeRGB(88, 62, 42, ev));
        bodyG.addColorStop(0.35, shadeRGB(46, 30, 20, ev));
        bodyG.addColorStop(0.75, shadeRGB(30, 18, 12, ev));
        bodyG.addColorStop(1.0, shadeRGB(18, 10, 6, ev));

        // Side silhouette bridging back disc to front housing ring
        ctx.beginPath();
        ctx.moveTo(pHB.x, pHB.y - ryB);
        ctx.lineTo(pHM.x, pHM.y - ryF);
        ctx.lineTo(pHM.x, pHM.y + ryF);
        ctx.lineTo(pHB.x, pHB.y + ryB);
        ctx.closePath();
        ctx.fillStyle = bodyG; ctx.fill();

        // Main outer dark housing rim ellipse
        ctx.beginPath(); ctx.ellipse(pHM.x, pHM.y, rxF, ryF, 0, 0, Math.PI * 2);
        ctx.fillStyle = bodyG; ctx.fill();
        ctx.strokeStyle = shadeRGB(218, 178, 86, ev);
        ctx.lineWidth = Math.max(1.2, 0.016 * pHM.s);
        ctx.stroke();

        // Rear brass heat-sink cap when viewing from back/side
        if (!frontVis || Math.abs(dx) > 6) {
          ctx.beginPath(); ctx.ellipse(pHB.x, pHB.y, rxB, ryB, 0, 0, Math.PI * 2);
          ctx.fillStyle = shadeRGB(212, 172, 82, ev); ctx.fill();
          ctx.strokeStyle = 'rgba(65,42,10,0.6)'; ctx.lineWidth = 0.8; ctx.stroke();
          // Tiny rear vent/power indicator dot
          ctx.beginPath(); ctx.ellipse(pHB.x, pHB.y, Math.max(1.5, rxB * 0.48), Math.max(1.5, ryB * 0.48), 0, 0, Math.PI * 2);
          ctx.fillStyle = '#1a0f0a'; ctx.fill();
        }
        ctx.restore();
      };

      const drawFrontDiffuser = () => {
        const rx = Math.max(2, rOuter * pHF.s * fh);
        const ry = Math.max(2, rOuter * pHF.s);
        const rxIn = rx * 0.86, ryIn = ry * 0.86;
        ctx.save();
        // Outer brushed brass bezel ring
        const bzG = ctx.createLinearGradient(pHF.x - rx, pHF.y - ry, pHF.x + rx, pHF.y + ry);
        bzG.addColorStop(0.0, shadeRGB(244, 214, 134, ev));
        bzG.addColorStop(0.5, shadeRGB(198, 156, 66, ev));
        bzG.addColorStop(1.0, shadeRGB(142, 102, 34, ev));
        ctx.beginPath(); ctx.ellipse(pHF.x, pHF.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = bzG; ctx.fill();
        ctx.strokeStyle = 'rgba(65,42,10,0.52)'; ctx.lineWidth = 0.9; ctx.stroke();

        // Dark slim recessed bevel rim
        ctx.beginPath(); ctx.ellipse(pHF.x, pHF.y, rx * 0.91, ry * 0.91, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#241812'; ctx.fill();

        // Glowing warm-ivory studio diffuser face!
        const dfG = ctx.createRadialGradient(pHF.x, pHF.y, ryIn * 0.08, pHF.x, pHF.y, ryIn);
        if (lensFlash > 0.05) {
          dfG.addColorStop(0.0, '#ffffff');
          dfG.addColorStop(0.7, '#fffdf4');
          dfG.addColorStop(1.0, '#ffeec2');
        } else {
          dfG.addColorStop(0.0, evening > 0.35 ? '#fffaf0' : '#fffdf9');
          dfG.addColorStop(0.58, evening > 0.35 ? '#ffebc0' : '#faf2e1');
          dfG.addColorStop(0.88, evening > 0.35 ? '#f5cf84' : '#ebe0ca');
          dfG.addColorStop(1.0, evening > 0.35 ? '#dba246' : '#d2c2a4');
        }
        ctx.beginPath(); ctx.ellipse(pHF.x, pHF.y, rxIn, ryIn, 0, 0, Math.PI * 2);
        ctx.fillStyle = dfG; ctx.fill();

        // Delicate concentric beauty-dish ring detail
        ctx.strokeStyle = 'rgba(180,148,92,0.28)';
        ctx.lineWidth = 1.0;
        ctx.beginPath(); ctx.ellipse(pHF.x, pHF.y, rxIn * 0.56, ryIn * 0.56, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(pHF.x, pHF.y, rxIn * 0.24, ryIn * 0.24, 0, 0, Math.PI * 2);
        ctx.fillStyle = evening > 0.35 ? 'rgba(255,244,214,0.9)' : 'rgba(245,238,224,0.9)'; ctx.fill();
        ctx.restore();
      };

      if (frontVis) {
        drawBackShell();
        drawFrontDiffuser();
      } else {
        drawFrontDiffuser();
        drawBackShell();
      }

      // 6. Side brass tilt knobs
      if (yokeL && yokeR) {
        [yokeL, yokeR].forEach((kp) => {
          const kr = Math.max(2, 0.026 * kp.s);
          ctx.beginPath(); ctx.arc(kp.x, kp.y, kr, 0, Math.PI * 2);
          ctx.fillStyle = shadeRGB(232, 194, 102, ev); ctx.fill();
          ctx.strokeStyle = 'rgba(72,46,12,0.6)'; ctx.lineWidth = 0.8; ctx.stroke();
        });
      }
    }

    function render() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.floor(rect.width * dpr), ch = Math.floor(rect.height * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      viewW = rect.width; viewH = rect.height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewW, viewH);
      updateCamera();

      if (evening > 0.04) {
        const hc = project([0, 2.38, -HD]);
        if (hc) {
          const hr = 1.9 * hc.s, hg = ctx.createRadialGradient(hc.x,hc.y,hr*0.08,hc.x,hc.y,hr);
          hg.addColorStop(0,`rgba(244,160,52,${0.20*evening})`); hg.addColorStop(0.5,`rgba(180,95,24,${0.07*evening})`); hg.addColorStop(1,'rgba(0,0,0,0)');
          ctx.fillStyle=hg; ctx.beginPath(); ctx.arc(hc.x,hc.y,hr,0,Math.PI*2); ctx.fill();
        }
      }
      drawShadows();

      const baseItems = [];
      LEGS.forEach(l => baseItems.push({ z: dot(sub(legAt(l,0.5),cam.eye),cam.fwd), d: () => drawTurnedLeg(l) }));
      [[0,1,0.029],[2,3,0.029],[0,2,0.024],[1,3,0.024]].forEach(([i,j,r]) => {
        const a=legAt(LEGS[i],ST_T), b=legAt(LEGS[j],ST_T);
        baseItems.push({ z: dot(sub([(a[0]+b[0])*0.5,(a[1]+b[1])*0.5,(a[2]+b[2])*0.5],cam.eye),cam.fwd), d: () => drawStretcher(a,b,r) });
      });
      baseItems.sort((a,b)=>b.z-a.z);
      const drawBase = () => baseItems.forEach(x=>x.d());

      const drawCab = () => {
        const fv = dot([0,0,1],sub(cam.eye,[0,2.35,HD]))>0;
        const bv = dot([0,0,-1],sub(cam.eye,[0,2.35,-HD]))>0;
        const dd = dot(sub(doorXf(-DOOR_HW,2.38,-0.02),cam.eye),cam.fwd);
        const cd = dot(sub([0,2.35,0],cam.eye),cam.fwd);
        if (doorAngle>0.08 && dd>cd) drawDoor();
        drawCabBody();
        if (fv) { drawBrassBracket(-1,-1); drawBrassBracket(1,-1); drawFrontFace(); drawBrassBracket(-1,1); drawBrassBracket(1,1); }
        else if (bv) { drawBrassBracket(-1,1); drawBrassBracket(1,1); drawBackFace(); if (dd<=cd) drawDoor(); drawBrassBracket(-1,-1); drawBrassBracket(1,-1); }
        else { [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>drawBrassBracket(sx,sz)); }
        if (doorAngle>0.08 && !bv && dd<=cd) drawDoor();
        drawTopLight();
      };

      drawBase(); drawCab();

      const deg = Math.round(((theta * 180 / Math.PI) % 360 + 360) % 360);
      let lbl = '3/4 View';
      if (deg < 22 || deg > 338) lbl = 'Front';
      else if (deg > 158 && deg < 202) lbl = 'Back · Neon';
      else if (deg > 68 && deg < 112) lbl = 'Right Side';
      else if (deg > 248 && deg < 292) lbl = 'Left Side';
      angleEl.textContent = `${deg}° · ${lbl}`;
    }

    // --- Interaction ---
    function hideHint() { if (!userInteracted) { userInteracted = true; hintEl.classList.add('is-hide'); } }
    let dragging = false, lx = 0, ly = 0, pinchDist = null;
    canvas.addEventListener('pointerdown', (e) => {
      dragging = true; autoSpin = false; spinBtn.classList.remove('is-active');
      lx = e.clientX; ly = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      hideHint();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!dragging || pinchDist !== null) return;
      tTheta -= (e.clientX - lx) * 0.0085;
      tPhi = clamp(tPhi - (e.clientY - ly) * 0.0068, 0.30, Math.PI * 0.495);
      lx = e.clientX; ly = e.clientY;
    });
    const endDrag = () => { dragging = false; };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    canvas.addEventListener('wheel', (e) => {
      if (!isCompact || e.ctrlKey) { e.preventDefault(); tRadius = clamp(tRadius + e.deltaY * 0.0032, 3.3, 10.8); hideHint(); }
    }, { passive: false });
    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) pinchDist = Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY);
    }, { passive: true });
    canvas.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && pinchDist !== null) {
        const d = Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY);
        tRadius = clamp(tRadius - (d - pinchDist) * 0.014, 3.3, 10.8);
        pinchDist = d; hideHint();
      }
    }, { passive: true });
    canvas.addEventListener('touchend', () => { pinchDist = null; }, { passive: true });

    const PRESETS = {
      hero:  { theta: 0.54, phi: 1.45, radius: BASE_RADIUS },
      front: { theta: 0.0,  phi: 1.54, radius: BASE_RADIUS - 0.15 },
      back:  { theta: Math.PI, phi: 1.54, radius: BASE_RADIUS - 0.15 },
      side:  { theta: Math.PI * 0.5, phi: 1.52, radius: BASE_RADIUS },
      top:   { theta: 0.48, phi: 0.48, radius: BASE_RADIUS + 0.5 }
    };
    function setPreset(name) {
      const p = PRESETS[name]; if (!p) return;
      tTheta += ((p.theta - tTheta + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      tPhi = p.phi; tRadius = p.radius;
      autoSpin = false; spinBtn.classList.remove('is-active');
      host.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('is-active', b.dataset.view === name));
      hideHint();
    }
    host.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => setPreset(b.dataset.view)));
    host.querySelector('[data-act="zin"]').addEventListener('click', () => { tRadius = Math.max(3.3, tRadius - 0.6); });
    host.querySelector('[data-act="zout"]').addEventListener('click', () => { tRadius = Math.min(10.8, tRadius + 0.6); });
    host.querySelector('[data-act="reset"]').addEventListener('click', () => {
      setPreset('hero'); autoSpin = true; spinBtn.classList.add('is-active');
    });
    spinBtn.addEventListener('click', () => { autoSpin = !autoSpin; spinBtn.classList.toggle('is-active', autoSpin); });
    doorBtn.addEventListener('click', () => {
      doorTarget = doorTarget === 0 ? 1 : 0;
      doorBtn.classList.toggle('is-active', doorTarget === 1);
      doorBtn.textContent = doorTarget === 1 ? 'Close Door' : 'Open Door';
      if (doorTarget === 1) {
        tTheta += ((3.68 - tTheta + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        tPhi = 1.46; tRadius = BASE_RADIUS; autoSpin = false; spinBtn.classList.remove('is-active');
      }
    });
    moodBtn.addEventListener('click', () => {
      eveningTarget = eveningTarget === 0 ? 1 : 0;
      shell.dataset.mood = eveningTarget === 1 ? 'evening' : 'day';
      moodBtn.classList.toggle('is-active', eveningTarget === 1);
      moodBtn.textContent = eveningTarget === 1 ? 'Studio Daylight' : 'Evening Neon';
    });

    let fTimers = [];
    host.querySelector('[data-act="flash"]').addEventListener('click', () => {
      fTimers.forEach(clearTimeout); fTimers = [];
      if (Math.abs(((tTheta + Math.PI) % (Math.PI * 2)) - Math.PI) > 1.3) setPreset('front');
      const setScr = (m, n = '') => { screenMode = m; screenNum = n; updateScreen(); };
      setScr('count', '3');
      fTimers.push(setTimeout(() => setScr('count', '2'), 720));
      fTimers.push(setTimeout(() => setScr('count', '1'), 1440));
      fTimers.push(setTimeout(() => { setScr('flash'); lensFlash = 1.0; veil.classList.add('pop'); setTimeout(() => veil.classList.remove('pop'), 90); }, 2160));
      fTimers.push(setTimeout(() => setScr('done'), 2420));
      fTimers.push(setTimeout(() => setScr('idle'), 4200));
    });

    // Visibility-aware loop so offscreen widgets stay ultra-lightweight!
    let isVisible = true;
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) lastTs = performance.now();
      }, { threshold: 0.05 });
      io.observe(host);
    }

    let lastTs = performance.now();
    function loop(ts) {
      if (isVisible) {
        const dt = Math.max(0, Math.min(0.05, (ts - lastTs) / 1000));
        lastTs = ts;
        if (autoSpin && !dragging) tTheta += dt * AUTO_SPIN_SPEED;
        const damp = 1 - Math.exp(-8.5 * dt);
        theta += (tTheta - theta) * damp;
        phi += (tPhi - phi) * damp;
        radius += (tRadius - radius) * damp;
        doorAngle += (doorTarget - doorAngle) * (1 - Math.exp(-6.5 * dt));
        evening += (eveningTarget - evening) * (1 - Math.exp(-5.0 * dt));
        lensFlash = Math.max(0, lensFlash - dt * 3.8);
        render();
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  document.querySelectorAll('[data-booth-360]').forEach(mountBooth360);
})();
