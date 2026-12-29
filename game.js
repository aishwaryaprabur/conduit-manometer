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
  const headerSubtitle = document.querySelector('.subtitle');
  const tabPhase1 = document.getElementById('tab-phase-1');
  const tabPhase2 = document.getElementById('tab-phase-2');
  const tabPhase3 = document.getElementById('tab-phase-3');
  const tabPhase4 = document.getElementById('tab-phase-4');
  const tabPhase5 = document.getElementById('tab-phase-5');
  const tabPhase6 = document.getElementById('tab-phase-6');
  const tabPhase7 = document.getElementById('tab-phase-7');
  const tabPhase8 = document.getElementById('tab-phase-8');
  const tabPhase9 = document.getElementById('tab-phase-9');
  const tabPhase10 = document.getElementById('tab-phase-10');
  const tabPhase11 = document.getElementById('tab-phase-11');
  const tabPhase12 = document.getElementById('tab-phase-12');
  const tabPhase13 = document.getElementById('tab-phase-13');
  const tabPhase14 = document.getElementById('tab-phase-14');
  const tabPhase15 = document.getElementById('tab-phase-15');
  const tabPhase17 = document.getElementById('tab-phase-17');
  const tabPhase18 = document.getElementById('tab-phase-18');
  const tabPhase19 = document.getElementById('tab-phase-19');
  const tabPhase20 = document.getElementById('tab-phase-20');
  const completionScreen = document.getElementById('completion-screen');
  const completionScoreEl = document.getElementById('completion-score');
  const completionTimeEl = document.getElementById('completion-time');
  const completionGradeEl = document.getElementById('completion-grade');
  const completionReadingsEl = document.getElementById('completion-readings');
  const controlsTelemetry = document.getElementById('controls-telemetry');
  const inputStatusText = document.getElementById('input-status-text');
  const equalizeBox = document.getElementById('equalize-box');
  const eqStatusLabel = document.getElementById('eq-status-label');
  const eqHoldPct = document.getElementById('eq-hold-pct');
  const barEqHold = document.getElementById('bar-eq-hold');
  const dualTankBox = document.getElementById('dual-tank-box');
  const flowDirLabel = document.getElementById('flow-dir-label');
  const btnToggleLink = document.getElementById('btn-toggle-link');
  const indepBox = document.getElementById('indep-box');
  const targetAVal = document.getElementById('target-a-val');
  const targetBVal = document.getElementById('target-b-val');
  const targetABadge = document.getElementById('target-a-badge');
  const targetBBadge = document.getElementById('target-b-badge');
  const indepFeedback = document.getElementById('indep-feedback');
  const limitsBox = document.getElementById('limits-box');
  const limitABadge = document.getElementById('limit-a-badge');
  const limitBBadge = document.getElementById('limit-b-badge');
  const blowoutBox = document.getElementById('blowout-box');
  const blowoutTimerEl = document.getElementById('blowout-timer');
  const blowoutHoldPct = document.getElementById('blowout-hold-pct');
  const barBlowoutHold = document.getElementById('bar-blowout-hold');
  const blowoutResultEl = document.getElementById('blowout-result');
  const fogBox = document.getElementById('fog-box');
  const fogVisPct = document.getElementById('fog-vis-pct');
  const barFogVis = document.getElementById('bar-fog-vis');
  const fogStatusText = document.getElementById('fog-status-text');
  const trackingBox = document.getElementById('tracking-box');
  const trackATgt = document.getElementById('track-a-tgt');
  const trackBTgt = document.getElementById('track-b-tgt');
  const trackABadge = document.getElementById('track-a-badge');
  const trackBBadge = document.getElementById('track-b-badge');
  const trackHoldLabel = document.getElementById('track-hold-label');
  const trackHoldPct = document.getElementById('track-hold-pct');
  const barTrackHold = document.getElementById('bar-track-hold');
  const limvisBox = document.getElementById('limvis-box');
  const limvisPct = document.getElementById('limvis-pct');
  const barLimvis = document.getElementById('bar-limvis');
  const limvisHoldPct = document.getElementById('limvis-hold-pct');
  const barLimvisHold = document.getElementById('bar-limvis-hold');
  const limvisResult = document.getElementById('limvis-result');
  const missionBox = document.getElementById('mission-box');
  const missionTimerEl = document.getElementById('mission-timer');
  const missionTargetValEl = document.getElementById('mission-target-val');
  const missionTgtTextEl = document.getElementById('mission-tgt-text');
  const missionHoldPctEl = document.getElementById('mission-hold-pct');
  const barMissionHold = document.getElementById('bar-mission-hold');
  const missionResultEl = document.getElementById('mission-result');
  const surgeBox = document.getElementById('surge-box');
  const surgeLightPill = document.getElementById('surge-light-pill');
  const surgeStateLabel = document.getElementById('surge-state-label');
  const surgeCountdownEl = document.getElementById('surge-countdown');
  const surgeTimingBox = document.getElementById('surge-timing-box');
  const timingSurgePill = document.getElementById('timing-surge-pill');
  const timingLockLabel = document.getElementById('timing-lock-label');
  const timingTgtA = document.getElementById('timing-tgt-a');
  const timingTgtB = document.getElementById('timing-tgt-b');
  const timingMatchBadge = document.getElementById('timing-match-badge');
  const multitankBox = document.getElementById('multitank-box');
  const stabilizationBox = document.getElementById('stabilization-box');
  const stabilizationTimerEl = document.getElementById('stabilization-timer');
  const stabilizationStatusEl = document.getElementById('stabilization-status');
  const stabilizationHoldPctEl = document.getElementById('stabilization-hold-pct');
  const barStabilizationHold = document.getElementById('bar-stabilization-hold');
  const stabilizationEventEl = document.getElementById('stabilization-event');
  const stabilizationResultEl = document.getElementById('stabilization-result');
  const finalMissionBox = document.getElementById('final-mission-box');
  const finalMissionTimerEl = document.getElementById('final-mission-timer');
  const finalMissionStageEl = document.getElementById('final-mission-stage');
  const finalMissionTargetStatusEl = document.getElementById('final-mission-target-status');
  const finalMissionTargetEls = {
    A: document.getElementById('fm-target-a'),
    B: document.getElementById('fm-target-b'),
    C: document.getElementById('fm-target-c'),
    D: document.getElementById('fm-target-d')
  };
  const finalMissionBadges = {
    A: document.getElementById('fm-badge-a'),
    B: document.getElementById('fm-badge-b'),
    C: document.getElementById('fm-badge-c'),
    D: document.getElementById('fm-badge-d')
  };
  const finalMissionVisibilityEl = document.getElementById('final-mission-visibility');
  const barFinalMissionVisibility = document.getElementById('bar-final-mission-visibility');
  const finalMissionSurgeEl = document.getElementById('final-mission-surge');
  const finalMissionLockEl = document.getElementById('final-mission-lock');
  const finalMissionHoldLabelEl = document.getElementById('final-mission-hold-label');
  const finalMissionHoldPctEl = document.getElementById('final-mission-hold-pct');
  const barFinalMissionHold = document.getElementById('bar-final-mission-hold');
  const finalMissionEventEl = document.getElementById('final-mission-event');
  const finalMissionResultEl = document.getElementById('final-mission-result');
  const finalRelayBox = document.getElementById('final-relay-box');
  const relayDiffReadouts = {
    ab: document.getElementById('relay-dp-ab'),
    bc: document.getElementById('relay-dp-bc'),
    cd: document.getElementById('relay-dp-cd')
  };
  const relayDiffBadges = {
    ab: document.getElementById('relay-badge-ab'),
    bc: document.getElementById('relay-badge-bc'),
    cd: document.getElementById('relay-badge-cd')
  };
  const relayHoldLabel = document.getElementById('relay-hold-label');
  const relayHoldPct = document.getElementById('relay-hold-pct');
  const barRelayHold = document.getElementById('bar-relay-hold');
  const relayResult = document.getElementById('relay-result');
  const readoutPc = document.getElementById('readout-pc');
  const readoutPd = document.getElementById('readout-pd');
  const mtBadges = {
    A: document.getElementById('mt-badge-a'),
    B: document.getElementById('mt-badge-b'),
    C: document.getElementById('mt-badge-c'),
    D: document.getElementById('mt-badge-d')
  };
  const instructionsPanel = document.getElementById('instructions-panel');

  const keyPills = {
    q: document.getElementById('key-q'),
    a: document.getElementById('key-a'),
    e: document.getElementById('key-e'),
    d: document.getElementById('key-d'),
    r: document.getElementById('key-r'),
    shift: document.getElementById('key-shift')
  };

  const hudValveButtons = {
    'A+': document.getElementById('btn-a-pump'),
    'A-': document.getElementById('btn-a-vent'),
    'B+': document.getElementById('btn-b-pump'),
    'B-': document.getElementById('btn-b-vent')
  };

  // Simulation constants
  const MIN_P = 40;
  const MAX_P = 180;
  const BASE_P = 100;
  const SAFE_DP = 40; // kPa
  const SAFE_MIN = 65; // kPa
  const SAFE_MAX = 150; // kPa
  const WARN_MIN = 50; // kPa
  const WARN_MAX = 165; // kPa
  const FLUID_FACTOR = 0.65; // cm per kPa (visual & readout calibration)

  // Simulation state
  const state = {
    phase: 15,
    pA: 110,
    pB: 85,
    pC: 130,
    pD: 95,
    targetPA: 110,
    targetPB: 85,
    targetPC: 130,
    targetPD: 95,
    conduitLinked: true,
    crossFlowRate: 0,
    indepTargetA: 125,
    indepTargetB: 125,
    indepSolved: false,
    indepClearedCount: 0,
    blowoutTime: 20.0,
    blowoutHold: 0,
    blowoutStatus: 'active',
    blowoutReason: '',
    fogDensity: 0.25,
    fogClouds: [],
    trackStage: 0,
    trackHold: 0,
    trackComplete: false,
    limvisHold: 0,
    limvisStatus: 'active',
    missionTime: 25.0,
    missionHold: 0,
    missionStatus: 'active',
    missionReason: '',
    missionTarget: 125,
    surgePhase: 'warning',
    surgeTimer: 2.5,
    lockedTank: 'A',
    timingClearedCount: 0,
    timingSolved: false,
    finalRelayHold: 0,
    finalRelaySolved: false,
    relayFlows: [0, 0, 0],
    stabilizationTime: 30,
    stabilizationHold: 0,
    stabilizationStatus: 'active',
    stabilizationEventTimer: 1.8,
    stabilizationEventTank: 'A',
    stabilizationEventText: 'Rapid pressure transients active — monitor all four tank limits.',
    finalMissionTime: 80,
    finalMissionStage: 0,
    finalMissionHold: 0,
    finalMissionStatus: 'active',
    finalMissionReason: '',
    finalMissionCompletionTime: 0,
    finalMissionScore: 0,
    finalMissionTargets: [
      [98, 98, 130, 95],
      [120, 90, 120, 95],
      [120, 90, 120, 90]
    ],
    finalMissionSurgePhase: 'nominal',
    finalMissionSurgeTimer: 3,
    finalMissionLockedTank: 'A',
    finalMissionEventText: 'Fog building — surge warning sequence initializing.',
    // Damped spring physics for manometer fluid displacement (cm)
    dh: 0,
    dhVel: 0,
    time: 0,
    drillStep: 1,
    eqHoldTimer: 0,
    eqSolved: false,
    eqClearedCount: 0,
    valveHotspots: [],
    tankBounds: [],
    hoveredValve: null,
    heldValve: null,
    pressedKeys: new Set(),
    valveAngleA: 0,
    valveAngleB: 0,
    valveAngleC: 0,
    valveAngleD: 0,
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
  for (let i = 0; i < 16; i++) {
    state.fogClouds.push({
      x: Math.random() * 1.4 - 0.2,
      y: 0.15 + Math.random() * 0.72,
      vx: 0.025 + Math.random() * 0.035,
      radius: 130 + Math.random() * 160,
      weight: 0.6 + Math.random() * 0.4
    });
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function isTankLocked(tank) {
    return (state.phase === 14 && state.surgePhase === 'surge' && state.lockedTank === tank) ||
      (state.phase === 19 && state.finalMissionSurgePhase === 'surge' && state.finalMissionLockedTank === tank);
  }

  function adjustPressure(tank, delta) {
    if (isTankLocked(tank)) return;
    if (tank === 'A') {
      state.targetPA = clamp(state.targetPA + delta, MIN_P, MAX_P);
    } else if (tank === 'B') {
      state.targetPB = clamp(state.targetPB + delta, MIN_P, MAX_P);
    } else if (tank === 'C') {
      state.targetPC = clamp(state.targetPC + delta, MIN_P, MAX_P);
    } else if (tank === 'D') {
      state.targetPD = clamp(state.targetPD + delta, MIN_P, MAX_P);
    }
  }

  function equalizePressures() {
    state.targetPA = BASE_P;
    state.targetPB = BASE_P;
    if (state.phase === 17) {
      state.targetPC = BASE_P;
      state.targetPD = BASE_P;
    }
    identifyFeedback.textContent = '';
    identifyFeedback.className = 'identify-feedback';
  }

  function startEqualizationChallenge() {
    const challenges = [
      [140, 92],
      [78, 126],
      [152, 108],
      [84, 138],
      [125, 75]
    ];
    const pick = challenges[Math.floor(Math.random() * challenges.length)];
    state.targetPA = pick[0];
    state.targetPB = pick[1];
    state.eqHoldTimer = 0;
    state.eqSolved = false;
    updateEqualizationUI(Math.abs(state.pA - state.pB));
  }

  function updateEqualizationUI(absDp) {
    if (!eqStatusLabel) return;
    const row = eqStatusLabel.parentElement;
    if (state.eqSolved) {
      row.classList.add('balanced');
      eqStatusLabel.textContent = '✓ PRESSURE EQUALIZED!';
      eqHoldPct.textContent = '100%';
      barEqHold.style.width = '100%';
    } else if (absDp <= 1.5) {
      row.classList.add('balanced');
      const pct = Math.min(100, Math.round((state.eqHoldTimer / 1.0) * 100));
      eqStatusLabel.textContent = 'BALANCED — HOLD STEADY...';
      eqHoldPct.textContent = `${pct}%`;
      barEqHold.style.width = `${pct}%`;
    } else {
      row.classList.remove('balanced');
      eqStatusLabel.textContent = `IMBALANCED (ΔP = ${absDp.toFixed(1)} kPa)`;
      eqHoldPct.textContent = '0%';
      barEqHold.style.width = '0%';
    }
  }

  function generateIndependentTargets() {
    const pairs = [
      [142, 86],
      [74, 132],
      [158, 114],
      [92, 148],
      [126, 68]
    ];
    const pick = pairs[Math.floor(Math.random() * pairs.length)];
    state.indepTargetA = pick[0];
    state.indepTargetB = pick[1];
    state.indepSolved = false;
    targetAVal.textContent = `${pick[0].toFixed(1)} kPa`;
    targetBVal.textContent = `${pick[1].toFixed(1)} kPa`;
    indepFeedback.textContent = '';
    indepFeedback.className = 'identify-feedback';
  }

  function updateIndependentUI() {
    if (!targetABadge) return;
    const okA = Math.abs(state.pA - state.indepTargetA) <= 1.5;
    const okB = Math.abs(state.pB - state.indepTargetB) <= 1.5;

    targetABadge.textContent = okA ? '✓ LOCKED' : 'ADJUST';
    targetABadge.classList.toggle('locked', okA);
    targetBBadge.textContent = okB ? '✓ LOCKED' : 'ADJUST';
    targetBBadge.classList.toggle('locked', okB);

    if (okA && okB) {
      if (!state.indepSolved) {
        state.indepSolved = true;
        state.indepClearedCount += 1;
        drillProgress.textContent = `CLEARED: ${state.indepClearedCount}`;
      }
      indepFeedback.className = 'identify-feedback correct';
      indepFeedback.textContent = '✓ Both independent tank targets locked!';
    } else {
      state.indepSolved = false;
      indepFeedback.className = 'identify-feedback';
      indepFeedback.textContent = 'Tune each tank separately (Shift = fine ±1 kPa).';
    }
  }

  function getTankLimitStatus(pressure) {
    if (pressure > WARN_MAX) {
      return { level: 'danger', text: '🚨 OVERPRESSURE!' };
    }
    if (pressure < WARN_MIN) {
      return { level: 'danger', text: '🚨 UNDERPRESSURE!' };
    }
    if (pressure > SAFE_MAX) {
      return { level: 'warn', text: '⚠ HIGH WARNING' };
    }
    if (pressure < SAFE_MIN) {
      return { level: 'warn', text: '⚠ LOW WARNING' };
    }
    return { level: 'safe', text: '✓ SAFE' };
  }

  function updateLimitsUI() {
    if (!limitABadge || !limitBBadge) return;
    const limA = getTankLimitStatus(state.pA);
    const limB = getTankLimitStatus(state.pB);
    limitABadge.textContent = limA.text;
    limitABadge.className = `limit-badge ${limA.level}`;
    limitBBadge.textContent = limB.text;
    limitBBadge.className = `limit-badge ${limB.level}`;
  }

  function startBlowoutChallenge() {
    state.blowoutTime = 20.0;
    state.blowoutHold = 0;
    state.blowoutStatus = 'active';
    state.blowoutReason = '';
    state.pA = 132;
    state.pB = 88;
    state.targetPA = 132;
    state.targetPB = 88;
    updateBlowoutUI();
  }

  function updateBlowoutUI() {
    if (!blowoutTimerEl) return;
    blowoutTimerEl.textContent = `${state.blowoutTime.toFixed(1)} s`;
    blowoutTimerEl.classList.remove('warn', 'danger');
    if (state.blowoutTime <= 5) blowoutTimerEl.classList.add('danger');
    else if (state.blowoutTime <= 10) blowoutTimerEl.classList.add('warn');

    const pct = Math.min(100, Math.round((state.blowoutHold / 1.0) * 100));
    blowoutHoldPct.textContent = `${pct}%`;
    barBlowoutHold.style.width = `${pct}%`;
    drillProgress.textContent = `${state.blowoutTime.toFixed(1)}s`;

    blowoutResultEl.classList.remove('win', 'lose');
    if (state.blowoutStatus === 'win') {
      blowoutResultEl.classList.add('win');
      blowoutResultEl.textContent = '✓ WIN — SURGE CONTAINED & EQUALIZED!';
    } else if (state.blowoutStatus === 'lose') {
      blowoutResultEl.classList.add('lose');
      blowoutResultEl.textContent = `✕ LOSE — ${state.blowoutReason}`;
    } else {
      blowoutResultEl.textContent = 'ACTIVE — CONTAIN THE SURGE!';
    }
  }

  function resetFogEnvironment() {
    state.fogDensity = 0.08;
    state.indepTargetA = 136;
    state.indepTargetB = 84;
    state.targetPA = BASE_P;
    state.targetPB = BASE_P;
    updateFogUI();
  }

  function updateFogUI() {
    if (!fogVisPct) return;
    const visPct = Math.max(12, Math.round((1 - state.fogDensity) * 100));
    fogVisPct.textContent = `${visPct}%`;
    barFogVis.style.width = `${visPct}%`;
    drillProgress.textContent = `VISIBILITY: ${visPct}%`;

    barFogVis.classList.remove('bar-cyan', 'bar-amber', 'bar-red');
    if (visPct > 55) {
      barFogVis.classList.add('bar-cyan');
      fogStatusText.textContent = 'Light mist — distant target markers visible.';
    } else if (visPct > 30) {
      barFogVis.classList.add('bar-amber');
      fogStatusText.textContent = 'Thickening fog — distant TGT indicators fading...';
    } else {
      barFogVis.classList.add('bar-red');
      fogStatusText.textContent = 'Dense trench fog — rely on U-tube & HUD readouts!';
    }
  }

  const TRACKING_STAGES = [
    [138, 82],
    [72, 146],
    [128, 128]
  ];

  function startTrackingDrill() {
    state.trackStage = 0;
    state.trackHold = 0;
    state.trackComplete = false;
    state.fogDensity = 0.45;
    state.indepTargetA = TRACKING_STAGES[0][0];
    state.indepTargetB = TRACKING_STAGES[0][1];
    state.targetPA = BASE_P;
    state.targetPB = BASE_P;
    updateTrackingUI();
  }

  function getTrackingGuide(current, target) {
    const diff = target - current;
    if (Math.abs(diff) <= 2.0) {
      return { cls: 'ok', text: '✓ ON TARGET', color: '#10b981' };
    }
    if (diff > 0) {
      return { cls: 'low', text: '▲ PUMP UP', color: '#38bdf8' };
    }
    return { cls: 'high', text: '▼ VENT DOWN', color: '#fbbf24' };
  }

  function updateTrackingUI() {
    if (!trackATgt) return;
    trackATgt.textContent = state.indepTargetA.toFixed(0);
    trackBTgt.textContent = state.indepTargetB.toFixed(0);

    const gA = getTrackingGuide(state.pA, state.indepTargetA);
    const gB = getTrackingGuide(state.pB, state.indepTargetB);
    trackABadge.textContent = gA.text;
    trackABadge.className = `guide-badge ${gA.cls}`;
    trackBBadge.textContent = gB.text;
    trackBBadge.className = `guide-badge ${gB.cls}`;

    const pct = state.trackComplete ? 100 : Math.min(100, Math.round((state.trackHold / 1.0) * 100));
    trackHoldPct.textContent = `${pct}%`;
    barTrackHold.style.width = `${pct}%`;

    if (state.trackComplete) {
      drillProgress.textContent = 'COMPLETE';
      trackHoldLabel.textContent = '✓ ALL TARGETS TRACKED!';
    } else {
      drillProgress.textContent = `STAGE ${state.trackStage + 1} / ${TRACKING_STAGES.length}`;
      trackHoldLabel.textContent = 'LOCK BOTH TARGETS (1.0s)';
    }
  }

  function startLimitedVisibilityChallenge() {
    const pairs = [
      [144, 78],
      [74, 138],
      [150, 92],
      [84, 146]
    ];
    const pick = pairs[Math.floor(Math.random() * pairs.length)];
    state.indepTargetA = pick[0];
    state.indepTargetB = pick[1];
    state.fogDensity = 0.05;
    state.limvisHold = 0;
    state.limvisStatus = 'active';
    state.pA = BASE_P;
    state.pB = BASE_P;
    state.targetPA = BASE_P;
    state.targetPB = BASE_P;
    updateLimvisUI();
  }

  function updateLimvisUI() {
    if (!limvisPct) return;
    const visPct = Math.max(0, Math.round((1 - state.fogDensity) * 100));
    limvisPct.textContent = `${visPct}%`;
    barLimvis.style.width = `${visPct}%`;
    drillProgress.textContent = `VIS: ${visPct}%`;

    barLimvis.classList.remove('bar-cyan', 'bar-amber', 'bar-red');
    if (visPct > 45) barLimvis.classList.add('bar-cyan');
    else if (visPct > 25) barLimvis.classList.add('bar-amber');
    else barLimvis.classList.add('bar-red');

    const lockPct = Math.min(100, Math.round((state.limvisHold / 0.8) * 100));
    limvisHoldPct.textContent = `${lockPct}%`;
    barLimvisHold.style.width = `${lockPct}%`;

    limvisResult.classList.remove('win', 'lose');
    if (state.limvisStatus === 'win') {
      limvisResult.classList.add('win');
      limvisResult.textContent = '✓ WIN — CALIBRATED BEFORE BLACKOUT!';
    } else if (state.limvisStatus === 'lose') {
      limvisResult.classList.add('lose');
      limvisResult.textContent = '✕ LOSE — VISIBILITY TOO LOW (BLACKOUT)!';
    } else {
      limvisResult.textContent = 'ACTIVE — ADJUST BEFORE BLACKOUT!';
    }
  }

  function startTimedMission() {
    const targets = [125, 80, 135, 90];
    const tgt = targets[Math.floor(Math.random() * targets.length)];
    state.missionTarget = tgt;
    state.indepTargetA = tgt;
    state.indepTargetB = tgt;
    state.missionTime = 25.0;
    state.missionHold = 0;
    state.missionStatus = 'active';
    state.missionReason = '';
    state.conduitLinked = true;
    state.fogDensity = 0.25;
    state.pA = 148;
    state.pB = 72;
    state.targetPA = 148;
    state.targetPB = 72;
    updateMissionUI();
  }

  function updateMissionUI() {
    if (!missionTimerEl) return;
    missionTimerEl.textContent = `${state.missionTime.toFixed(1)} s`;
    missionTimerEl.classList.remove('warn', 'danger');
    if (state.missionTime <= 6) missionTimerEl.classList.add('danger');
    else if (state.missionTime <= 12) missionTimerEl.classList.add('warn');

    missionTargetValEl.textContent = `${state.missionTarget.toFixed(1)} kPa`;
    missionTgtTextEl.textContent = `${state.missionTarget} kPa`;
    drillProgress.textContent = `${state.missionTime.toFixed(1)}s`;

    const pct = Math.min(100, Math.round((state.missionHold / 1.0) * 100));
    missionHoldPctEl.textContent = `${pct}%`;
    barMissionHold.style.width = `${pct}%`;

    missionResultEl.classList.remove('win', 'lose');
    if (state.missionStatus === 'win') {
      missionResultEl.classList.add('win');
      missionResultEl.textContent = '✓ WIN — EQUALIZED AT TARGET!';
    } else if (state.missionStatus === 'lose') {
      missionResultEl.classList.add('lose');
      missionResultEl.textContent = `✕ LOSE — ${state.missionReason}`;
    } else {
      missionResultEl.textContent = 'ACTIVE — BALANCE LINKED TANKS!';
    }
  }

  function startSurgeIntro() {
    state.surgePhase = 'warning';
    state.surgeTimer = 2.5;
    state.pA = BASE_P;
    state.pB = BASE_P;
    state.targetPA = BASE_P;
    state.targetPB = BASE_P;
    updateSurgeUI();
  }

  function updateSurgeUI() {
    if (!surgeLightPill) return;
    surgeLightPill.classList.remove('nominal', 'warning', 'surge');
    surgeLightPill.classList.add(state.surgePhase);
    surgeCountdownEl.textContent = `${state.surgeTimer.toFixed(1)} s`;

    if (state.surgePhase === 'nominal') {
      surgeLightPill.textContent = '● NOMINAL';
      surgeStateLabel.textContent = 'NEXT SURGE WARNING IN';
      drillProgress.textContent = 'NOMINAL';
    } else if (state.surgePhase === 'warning') {
      surgeLightPill.textContent = '⚠ PRE-SURGE WARNING';
      surgeStateLabel.textContent = 'VOLTAGE SURGE IN';
      drillProgress.textContent = `SURGE IN ${state.surgeTimer.toFixed(1)}s`;
    } else {
      surgeLightPill.textContent = '⚡ ARCING SURGE!';
      surgeStateLabel.textContent = 'SURGE DURATION LEFT';
      drillProgress.textContent = 'SURGE ACTIVE';
    }
  }

  function startSurgeTimingChallenge() {
    const pairs = [
      [132, 88],
      [78, 136],
      [146, 94],
      [86, 128]
    ];
    const pick = pairs[Math.floor(Math.random() * pairs.length)];
    state.indepTargetA = pick[0];
    state.indepTargetB = pick[1];
    state.surgePhase = 'nominal';
    state.surgeTimer = 3.0;
    state.lockedTank = 'A';
    state.timingSolved = false;
    state.pA = BASE_P;
    state.pB = BASE_P;
    state.targetPA = BASE_P;
    state.targetPB = BASE_P;
    updateSurgeTimingUI();
  }

  function updateSurgeTimingUI() {
    if (!timingSurgePill) return;
    timingSurgePill.classList.remove('nominal', 'warning', 'surge');
    timingSurgePill.classList.add(state.surgePhase);

    if (state.surgePhase === 'nominal') {
      timingSurgePill.textContent = `● NOMINAL (${state.surgeTimer.toFixed(1)}s)`;
      timingLockLabel.textContent = 'NONE (ALL OPEN)';
      timingLockLabel.style.color = '#34d399';
    } else if (state.surgePhase === 'warning') {
      timingSurgePill.textContent = `⚠ WARNING (${state.surgeTimer.toFixed(1)}s)`;
      timingLockLabel.textContent = `NEXT LOCK: TANK ${state.lockedTank}`;
      timingLockLabel.style.color = '#fbbf24';
    } else {
      timingSurgePill.textContent = `⚡ SURGE (${state.surgeTimer.toFixed(1)}s)`;
      timingLockLabel.textContent = `🔒 TANK ${state.lockedTank} LOCKED`;
      timingLockLabel.style.color = '#fca5a5';
    }

    timingTgtA.textContent = state.indepTargetA.toFixed(0);
    timingTgtB.textContent = state.indepTargetB.toFixed(0);

    const okA = Math.abs(state.pA - state.indepTargetA) <= 2.0;
    const okB = Math.abs(state.pB - state.indepTargetB) <= 2.0;
    if (okA && okB) {
      if (!state.timingSolved) {
        state.timingSolved = true;
        state.timingClearedCount += 1;
        drillProgress.textContent = `CLEARED: ${state.timingClearedCount}`;
      }
      timingMatchBadge.textContent = '✓ LOCKED!';
      timingMatchBadge.classList.add('locked');
    } else {
      state.timingSolved = false;
      timingMatchBadge.textContent = 'ADJUST';
      timingMatchBadge.classList.remove('locked');
    }
  }

  const MULTI_RANGES = {
    A: [95, 125],
    B: [70, 100],
    C: [115, 145],
    D: [80, 110]
  };

  function startMultiTankPhase() {
    state.pA = 110;
    state.pB = 85;
    state.pC = 136;
    state.pD = 76;
    state.targetPA = 110;
    state.targetPB = 85;
    state.targetPC = 136;
    state.targetPD = 76;
    updateMultiTankUI();
  }

  function updateMultiTankUI() {
    if (!readoutPc) return;
    readoutPc.textContent = state.pC.toFixed(1);
    readoutPd.textContent = state.pD.toFixed(1);

    const pressures = { A: state.pA, B: state.pB, C: state.pC, D: state.pD };
    let safeCount = 0;
    for (const id of ['A', 'B', 'C', 'D']) {
      const [minR, maxR] = MULTI_RANGES[id];
      const p = pressures[id];
      const badge = mtBadges[id];
      if (!badge) continue;
      if (p < minR) {
        badge.textContent = '⚠ LOW';
        badge.className = 'limit-badge warn';
      } else if (p > maxR) {
        badge.textContent = '⚠ HIGH';
        badge.className = 'limit-badge danger';
      } else {
        badge.textContent = '✓ SAFE';
        badge.className = 'limit-badge safe';
        safeCount += 1;
      }
    }
    drillProgress.textContent = state.phase === 18 ? `${safeCount} / 4 IN RANGE` : `${safeCount} / 4 SAFE`;
    return safeCount;
  }

  const STABILIZATION_HOLD_REQUIRED = 8.0;

  function startStabilizationChallenge() {
    state.pA = 110;
    state.pB = 85;
    state.pC = 130;
    state.pD = 95;
    state.targetPA = state.pA;
    state.targetPB = state.pB;
    state.targetPC = state.pC;
    state.targetPD = state.pD;
    state.stabilizationTime = 30;
    state.stabilizationHold = 0;
    state.stabilizationStatus = 'active';
    state.stabilizationEventTimer = 1.6;
    state.stabilizationEventTank = 'A';
    state.stabilizationEventText = 'Rapid pressure transients active — monitor all four tank limits.';
    updateStabilizationUI(4);
    updateMultiTankUI();
  }

  function updateStabilizationUI(safeCount) {
    if (!stabilizationTimerEl) return;
    stabilizationTimerEl.textContent = `${state.stabilizationTime.toFixed(1)} s`;
    stabilizationTimerEl.classList.remove('warn', 'danger');
    if (state.stabilizationTime <= 6) stabilizationTimerEl.classList.add('danger');
    else if (state.stabilizationTime <= 12) stabilizationTimerEl.classList.add('warn');

    const holdPercent = state.stabilizationStatus === 'win'
      ? 100
      : Math.min(100, Math.round((state.stabilizationHold / STABILIZATION_HOLD_REQUIRED) * 100));
    stabilizationHoldPctEl.textContent = `${holdPercent}%`;
    barStabilizationHold.style.width = `${holdPercent}%`;
    stabilizationStatusEl.textContent = state.stabilizationStatus === 'win'
      ? '✓ ALL FOUR TANKS HELD IN RANGE'
      : `${safeCount} / 4 TANKS IN SAFE RANGE — HOLD ALL FOUR`;
    stabilizationEventEl.textContent = state.stabilizationEventText;

    stabilizationResultEl.classList.remove('win', 'lose');
    if (state.stabilizationStatus === 'win') {
      stabilizationResultEl.classList.add('win');
      stabilizationResultEl.textContent = '✓ SYSTEM STABILIZED — RELAY PRESSURES SECURED!';
      drillProgress.textContent = 'SYSTEM STABLE';
    } else if (state.stabilizationStatus === 'lose') {
      stabilizationResultEl.classList.add('lose');
      stabilizationResultEl.textContent = '✕ TIME EXPIRED — THE RELAY REMAINS UNSTABLE.';
      drillProgress.textContent = 'RUN FAILED';
    } else {
      stabilizationResultEl.textContent = 'ACTIVE — STABILIZE THE ENTIRE LINKED SYSTEM.';
      drillProgress.textContent = `${state.stabilizationTime.toFixed(1)}s`;
    }
  }

  const FINAL_MISSION_STAGE_LABELS = [
    '1 / 3 — EQUALIZE A ↔ B',
    '2 / 3 — EQUALIZE A ↔ C',
    '3 / 3 — SECURE FULL RELAY'
  ];
  const FINAL_MISSION_STAGE_HOLDS = [1.2, 1.2, 1.6];
  const FINAL_MISSION_TANKS = ['A', 'B', 'C', 'D'];

  function startFinalMission() {
    state.pA = 116;
    state.pB = 78;
    state.pC = 136;
    state.pD = 82;
    state.targetPA = state.pA;
    state.targetPB = state.pB;
    state.targetPC = state.pC;
    state.targetPD = state.pD;
    state.finalMissionTime = 80;
    state.finalMissionStage = 0;
    state.finalMissionHold = 0;
    state.finalMissionStatus = 'active';
    state.finalMissionReason = '';
    state.finalMissionCompletionTime = 0;
    state.finalMissionScore = 0;
    tabPhase20.disabled = true;
    tabPhase20.setAttribute('aria-disabled', 'true');
    state.fogDensity = 0.08;
    state.finalMissionSurgePhase = 'nominal';
    state.finalMissionSurgeTimer = 2.8;
    state.finalMissionLockedTank = 'A';
    state.finalMissionEventText = 'Fog building — surge warning sequence initializing.';
    updateMultiTankUI();
    updateFinalMissionUI(4);
    updateHUDLockouts();
    updateHUD();
    render();
  }

  function updateFinalMissionSurge(dt) {
    state.finalMissionSurgeTimer -= dt;
    if (state.finalMissionSurgeTimer <= 0) {
      if (state.finalMissionSurgePhase === 'nominal') {
        state.finalMissionSurgePhase = 'warning';
        state.finalMissionSurgeTimer = 1.5 + Math.random() * 0.7;
        state.finalMissionEventText = `⚠ SURGE WARNING — TANK ${state.finalMissionLockedTank} MAY LOCK NEXT.`;
      } else if (state.finalMissionSurgePhase === 'warning') {
        state.finalMissionSurgePhase = 'surge';
        state.finalMissionSurgeTimer = 1.8;
        const direction = Math.random() < 0.5 ? -1 : 1;
        const targetKey = `targetP${state.finalMissionLockedTank}`;
        state[targetKey] = clamp(state[targetKey] + direction * 7, MIN_P, MAX_P);
        state.finalMissionEventText = `⚡ VOLTAGE SURGE — TANK ${state.finalMissionLockedTank} LOCKED; PRESSURE KICK ${direction > 0 ? 'UP' : 'DOWN'}!`;
      } else {
        state.finalMissionSurgePhase = 'nominal';
        state.finalMissionSurgeTimer = 2.4 + Math.random() * 1.2;
        const tankIndex = FINAL_MISSION_TANKS.indexOf(state.finalMissionLockedTank);
        state.finalMissionLockedTank = FINAL_MISSION_TANKS[(tankIndex + 1) % FINAL_MISSION_TANKS.length];
        state.finalMissionEventText = 'Surge dissipated — all tank valves available.';
      }
    }

    if (state.finalMissionSurgePhase === 'surge') {
      const direction = Math.sin(state.time * 2.5) >= 0 ? 1 : -1;
      const targetKey = `targetP${state.finalMissionLockedTank}`;
      state[targetKey] = clamp(state[targetKey] + direction * 1.8 * dt, MIN_P, MAX_P);
    }
    updateHUDLockouts();
  }

  function updateFinalMissionUI(safeCount) {
    if (!finalMissionTimerEl) return;
    finalMissionTimerEl.textContent = `${state.finalMissionTime.toFixed(1)} s`;
    finalMissionTimerEl.classList.remove('warn', 'danger');
    if (state.finalMissionTime <= 8) finalMissionTimerEl.classList.add('danger');
    else if (state.finalMissionTime <= 18) finalMissionTimerEl.classList.add('warn');

    const stage = Math.min(state.finalMissionStage, state.finalMissionTargets.length - 1);
    const targets = state.finalMissionTargets[stage];
    const pressures = { A: state.pA, B: state.pB, C: state.pC, D: state.pD };
    let targetCount = 0;
    FINAL_MISSION_TANKS.forEach((tank, index) => {
      const matched = Math.abs(pressures[tank] - targets[index]) <= 2.5;
      if (matched) targetCount += 1;
      finalMissionTargetEls[tank].textContent = `${targets[index].toFixed(0)} kPa`;
      finalMissionBadges[tank].textContent = matched ? '✓ LOCKED' : 'ADJUST';
      finalMissionBadges[tank].classList.toggle('locked', matched);
    });
    finalMissionStageEl.textContent = state.finalMissionStatus === 'win'
      ? 'COMPLETE — ALL LOOPS SECURED'
      : FINAL_MISSION_STAGE_LABELS[stage];
    const requiredTanks = state.finalMissionStage === 0 ? ['A', 'B'] : FINAL_MISSION_TANKS;
    const requiredCount = requiredTanks.filter((tank) =>
      Math.abs(pressures[tank] - targets[FINAL_MISSION_TANKS.indexOf(tank)]) <= 2.5
    ).length;
    finalMissionTargetStatusEl.textContent = state.finalMissionStage === 0
      ? `${requiredCount} / 2 PAIR LOCKED`
      : `${targetCount} / 4 LOCKED`;
    finalMissionTargetStatusEl.classList.remove('nominal', 'warning', 'surge');
    finalMissionTargetStatusEl.classList.add(requiredCount === requiredTanks.length ? 'nominal' : 'warning');

    const visibility = Math.max(8, Math.round((1 - state.fogDensity) * 100));
    finalMissionVisibilityEl.textContent = `${visibility}%`;
    barFinalMissionVisibility.style.width = `${visibility}%`;
    barFinalMissionVisibility.classList.remove('bar-cyan', 'bar-amber', 'bar-red');
    barFinalMissionVisibility.classList.add(visibility > 45 ? 'bar-cyan' : visibility > 24 ? 'bar-amber' : 'bar-red');

    finalMissionSurgeEl.classList.remove('nominal', 'warning', 'surge');
    finalMissionSurgeEl.classList.add(state.finalMissionSurgePhase);
    finalMissionSurgeEl.textContent = state.finalMissionSurgePhase === 'nominal'
      ? `● NOMINAL (${state.finalMissionSurgeTimer.toFixed(1)}s)`
      : state.finalMissionSurgePhase === 'warning'
        ? `⚠ WARNING (${state.finalMissionSurgeTimer.toFixed(1)}s)`
        : `⚡ SURGE (${state.finalMissionSurgeTimer.toFixed(1)}s)`;
    finalMissionLockEl.textContent = state.finalMissionSurgePhase === 'surge'
      ? `🔒 TANK ${state.finalMissionLockedTank} LOCKED`
      : 'ALL TANKS AVAILABLE';

    const holdRequired = FINAL_MISSION_STAGE_HOLDS[stage];
    const holdPercent = state.finalMissionStatus === 'win'
      ? 100
      : Math.min(100, Math.round((state.finalMissionHold / holdRequired) * 100));
    finalMissionHoldPctEl.textContent = `${holdPercent}%`;
    barFinalMissionHold.style.width = `${holdPercent}%`;
    finalMissionHoldLabelEl.textContent = state.finalMissionStatus === 'win'
      ? '✓ ALL RELAY STAGES CONFIRMED'
      : `HOLD STAGE TARGETS (${holdRequired.toFixed(1)}s)`;
    finalMissionEventEl.textContent = state.finalMissionEventText;

    finalMissionResultEl.classList.remove('win', 'lose');
    if (state.finalMissionStatus === 'win') {
      finalMissionResultEl.classList.add('win');
      finalMissionResultEl.textContent = '✓ FINAL RELAY ONLINE — COMPLETE SYSTEM STABILIZED!';
      drillProgress.textContent = 'MISSION COMPLETE';
    } else if (state.finalMissionStatus === 'lose') {
      finalMissionResultEl.classList.add('lose');
      finalMissionResultEl.textContent = `✕ MISSION FAILED — ${state.finalMissionReason}`;
      drillProgress.textContent = 'MISSION FAILED';
    } else {
      finalMissionResultEl.textContent = `ACTIVE — ${safeCount} / 4 TANKS IN SAFE RANGE.`;
      drillProgress.textContent = `${state.finalMissionTime.toFixed(1)}s // STAGE ${stage + 1}/3`;
    }
  }

  const FINAL_RELAY_TARGETS = [18, -22, 16];

  function startFinalRelay() {
    state.pA = 142;
    state.pB = 82;
    state.pC = 92;
    state.pD = 144;
    state.targetPA = 142;
    state.targetPB = 82;
    state.targetPC = 92;
    state.targetPD = 144;
    state.finalRelayHold = 0;
    state.finalRelaySolved = false;
    state.relayFlows = [0, 0, 0];
    updateFinalRelayUI();
  }

  function updateFinalRelayUI() {
    if (!relayDiffReadouts.ab) return;
    const differences = [
      state.pA - state.pB,
      state.pB - state.pC,
      state.pC - state.pD
    ];
    const allMatched = differences.every((difference, index) =>
      Math.abs(difference - FINAL_RELAY_TARGETS[index]) <= 3
    );

    differences.forEach((difference, index) => {
      const key = ['ab', 'bc', 'cd'][index];
      relayDiffReadouts[key].textContent = `${difference >= 0 ? '+' : ''}${difference.toFixed(1)} kPa`;
      relayDiffBadges[key].textContent = Math.abs(difference - FINAL_RELAY_TARGETS[index]) <= 3 ? '✓ MATCH' : 'ADJUST';
      relayDiffBadges[key].classList.toggle('locked', Math.abs(difference - FINAL_RELAY_TARGETS[index]) <= 3);
    });

    const holdPercent = state.finalRelaySolved ? 100 : Math.min(100, Math.round((state.finalRelayHold / 1.5) * 100));
    relayHoldPct.textContent = `${holdPercent}%`;
    barRelayHold.style.width = `${holdPercent}%`;
    relayHoldLabel.textContent = state.finalRelaySolved ? '✓ ALL THREE LOOPS STABLE!' : 'STABILIZE ALL THREE LOOPS';
    relayResult.classList.remove('win', 'lose');
    if (state.finalRelaySolved) {
      relayResult.classList.add('win');
      relayResult.textContent = '✓ FINAL RELAY ONLINE — CASCADE BALANCED!';
      drillProgress.textContent = 'RELAY ONLINE';
    } else {
      relayResult.textContent = 'ACTIVE — TRIM THE THREE PRESSURE LOOPS.';
      drillProgress.textContent = `${Math.round(holdPercent)}% STABLE`;
    }
  }

  function setPhase(phaseNum) {
    if (phaseNum === 20 && state.finalMissionStatus !== 'win') return;
    state.phase = phaseNum;
    document.body.classList.toggle('phase-final', phaseNum >= 17);
    document.body.classList.toggle('phase-complete', phaseNum === 20);
    headerSubtitle.textContent = 'SECTOR 4 // SUBSTATION RELAY TRENCH';
    tabPhase1.classList.toggle('active', phaseNum === 1);
    tabPhase2.classList.toggle('active', phaseNum === 2);
    tabPhase3.classList.toggle('active', phaseNum === 3);
    tabPhase4.classList.toggle('active', phaseNum === 4);
    tabPhase5.classList.toggle('active', phaseNum === 5);
    tabPhase6.classList.toggle('active', phaseNum === 6);
    tabPhase7.classList.toggle('active', phaseNum === 7);
    tabPhase8.classList.toggle('active', phaseNum === 8);
    tabPhase9.classList.toggle('active', phaseNum === 9);
    tabPhase10.classList.toggle('active', phaseNum === 10);
    tabPhase11.classList.toggle('active', phaseNum === 11);
    tabPhase12.classList.toggle('active', phaseNum === 12);
    tabPhase13.classList.toggle('active', phaseNum === 13);
    tabPhase14.classList.toggle('active', phaseNum === 14);
    tabPhase15.classList.toggle('active', phaseNum === 15);
    tabPhase17.classList.toggle('active', phaseNum === 17);
    tabPhase18.classList.toggle('active', phaseNum === 18);
    tabPhase19.classList.toggle('active', phaseNum === 19);
    tabPhase20.classList.toggle('active', phaseNum === 20);
    tabPhase1.setAttribute('aria-selected', String(phaseNum === 1));
    tabPhase2.setAttribute('aria-selected', String(phaseNum === 2));
    tabPhase3.setAttribute('aria-selected', String(phaseNum === 3));
    tabPhase4.setAttribute('aria-selected', String(phaseNum === 4));
    tabPhase5.setAttribute('aria-selected', String(phaseNum === 5));
    tabPhase6.setAttribute('aria-selected', String(phaseNum === 6));
    tabPhase7.setAttribute('aria-selected', String(phaseNum === 7));
    tabPhase8.setAttribute('aria-selected', String(phaseNum === 8));
    tabPhase9.setAttribute('aria-selected', String(phaseNum === 9));
    tabPhase10.setAttribute('aria-selected', String(phaseNum === 10));
    tabPhase11.setAttribute('aria-selected', String(phaseNum === 11));
    tabPhase12.setAttribute('aria-selected', String(phaseNum === 12));
    tabPhase13.setAttribute('aria-selected', String(phaseNum === 13));
    tabPhase14.setAttribute('aria-selected', String(phaseNum === 14));
    tabPhase15.setAttribute('aria-selected', String(phaseNum === 15));
    tabPhase17.setAttribute('aria-selected', String(phaseNum === 17));
    tabPhase18.setAttribute('aria-selected', String(phaseNum === 18));
    tabPhase19.setAttribute('aria-selected', String(phaseNum === 19));
    tabPhase20.setAttribute('aria-selected', String(phaseNum === 20));

    identifyBox.classList.toggle('hidden', phaseNum !== 2);
    controlsTelemetry.classList.toggle('hidden', phaseNum !== 3);
    equalizeBox.classList.toggle('hidden', phaseNum !== 4);
    dualTankBox.classList.toggle('hidden', phaseNum !== 5);
    indepBox.classList.toggle('hidden', phaseNum !== 6);
    limitsBox.classList.toggle('hidden', phaseNum !== 7);
    blowoutBox.classList.toggle('hidden', phaseNum !== 8);
    fogBox.classList.toggle('hidden', phaseNum !== 9);
    trackingBox.classList.toggle('hidden', phaseNum !== 10);
    limvisBox.classList.toggle('hidden', phaseNum !== 11);
    missionBox.classList.toggle('hidden', phaseNum !== 12);
    surgeBox.classList.toggle('hidden', phaseNum !== 13);
    surgeTimingBox.classList.toggle('hidden', phaseNum !== 14);
    multitankBox.classList.toggle('hidden', phaseNum !== 15 && phaseNum !== 18 && phaseNum !== 19);
    stabilizationBox.classList.toggle('hidden', phaseNum !== 18);
    finalMissionBox.classList.toggle('hidden', phaseNum !== 19);
    completionScreen.classList.toggle('hidden', phaseNum !== 20);
    document.getElementById('btn-reset-multi').classList.toggle('hidden', phaseNum === 18 || phaseNum === 19);
    finalRelayBox.classList.toggle('hidden', phaseNum !== 17);

    if (phaseNum === 1) {
      headerTitle.textContent = 'BASIC MANOMETER TRAINING';
      drillTitle.textContent = 'TRAINING DRILL';
      state.drillStep = 1;
      drillProgress.textContent = 'STEP 1 / 3';
      drillText.textContent =
        'Observe the U-Tube Manometer at equilibrium (ΔP = 0 kPa). Pump Tank A to +20 kPa above Tank B.';
      equalizePressures();
    } else if (phaseNum === 2) {
      headerTitle.textContent = 'MANOMETER INTRODUCTION';
      drillTitle.textContent = 'PHASE 2 // IDENTIFY UNEQUAL PRESSURE';
      drillProgress.textContent = 'LIVE DEMO';
      drillText.innerHTML =
        'Notice the two liquid columns are at different heights. The <strong>lower</strong> column indicates the <strong>higher</strong> pressure side.';
      state.targetPA = 130;
      state.targetPB = 100;
      identifyFeedback.textContent = '';
      identifyFeedback.className = 'identify-feedback';
    } else if (phaseNum === 3) {
      headerTitle.textContent = 'BASIC PLAYER CONTROLS';
      drillTitle.textContent = 'PHASE 3 // VALVE CONTROLS';
      drillProgress.textContent = 'INTERACTIVE';
      drillText.innerHTML =
        'Operate the manometer valves using <strong>Keyboard</strong> or <strong>Mouse</strong> (click, hold, or scroll wheel over a tank).';
      setInputStatus('Ready — click/hold valves, scroll, or press keys.');
    } else if (phaseNum === 4) {
      headerTitle.textContent = 'PRESSURE EQUALIZATION';
      drillTitle.textContent = 'PHASE 4 // PRESSURE EQUALIZATION';
      drillProgress.textContent = `CLEARED: ${state.eqClearedCount}`;
      drillText.innerHTML =
        'Balance both U-tube liquid columns to the <strong>0 cm</strong> baseline (<code>|ΔP| ≤ 1.5 kPa</code>) using the tank valves.';
      startEqualizationChallenge();
    } else if (phaseNum === 5) {
      headerTitle.textContent = 'DUAL TANK INTRODUCTION';
      drillTitle.textContent = 'PHASE 5 // DUAL TANK LINK';
      state.conduitLinked = true;
      btnToggleLink.textContent = 'CONDUIT VALVE: LINKED (OPEN)';
      drillProgress.textContent = 'LINKED';
      drillText.innerHTML =
        '<strong>Tank A</strong> &amp; <strong>Tank B</strong> are linked by a <strong>Plasma Conduit</strong>. Pump or vent one tank and watch pressure transfer into the other!';
      state.targetPA = 135;
      state.targetPB = 95;
    } else if (phaseNum === 6) {
      headerTitle.textContent = 'INDEPENDENT PRESSURE CONTROL';
      drillTitle.textContent = 'PHASE 6 // INDEPENDENT TARGETS';
      drillProgress.textContent = `CLEARED: ${state.indepClearedCount}`;
      drillText.innerHTML =
        'Set <strong>Tank A</strong> &amp; <strong>Tank B</strong> independently to match their separate target readings (<code>±1.5 kPa</code>). Hold <code>Shift</code> for fine tuning.';
      generateIndependentTargets();
      equalizePressures();
    } else if (phaseNum === 7) {
      headerTitle.textContent = 'PRESSURE LIMIT DETECTION';
      drillTitle.textContent = 'PHASE 7 // PRESSURE LIMIT DETECTION';
      drillProgress.textContent = '65–150 kPa SAFE';
      drillText.innerHTML =
        'Keep each tank within safe pressure limits (<code>65–150 kPa</code>). Warning indicators activate as pressure approaches dangerous levels.';
      state.targetPA = 156;
      state.targetPB = BASE_P;
    } else if (phaseNum === 8) {
      headerTitle.textContent = 'FIRST BLOWOUT CHALLENGE';
      drillTitle.textContent = 'PHASE 8 // FIRST BLOWOUT CHALLENGE';
      drillText.innerHTML =
        'A plasma surge is pushing Tank A toward blowout! Equalize both tanks within safe limits (<code>65–150 kPa</code>) before time expires.';
      startBlowoutChallenge();
    } else if (phaseNum === 9) {
      headerTitle.textContent = 'FOG ENVIRONMENT INTRODUCTION';
      drillTitle.textContent = 'PHASE 9 // FOG ENVIRONMENT';
      drillText.innerHTML =
        'Drifting fog is rolling across the relay trench, gradually reducing the visibility of distant tank target indicators.';
      resetFogEnvironment();
    } else if (phaseNum === 10) {
      headerTitle.textContent = 'TARGET INDICATORS TRACKING';
      drillTitle.textContent = 'PHASE 10 // TARGET TRACKING';
      drillText.innerHTML =
        'Follow the color-coded indicators (<span style="color:#38bdf8">Cyan = Pump ↑</span>, <span style="color:#fbbf24">Amber = Vent ↓</span>, <span style="color:#34d399">Green = On Target</span>) while monitoring readings through the fog.';
      startTrackingDrill();
    } else if (phaseNum === 11) {
      headerTitle.textContent = 'LIMITED VISIBILITY CHALLENGE';
      drillTitle.textContent = 'PHASE 11 // LIMITED VISIBILITY';
      drillText.innerHTML =
        'Fog density is rising rapidly, fading target indicators! Adjust both tanks to their targets before visibility drops below <code>15%</code>.';
      startLimitedVisibilityChallenge();
    } else if (phaseNum === 12) {
      headerTitle.textContent = 'TIMED EQUALIZATION MISSION';
      drillTitle.textContent = 'PHASE 12 // TIMED MISSION';
      drillText.innerHTML =
        'Linked tanks + rising fog! Balance both tanks (<code>|ΔP| ≤ 2.0</code>) at the target reading (<strong id="mission-tgt-text">125 kPa</strong>) before time runs out.';
      startTimedMission();
    } else if (phaseNum === 13) {
      headerTitle.textContent = 'VOLTAGE SURGE INTRODUCTION';
      drillTitle.textContent = 'PHASE 13 // VOLTAGE SURGE';
      drillText.innerHTML =
        'Watch the <strong>Warning Lights</strong> along the plasma conduits! Flashing amber/red beacons alert you before an arcing voltage surge strikes.';
      startSurgeIntro();
    } else if (phaseNum === 14) {
      headerTitle.textContent = 'SURGE TIMING MECHANIC';
      drillTitle.textContent = 'PHASE 14 // SURGE TIMING';
      drillProgress.textContent = `CLEARED: ${state.timingClearedCount}`;
      drillText.innerHTML =
        'During a voltage surge, one tank\'s valves are temporarily <strong>LOCKED</strong>! Time your adjustments between surges to hit both targets.';
      startSurgeTimingChallenge();
    } else if (phaseNum === 15) {
      headerTitle.textContent = 'MULTIPLE TANK MANAGEMENT';
      drillTitle.textContent = 'PHASE 15 // MULTIPLE TANKS';
      drillText.innerHTML =
        'Manage all 4 linked tanks (<code>C↔A</code> and <code>B↔D</code>), each with its own safe pressure range. Keep the entire system safe!';
      startMultiTankPhase();
    } else if (phaseNum === 17) {
      headerTitle.textContent = 'FINAL SUBSTATION';
      headerSubtitle.textContent = 'SECTOR 4 // RELAY';
      drillTitle.textContent = 'PHASE 17 // ADVANCED RELAY CASCADE';
      drillText.innerHTML =
        'The final relay links four pressure tanks through three U-tube manometers. Tune the adjacent pressure differences to the specified signed values and hold all loops stable.';
      startFinalRelay();
    } else if (phaseNum === 18) {
      headerTitle.textContent = 'PRESSURE STABILITY';
      headerSubtitle.textContent = 'SECTOR 4 // CRITICAL';
      drillTitle.textContent = 'PHASE 18 // CRITICAL STABILIZATION';
      drillText.innerHTML =
        'Rapid surges are striking the linked four-tank manifold. Keep every tank inside its own safe band and hold the complete system stable before the 30-second clock expires.';
      startStabilizationChallenge();
    } else if (phaseNum === 19) {
      headerTitle.textContent = 'FINAL RELAY';
      headerSubtitle.textContent = 'SECTOR 4 // TIMED MISSION';
      drillTitle.textContent = 'PHASE 19 // FINAL RELAY MISSION';
      drillText.innerHTML =
        'Complete three pressure-equalization stages across the four-tank relay. Rising fog obscures canvas targets while voltage surges lock one tank valve at a time. Keep every reading in range and finish before the 80-second timer expires.';
      startFinalMission();
    } else if (phaseNum === 20) {
      headerTitle.textContent = 'RELAY RESTORED';
      headerSubtitle.textContent = 'SECTOR 4 // MISSION COMPLETE';
      drillTitle.textContent = 'PHASE 20 // VICTORY';
      drillProgress.textContent = `SCORE ${state.finalMissionScore.toLocaleString()}`;
      drillText.textContent = 'All relay loops are stable. The substation is restored and secured.';
      completionScoreEl.textContent = state.finalMissionScore.toLocaleString();
      completionTimeEl.textContent = `${state.finalMissionCompletionTime.toFixed(1)} s`;
      completionGradeEl.textContent = state.finalMissionScore >= 2000
        ? 'S-RANK'
        : state.finalMissionScore >= 1500 ? 'A-RANK' : 'B-RANK';
      completionReadingsEl.textContent =
        `A ${state.pA.toFixed(1)} · B ${state.pB.toFixed(1)} · C ${state.pC.toFixed(1)} · D ${state.pD.toFixed(1)} kPa`;
    }
    document.querySelector('.phase-switcher .phase-tab.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    updateHUDLockouts();
  }

  function setInputStatus(msg) {
    if (inputStatusText) inputStatusText.textContent = msg;
  }

  function updateControlHighlights() {
    const shiftHeld = state.pressedKeys.has('shift');
    if (keyPills.q) keyPills.q.classList.toggle('active', state.pressedKeys.has('q'));
    if (keyPills.a) keyPills.a.classList.toggle('active', state.pressedKeys.has('a'));
    if (keyPills.e) keyPills.e.classList.toggle('active', state.pressedKeys.has('e'));
    if (keyPills.d) keyPills.d.classList.toggle('active', state.pressedKeys.has('d'));
    if (keyPills.shift) keyPills.shift.classList.toggle('active', shiftHeld);

    const aPlus = state.pressedKeys.has('q') || (state.heldValve && state.heldValve.tank === 'A' && state.heldValve.dir > 0);
    const aMinus = state.pressedKeys.has('a') || (state.heldValve && state.heldValve.tank === 'A' && state.heldValve.dir < 0);
    const bPlus = state.pressedKeys.has('e') || (state.heldValve && state.heldValve.tank === 'B' && state.heldValve.dir > 0);
    const bMinus = state.pressedKeys.has('d') || (state.heldValve && state.heldValve.tank === 'B' && state.heldValve.dir < 0);

    if (hudValveButtons['A+']) hudValveButtons['A+'].classList.toggle('active', Boolean(aPlus));
    if (hudValveButtons['A-']) hudValveButtons['A-'].classList.toggle('active', Boolean(aMinus));
    if (hudValveButtons['B+']) hudValveButtons['B+'].classList.toggle('active', Boolean(bPlus));
    if (hudValveButtons['B-']) hudValveButtons['B-'].classList.toggle('active', Boolean(bMinus));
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
  tabPhase3.addEventListener('click', () => setPhase(3));
  tabPhase4.addEventListener('click', () => setPhase(4));
  tabPhase5.addEventListener('click', () => setPhase(5));
  tabPhase6.addEventListener('click', () => setPhase(6));
  tabPhase7.addEventListener('click', () => setPhase(7));
  tabPhase8.addEventListener('click', () => setPhase(8));
  tabPhase9.addEventListener('click', () => setPhase(9));
  tabPhase10.addEventListener('click', () => setPhase(10));
  tabPhase11.addEventListener('click', () => setPhase(11));
  tabPhase12.addEventListener('click', () => setPhase(12));
  tabPhase13.addEventListener('click', () => setPhase(13));
  tabPhase14.addEventListener('click', () => setPhase(14));
  tabPhase15.addEventListener('click', () => setPhase(15));
  tabPhase17.addEventListener('click', () => setPhase(17));
  tabPhase18.addEventListener('click', () => setPhase(18));
  tabPhase19.addEventListener('click', () => setPhase(19));
  tabPhase20.addEventListener('click', () => setPhase(20));
  document.getElementById('btn-reset-multi').addEventListener('click', startMultiTankPhase);
  document.getElementById('btn-restart-relay').addEventListener('click', startFinalRelay);
  document.getElementById('btn-restart-stabilization').addEventListener('click', startStabilizationChallenge);
  document.getElementById('btn-restart-final-mission').addEventListener('click', startFinalMission);
  document.getElementById('btn-restart-game').addEventListener('click', () => setPhase(19));
  document.getElementById('btn-restart-timing').addEventListener('click', startSurgeTimingChallenge);
  document.getElementById('btn-retry-blowout').addEventListener('click', startBlowoutChallenge);
  document.getElementById('btn-reset-fog').addEventListener('click', resetFogEnvironment);
  document.getElementById('btn-restart-tracking').addEventListener('click', startTrackingDrill);
  document.getElementById('btn-restart-limvis').addEventListener('click', startLimitedVisibilityChallenge);
  document.getElementById('btn-restart-mission').addEventListener('click', startTimedMission);
  document.getElementById('btn-trigger-surge').addEventListener('click', () => {
    state.surgePhase = 'warning';
    state.surgeTimer = 2.0;
    updateSurgeUI();
  });
  document.getElementById('btn-new-targets').addEventListener('click', generateIndependentTargets);
  document.getElementById('btn-test-danger').addEventListener('click', () => {
    state.targetPA = 172;
    state.targetPB = 46;
  });
  document.getElementById('btn-restore-safe').addEventListener('click', equalizePressures);
  btnToggleLink.addEventListener('click', () => {
    state.conduitLinked = !state.conduitLinked;
    btnToggleLink.textContent = state.conduitLinked
      ? 'CONDUIT VALVE: LINKED (OPEN)'
      : 'CONDUIT VALVE: ISOLATED (CLOSED)';
    drillProgress.textContent = state.conduitLinked ? 'LINKED' : 'ISOLATED';
  });
  document.getElementById('btn-next-challenge').addEventListener('click', startEqualizationChallenge);
  document.getElementById('btn-new-sample').addEventListener('click', generateUnequalSample);
  document.querySelectorAll('.id-btn').forEach((btn) => {
    btn.addEventListener('click', () => checkIdentification(btn.dataset.guess));
  });

  // Bind HUD buttons (click + press-and-hold)
  document.querySelectorAll('.ctrl-btn').forEach((btn) => {
    const tank = btn.dataset.tank;
    const dir = Number(btn.dataset.delta) > 0 ? 1 : -1;

    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const step = state.pressedKeys.has('shift') ? 1 : 4;
      adjustPressure(tank, dir * step);
      state.heldValve = { tank, dir, source: 'HUD' };
      setInputStatus(`Mouse Hold: ${dir > 0 ? 'Pressurizing' : 'Venting'} Tank ${tank}`);
      updateControlHighlights();
    });
  });

  function releaseHeldValve() {
    if (state.heldValve) {
      state.heldValve = null;
      updateControlHighlights();
    }
  }
  window.addEventListener('pointerup', releaseHeldValve);
  window.addEventListener('pointercancel', releaseHeldValve);

  document.getElementById('btn-reset').addEventListener('click', () => {
    equalizePressures();
    setInputStatus('Equalized both tanks to 100.0 kPa');
  });
  document.getElementById('btn-toggle-instructions').addEventListener('click', () => {
    instructionsPanel.classList.toggle('hidden');
  });
  document.getElementById('btn-close-instructions').addEventListener('click', () => {
    instructionsPanel.classList.add('hidden');
  });

  // Keyboard controls (tap + hold + Shift fine-tune)
  window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (key === 'shift') {
      state.pressedKeys.add('shift');
      updateControlHighlights();
      return;
    }

    if (['q', 'a', 'e', 'd', 'r'].includes(key)) {
      const firstPress = !state.pressedKeys.has(key);
      state.pressedKeys.add(key);
      const step = e.shiftKey ? 1 : 4;

      if (firstPress) {
        if (key === 'q') {
          adjustPressure('A', step);
          setInputStatus(`Key [Q]: Increasing Tank A (+${step} kPa)`);
        } else if (key === 'a') {
          adjustPressure('A', -step);
          setInputStatus(`Key [A]: Decreasing Tank A (−${step} kPa)`);
        } else if (key === 'e') {
          adjustPressure('B', step);
          setInputStatus(`Key [E]: Increasing Tank B (+${step} kPa)`);
        } else if (key === 'd') {
          adjustPressure('B', -step);
          setInputStatus(`Key [D]: Decreasing Tank B (−${step} kPa)`);
        } else if (key === 'r') {
          equalizePressures();
          if (keyPills.r) keyPills.r.classList.add('active');
          setInputStatus('Key [R]: Equalized both tanks to 100.0 kPa');
        }
      }
      updateControlHighlights();
    }
  });

  window.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    state.pressedKeys.delete(key);
    if (key === 'r' && keyPills.r) {
      keyPills.r.classList.remove('active');
    }
    updateControlHighlights();
  });

  window.addEventListener('blur', () => {
    state.pressedKeys.clear();
    state.heldValve = null;
    updateControlHighlights();
  });

  // Canvas mouse controls: hover, press-and-hold valve wheels, and mouse wheel over tanks
  function findValveAt(mx, my) {
    for (const spot of state.valveHotspots) {
      const dx = mx - spot.x;
      const dy = my - spot.y;
      if (dx * dx + dy * dy <= (spot.r + 3) * (spot.r + 3)) {
        return spot;
      }
    }
    return null;
  }

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const spot = findValveAt(mx, my);
    state.hoveredValve = spot;
    canvas.style.cursor = spot ? 'pointer' : 'crosshair';
  });

  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const spot = findValveAt(mx, my);
    if (spot) {
      const dir = spot.delta > 0 ? 1 : -1;
      const step = state.pressedKeys.has('shift') ? 1 : 4;
      adjustPressure(spot.tank, dir * step);
      state.heldValve = { tank: spot.tank, dir, source: 'CANVAS' };
      setInputStatus(`Valve Wheel: ${dir > 0 ? 'Increasing' : 'Decreasing'} Tank ${spot.tank}`);
      updateControlHighlights();
    }
  });

  canvas.addEventListener('wheel', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    for (const tank of state.tankBounds) {
      if (mx >= tank.x && mx <= tank.x + tank.w && my >= tank.y && my <= tank.y + tank.h) {
        e.preventDefault();
        const dir = e.deltaY < 0 ? 1 : -1;
        const step = e.shiftKey ? 1 : 3;
        adjustPressure(tank.id, dir * step);
        setInputStatus(`Scroll Wheel: ${dir > 0 ? 'Increasing' : 'Decreasing'} Tank ${tank.id}`);
        break;
      }
    }
  }, { passive: false });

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

    // Continuous hold-to-adjust for keyboard & mouse valves
    const rampRate = state.pressedKeys.has('shift') ? 14 : 36; // kPa per second
    let aDir = 0;
    let bDir = 0;
    let cDir = 0;
    let dDir = 0;
    if (state.pressedKeys.has('q')) aDir += 1;
    if (state.pressedKeys.has('a')) aDir -= 1;
    if (state.pressedKeys.has('e')) bDir += 1;
    if (state.pressedKeys.has('d')) bDir -= 1;
    if (state.heldValve) {
      if (state.heldValve.tank === 'A') aDir += state.heldValve.dir;
      if (state.heldValve.tank === 'B') bDir += state.heldValve.dir;
      if (state.heldValve.tank === 'C') cDir += state.heldValve.dir;
      if (state.heldValve.tank === 'D') dDir += state.heldValve.dir;
    }

    if (aDir !== 0) {
      adjustPressure('A', Math.sign(aDir) * rampRate * dt);
      state.valveAngleA += Math.sign(aDir) * dt * 5;
    }
    if (bDir !== 0) {
      adjustPressure('B', Math.sign(bDir) * rampRate * dt);
      state.valveAngleB += Math.sign(bDir) * dt * 5;
    }
    if (cDir !== 0) {
      adjustPressure('C', Math.sign(cDir) * rampRate * dt);
      state.valveAngleC += Math.sign(cDir) * dt * 5;
    }
    if (dDir !== 0) {
      adjustPressure('D', Math.sign(dDir) * rampRate * dt);
      state.valveAngleD += Math.sign(dDir) * dt * 5;
    }

    // Phase 5 & 12: Coupled dual-tank pressure transfer via linking plasma conduit
    if ((state.phase === 5 || state.phase === 12) && state.conduitLinked) {
      const coupling = state.phase === 12 ? 0.28 : 0.42;
      const flowRate = (state.targetPA - state.targetPB) * coupling; // kPa/s
      state.crossFlowRate = flowRate;
      state.targetPA = clamp(state.targetPA - flowRate * dt, MIN_P, MAX_P);
      state.targetPB = clamp(state.targetPB + flowRate * dt, MIN_P, MAX_P);

      if (flowDirLabel) {
        const absFlow = Math.abs(flowRate);
        if (absFlow < 0.3) {
          flowDirLabel.textContent = 'BALANCED (0.0 kPa/s)';
          flowDirLabel.style.color = '#10b981';
        } else if (flowRate > 0) {
          flowDirLabel.textContent = `A ➔ B (${absFlow.toFixed(1)} kPa/s)`;
          flowDirLabel.style.color = '#22d3ee';
        } else {
          flowDirLabel.textContent = `B ➔ A (${absFlow.toFixed(1)} kPa/s)`;
          flowDirLabel.style.color = '#f59e0b';
        }
      }
    } else if (state.phase === 5 && !state.conduitLinked) {
      state.crossFlowRate = 0;
      if (flowDirLabel) {
        flowDirLabel.textContent = 'ISOLATED (NO FLOW)';
        flowDirLabel.style.color = '#7f97ad';
      }
    }

    // Smooth tank pressure approach
    state.pA += (state.targetPA - state.pA) * Math.min(1, dt * 6);
    state.pB += (state.targetPB - state.pB) * Math.min(1, dt * 6);
    state.pC += (state.targetPC - state.pC) * Math.min(1, dt * 6);
    state.pD += (state.targetPD - state.pD) * Math.min(1, dt * 6);

    if (state.phase === 17) {
      // Branch flow indicates the signed correction required at each linked leg.
      const flowAB = (state.pA - state.pB - FINAL_RELAY_TARGETS[0]) * 0.1;
      const flowBC = (state.pB - state.pC - FINAL_RELAY_TARGETS[1]) * 0.1;
      const flowCD = (state.pC - state.pD - FINAL_RELAY_TARGETS[2]) * 0.1;
      state.relayFlows = [flowAB, flowBC, flowCD];

      if (!state.finalRelaySolved) {
        const differences = [state.pA - state.pB, state.pB - state.pC, state.pC - state.pD];
        const allMatched = differences.every((difference, index) =>
          Math.abs(difference - FINAL_RELAY_TARGETS[index]) <= 3
        );
        const pressuresSafe = [state.pA, state.pB, state.pC, state.pD].every(
          (pressure) => pressure >= SAFE_MIN && pressure <= SAFE_MAX
        );
        if (allMatched && pressuresSafe) {
          state.finalRelayHold += dt;
          if (state.finalRelayHold >= 1.5) state.finalRelaySolved = true;
        } else {
          state.finalRelayHold = Math.max(0, state.finalRelayHold - dt * 1.5);
        }
      }
      updateFinalRelayUI();
    } else if (state.phase === 18) {
      if (state.stabilizationStatus === 'active') {
        // Rapid ambient oscillations and discrete relay surges push the pump setpoints.
        const frequencies = [6.2, 5.4, 7.1, 5.9];
        const offsets = [0.2, 1.4, 2.7, 4.1];
        const targets = ['targetPA', 'targetPB', 'targetPC', 'targetPD'];
        targets.forEach((key, index) => {
          state[key] = clamp(
            state[key] + Math.sin(state.time * frequencies[index] + offsets[index]) * 1.25 * dt,
            MIN_P,
            MAX_P
          );
        });

        state.stabilizationTime = Math.max(0, state.stabilizationTime - dt);
        state.stabilizationEventTimer -= dt;
        if (state.stabilizationEventTimer <= 0) {
          const tanks = ['A', 'B', 'C', 'D'];
          const tank = tanks[Math.floor(Math.random() * tanks.length)];
          const direction = Math.random() < 0.5 ? -1 : 1;
          const surge = 6 + Math.random() * 4;
          const targetKey = `targetP${tank}`;
          state[targetKey] = clamp(state[targetKey] + direction * surge, MIN_P, MAX_P);
          state.stabilizationEventTank = tank;
          state.stabilizationEventText = `⚡ RAPID SURGE: TANK ${tank} ${direction > 0 ? '+' : '−'}${surge.toFixed(1)} kPa — compensate now.`;
          state.stabilizationEventTimer = 1.35 + Math.random() * 0.8;
        }

        state.relayFlows = [
          (state.pA - state.pB) * 0.1,
          (state.pB - state.pC) * 0.1,
          (state.pC - state.pD) * 0.1
        ];
        const safeCount = updateMultiTankUI();
        if (safeCount === 4) {
          state.stabilizationHold += dt;
          if (state.stabilizationHold >= STABILIZATION_HOLD_REQUIRED) {
            state.stabilizationStatus = 'win';
            state.stabilizationEventText = 'Pressure transients contained — all four tanks remain in range.';
          }
        } else {
          state.stabilizationHold = 0;
        }

        if (state.stabilizationTime <= 0 && state.stabilizationStatus === 'active') {
          state.stabilizationStatus = 'lose';
        }

        for (const cloud of state.fogClouds) {
          cloud.x += cloud.vx * dt * 4;
          if (cloud.x > 1.25) cloud.x = -0.25;
        }
      }
      updateStabilizationUI(updateMultiTankUI());
    } else if (state.phase === 19) {
      if (state.finalMissionStatus === 'active') {
        state.finalMissionTime = Math.max(0, state.finalMissionTime - dt);
        state.fogDensity = Math.min(0.86, state.fogDensity + 0.0105 * dt);
        for (const cloud of state.fogClouds) {
          cloud.x += cloud.vx * dt * 3.2;
          if (cloud.x > 1.25) cloud.x = -0.25;
        }

        updateFinalMissionSurge(dt);
        const safeCount = updateMultiTankUI();
        const pressures = { A: state.pA, B: state.pB, C: state.pC, D: state.pD };
        const criticalTank = FINAL_MISSION_TANKS.find((tank) =>
          pressures[tank] < WARN_MIN || pressures[tank] > WARN_MAX
        );

        if (criticalTank) {
          state.finalMissionStatus = 'lose';
          state.finalMissionReason = `TANK ${criticalTank} PRESSURE CRITICAL`;
        } else if (state.finalMissionTime <= 0) {
          state.finalMissionStatus = 'lose';
          state.finalMissionReason = 'TIME EXPIRED';
        } else {
          const targets = state.finalMissionTargets[state.finalMissionStage];
          const allTargetsMatched = FINAL_MISSION_TANKS.every((tank, index) =>
            Math.abs(pressures[tank] - targets[index]) <= 2.5
          );
          const stageMatched = state.finalMissionStage === 0
            ? Math.abs(pressures.A - 98) <= 2.5 && Math.abs(pressures.B - 98) <= 2.5
            : allTargetsMatched;

          if (safeCount === 4 && stageMatched) {
            state.finalMissionHold += dt;
            if (state.finalMissionHold >= FINAL_MISSION_STAGE_HOLDS[state.finalMissionStage]) {
              if (state.finalMissionStage < 2) {
                state.finalMissionStage += 1;
                state.finalMissionHold = 0;
                state.finalMissionEventText = `STAGE ${state.finalMissionStage} COMPLETE — NEXT TARGET SET LOADED.`;
              } else {
                state.finalMissionStatus = 'win';
                state.finalMissionEventText = 'Fog and voltage surges contained — final relay secured.';
                state.finalMissionCompletionTime = 80 - state.finalMissionTime;
                state.finalMissionScore = Math.max(
                  100,
                  Math.round(3000 - state.finalMissionCompletionTime * 25)
                );
                tabPhase20.disabled = false;
                tabPhase20.setAttribute('aria-disabled', 'false');
                setPhase(20);
              }
            }
          } else {
            state.finalMissionHold = 0;
            if (safeCount < 4) {
              state.finalMissionEventText = `⚠ ${safeCount} / 4 TANKS IN SAFE RANGE — CORRECT THE OUT-OF-BAND READING.`;
            } else if (state.finalMissionEventText.startsWith('⚠ ') && state.finalMissionEventText.includes('TANKS IN SAFE RANGE')) {
              state.finalMissionEventText = 'All four pressure readings are back inside their safe bands.';
            }
          }
        }
      }
      if (state.finalMissionStatus !== 'active') {
        state.finalMissionSurgePhase = 'nominal';
        updateHUDLockouts();
      }
      updateFinalMissionUI(updateMultiTankUI());
    }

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
    } else if (state.phase === 4) {
      if (!state.eqSolved) {
        if (absDp <= 1.5) {
          state.eqHoldTimer += dt;
          if (state.eqHoldTimer >= 1.0) {
            state.eqSolved = true;
            state.eqClearedCount += 1;
            drillProgress.textContent = `CLEARED: ${state.eqClearedCount}`;
          }
        } else {
          state.eqHoldTimer = Math.max(0, state.eqHoldTimer - dt * 1.5);
        }
      } else if (absDp > 2.5) {
        state.eqSolved = false;
        state.eqHoldTimer = 0;
      }
      updateEqualizationUI(absDp);
    } else if (state.phase === 6) {
      updateIndependentUI();
    } else if (state.phase === 7) {
      updateLimitsUI();
    } else if (state.phase === 8) {
      if (state.blowoutStatus === 'active') {
        state.blowoutTime = Math.max(0, state.blowoutTime - dt);
        // Plasma surge pushes Tank A upward until contained
        state.targetPA = clamp(state.targetPA + 2.4 * dt, MIN_P, MAX_P);

        const overLimit =
          state.pA > WARN_MAX || state.pA < WARN_MIN || state.pB > WARN_MAX || state.pB < WARN_MIN;
        const inSafeBand =
          state.pA >= SAFE_MIN && state.pA <= SAFE_MAX && state.pB >= SAFE_MIN && state.pB <= SAFE_MAX;

        if (overLimit) {
          state.blowoutStatus = 'lose';
          state.blowoutReason = 'PRESSURE EXCEEDED SAFE LIMIT!';
        } else if (state.blowoutTime <= 0) {
          state.blowoutStatus = 'lose';
          state.blowoutReason = 'TIME EXPIRED — RELAY BLOWOUT!';
        } else if (absDp <= 2.0 && inSafeBand) {
          state.blowoutHold += dt;
          if (state.blowoutHold >= 1.0) {
            state.blowoutStatus = 'win';
            state.blowoutReason = 'SURGE CONTAINED & EQUALIZED!';
          }
        } else {
          state.blowoutHold = Math.max(0, state.blowoutHold - dt * 1.5);
        }
      }
      updateBlowoutUI();
    } else if (state.phase === 9) {
      state.fogDensity = Math.min(0.86, state.fogDensity + 0.055 * dt);
      for (const c of state.fogClouds) {
        c.x += c.vx * dt;
        if (c.x > 1.25) c.x = -0.25;
      }
      updateFogUI();
    } else if (state.phase === 10) {
      // Drifting fog + optional mild pressure drift on stage 3
      state.fogDensity = 0.52 + 0.14 * Math.sin(state.time * 0.45);
      for (const c of state.fogClouds) {
        c.x += c.vx * dt;
        if (c.x > 1.25) c.x = -0.25;
      }

      if (!state.trackComplete) {
        if (state.trackStage === 2) {
          state.targetPA = clamp(state.targetPA + 0.9 * dt, MIN_P, MAX_P);
        }
        const okA = Math.abs(state.pA - state.indepTargetA) <= 2.0;
        const okB = Math.abs(state.pB - state.indepTargetB) <= 2.0;
        if (okA && okB) {
          state.trackHold += dt;
          if (state.trackHold >= 1.0) {
            state.trackHold = 0;
            if (state.trackStage < TRACKING_STAGES.length - 1) {
              state.trackStage += 1;
              state.indepTargetA = TRACKING_STAGES[state.trackStage][0];
              state.indepTargetB = TRACKING_STAGES[state.trackStage][1];
            } else {
              state.trackComplete = true;
            }
          }
        } else {
          state.trackHold = Math.max(0, state.trackHold - dt * 1.5);
        }
      }
      updateTrackingUI();
    } else if (state.phase === 11) {
      for (const c of state.fogClouds) {
        c.x += c.vx * dt;
        if (c.x > 1.25) c.x = -0.25;
      }

      if (state.limvisStatus === 'active') {
        state.fogDensity = Math.min(0.86, state.fogDensity + 0.042 * dt);
        if (state.fogDensity >= 0.85) {
          state.limvisStatus = 'lose';
        } else {
          const okA = Math.abs(state.pA - state.indepTargetA) <= 2.0;
          const okB = Math.abs(state.pB - state.indepTargetB) <= 2.0;
          if (okA && okB) {
            state.limvisHold += dt;
            if (state.limvisHold >= 0.8) {
              state.limvisStatus = 'win';
            }
          } else {
            state.limvisHold = Math.max(0, state.limvisHold - dt * 1.5);
          }
        }
      }
      updateLimvisUI();
    } else if (state.phase === 12) {
      for (const c of state.fogClouds) {
        c.x += c.vx * dt;
        if (c.x > 1.25) c.x = -0.25;
      }

      if (state.missionStatus === 'active') {
        state.missionTime = Math.max(0, state.missionTime - dt);
        state.fogDensity = Math.min(0.80, state.fogDensity + 0.024 * dt);

        const overLimit =
          state.pA > WARN_MAX || state.pA < WARN_MIN || state.pB > WARN_MAX || state.pB < WARN_MIN;
        const atTarget =
          Math.abs(state.pA - state.missionTarget) <= 2.0 &&
          Math.abs(state.pB - state.missionTarget) <= 2.0 &&
          absDp <= 2.0;

        if (overLimit) {
          state.missionStatus = 'lose';
          state.missionReason = 'PRESSURE EXCEEDED SAFE LIMIT!';
        } else if (state.missionTime <= 0) {
          state.missionStatus = 'lose';
          state.missionReason = 'TIME EXPIRED!';
        } else if (atTarget) {
          state.missionHold += dt;
          if (state.missionHold >= 1.0) {
            state.missionStatus = 'win';
            state.missionReason = 'LINKED TANKS EQUALIZED AT TARGET!';
          }
        } else {
          state.missionHold = Math.max(0, state.missionHold - dt * 1.5);
        }
      }
      updateMissionUI();
    } else if (state.phase === 13) {
      state.surgeTimer -= dt;
      if (state.surgeTimer <= 0) {
        if (state.surgePhase === 'nominal') {
          state.surgePhase = 'warning';
          state.surgeTimer = 2.5;
        } else if (state.surgePhase === 'warning') {
          state.surgePhase = 'surge';
          state.surgeTimer = 2.0;
        } else {
          state.surgePhase = 'nominal';
          state.surgeTimer = 3.5;
        }
      }
      if (state.surgePhase === 'surge') {
        state.targetPA = clamp(state.targetPA + 1.5 * dt, MIN_P, MAX_P);
        state.targetPB = clamp(state.targetPB - 1.0 * dt, MIN_P, MAX_P);
      }
      updateSurgeUI();
    } else if (state.phase === 14) {
      state.surgeTimer -= dt;
      if (state.surgeTimer <= 0) {
        if (state.surgePhase === 'nominal') {
          state.surgePhase = 'warning';
          state.surgeTimer = 2.5;
        } else if (state.surgePhase === 'warning') {
          state.surgePhase = 'surge';
          state.surgeTimer = 2.5;
        } else {
          state.surgePhase = 'nominal';
          state.surgeTimer = 3.0;
          state.lockedTank = state.lockedTank === 'A' ? 'B' : 'A';
        }
      }
      updateSurgeTimingUI();
      updateHUDLockouts();
    }
  }

  function updateHUDLockouts() {
    document.querySelectorAll('.ctrl-btn[data-tank]').forEach((button) => {
      const locked = isTankLocked(button.dataset.tank);
      button.classList.toggle('locked-out', locked);
      button.disabled = locked;
    });
  }

  function updateHUD() {
    const dp = state.pA - state.pB;
    const stabilizationSafeCount = state.phase === 18 || state.phase === 19 || state.phase === 20
      ? Object.entries(MULTI_RANGES).filter(([id, [minRange, maxRange]]) => {
          const pressure = { A: state.pA, B: state.pB, C: state.pC, D: state.pD }[id];
          return pressure >= minRange && pressure <= maxRange;
        }).length
      : null;
    const stabilityDp = state.phase === 17
      ? Math.max(
          Math.abs(state.pA - state.pB - FINAL_RELAY_TARGETS[0]),
          Math.abs(state.pB - state.pC - FINAL_RELAY_TARGETS[1]),
          Math.abs(state.pC - state.pD - FINAL_RELAY_TARGETS[2])
        )
      : Math.abs(dp);
    const stability = state.phase === 18 || state.phase === 19 || state.phase === 20
      ? stabilizationSafeCount * 25
      : clamp(Math.round(100 - Math.max(0, stabilityDp - 10) * 1.8), 10, 100);
    const stableThreshold = state.phase === 17 ? 10 : 25;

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

    if ((state.phase === 18 || state.phase === 19 || state.phase === 20) && stabilizationSafeCount === 4) {
      statusText.textContent = 'STABLE';
      barStability.classList.add('bar-green');
    } else if ((state.phase === 18 || state.phase === 19 || state.phase === 20) && stabilizationSafeCount >= 2) {
      statusText.textContent = 'CAUTION';
      statusPill.classList.add('caution');
      barStability.classList.add('bar-amber');
    } else if (state.phase === 18 || state.phase === 19 || state.phase === 20) {
      statusText.textContent = 'CRITICAL';
      statusPill.classList.add('critical');
      barStability.classList.add('bar-red');
    } else if (stabilityDp <= stableThreshold) {
      statusText.textContent = 'STABLE';
      barStability.classList.add('bar-green');
    } else if (stabilityDp <= SAFE_DP) {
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

    // Phase 13 & 14: Pre-surge warning lights & arcing voltage surges
    if (state.phase === 13 || state.phase === 14) {
      drawConduitSurgeEffects(w, cx, conduitY1, conduitY2);
    }
  }

  function drawElectricArc(x1, y1, x2, y2, color, amp) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    const segments = 8;
    for (let i = 1; i < segments; i++) {
      const t = i / segments;
      const px = x1 + (x2 - x1) * t;
      const py = y1 + (y2 - y1) * t + (Math.random() - 0.5) * amp;
      ctx.lineTo(px, py);
    }
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function drawConduitSurgeEffects(w, cx, conduitY1, conduitY2) {
    const isWarn = state.surgePhase === 'warning';
    const isSurge = state.surgePhase === 'surge';
    const flash = isWarn ? 0.4 + 0.6 * Math.abs(Math.sin(state.time * 10)) : isSurge ? 1 : 0.35;

    const beaconColor = isSurge ? '#ef4444' : isWarn ? '#f59e0b' : '#10b981';

    // Conduit-mounted warning lights along upper & lower conduits
    for (let x = 90; x < w - 70; x += 140) {
      for (const by of [conduitY1 - 16, conduitY2 + 14]) {
        ctx.save();
        ctx.globalAlpha = flash;
        ctx.fillStyle = beaconColor;
        if (isWarn || isSurge) {
          ctx.shadowColor = beaconColor;
          ctx.shadowBlur = 14;
        }
        ctx.beginPath();
        ctx.arc(x, by, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Arcing voltage surges around plasma conduits
    if (isSurge) {
      for (let i = 0; i < 4; i++) {
        const sx = (w * 0.15) + Math.random() * (w * 0.7);
        const len = 70 + Math.random() * 90;
        drawElectricArc(sx, conduitY1 - 6, sx + len, conduitY1 + 6, '#a5f3fc', 22);
        drawElectricArc(sx, conduitY2 - 5, sx + len, conduitY2 + 5, '#c4b5fd', 18);
      }
      drawElectricArc(cx - 24, conduitY1 - 10, cx + 24, conduitY1 - 45, '#fde68a', 16);
    }

    // Status banner for pre-surge warning / active surge
    if (isWarn || isSurge) {
      const txt = isSurge
        ? '⚡ VOLTAGE SURGE ACTIVE — CONDUITS ARCING!'
        : `⚠ PRE-SURGE WARNING — ARCING IN ${state.surgeTimer.toFixed(1)}s`;
      ctx.fillStyle = isSurge ? 'rgba(239, 68, 68, 0.22)' : 'rgba(245, 158, 11, 0.18)';
      ctx.strokeStyle = beaconColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cx - 155, conduitY2 + 24, 310, 22, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isSurge ? '#fca5a5' : '#fde68a';
      ctx.font = 'bold 11px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(txt, cx, conduitY2 + 39);
    }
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

    // Phase 6, 9, 10, 11, 12 & 14: Target pressure marker on tank sight glass
    if (
      state.phase === 6 ||
      state.phase === 9 ||
      state.phase === 10 ||
      state.phase === 11 ||
      state.phase === 12 ||
      state.phase === 14 ||
      state.phase === 19
    ) {
      const missionTargets = state.finalMissionTargets[Math.min(state.finalMissionStage, 2)];
      const targetVal = state.phase === 19
        ? missionTargets[['A', 'B', 'C', 'D'].indexOf(tankId)]
        : tankId === 'A' ? state.indepTargetA : state.indepTargetB;
      const targetRatio = clamp((targetVal - MIN_P) / (MAX_P - MIN_P), 0.05, 0.98);
      const targetY = sgY + sgH - sgH * targetRatio;
      const isLocked = Math.abs(pressure - targetVal) <= (state.phase === 19 ? 2.5 : state.phase >= 10 ? 2.0 : 1.5);
      const fogAlpha =
        state.phase === 9 || state.phase === 11 || state.phase === 12 || state.phase === 19
          ? Math.max(0.08, 1 - state.fogDensity * 1.02)
          : 1;
      const guide = state.phase === 10 || state.phase === 11 ? getTrackingGuide(pressure, targetVal) : null;
      const lineColor = guide ? guide.color : isLocked ? '#10b981' : '#fbbf24';

      ctx.save();
      ctx.globalAlpha = fogAlpha;
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(sgX - 8, targetY);
      ctx.lineTo(sgX + sgW + 8, targetY);
      ctx.stroke();

      ctx.fillStyle = lineColor;
      ctx.font = 'bold 9.5px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`TGT ${targetVal.toFixed(0)}`, x + w / 2, targetY - 4);
      ctx.restore();

      // Phase 10 & 11: Color-coded directional tracking beacon above tank
      if ((state.phase === 10 || state.phase === 11) && guide) {
        ctx.save();
        ctx.globalAlpha = state.phase === 11 ? fogAlpha : 1;
        ctx.fillStyle = 'rgba(10, 15, 22, 0.9)';
        ctx.strokeStyle = guide.color;
        ctx.lineWidth = 2;
        ctx.shadowColor = guide.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.roundRect(x - 6, y - 34, w + 12, 22, 4);
        ctx.fill();
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.fillStyle = guide.color;
        ctx.font = 'bold 10px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(guide.text, x + w / 2, y - 19);
        ctx.restore();
      }
    }

    // Phase 7, 8 & 18: Safe pressure limit lines and warning/danger indicators
    if (state.phase === 7 || state.phase === 8 || state.phase === 18) {
      const [minSafe, maxSafe] = state.phase === 18 ? MULTI_RANGES[tankId] : [SAFE_MIN, SAFE_MAX];
      const maxRatio = (maxSafe - MIN_P) / (MAX_P - MIN_P);
      const minRatio = (minSafe - MIN_P) / (MAX_P - MIN_P);
      const maxY = sgY + sgH - sgH * maxRatio;
      const minY = sgY + sgH - sgH * minRatio;

      ctx.save();
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(sgX - 6, maxY);
      ctx.lineTo(sgX + sgW + 6, maxY);
      ctx.moveTo(sgX - 6, minY);
      ctx.lineTo(sgX + sgW + 6, minY);
      ctx.stroke();
      ctx.restore();

      const lim = state.phase === 18
        ? pressure < minSafe
          ? { level: minSafe - pressure > 8 ? 'danger' : 'warn', text: '⚠ LOW RANGE' }
          : pressure > maxSafe
            ? { level: pressure - maxSafe > 8 ? 'danger' : 'warn', text: '⚠ HIGH RANGE' }
            : { level: 'safe', text: '✓ IN RANGE' }
        : getTankLimitStatus(pressure);
      if (lim.level !== 'safe') {
        const pulse = 0.55 + 0.45 * Math.sin(state.time * (state.phase === 18 ? 22 : 8));
        const warnColor = lim.level === 'danger' ? '#ef4444' : '#f59e0b';

        // Pulsing outline around tank body
        ctx.save();
        ctx.strokeStyle = warnColor;
        ctx.globalAlpha = pulse;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(x - 3, y - 3, w + 6, h + 6, 20);
        ctx.stroke();
        ctx.restore();

        // Warning beacon above tank
        ctx.fillStyle = lim.level === 'danger' ? 'rgba(239, 68, 68, 0.22)' : 'rgba(245, 158, 11, 0.2)';
        ctx.strokeStyle = warnColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(x - 8, y - 32, w + 16, 22, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = lim.level === 'danger' ? '#fca5a5' : '#fde68a';
        ctx.font = 'bold 10px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(lim.text, x + w / 2, y - 18);
      }
    }

    // Record tank bounds for mouse-wheel interaction
    state.tankBounds.push({ id: tankId, x, y, w, h });

    // Interactive on-canvas valves (+ Pump / - Vent)
    const pumpKey = tankId === 'A' ? 'Q' : tankId === 'B' ? 'E' : `${tankId}+`;
    const ventKey = tankId === 'A' ? 'A' : tankId === 'B' ? 'D' : `${tankId}−`;
    const pumpSpot = { x: x + w * 0.3, y: y + h - 14, r: 14, tank: tankId, delta: 5, key: pumpKey };
    const ventSpot = { x: x + w * 0.7, y: y + h - 14, r: 14, tank: tankId, delta: -5, key: ventKey };
    state.valveHotspots.push(pumpSpot, ventSpot);

    const angle = state[`valveAngle${tankId}`];
    drawValveButton(pumpSpot, '+', '#10b981', angle);
    drawValveButton(ventSpot, '−', '#f59e0b', angle);

    if (isTankLocked(tankId)) {
      ctx.save();
      ctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x - 6, y + h - 34, w + 12, 24, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fca5a5';
      ctx.font = 'bold 10px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('🔒 SURGE LOCKED', x + w / 2, y + h - 19);
      ctx.restore();
    }
  }

  function drawValveButton(spot, symbol, color, wheelAngle) {
    const { x: vx, y: vy, r, tank, delta, key } = spot;
    const isHovered =
      state.hoveredValve &&
      state.hoveredValve.tank === tank &&
      Math.sign(state.hoveredValve.delta) === Math.sign(delta);
    const isHeld =
      (state.heldValve && state.heldValve.tank === tank && state.heldValve.dir === Math.sign(delta)) ||
      state.pressedKeys.has(key.toLowerCase());

    ctx.save();
    if (isHovered || isHeld) {
      ctx.shadowColor = color;
      ctx.shadowBlur = isHeld ? 14 : 9;
    }

    // Rotating valve wheel spokes
    ctx.strokeStyle = isHeld ? '#f8fafc' : 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      const a = wheelAngle + (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(vx, vy);
      ctx.lineTo(vx + Math.cos(a) * (r - 2), vy + Math.sin(a) * (r - 2));
      ctx.stroke();
    }

    ctx.fillStyle = isHeld ? '#1e2f40' : '#0f1822';
    ctx.strokeStyle = color;
    ctx.lineWidth = isHovered || isHeld ? 2.5 : 2;
    ctx.beginPath();
    ctx.arc(vx, vy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, vx, vy + 1);
    ctx.textBaseline = 'alphabetic';

    // Keybind hint below valve wheel
    ctx.fillStyle = isHeld ? color : '#7f97ad';
    ctx.font = 'bold 9px Consolas, monospace';
    ctx.fillText(`[${key}]`, vx, vy + r + 11);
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

  function drawUTubeManometer(cx, topY, tubeHeight, tubeSpan, dh, label = 'U-TUBE MANOMETER') {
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
    ctx.fillText(label, cx, topY - 8);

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

    const isEqualized = Math.abs(state.pA - state.pB) <= 1.5 && Math.abs(dh) <= 1.5;
    const fluidColor = isEqualized ? '#10b981' : '#06b6d4';
    const fluidGlow = isEqualized ? 'rgba(16, 185, 129, 0.7)' : 'rgba(34, 211, 238, 0.5)';
    const meniscusColor = isEqualized ? '#a7f3d0' : '#a5f3fc';

    // Draw manometer fluid (glowing emerald when equalized, cyan-teal otherwise)
    ctx.save();
    ctx.shadowColor = fluidGlow;
    ctx.shadowBlur = isEqualized ? 16 : 10;
    ctx.strokeStyle = fluidColor;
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
    ctx.fillStyle = meniscusColor;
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

    // Phase 8: First Blowout Challenge canvas banner (Timer / WIN / LOSE)
    if (state.phase === 8) {
      const isWin = state.blowoutStatus === 'win';
      const isLose = state.blowoutStatus === 'lose';
      const bannerColor = isWin ? '#10b981' : isLose ? '#ef4444' : state.blowoutTime <= 5 ? '#ef4444' : '#f59e0b';
      const bannerBg = isWin
        ? 'rgba(16, 185, 129, 0.18)'
        : isLose
          ? 'rgba(239, 68, 68, 0.22)'
          : 'rgba(245, 158, 11, 0.15)';
      const bannerText = isWin
        ? '✓ WIN: BLOWOUT PREVENTED!'
        : isLose
          ? `✕ BLOWOUT: ${state.blowoutReason}`
          : `SURGE TIMER: ${state.blowoutTime.toFixed(1)}s — EQUALIZE NOW!`;

      ctx.fillStyle = bannerBg;
      ctx.strokeStyle = bannerColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cx - 142, topY - 56, 284, 22, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isWin ? '#34d399' : isLose ? '#fca5a5' : '#fde68a';
      ctx.font = 'bold 11px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(bannerText, cx, topY - 41);
    }

    // Phase 12: Timed Equalization Mission banner above U-tube
    if (state.phase === 12) {
      const isWin = state.missionStatus === 'win';
      const isLose = state.missionStatus === 'lose';
      const bannerColor = isWin ? '#10b981' : isLose ? '#ef4444' : state.missionTime <= 6 ? '#ef4444' : '#22d3ee';
      const bannerBg = isWin
        ? 'rgba(16, 185, 129, 0.18)'
        : isLose
          ? 'rgba(239, 68, 68, 0.22)'
          : 'rgba(14, 24, 36, 0.85)';
      const bannerText = isWin
        ? `✓ WIN: EQUALIZED AT ${state.missionTarget} kPa!`
        : isLose
          ? `✕ MISSION FAILED: ${state.missionReason}`
          : `MISSION: ${state.missionTime.toFixed(1)}s | TARGET: ${state.missionTarget} kPa`;

      ctx.fillStyle = bannerBg;
      ctx.strokeStyle = bannerColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cx - 148, topY - 56, 296, 22, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isWin ? '#34d399' : isLose ? '#fca5a5' : '#e0f7ff';
      ctx.font = 'bold 11px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(bannerText, cx, topY - 41);
    }

    // Phase 4: Pressure Equalization challenge visual feedback
    if (state.phase === 4) {
      // Target 0 cm baseline across both legs
      ctx.save();
      ctx.setLineDash(isEqualized ? [] : [5, 4]);
      ctx.strokeStyle = isEqualized ? '#10b981' : 'rgba(148, 163, 184, 0.55)';
      ctx.lineWidth = isEqualized ? 2 : 1;
      if (isEqualized) {
        ctx.shadowColor = 'rgba(16, 185, 129, 0.75)';
        ctx.shadowBlur = 10;
      }
      ctx.beginPath();
      ctx.moveTo(leftX - 24, midLevelY);
      ctx.lineTo(rightX + 24, midLevelY);
      ctx.stroke();
      ctx.restore();

      const absDp = Math.abs(state.pA - state.pB);
      const bannerColor = state.eqSolved ? '#10b981' : isEqualized ? '#34d399' : '#f59e0b';
      const bannerText = state.eqSolved
        ? '✓ PRESSURE EQUALIZED (ΔP = 0.0 kPa)'
        : isEqualized
          ? 'BALANCED — HOLD STEADY...'
          : `IMBALANCE: ΔP = ${(state.pA - state.pB >= 0 ? '+' : '')}${(state.pA - state.pB).toFixed(1)} kPa`;

      ctx.fillStyle = state.eqSolved || isEqualized ? 'rgba(16, 185, 129, 0.16)' : 'rgba(245, 158, 11, 0.15)';
      ctx.strokeStyle = bannerColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cx - 122, topY - 56, 244, 22, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = bannerColor;
      ctx.font = 'bold 11px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(bannerText, cx, topY - 41);

      // Pulsing equilibrium ring when solved
      if (state.eqSolved) {
        const pulse = (state.time * 1.4) % 1;
        ctx.save();
        ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - pulse) * 0.65})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, midLevelY, 22 + pulse * 36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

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
    state.tankBounds = [];

    drawTrenchEnvironment(w, h);

    if (state.phase === 17 || state.phase === 18 || state.phase === 19 || state.phase === 20) {
      drawFinalRelayEnvironment(w, h);
      return;
    }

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

    // Phase 5 & 12: Cross-link plasma conduit connecting Tank A and Tank B
    if (state.phase === 5 || state.phase === 12) {
      const linkY = floorY - 26;
      const startX = tankAX + tankW;
      const endX = tankBX;
      const midX = (startX + endX) / 2;

      // Highlighted cross-link conduit jacket
      ctx.strokeStyle = state.conduitLinked ? '#22d3ee' : '#475569';
      ctx.lineWidth = 2;
      ctx.strokeRect(startX, linkY - 12, endX - startX, 24);

      // Directional flow chevrons when pressure is transferring
      const flow = state.crossFlowRate;
      if (state.conduitLinked && Math.abs(flow) >= 0.3) {
        const dir = flow > 0 ? 1 : -1;
        const chevronColor = dir > 0 ? '#22d3ee' : '#f59e0b';
        ctx.fillStyle = chevronColor;
        ctx.font = 'bold 14px Consolas, monospace';
        ctx.textAlign = 'center';
        const phaseShift = ((state.time * 90 * dir) % 40 + 40) % 40;
        for (let x = startX + 20 + phaseShift; x < endX - 16; x += 40) {
          ctx.fillText(dir > 0 ? '»' : '«', x, linkY + 4);
        }
      }

      // Status pill on the cross-link
      const linkLabel = !state.conduitLinked
        ? 'CROSS-CONDUIT ISOLATED'
        : Math.abs(flow) < 0.3
          ? 'LINKED EQUILIBRIUM'
          : flow > 0
            ? 'TRANSFER: TANK A ➔ TANK B'
            : 'TRANSFER: TANK B ➔ TANK A';
      ctx.fillStyle = '#0c141d';
      ctx.strokeStyle = state.conduitLinked ? '#22d3ee' : '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(midX - 96, linkY - 34, 192, 18, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = state.conduitLinked ? '#e0f7ff' : '#94a3b8';
      ctx.font = 'bold 10px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(linkLabel, midX, linkY - 22);
    }

    // Draw U-Tube Manometer
    drawUTubeManometer(cx, tubeTopY, tubeHeight, tubeSpan, state.dh);

    // Draw Linked Pressure Tanks
    drawPressureTank(tankAX, tankY, tankW, tankH, state.pA, 'TANK A', '#22d3ee', 'A');
    drawPressureTank(tankBX, tankY, tankW, tankH, state.pB, 'TANK B', '#f59e0b', 'B');

    // Phase 9, 10, 11 & 12: Drifting fog across the substation relay trench
    if (state.phase === 9 || state.phase === 10 || state.phase === 11 || state.phase === 12) {
      ctx.save();
      // Ambient haze layer
      ctx.fillStyle = `rgba(148, 175, 198, ${state.fogDensity * 0.28})`;
      ctx.fillRect(0, 0, w, h);

      // Drifting fog banks
      for (const c of state.fogClouds) {
        const fx = c.x * w;
        const fy = c.y * h;
        const alpha = state.fogDensity * 0.42 * c.weight;
        const grad = ctx.createRadialGradient(fx, fy, c.radius * 0.1, fx, fy, c.radius);
        grad.addColorStop(0, `rgba(165, 192, 214, ${alpha})`);
        grad.addColorStop(0.55, `rgba(120, 148, 172, ${alpha * 0.55})`);
        grad.addColorStop(1, 'rgba(120, 148, 172, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fx, fy, c.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawFinalRelayEnvironment(w, h) {
    const floorY = h * 0.82;
    const leftEdge = Math.min(92, w * 0.08);
    const rightEdge = Math.max(leftEdge + 270, w - 345);
    const step = (rightEdge - leftEdge) / 3;
    const tankW = Math.min(104, step * 0.52);
    const tankH = Math.min(190, h * 0.29);
    const tankY = floorY - tankH - 18;
    const centers = [0, 1, 2, 3].map((index) => leftEdge + step * index);
    const tankXs = centers.map((center) => center - tankW / 2);
    const tubeSpan = Math.min(72, step * 0.35);
    const tubeHeight = Math.min(96, h * 0.16);
    const tubeTopY = tankY - tubeHeight - tubeSpan / 2 - 60;
    const pressures = [state.pA, state.pB, state.pC, state.pD];
    const tankIds = ['A', 'B', 'C', 'D'];
    const tankColors = ['#22d3ee', '#f59e0b', '#a78bfa', '#34d399'];
    const differentials = [
      state.pA - state.pB,
      state.pB - state.pC,
      state.pC - state.pD
    ];

    if (state.phase === 19) {
      ctx.save();
      ctx.fillStyle = `rgba(148, 175, 198, ${state.fogDensity * 0.24})`;
      ctx.fillRect(0, 0, w, h);
      for (const cloud of state.fogClouds) {
        const fx = cloud.x * w;
        const fy = cloud.y * h;
        const alpha = state.fogDensity * 0.4 * cloud.weight;
        const fog = ctx.createRadialGradient(fx, fy, cloud.radius * 0.1, fx, fy, cloud.radius);
        fog.addColorStop(0, `rgba(165, 192, 214, ${alpha})`);
        fog.addColorStop(0.55, `rgba(120, 148, 172, ${alpha * 0.55})`);
        fog.addColorStop(1, 'rgba(120, 148, 172, 0)');
        ctx.fillStyle = fog;
        ctx.beginPath();
        ctx.arc(fx, fy, cloud.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.fillStyle = 'rgba(8, 15, 23, 0.85)';
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(w * 0.23, 18, w * 0.42, 30, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#a5f3fc';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('FINAL SUBSTATION  //  SERIES PRESSURE RELAY', w * 0.44, 38);

    // Four tanks share one live manifold, with each adjacent pair measured independently.
    const manifoldY = floorY - 28;
    drawSingleConduit(centers[0], manifoldY, centers[3], manifoldY, 12, '#a78bfa', 'rgba(167, 139, 250, 0.45)', 0);
    for (let index = 0; index < 3; index++) {
      const leftLegX = (centers[index] + centers[index + 1]) / 2 - tubeSpan / 2;
      const rightLegX = (centers[index] + centers[index + 1]) / 2 + tubeSpan / 2;
      drawPipeConnection(tankXs[index] + tankW, tankY + 34, leftLegX, tubeTopY, leftLegX, tankColors[index]);
      drawPipeConnection(rightLegX, tubeTopY, tankXs[index + 1], tankY + 34, rightLegX, tankColors[index + 1]);

      const flow = state.relayFlows[index];
      const arrow = Math.abs(flow) < 0.35 ? '↔' : flow > 0 ? '➜' : '⬅';
      ctx.fillStyle = Math.abs(flow) < 0.35 ? '#94a3b8' : flow > 0 ? '#22d3ee' : '#f59e0b';
      ctx.font = 'bold 13px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(arrow, (centers[index] + centers[index + 1]) / 2, manifoldY + 5);

      const label = `LOOP ${tankIds[index]}-${tankIds[index + 1]}  ΔP ${differentials[index] >= 0 ? '+' : ''}${differentials[index].toFixed(0)}`;
      drawUTubeManometer(
        (centers[index] + centers[index + 1]) / 2,
        tubeTopY,
        tubeHeight,
        tubeSpan,
        differentials[index] * FLUID_FACTOR,
        label
      );
    }

    for (let index = 0; index < 4; index++) {
      drawPressureTank(
        tankXs[index],
        tankY,
        tankW,
        tankH,
        pressures[index],
        `TANK ${tankIds[index]}`,
        tankColors[index],
        tankIds[index]
      );
    }

    if (state.phase === 18 || state.phase === 19) {
      const isSurge = state.phase === 19 && state.finalMissionSurgePhase === 'surge';
      const isWarning = state.phase === 19 && state.finalMissionSurgePhase === 'warning';
      const flash = isSurge ? 1 : isWarning ? 0.4 + 0.6 * Math.abs(Math.sin(state.time * 12)) : 0.45 + 0.55 * Math.abs(Math.sin(state.time * 16));
      for (let index = 0; index < 3; index++) {
        const x = (centers[index] + centers[index + 1]) / 2;
        ctx.save();
        ctx.globalAlpha = flash;
        ctx.fillStyle = isSurge || state.phase === 18 ? '#ef4444' : isWarning ? '#f59e0b' : '#22d3ee';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(x, manifoldY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (state.phase === 18 && state.stabilizationStatus === 'active' && Math.sin(state.time * 17) > 0.96) {
        drawElectricArc(centers[0], manifoldY - 5, centers[3], manifoldY + 5, '#fca5a5', 18);
      }
      if (isSurge) {
        const lockedIndex = FINAL_MISSION_TANKS.indexOf(state.finalMissionLockedTank);
        drawElectricArc(centers[lockedIndex], tankY - 8, centers[lockedIndex], manifoldY + 4, '#fca5a5', 16);
      }
    }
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
