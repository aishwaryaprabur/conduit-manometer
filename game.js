(() => {
  'use strict';

  const canvas = document.getElementById('trench-canvas');
  const ctx = canvas.getContext('2d');

  // HUD elements
  const readoutPa = document.getElementById('readout-pa');
  const readoutPb = document.getElementById('readout-pb');
  const readoutDp = document.getElementById('readout-dp');
  const readoutDh = document.getElementById('readout-dh');
  const readoutStability = document.getElementById('readout-stability');
  const barPa = document.getElementById('bar-pa');
  const barPb = document.getElementById('bar-pb');
  const barStability = document.getElementById('bar-stability');
  const statusPill = document.getElementById('conduit-status-pill');
  const statusText = document.getElementById('conduit-status-text');
  const drillTitle = document.getElementById('drill-title');
  const drillProgress = document.getElementById('drill-progress');
  const drillText = document.getElementById('drill-text');
  const identifyBox = document.getElementById('identify-box');
  const identifyFeedback = document.getElementById('identify-feedback');
  const headerTitle = document.getElementById('header-title');
  const tabPhase1 = document.getElementById('tab-phase-1');
  const tabPhase2 = document.getElementById('tab-phase-2');
  const instructionsPanel = document.getElementById('instructions-panel');

  // Simulation constants
  const MIN_P = 40;
  const MAX_P = 180;
  const BASE_P = 100;
  const SAFE_DP = 40; // kPa
  const FLUID_FACTOR = 0.65; // cm per kPa (visual & readout calibration)

  // Simulation state
  const state = {
    phase: 2,
    pA: 130,
    pB: 100,
    targetPA: 130,
    targetPB: 100,
    // Damped spring physics for manometer fluid displacement (cm)
    dh: 30 * FLUID_FACTOR,
    dhVel: 0,
    time: 0,
    drillStep: 1,
    valveHotspots: [],
    plasmaParticles: [],
    steamParticles: []
  };

  // Initialize ambient particles
  for (let i = 0; i < 48; i++) {
    state.plasmaParticles.push({
      t: Math.random(),
      speed: 0.15 + Math.random() * 0.25,
      offset: (Math.random() - 0.5) * 8,
      size: 1.5 + Math.random() * 2.5
    });
  }
  for (let i = 0; i < 18; i++) {
    state.steamParticles.push({
      x: Math.random(),
      y: 0.78 + Math.random() * 0.18,
      vx: (Math.random() - 0.5) * 0.01,
      vy: -0.015 - Math.random() * 0.02,
      alpha: Math.random() * 0.25,
      radius: 8 + Math.random() * 18
    });
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function adjustPressure(tank, delta) {
    if (tank === 'A') {
      state.targetPA = clamp(state.targetPA + delta, MIN_P, MAX_P);
    } else if (tank === 'B') {
      state.targetPB = clamp(state.targetPB + delta, MIN_P, MAX_P);
    }
  }

  function equalizePressures() {
    state.targetPA = BASE_P;
    state.targetPB = BASE_P;
    identifyFeedback.textContent = '';
    identifyFeedback.className = 'identify-feedback';
  }

  function setPhase(phaseNum) {
    state.phase = phaseNum;
    tabPhase1.classList.toggle('active', phaseNum === 1);
    tabPhase2.classList.toggle('active', phaseNum === 2);
    tabPhase1.setAttribute('aria-selected', String(phaseNum === 1));
    tabPhase2.setAttribute('aria-selected', String(phaseNum === 2));

    if (phaseNum === 1) {
      headerTitle.textContent = 'BASIC MANOMETER TRAINING';
      drillTitle.textContent = 'TRAINING DRILL';
      state.drillStep = 1;
      drillProgress.textContent = 'STEP 1 / 3';
      drillText.textContent =
        'Observe the U-Tube Manometer at equilibrium (ΔP = 0 kPa). Pump Tank A to +20 kPa above Tank B.';
      identifyBox.classList.add('hidden');
      equalizePressures();
    } else {
      headerTitle.textContent = 'MANOMETER INTRODUCTION';
      drillTitle.textContent = 'PHASE 2 // IDENTIFY UNEQUAL PRESSURE';
      drillProgress.textContent = 'LIVE DEMO';
      drillText.innerHTML =
        'Notice the two liquid columns are at different heights. The <strong>lower</strong> column indicates the <strong>higher</strong> pressure side.';
      identifyBox.classList.remove('hidden');
      state.targetPA = 130;
      state.targetPB = 100;
      identifyFeedback.textContent = '';
      identifyFeedback.className = 'identify-feedback';
    }
  }

  function generateUnequalSample() {
    const presets = [
      [135, 95],
      [90, 130],
      [145, 110],
      [85, 120],
      [100, 100]
    ];
    const pick = presets[Math.floor(Math.random() * presets.length)];
    state.targetPA = pick[0];
    state.targetPB = pick[1];
    identifyFeedback.textContent = '';
    identifyFeedback.className = 'identify-feedback';
  }

  function checkIdentification(guess) {
    const dp = state.targetPA - state.targetPB;
    const actual = Math.abs(dp) < 2 ? 'EQ' : dp > 0 ? 'A' : 'B';
    if (guess === actual) {
      identifyFeedback.className = 'identify-feedback correct';
      if (actual === 'A') {
        identifyFeedback.textContent = '✓ Correct! Left column is lower → Tank A has higher pressure.';
      } else if (actual === 'B') {
        identifyFeedback.textContent = '✓ Correct! Right column is lower → Tank B has higher pressure.';
      } else {
        identifyFeedback.textContent = '✓ Correct! Both columns are level → Pressures are equal.';
      }
    } else {
      identifyFeedback.className = 'identify-feedback wrong';
      identifyFeedback.textContent = '✗ Look at the columns: the LOWER liquid level marks the HIGHER pressure.';
    }
  }

  tabPhase1.addEventListener('click', () => setPhase(1));
  tabPhase2.addEventListener('click', () => setPhase(2));
  document.getElementById('btn-new-sample').addEventListener('click', generateUnequalSample);
  document.querySelectorAll('.id-btn').forEach((btn) => {
    btn.addEventListener('click', () => checkIdentification(btn.dataset.guess));
  });

  // Bind HUD buttons
  document.querySelectorAll('.ctrl-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tank = btn.dataset.tank;
      const delta = Number(btn.dataset.delta);
      adjustPressure(tank, delta);
    });
  });

  document.getElementById('btn-reset').addEventListener('click', equalizePressures);
  document.getElementById('btn-toggle-instructions').addEventListener('click', () => {
    instructionsPanel.classList.toggle('hidden');
  });
  document.getElementById('btn-close-instructions').addEventListener('click', () => {
    instructionsPanel.classList.add('hidden');
  });

  // Keyboard controls
  window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (key === 'q') adjustPressure('A', 5);
    else if (key === 'a') adjustPressure('A', -5);
    else if (key === 'e') adjustPressure('B', 5);
    else if (key === 'd') adjustPressure('B', -5);
    else if (key === 'r') equalizePressures();
  });

  // Canvas click for interactive tank valves
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    for (const spot of state.valveHotspots) {
      const dx = mx - spot.x;
      const dy = my - spot.y;
      if (dx * dx + dy * dy <= spot.r * spot.r) {
        adjustPressure(spot.tank, spot.delta);
        break;
      }
    }
  });

  // Resize canvas cleanly for HiDPI
  function resizeCanvas() {
    const parent = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = parent.clientWidth * dpr;
    canvas.height = parent.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function updatePhysics(dt) {
    state.time += dt;

    // Smooth tank pressure approach
    state.pA += (state.targetPA - state.pA) * Math.min(1, dt * 6);
    state.pB += (state.targetPB - state.pB) * Math.min(1, dt * 6);

    const dp = state.pA - state.pB;
    const targetDh = dp * FLUID_FACTOR;

    // Underdamped spring for realistic U-tube liquid oscillation
    const stiffness = 42;
    const damping = 7.5;
    const accel = stiffness * (targetDh - state.dh) - damping * state.dhVel;
    state.dhVel += accel * dt;
    state.dh += state.dhVel * dt;

    // Update plasma particles
    const absDp = Math.abs(dp);
    const speedMult = 1 + (absDp / SAFE_DP) * 1.4;
    for (const p of state.plasmaParticles) {
      p.t = (p.t + dt * p.speed * speedMult) % 1;
    }

    // Update trench steam
    for (const s of state.steamParticles) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.y < 0.62) {
        s.y = 0.94;
        s.x = 0.1 + Math.random() * 0.8;
      }
    }

    // Update Phase 1 Training Drill progression
    if (state.phase === 1) {
      if (state.drillStep === 1 && dp >= 18) {
        state.drillStep = 2;
        drillProgress.textContent = 'STEP 2 / 3';
        drillText.textContent =
          'Good! Notice the left fluid column pushed down. Now pump Tank B to reverse the differential (ΔP ≤ −15 kPa).';
      } else if (state.drillStep === 2 && dp <= -15) {
        state.drillStep = 3;
        drillProgress.textContent = 'STEP 3 / 3';
        drillText.textContent =
          'Excellent! Now equalize both tanks (ΔP ≈ 0 kPa) to stabilize the Plasma Conduits for Phase 1 sign-off.';
      } else if (state.drillStep === 3 && absDp <= 2.0) {
        state.drillStep = 4;
        drillProgress.textContent = 'COMPLETE';
        drillText.textContent =
          'Phase 1 Complete! Manometer calibrated & Plasma Conduits nominal. Feel free to continue experimenting.';
      }
    }
  }

  function updateHUD() {
    const dp = state.pA - state.pB;
    const absDp = Math.abs(dp);
    const stability = clamp(Math.round(100 - Math.max(0, absDp - 10) * 1.8), 10, 100);

    readoutPa.textContent = state.pA.toFixed(1);
    readoutPb.textContent = state.pB.toFixed(1);
    readoutDp.textContent = `${dp >= 0 ? '+' : ''}${dp.toFixed(1)} kPa`;
    readoutDh.textContent = `${state.dh >= 0 ? '+' : ''}${state.dh.toFixed(1)} cm`;
    readoutStability.textContent = `${stability}%`;

    barPa.style.width = `${((state.pA - MIN_P) / (MAX_P - MIN_P)) * 100}%`;
    barPb.style.width = `${((state.pB - MIN_P) / (MAX_P - MIN_P)) * 100}%`;
    barStability.style.width = `${stability}%`;

    statusPill.classList.remove('caution', 'critical');
    barStability.classList.remove('bar-green', 'bar-amber', 'bar-red');

    if (absDp <= 25) {
      statusText.textContent = 'STABLE';
      barStability.classList.add('bar-green');
    } else if (absDp <= SAFE_DP) {
      statusText.textContent = 'CAUTION';
      statusPill.classList.add('caution');
      barStability.classList.add('bar-amber');
    } else {
      statusText.textContent = 'CRITICAL';
      statusPill.classList.add('critical');
      barStability.classList.add('bar-red');
    }
  }

  function drawTrenchEnvironment(w, h) {
    // Deep industrial background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#0b1219');
    bgGrad.addColorStop(0.65, '#101a24');
    bgGrad.addColorStop(1, '#070b10');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle bulkhead grid panels
    ctx.strokeStyle = 'rgba(42, 65, 88, 0.25)';
    ctx.lineWidth = 1;
    const grid = 64;
    for (let x = 0; x < w; x += grid) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h * 0.82);
      ctx.stroke();
    }
    for (let y = 0; y < h * 0.82; y += grid) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Trench floor & grating
    const floorY = h * 0.82;
    ctx.fillStyle = '#141e28';
    ctx.fillRect(0, floorY, w, h - floorY);

    // Hazard stripe trim along trench lip
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, floorY, w, 12);
    ctx.clip();
    ctx.fillStyle = '#1c2630';
    ctx.fillRect(0, floorY, w, 12);
    ctx.fillStyle = '#d97706';
    for (let x = -20; x < w + 20; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, floorY);
      ctx.lineTo(x + 16, floorY);
      ctx.lineTo(x + 6, floorY + 12);
      ctx.lineTo(x - 10, floorY + 12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Ambient trench steam
    for (const s of state.steamParticles) {
      const grad = ctx.createRadialGradient(s.x * w, s.y * h, 1, s.x * w, s.y * h, s.radius);
      grad.addColorStop(0, `rgba(148, 184, 214, ${s.alpha})`);
      grad.addColorStop(1, 'rgba(148, 184, 214, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawPlasmaConduits(w, h, cx, floorY, dp) {
    const absDp = Math.abs(dp);
    let plasmaColor = '#22d3ee';
    let glowColor = 'rgba(34, 211, 238, 0.45)';
    if (absDp > SAFE_DP) {
      plasmaColor = '#ef4444';
      glowColor = 'rgba(239, 68, 68, 0.55)';
    } else if (absDp > 25) {
      plasmaColor = '#f59e0b';
      glowColor = 'rgba(245, 158, 11, 0.5)';
    }

    const conduitY1 = floorY - 26;
    const conduitY2 = h * 0.14;

    // Lower main plasma conduit running across the relay trench
    drawSingleConduit(0, conduitY1, w, conduitY1, 18, plasmaColor, glowColor, absDp);
    // Upper auxiliary plasma conduit
    drawSingleConduit(0, conduitY2, w, conduitY2, 12, plasmaColor, glowColor, absDp);

    // Vertical relay bus connecting lower conduit toward central manifold
    drawSingleConduit(cx, conduitY1, cx, floorY - 62, 14, plasmaColor, glowColor, absDp);
  }

  function drawSingleConduit(x1, y1, x2, y2, thickness, plasmaColor, glowColor, absDp) {
    // Outer metallic casing
    ctx.lineCap = 'butt';
    ctx.strokeStyle = '#1e2c3a';
    ctx.lineWidth = thickness + 8;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Inner dark glass channel
    ctx.strokeStyle = '#091118';
    ctx.lineWidth = thickness;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Glowing plasma core
    ctx.save();
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 14 + (absDp > 25 ? Math.sin(state.time * 12) * 6 : 0);
    ctx.strokeStyle = plasmaColor;
    ctx.lineWidth = thickness * 0.42;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();

    // Flowing plasma energy pulses (horizontal conduits)
    if (y1 === y2) {
      ctx.fillStyle = '#e0f7ff';
      for (const p of state.plasmaParticles) {
        const px = x1 + p.t * (x2 - x1);
        const jitter = absDp > 25 ? Math.sin(state.time * 18 + p.t * 30) * 3 : 0;
        ctx.globalAlpha = 0.75;
        ctx.beginPath();
        ctx.arc(px, y1 + jitter * 0.4, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  function drawPressureTank(x, y, w, h, pressure, label, accentColor, tankId) {
    const ratio = (pressure - MIN_P) / (MAX_P - MIN_P);

    // Tank mounting legs
    ctx.fillStyle = '#1b2836';
    ctx.fillRect(x + 12, y + h - 4, 14, 24);
    ctx.fillRect(x + w - 26, y + h - 4, 14, 24);

    // Tank body
    const bodyGrad = ctx.createLinearGradient(x, y, x + w, y);
    bodyGrad.addColorStop(0, '#16222e');
    bodyGrad.addColorStop(0.35, '#243547');
    bodyGrad.addColorStop(1, '#121c26');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#334b63';
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 18);
    ctx.fill();
    ctx.stroke();

    // Sight glass showing pressurized gas/fluid level
    const sgX = x + w * 0.25;
    const sgY = y + 48;
    const sgW = w * 0.5;
    const sgH = h - 78;

    ctx.fillStyle = '#091017';
    ctx.strokeStyle = '#2d4359';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(sgX, sgY, sgW, sgH, 6);
    ctx.fill();
    ctx.stroke();

    // Fluid/pressure fill inside sight glass
    const fillH = sgH * clamp(ratio, 0.05, 0.98);
    const fillGrad = ctx.createLinearGradient(0, sgY + sgH - fillH, 0, sgY + sgH);
    fillGrad.addColorStop(0, accentColor);
    fillGrad.addColorStop(1, 'rgba(15, 23, 42, 0.9)');
    ctx.fillStyle = fillGrad;
    ctx.beginPath();
    ctx.roundRect(sgX + 2, sgY + sgH - fillH, sgW - 4, fillH - 2, 4);
    ctx.fill();

    // Tank label & digital readout
    ctx.fillStyle = '#e2effa';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + 24);

    ctx.fillStyle = accentColor;
    ctx.font = 'bold 13px Consolas, monospace';
    ctx.fillText(`${pressure.toFixed(1)} kPa`, x + w / 2, y + 40);

    // Interactive on-canvas valves (+ Pump / - Vent)
    const pumpSpot = { x: x + w * 0.3, y: y + h - 14, r: 12, tank: tankId, delta: 5 };
    const ventSpot = { x: x + w * 0.7, y: y + h - 14, r: 12, tank: tankId, delta: -5 };
    state.valveHotspots.push(pumpSpot, ventSpot);

    drawValveButton(pumpSpot.x, pumpSpot.y, pumpSpot.r, '+', '#10b981');
    drawValveButton(ventSpot.x, ventSpot.y, ventSpot.r, '−', '#f59e0b');
  }

  function drawValveButton(vx, vy, r, symbol, color) {
    ctx.fillStyle = '#0f1822';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(vx, vy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, vx, vy + 1);
    ctx.textBaseline = 'alphabetic';
  }

  function drawPipeConnection(x1, y1, x2, y2, midX, color) {
    ctx.strokeStyle = '#2c4157';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(midX, y1);
    ctx.lineTo(midX, y2);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.55;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function drawUTubeManometer(cx, topY, tubeHeight, tubeSpan, dh) {
    const leftX = cx - tubeSpan / 2;
    const rightX = cx + tubeSpan / 2;
    const bottomY = topY + tubeHeight;
    const radius = tubeSpan / 2;
    const tubeWidth = 24;

    // Backing mounting board
    ctx.fillStyle = '#131d28';
    ctx.strokeStyle = '#2b4056';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - tubeSpan / 2 - 48, topY - 26, tubeSpan + 96, tubeHeight + radius + 58, 10);
    ctx.fill();
    ctx.stroke();

    // Title on mounting board
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 11px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('U-TUBE MANOMETER', cx, topY - 8);

    // Graduated scale ticks between the two legs
    const midLevelY = topY + tubeHeight * 0.52;
    const pxPerCm = 2.4;
    ctx.strokeStyle = '#475569';
    ctx.fillStyle = '#7f97ad';
    ctx.font = '10px Consolas, monospace';
    ctx.lineWidth = 1;

    for (let cm = -30; cm <= 30; cm += 10) {
      const tickY = midLevelY - cm * pxPerCm;
      if (tickY >= topY + 12 && tickY <= bottomY - 8) {
        ctx.beginPath();
        ctx.moveTo(cx - 14, tickY);
        ctx.lineTo(cx + 14, tickY);
        ctx.stroke();
        ctx.fillText(`${cm === 0 ? '0' : Math.abs(cm)}`, cx, tickY - 3);
      }
    }

    // Glass U-tube outer path
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.22)';
    ctx.lineWidth = tubeWidth + 6;
    ctx.beginPath();
    ctx.moveTo(leftX, topY);
    ctx.lineTo(leftX, bottomY);
    ctx.arc(cx, bottomY, radius, Math.PI, 0, true);
    ctx.lineTo(rightX, topY);
    ctx.stroke();

    // Dark hollow glass interior
    ctx.strokeStyle = '#070d13';
    ctx.lineWidth = tubeWidth;
    ctx.beginPath();
    ctx.moveTo(leftX, topY);
    ctx.lineTo(leftX, bottomY);
    ctx.arc(cx, bottomY, radius, Math.PI, 0, true);
    ctx.lineTo(rightX, topY);
    ctx.stroke();

    // Fluid column levels:
    // If Tank A (left) has higher pressure (dh > 0), left column drops and right column rises
    const halfShiftPx = (dh * pxPerCm) * 0.5;
    const maxShift = tubeHeight * 0.38;
    const clampedShift = clamp(halfShiftPx, -maxShift, maxShift);

    const leftFluidY = midLevelY + clampedShift;
    const rightFluidY = midLevelY - clampedShift;

    // Draw manometer fluid (glowing cyan-teal indicator liquid)
    ctx.save();
    ctx.shadowColor = 'rgba(34, 211, 238, 0.5)';
    ctx.shadowBlur = 10;
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = tubeWidth - 6;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(leftX, leftFluidY);
    ctx.lineTo(leftX, bottomY);
    ctx.arc(cx, bottomY, radius, Math.PI, 0, true);
    ctx.lineTo(rightX, rightFluidY);
    ctx.stroke();
    ctx.restore();

    // Meniscus highlights
    ctx.fillStyle = '#a5f3fc';
    ctx.fillRect(leftX - (tubeWidth - 6) / 2, leftFluidY - 2, tubeWidth - 6, 3);
    ctx.fillRect(rightX - (tubeWidth - 6) / 2, rightFluidY - 2, tubeWidth - 6, 3);

    // Glass specular highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(leftX - 6, topY + 6);
    ctx.lineTo(leftX - 6, bottomY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rightX - 6, topY + 6);
    ctx.lineTo(rightX - 6, bottomY);
    ctx.stroke();

    // Phase 2: Visual teaching overlays for identifying unequal pressure
    if (state.phase === 2) {
      // Dashed 0 cm equilibrium baseline across both legs
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(leftX - 24, midLevelY);
      ctx.lineTo(rightX + 24, midLevelY);
      ctx.stroke();
      ctx.restore();

      const absDh = Math.abs(dh);
      const isEqual = absDh < 1.2;

      // Status banner above U-tube
      const bannerText = isEqual
        ? 'EQUAL PRESSURE (Pₐ = P_b)'
        : dh > 0
          ? 'UNEQUAL PRESSURE: Pₐ > P_b'
          : 'UNEQUAL PRESSURE: P_b > Pₐ';
      const bannerColor = isEqual ? '#10b981' : '#f59e0b';

      ctx.fillStyle = isEqual ? 'rgba(16, 185, 129, 0.14)' : 'rgba(245, 158, 11, 0.15)';
      ctx.strokeStyle = bannerColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cx - 108, topY - 56, 216, 22, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = bannerColor;
      ctx.font = 'bold 11px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(bannerText, cx, topY - 41);

      if (!isEqual) {
        // Δh vertical bracket on the right side of the U-tube
        const bracketX = rightX + 28;
        const yMin = Math.min(leftFluidY, rightFluidY);
        const yMax = Math.max(leftFluidY, rightFluidY);

        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        // Horizontal extension lines from both menisci
        ctx.moveTo(leftX + 12, leftFluidY);
        ctx.lineTo(bracketX + 4, leftFluidY);
        ctx.moveTo(rightX + 12, rightFluidY);
        ctx.lineTo(bracketX + 4, rightFluidY);
        // Vertical bracket bar
        ctx.moveTo(bracketX, yMin);
        ctx.lineTo(bracketX, yMax);
        ctx.stroke();

        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 10px Consolas, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`Δh=${absDh.toFixed(1)}cm`, bracketX + 6, (yMin + yMax) / 2 + 3);

        // Callout arrows showing higher pressure pushes down
        const highX = dh > 0 ? leftX : rightX;
        const highY = dh > 0 ? leftFluidY : rightFluidY;
        const lowX = dh > 0 ? rightX : leftX;
        const lowY = dh > 0 ? rightFluidY : leftFluidY;

        ctx.textAlign = 'center';
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 10px Consolas, monospace';
        ctx.fillText('▼ HIGHER P', highX, highY - 12);
        ctx.fillStyle = '#38bdf8';
        ctx.fillText('▲ LOWER P', lowX, lowY - 12);
      }
    }
  }

  function render() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const cx = w / 2;
    const floorY = h * 0.82;

    state.valveHotspots = [];

    drawTrenchEnvironment(w, h);

    const dp = state.pA - state.pB;
    drawPlasmaConduits(w, h, cx, floorY, dp);

    // Layout geometry for tanks & central U-tube manometer
    const tankW = Math.min(126, w * 0.14);
    const tankH = Math.min(220, h * 0.34);
    const tankY = floorY - tankH - 20;
    const tankOffset = Math.min(270, w * 0.27);

    const tankAX = cx - tankOffset - tankW / 2;
    const tankBX = cx + tankOffset - tankW / 2;

    const tubeSpan = 104;
    const tubeHeight = Math.min(210, h * 0.32);
    const tubeTopY = floorY - tubeHeight - 95;

    // Pressure lines linking Tank A -> Left Manometer Leg, Tank B -> Right Manometer Leg
    drawPipeConnection(tankAX + tankW, tankY + 34, cx - tubeSpan / 2, tubeTopY, cx - tubeSpan / 2, '#22d3ee');
    drawPipeConnection(tankBX, tankY + 34, cx + tubeSpan / 2, tubeTopY, cx + tubeSpan / 2, '#f59e0b');

    // Draw U-Tube Manometer
    drawUTubeManometer(cx, tubeTopY, tubeHeight, tubeSpan, state.dh);

    // Draw Linked Pressure Tanks
    drawPressureTank(tankAX, tankY, tankW, tankH, state.pA, 'TANK A', '#22d3ee', 'A');
    drawPressureTank(tankBX, tankY, tankW, tankH, state.pB, 'TANK B', '#f59e0b', 'B');
  }

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    updatePhysics(dt);
    updateHUD();
    render();

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();
