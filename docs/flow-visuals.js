// Native procedural interactive flow visuals for clifan.com (zero AI raster images).
// Renders:
// 1. Hero Quick Thoughts <-> Selected Builds interactive signal graph (SVG edges + rAF pulses + pointer/scroll reactivity)
// 2. 4 Cover Pillar procedural telemetry visuals (Local, ML, Agents, Eval)
// 3. 13 bespoke Selected Build card procedural telemetry visuals
// 4. Interactive Workbench Stage procedural telemetry scope (per-build real-data visualizations)

const NS = 'http://www.w3.org/2000/svg';

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefersReducedMotion = () => reducedMotionQuery.matches;

function svgEl(tag, attrs = {}, text = null) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  if (text !== null) el.textContent = text;
  return el;
}

// =============================================================================
// 1. HERO SIGNAL GRAPH: Quick Thoughts (Lifan) <-> Selected Builds
// =============================================================================

export const THOUGHT_BUILD_GRAPH = {
  thoughts: [
    {
      id: 'fmu-routing',
      title: 'Routing skill beats raw MCP',
      meta: 'Nov 2026 · X / Reddit',
      href: 'journal/#fmu-browser-routing',
      builds: ['fmu', 'autofill'],
      quote: 'Native CLIs run first, headless QA runs at 49 ms p50, and logged-in Chrome + macOS apps run in the background at 0.0 px cursor drift.',
      receipt: '8,513 live calls · 576 avg tokens · 67% compact diff hit rate'
    },
    {
      id: 'codex-worker',
      title: 'Codex as bounded worker',
      meta: 'Nov 2026 · X / RedNote',
      href: 'journal/#codex-execution-worker',
      builds: ['quotaswitch', 'fmu'],
      quote: 'Let Gemini 4 orchestrate design and review while delegating bounded CLI and test runs to Codex with git-enforced --allow locks.',
      receipt: '30s seat rotation · <30 ms failover · git --allow guard'
    },
    {
      id: 'echo-ads',
      title: 'Echo Show without Amazon ads',
      meta: 'Nov 2026 · X / Reddit',
      href: 'journal/#echoframe-juno-ads',
      builds: ['echoframe'],
      quote: 'Unpacked Vega OS 1.3 and sinkholed the 4 Juno ad-beacon domains so kitchen frames cycle 1600×960 family diptychs 24/7 with my Mac closed.',
      receipt: '0 sponsored ads · 16:10 focal-safe diptychs · Mac off 24/7'
    },
    {
      id: 'close-snow',
      title: 'open = close (±1σ snow)',
      meta: 'Nov 2026 · X / RedNote',
      href: 'journal/#open-equals-close-snow',
      builds: ['closesnow'],
      quote: 'Built a 100% free 6-model mountain snow forecaster with calibrated ±1σ uncertainty whiskers verified on 221 held-out USDA SNOTEL storms.',
      receipt: '2.37" storm MAE (vs 4.01" OpenSnow) · 72.4% ±1σ coverage'
    },
    {
      id: 'cloud-vaults',
      title: 'No logins in cloud bot vaults',
      meta: 'Nov 2026 · Reddit / X',
      href: 'journal/#cloud-bot-vaults',
      builds: ['autofill'],
      quote: 'Keep primary credentials in a local AES-GCM vault and release one-time origin-bound fields only after explicit human approval.',
      receipt: 'AES-GCM local Keychain · 0 secrets in LLM context'
    },
    {
      id: 'nicu-mychart',
      title: 'Local MyChart in the NICU',
      meta: 'Aug 2026 · Reddit / RedNote',
      href: 'journal/#nicu-mychart-note',
      builds: ['foliofen'],
      quote: 'Built a patient-scoped local Chrome exporter while caring for a NICU baby so daily notes and labs stay in POSIX 0600 Markdown.',
      receipt: 'POSIX 0600 local store · --require-active-patient guard'
    }
  ],
  builds: [
    { id: 'fmu', name: 'Faster Mac Use', stat: '114× fewer tok', href: 'faster-mac-use/' },
    { id: 'quotaswitch', name: 'QuotaSwitch', stat: '<30 ms failover', href: 'quotaswitch/' },
    { id: 'echoframe', name: 'EchoFrame', stat: '0 ads · 16:10', href: 'echoframe/' },
    { id: 'closesnow', name: 'CloseSnow', stat: '2.37" MAE', href: 'close-snow/' },
    { id: 'autofill', name: 'Agent Autofill', stat: 'AES-GCM vault', href: 'agent-autofill/' },
    { id: 'foliofen', name: 'Foliofen CLI', stat: 'POSIX 0600', href: 'foliofen-cli/' }
  ]
};

export function mountHeroSignalGraph(container, { onOpenBuild } = {}) {
  if (!container) return null;

  const thoughtById = new Map(THOUGHT_BUILD_GRAPH.thoughts.map(t => [t.id, t]));
  const buildById = new Map(THOUGHT_BUILD_GRAPH.builds.map(b => [b.id, b]));
  const edges = [];
  for (const t of THOUGHT_BUILD_GRAPH.thoughts) {
    for (const bId of t.builds) {
      edges.push({ id: `${t.id}__${bId}`, thoughtId: t.id, buildId: bId });
    }
  }

  let selectedType = 'thought';
  let selectedId = 'fmu-routing';
  let pointerX = 0.5;
  let pointerY = 0.5;
  let pointerInside = false;
  let scrollBoost = 0;
  let lastScrollY = window.scrollY || 0;
  let animPaused = false;
  let rafId = 0;
  let burstEnergy = 0;

  const stage = container.querySelector('[data-graph-stage]');
  const svg = container.querySelector('[data-graph-svg]');
  const thoughtBtns = [...container.querySelectorAll('[data-graph-thought]')];
  const buildBtns = [...container.querySelectorAll('[data-graph-build]')];
  const readoutTitle = container.querySelector('[data-readout-title]');
  const readoutQuote = container.querySelector('[data-readout-quote]');
  const readoutReceipt = container.querySelector('[data-readout-receipt]');
  const readoutThoughtLink = container.querySelector('[data-readout-thought-link]');
  const readoutBuildLink = container.querySelector('[data-readout-build-link]');
  const readoutWorkbenchBtn = container.querySelector('[data-readout-workbench-btn]');
  const motionBtn = container.querySelector('[data-graph-motion-toggle]');

  if (!stage || !svg) return null;

  const edgeEls = new Map();
  const pulseEls = new Map();
  const pulseOffsets = new Map();

  function activeEdgeSet() {
    const set = new Set();
    for (const edge of edges) {
      if (selectedType === 'thought' && edge.thoughtId === selectedId) set.add(edge.id);
      if (selectedType === 'build' && edge.buildId === selectedId) set.add(edge.id);
    }
    return set;
  }

  function updateReadout() {
    const activeEdges = activeEdgeSet();
    const activeThoughts = new Set();
    const activeBuilds = new Set();

    for (const edge of edges) {
      if (activeEdges.has(edge.id)) {
        activeThoughts.add(edge.thoughtId);
        activeBuilds.add(edge.buildId);
      }
    }

    for (const btn of thoughtBtns) {
      const id = btn.dataset.graphThought;
      const isPrimary = selectedType === 'thought' && selectedId === id;
      const isLinked = activeThoughts.has(id);
      btn.setAttribute('aria-pressed', String(isPrimary));
      btn.classList.toggle('is-active', isPrimary);
      btn.classList.toggle('is-linked', isLinked && !isPrimary);
      btn.classList.toggle('is-dimmed', !isLinked);
    }

    for (const btn of buildBtns) {
      const id = btn.dataset.graphBuild;
      const isPrimary = selectedType === 'build' && selectedId === id;
      const isLinked = activeBuilds.has(id);
      btn.setAttribute('aria-pressed', String(isPrimary));
      btn.classList.toggle('is-active', isPrimary);
      btn.classList.toggle('is-linked', isLinked && !isPrimary);
      btn.classList.toggle('is-dimmed', !isLinked);
    }

    for (const edge of edges) {
      const path = edgeEls.get(edge.id);
      const pulse = pulseEls.get(edge.id);
      const isOn = activeEdges.has(edge.id);
      if (path) {
        path.classList.toggle('is-active', isOn);
        path.classList.toggle('is-dimmed', !isOn);
      }
      if (pulse) {
        pulse.classList.toggle('is-active', isOn);
      }
    }

    let primaryThought = null;
    let primaryBuild = null;
    if (selectedType === 'thought') {
      primaryThought = thoughtById.get(selectedId);
      primaryBuild = buildById.get(primaryThought?.builds[0]);
    } else {
      primaryBuild = buildById.get(selectedId);
      primaryThought = THOUGHT_BUILD_GRAPH.thoughts.find(t => t.builds.includes(selectedId)) || THOUGHT_BUILD_GRAPH.thoughts[0];
    }

    if (primaryThought && primaryBuild) {
      if (readoutTitle) {
        readoutTitle.textContent = `${primaryThought.title}  →  ${primaryBuild.name}`;
      }
      if (readoutQuote) readoutQuote.textContent = primaryThought.quote;
      if (readoutReceipt) readoutReceipt.textContent = primaryThought.receipt;
      if (readoutThoughtLink) {
        readoutThoughtLink.href = primaryThought.href;
        readoutThoughtLink.textContent = 'Read note →';
      }
      if (readoutBuildLink) {
        readoutBuildLink.href = primaryBuild.href;
        readoutBuildLink.textContent = `Open ${primaryBuild.name} →`;
      }
      if (readoutWorkbenchBtn) {
        readoutWorkbenchBtn.dataset.targetBuild = primaryBuild.id;
      }
    }
  }

  function layoutEdges() {
    const stageRect = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(stageRect.width));
    const h = Math.max(1, Math.round(stageRect.height));
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('width', String(w));
    svg.setAttribute('height', String(h));

    const tAnchors = new Map();
    for (const btn of thoughtBtns) {
      const r = btn.getBoundingClientRect();
      tAnchors.set(btn.dataset.graphThought, {
        x: r.right - stageRect.left,
        y: r.top - stageRect.top + r.height / 2
      });
    }
    const bAnchors = new Map();
    for (const btn of buildBtns) {
      const r = btn.getBoundingClientRect();
      bAnchors.set(btn.dataset.graphBuild, {
        x: r.left - stageRect.left,
        y: r.top - stageRect.top + r.height / 2
      });
    }

    svg.replaceChildren();
    edgeEls.clear();
    pulseEls.clear();

    const spineG = svgEl('g', { class: 'sg-edge-group' });
    const pulseG = svgEl('g', { class: 'sg-pulse-group' });

    edges.forEach((edge, idx) => {
      const a = tAnchors.get(edge.thoughtId);
      const b = bAnchors.get(edge.buildId);
      if (!a || !b) return;
      const dx = Math.max(24, (b.x - a.x) * 0.46);
      const d = `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${(a.x + dx).toFixed(1)} ${a.y.toFixed(1)}, ${(b.x - dx).toFixed(1)} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;

      const path = svgEl('path', {
        d,
        class: 'sg-edge',
        'data-edge-id': edge.id
      });
      spineG.appendChild(path);
      edgeEls.set(edge.id, path);

      // Anchor dots at endpoints
      spineG.appendChild(svgEl('circle', { cx: a.x.toFixed(1), cy: a.y.toFixed(1), r: '2.5', class: 'sg-pin' }));
      spineG.appendChild(svgEl('circle', { cx: b.x.toFixed(1), cy: b.y.toFixed(1), r: '2.5', class: 'sg-pin' }));

      // Traveling signal bead + faint trailing echo
      const beadGroup = svgEl('g', { class: 'sg-bead' });
      const halo = svgEl('circle', { r: '5.5', class: 'sg-bead-halo' });
      const core = svgEl('circle', { r: '2.8', class: 'sg-bead-core' });
      beadGroup.append(halo, core);
      pulseG.appendChild(beadGroup);
      pulseEls.set(edge.id, beadGroup);

      if (!pulseOffsets.has(edge.id)) {
        pulseOffsets.set(edge.id, (idx * 0.19) % 1);
      }
    });

    svg.append(spineG, pulseG);
    updateReadout();
    positionPulses(0);
  }

  function positionPulses(dt) {
    const activeEdges = activeEdgeSet();
    const isReduced = prefersReducedMotion() || animPaused;
    const speedBase = isReduced ? 0 : 0.24 + scrollBoost * 0.45 + burstEnergy * 0.55;

    for (const edge of edges) {
      const path = edgeEls.get(edge.id);
      const bead = pulseEls.get(edge.id);
      if (!path || !bead) continue;
      const len = path.getTotalLength();
      if (!len || !Number.isFinite(len)) continue;

      const isOn = activeEdges.has(edge.id);
      let t = pulseOffsets.get(edge.id) || 0;
      if (isReduced) {
        t = 0.55;
      } else {
        const edgeSpeed = isOn ? speedBase * 1.45 : speedBase * 0.55;
        t = (t + dt * edgeSpeed) % 1;
        pulseOffsets.set(edge.id, t);
      }

      const pt = path.getPointAtLength(t * len);
      bead.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      bead.style.opacity = isReduced ? (isOn ? '0.9' : '0') : (isOn ? '1' : '0.32');
    }

    // Subtle pointer tilt on SVG layer only when pointer is inside and motion is enabled
    if (pointerInside && !isReduced) {
      const tx = (pointerX - 0.5) * 3;
      const ty = (pointerY - 0.5) * 2;
      svg.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    } else {
      svg.style.transform = '';
    }
  }

  let lastTs = 0;
  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    scrollBoost *= Math.pow(0.08, dt);
    burstEnergy *= Math.pow(0.05, dt);
    positionPulses(dt);
    if (!prefersReducedMotion() && !animPaused) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  function startLoop() {
    if (rafId || prefersReducedMotion() || animPaused) {
      positionPulses(0);
      return;
    }
    lastTs = 0;
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    positionPulses(0);
  }

  function selectNode(type, id) {
    selectedType = type;
    selectedId = id;
    burstEnergy = 1;
    for (const edge of edges) {
      if ((type === 'thought' && edge.thoughtId === id) || (type === 'build' && edge.buildId === id)) {
        pulseOffsets.set(edge.id, 0.04);
      }
    }
    updateReadout();
    positionPulses(0);
  }

  for (const btn of thoughtBtns) {
    const id = btn.dataset.graphThought;
    btn.addEventListener('click', () => selectNode('thought', id));
    btn.addEventListener('pointerenter', () => selectNode('thought', id));
    btn.addEventListener('focus', () => selectNode('thought', id));
  }

  for (const btn of buildBtns) {
    const id = btn.dataset.graphBuild;
    btn.addEventListener('click', () => selectNode('build', id));
    btn.addEventListener('pointerenter', () => selectNode('build', id));
    btn.addEventListener('focus', () => selectNode('build', id));
  }

  if (readoutWorkbenchBtn && onOpenBuild) {
    readoutWorkbenchBtn.addEventListener('click', () => {
      const targetBuild = readoutWorkbenchBtn.dataset.targetBuild || 'fmu';
      onOpenBuild(targetBuild);
    });
  }

  if (motionBtn) {
    const syncMotionLabel = () => {
      const paused = animPaused || prefersReducedMotion();
      motionBtn.setAttribute('aria-pressed', String(paused));
      motionBtn.textContent = paused ? 'Resume pulses' : 'Pause pulses';
    };
    motionBtn.addEventListener('click', () => {
      animPaused = !animPaused;
      syncMotionLabel();
      if (animPaused) stopLoop();
      else startLoop();
    });
    syncMotionLabel();
  }

  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    pointerX = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    pointerY = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(1, r.height)));
    pointerInside = true;
  }, { passive: true });

  stage.addEventListener('pointerleave', () => {
    pointerInside = false;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const y = window.scrollY || 0;
    const delta = Math.abs(y - lastScrollY);
    lastScrollY = y;
    scrollBoost = Math.min(1.4, scrollBoost + delta / 180);
  }, { passive: true });

  reducedMotionQuery.addEventListener('change', () => {
    if (prefersReducedMotion()) stopLoop();
    else startLoop();
  });

  const ro = new ResizeObserver(() => layoutEdges());
  ro.observe(stage);

  // Initial layout once fonts/styles settle
  layoutEdges();
  requestAnimationFrame(layoutEdges);
  startLoop();

  return { selectNode, layoutEdges };
}

// =============================================================================
// 2. COVER PILLAR PROCEDURAL TELEMETRY DIAGRAMS (4 cards, 5:2 aspect ratio)
// =============================================================================

const PILLAR_SVGS = {
  local: `
    <svg class="proc-svg" viewBox="0 0 300 120" role="presentation" aria-hidden="true">
      <rect width="300" height="120" class="pv-bg"/>
      <text x="14" y="20" class="pv-label-muted">127.0.0.1 LOOPBACK</text>
      <text x="286" y="20" text-anchor="end" class="pv-label-em">0 CLOUD BYTES</text>
      <line x1="14" y1="28" x2="286" y2="28" class="pv-rule"/>
      <!-- 6 local tools routing into local store -->
      <g class="pv-node-box">
        <rect x="14" y="38" width="66" height="18" rx="3"/><text x="47" y="50" text-anchor="middle" class="pv-mono">Swift AX</text>
        <rect x="14" y="62" width="66" height="18" rx="3"/><text x="47" y="74" text-anchor="middle" class="pv-mono">MV3 Tab</text>
        <rect x="14" y="86" width="66" height="18" rx="3"/><text x="47" y="98" text-anchor="middle" class="pv-mono">Juno DNS</text>
      </g>
      <path d="M80 47 C106 47, 104 71, 128 71" class="pv-wire pv-wire-flow"/>
      <path d="M80 71 L128 71" class="pv-wire pv-wire-flow"/>
      <path d="M80 95 C106 95, 104 71, 128 71" class="pv-wire pv-wire-flow"/>
      <rect x="128" y="47" width="84" height="48" rx="5" class="pv-box-em"/>
      <text x="170" y="67" text-anchor="middle" class="pv-mono-em">LOCAL STORE</text>
      <text x="170" y="81" text-anchor="middle" class="pv-mono-sub">AES-GCM · 0600</text>
      <!-- Blocked cloud boundary -->
      <line x1="230" y1="36" x2="230" y2="108" class="pv-boundary"/>
      <line x1="212" y1="71" x2="227" y2="71" class="pv-wire-blocked"/>
      <text x="259" y="68" text-anchor="middle" class="pv-label-warn">CLOUD</text>
      <text x="259" y="82" text-anchor="middle" class="pv-mono-sub">BLOCKED</text>
    </svg>`,
  ml: `
    <svg class="proc-svg" viewBox="0 0 300 120" role="presentation" aria-hidden="true">
      <rect width="300" height="120" class="pv-bg"/>
      <text x="14" y="20" class="pv-label-muted">6-MODEL NWP + ±1σ</text>
      <text x="286" y="20" text-anchor="end" class="pv-label-accent">95 BRIEFS</text>
      <line x1="14" y1="28" x2="286" y2="28" class="pv-rule"/>
      <!-- ±1 sigma corridor -->
      <path d="M18 92 C66 86, 110 42, 162 46 C206 50, 240 60, 282 40 L282 72 C240 84, 206 78, 162 74 C110 70, 66 102, 18 104 Z" class="pv-band-em"/>
      <!-- Ensemble member curves -->
      <path d="M18 98 C66 94, 110 54, 162 56 C206 58, 240 70, 282 49" class="pv-wire-muted"/>
      <path d="M18 96 C66 88, 110 48, 162 64 C206 72, 240 66, 282 62" class="pv-wire-muted"/>
      <!-- Consensus forecast flow -->
      <path d="M18 97 C66 91, 110 52, 162 59 C206 64, 240 68, 282 55" class="pv-wire-em pv-wire-flow"/>
      <!-- SNOTEL ground-truth observations -->
      <circle cx="72" cy="86" r="3" class="pv-dot-accent"/>
      <circle cx="136" cy="56" r="3" class="pv-dot-accent"/>
      <circle cx="204" cy="63" r="3" class="pv-dot-accent"/>
      <circle cx="264" cy="57" r="3" class="pv-dot-accent"/>
      <text x="18" y="112" class="pv-mono-sub">HRRR · NBM · IFS · AIFS</text>
      <text x="282" y="112" text-anchor="end" class="pv-mono-em">72.4% ±1σ</text>
    </svg>`,
  agents: `
    <svg class="proc-svg" viewBox="0 0 300 120" role="presentation" aria-hidden="true">
      <rect width="300" height="120" class="pv-bg"/>
      <text x="14" y="20" class="pv-label-muted">3-CURSOR SWARM BUS</text>
      <text x="286" y="20" text-anchor="end" class="pv-label-em">0.0 PX DRIFT</text>
      <line x1="14" y1="28" x2="286" y2="28" class="pv-rule"/>
      <rect x="14" y="48" width="58" height="46" rx="5" class="pv-box-accent"/>
      <text x="43" y="68" text-anchor="middle" class="pv-mono-accent">REPL</text>
      <text x="43" y="81" text-anchor="middle" class="pv-mono-sub">MCP</text>
      <!-- 3 parallel lanes -->
      <path d="M72 62 C92 62, 92 46, 114 46" class="pv-wire-accent pv-wire-flow"/>
      <path d="M72 71 L114 71" class="pv-wire-accent pv-wire-flow"/>
      <path d="M72 80 C92 80, 92 96, 114 96" class="pv-wire-em pv-wire-flow"/>
      <g class="pv-node-box">
        <rect x="114" y="37" width="84" height="18" rx="3"/><text x="156" y="49" text-anchor="middle" class="pv-mono">Chrome Tab #1</text>
        <rect x="114" y="62" width="84" height="18" rx="3"/><text x="156" y="74" text-anchor="middle" class="pv-mono">Chrome Tab #2</text>
        <rect x="114" y="87" width="84" height="18" rx="3"/><text x="156" y="99" text-anchor="middle" class="pv-mono">macOS AX</text>
      </g>
      <path d="M198 46 C214 46, 214 71, 228 71" class="pv-wire-em pv-wire-flow"/>
      <path d="M198 71 L228 71" class="pv-wire-em pv-wire-flow"/>
      <path d="M198 96 C214 96, 214 71, 228 71" class="pv-wire-em pv-wire-flow"/>
      <rect x="228" y="48" width="58" height="46" rx="5" class="pv-box-em"/>
      <text x="257" y="68" text-anchor="middle" class="pv-mono-em">268 TOK</text>
      <text x="257" y="81" text-anchor="middle" class="pv-mono-sub">DELTA</text>
    </svg>`,
  eval: `
    <svg class="proc-svg" viewBox="0 0 300 120" role="presentation" aria-hidden="true">
      <rect width="300" height="120" class="pv-bg"/>
      <text x="14" y="20" class="pv-label-muted">VERIFIED RECEIPTS</text>
      <text x="286" y="20" text-anchor="end" class="pv-label-em">114× FEWER TOK</text>
      <line x1="14" y1="28" x2="286" y2="28" class="pv-rule"/>
      <!-- Log-proportional benchmark bars -->
      <text x="14" y="49" class="pv-mono-em">fmu</text>
      <rect x="86" y="40" width="142" height="11" rx="2" class="pv-track"/>
      <rect x="86" y="40" width="16" height="11" rx="2" class="pv-bar-em"/>
      <text x="286" y="49" text-anchor="end" class="pv-mono-em">750 tok</text>

      <text x="14" y="71" class="pv-mono">Playwright</text>
      <rect x="86" y="62" width="142" height="11" rx="2" class="pv-track"/>
      <rect x="86" y="62" width="142" height="11" rx="2" class="pv-bar-muted"/>
      <text x="286" y="71" text-anchor="end" class="pv-mono-sub">85,600</text>

      <line x1="14" y1="84" x2="286" y2="84" class="pv-rule"/>
      <text x="14" y="102" class="pv-mono">CloseSnow</text>
      <rect x="86" y="93" width="142" height="11" rx="2" class="pv-track"/>
      <rect x="86" y="93" width="84" height="11" rx="2" class="pv-bar-accent"/>
      <text x="286" y="102" text-anchor="end" class="pv-mono-accent">2.37&quot; MAE</text>
    </svg>`
};

export function mountPillarVisuals() {
  for (const el of document.querySelectorAll('[data-pillar-visual]')) {
    const key = el.dataset.pillarVisual;
    if (PILLAR_SVGS[key]) el.innerHTML = PILLAR_SVGS[key];
  }
}

// =============================================================================
// 3. 13 BESPOKE SELECTED BUILD CARD PROCEDURAL VISUALS (5:2 aspect ratio)
// =============================================================================

const BUILD_CARD_SVGS = {
  fmu: `
    <svg class="proc-svg" viewBox="0 0 380 152" role="presentation" aria-hidden="true">
      <rect width="380" height="152" class="pv-bg-dark"/>
      <text x="16" y="22" class="pv-dk-muted">MULTI-CURSOR EXECUTION BUS</text>
      <text x="364" y="22" text-anchor="end" class="pv-dk-em">90.5 MS MV3 P50</text>
      <line x1="16" y1="30" x2="364" y2="30" class="pv-dk-rule"/>
      <rect x="16" y="54" width="74" height="58" rx="5" class="pv-dk-box-em"/>
      <text x="53" y="78" text-anchor="middle" class="pv-dk-em">FMU CLI</text>
      <text x="53" y="94" text-anchor="middle" class="pv-dk-sub">171+ sites</text>
      <path d="M90 70 C116 70, 118 52, 146 52" class="pv-dk-wire-em pv-wire-flow"/>
      <path d="M90 83 L146 83" class="pv-dk-wire-accent pv-wire-flow"/>
      <path d="M90 96 C116 96, 118 114, 146 114" class="pv-dk-wire-em pv-wire-flow"/>
      <rect x="146" y="40" width="114" height="24" rx="4" class="pv-dk-box"/>
      <text x="203" y="55" text-anchor="middle" class="pv-dk-txt">fmu site · 0 tabs</text>
      <rect x="146" y="71" width="114" height="24" rx="4" class="pv-dk-box"/>
      <text x="203" y="86" text-anchor="middle" class="pv-dk-txt">MV3 Tab Swarm</text>
      <rect x="146" y="102" width="114" height="24" rx="4" class="pv-dk-box"/>
      <text x="203" y="117" text-anchor="middle" class="pv-dk-txt">Swift AX Native</text>
      <path d="M260 52 C280 52, 280 83, 296 83" class="pv-dk-wire-em pv-wire-flow"/>
      <path d="M260 83 L296 83" class="pv-dk-wire-accent pv-wire-flow"/>
      <path d="M260 114 C280 114, 280 83, 296 83" class="pv-dk-wire-em pv-wire-flow"/>
      <rect x="296" y="54" width="68" height="58" rx="5" class="pv-dk-box-accent"/>
      <text x="330" y="78" text-anchor="middle" class="pv-dk-accent">0.0 PX</text>
      <text x="330" y="94" text-anchor="middle" class="pv-dk-sub">326 ms</text>
    </svg>`,
  poe2brain: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">DEWATERED SLEEPER MATRIX</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-accent">353 BUILDS</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <!-- Axes -->
      <line x1="38" y1="116" x2="338" y2="116" class="pv-axis"/>
      <line x1="38" y1="40" x2="38" y2="116" class="pv-axis"/>
      <!-- Pareto frontier -->
      <path d="M56 102 C110 86, 178 66, 298 48" class="pv-wire-em pv-wire-flow"/>
      <!-- Corpus dots -->
      <circle cx="72" cy="100" r="3" class="pv-dot-muted"/>
      <circle cx="96" cy="92" r="3" class="pv-dot-muted"/>
      <circle cx="128" cy="84" r="3.5" class="pv-dot-accent"/>
      <circle cx="152" cy="94" r="3" class="pv-dot-muted"/>
      <circle cx="188" cy="70" r="4" class="pv-dot-em"/>
      <circle cx="222" cy="78" r="3" class="pv-dot-muted"/>
      <circle cx="256" cy="58" r="4" class="pv-dot-accent"/>
      <circle cx="298" cy="48" r="4.5" class="pv-dot-em"/>
      <text x="298" y="41" text-anchor="end" class="pv-mono-em">15.15M DPS</text>
      <text x="38" y="132" class="pv-mono-sub">Budget (<=50c regex)</text>
      <text x="344" y="132" text-anchor="end" class="pv-mono-accent">45 MCP · LuaJIT PoB2</text>
    </svg>`,
  autofill: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">ZERO-SECRET ORIGIN BROKER</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-em">0 LLM SECRETS</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <rect x="16" y="58" width="76" height="42" rx="5" class="pv-box-em"/>
      <text x="54" y="76" text-anchor="middle" class="pv-mono-em">VAULT</text>
      <text x="54" y="90" text-anchor="middle" class="pv-mono-sub">AES-GCM</text>
      <line x1="92" y1="79" x2="128" y2="79" class="pv-wire-em pv-wire-flow"/>
      <rect x="128" y="58" width="90" height="42" rx="5" class="pv-box-accent"/>
      <text x="173" y="76" text-anchor="middle" class="pv-mono-accent">APPROVAL</text>
      <text x="173" y="90" text-anchor="middle" class="pv-mono-sub">1-time handle</text>
      <!-- Blocked LLM branch -->
      <line x1="173" y1="58" x2="173" y2="46" class="pv-wire-blocked"/>
      <text x="173" y="42" text-anchor="middle" class="pv-label-warn">✗ MODEL CONTEXT</text>
      <line x1="218" y1="79" x2="254" y2="79" class="pv-wire-em pv-wire-flow"/>
      <rect x="254" y="58" width="90" height="42" rx="5" class="pv-box-em"/>
      <text x="299" y="76" text-anchor="middle" class="pv-mono-em">ORIGIN DOM</text>
      <text x="299" y="90" text-anchor="middle" class="pv-mono-sub">Scoped fill</text>
      <text x="16" y="128" class="pv-mono-sub">macOS Keychain · Peer UID socket check</text>
      <text x="344" y="128" text-anchor="end" class="pv-mono-em">0:33 tour</text>
    </svg>`,
  quotaswitch: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">MULTI-SEAT FAILOVER GATEWAY</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-em">&lt;30 MS SWITCH</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <!-- 4 seats on left -->
      <rect x="16" y="40" width="90" height="17" rx="3" class="pv-box-warn"/>
      <text x="61" y="52" text-anchor="middle" class="pv-label-warn">Seat 1 · 429</text>
      <rect x="16" y="63" width="90" height="17" rx="3" class="pv-box-em"/>
      <text x="61" y="75" text-anchor="middle" class="pv-mono-em">Seat 2 · 94%</text>
      <rect x="16" y="86" width="90" height="17" rx="3" class="pv-node-single"/>
      <text x="61" y="98" text-anchor="middle" class="pv-mono">Seat 3 · 100%</text>
      <path d="M106 49 C132 49, 134 71, 156 71" class="pv-wire-blocked"/>
      <path d="M106 71 L156 71" class="pv-wire-em pv-wire-flow"/>
      <path d="M106 94 C132 94, 134 71, 156 71" class="pv-wire-accent pv-wire-flow"/>
      <rect x="156" y="46" width="92" height="50" rx="5" class="pv-box-accent"/>
      <text x="202" y="68" text-anchor="middle" class="pv-mono-accent">:18455/v1</text>
      <text x="202" y="83" text-anchor="middle" class="pv-mono-sub">Expiry-first</text>
      <line x1="248" y1="71" x2="276" y2="71" class="pv-wire-em pv-wire-flow"/>
      <rect x="276" y="46" width="68" height="50" rx="5" class="pv-box-em"/>
      <text x="310" y="68" text-anchor="middle" class="pv-mono-em">0 DROPS</text>
      <text x="310" y="83" text-anchor="middle" class="pv-mono-sub">30s loop</text>
      <text x="16" y="128" class="pv-mono-sub">Antigravity + Codex auto-rotate &amp; resume</text>
    </svg>`,
  closesnow: `
    <svg class="proc-svg" viewBox="0 0 380 152" role="presentation" aria-hidden="true">
      <rect width="380" height="152" class="pv-bg-dark"/>
      <text x="16" y="22" class="pv-dk-muted">6-MODEL SNOW ENSEMBLE · OLALLIE SNOTEL</text>
      <text x="364" y="22" text-anchor="end" class="pv-dk-em">72.4% ±1σ</text>
      <line x1="16" y1="30" x2="364" y2="30" class="pv-dk-rule"/>
      <!-- ±1 sigma envelope -->
      <path d="M24 114 L98 92 L176 106 L256 44 L348 80 L348 106 L256 76 L176 124 L98 114 L24 128 Z" class="pv-dk-band"/>
      <!-- Forecast line -->
      <polyline points="24,120 98,102 176,115 256,60 348,93" fill="none" class="pv-dk-wire-accent pv-wire-flow"/>
      <!-- Observed SNOTEL bars/markers -->
      <circle cx="24" cy="121" r="4" class="pv-dk-dot-em"/>
      <circle cx="98" cy="96" r="4" class="pv-dk-dot-em"/>
      <circle cx="176" cy="121" r="4" class="pv-dk-dot-em"/>
      <circle cx="256" cy="52" r="5" class="pv-dk-dot-em"/>
      <circle cx="348" cy="100" r="4" class="pv-dk-dot-em"/>
      <text x="256" y="42" text-anchor="middle" class="pv-dk-em">Dec 18 · 14&quot; obs</text>
      <text x="24" y="141" class="pv-dk-sub">Dec 15</text>
      <text x="176" y="141" text-anchor="middle" class="pv-dk-sub">3D Cobb/Alcott SLR</text>
      <text x="364" y="141" text-anchor="end" class="pv-dk-sub">120 Ikon &amp; Epic</text>
    </svg>`,
  clearcut: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">5-WORLD SPECIALIST ROUTER</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-accent">100 SHOPS</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <rect x="16" y="48" width="76" height="54" rx="5" class="pv-node-single"/>
      <text x="54" y="71" text-anchor="middle" class="pv-mono">100 FEEDS</text>
      <text x="54" y="86" text-anchor="middle" class="pv-mono-sub">Daily snap</text>
      <line x1="92" y1="75" x2="126" y2="75" class="pv-wire-accent pv-wire-flow"/>
      <rect x="126" y="48" width="90" height="54" rx="5" class="pv-box-accent"/>
      <text x="171" y="71" text-anchor="middle" class="pv-mono-accent">JUNK GATE</text>
      <text x="171" y="86" text-anchor="middle" class="pv-mono-sub">1,412 tests</text>
      <path d="M216 75 C236 75, 236 44, 256 44" class="pv-wire-em pv-wire-flow"/>
      <path d="M216 75 C236 75, 236 64, 256 64" class="pv-wire-em pv-wire-flow"/>
      <path d="M216 75 C236 75, 236 86, 256 86" class="pv-wire-em pv-wire-flow"/>
      <path d="M216 75 C236 75, 236 106, 256 106" class="pv-wire-em pv-wire-flow"/>
      <text x="262" y="47" class="pv-mono-em">Snow · Ski</text>
      <text x="262" y="67" class="pv-mono">Cycling · Tools</text>
      <text x="262" y="89" class="pv-mono">Highline Camp</text>
      <text x="262" y="109" class="pv-mono">Tideline Water</text>
      <text x="16" y="130" class="pv-mono-sub">Variant-bound size &amp; My Locker filtering</text>
    </svg>`,
  freshpowder: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">CROSS-BORDER PRICE NORMALIZER</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-em">USD / CAD</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <!-- Retail bar comparison -->
      <text x="16" y="53" class="pv-mono">MSRP</text>
      <rect x="92" y="43" width="206" height="12" rx="2" class="pv-track"/>
      <rect x="92" y="43" width="206" height="12" rx="2" class="pv-bar-muted"/>
      <text x="344" y="53" text-anchor="end" class="pv-mono-sub">$699</text>

      <text x="16" y="77" class="pv-mono">Corbetts CA</text>
      <rect x="92" y="67" width="206" height="12" rx="2" class="pv-track"/>
      <rect x="92" y="67" width="148" height="12" rx="2" class="pv-bar-accent"/>
      <text x="344" y="77" text-anchor="end" class="pv-mono-accent">$498</text>

      <text x="16" y="101" class="pv-mono-em">evo 178cm</text>
      <rect x="92" y="91" width="206" height="12" rx="2" class="pv-track"/>
      <rect x="92" y="91" width="132" height="12" rx="2" class="pv-bar-em"/>
      <text x="344" y="101" text-anchor="end" class="pv-mono-em">$449 -36%</text>

      <text x="16" y="129" class="pv-mono-sub">28 North American ski &amp; board shops · exact cm</text>
    </svg>`,
  perks: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">CREDIT EXPIRY &amp; MCP MEMORY</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-em">GLAMA A (#1)</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <!-- 12-month reset timeline -->
      <line x1="22" y1="74" x2="222" y2="74" class="pv-axis"/>
      <path d="M22 74 L222 74" class="pv-wire-em pv-wire-flow"/>
      <circle cx="38" cy="74" r="5" class="pv-dot-em"/><text x="38" y="60" text-anchor="middle" class="pv-mono-sub">M</text>
      <circle cx="96" cy="74" r="5" class="pv-dot-accent"/><text x="96" y="60" text-anchor="middle" class="pv-mono-sub">Q</text>
      <circle cx="154" cy="74" r="5" class="pv-dot-accent"/><text x="154" y="60" text-anchor="middle" class="pv-mono-sub">6M</text>
      <circle cx="212" cy="74" r="6" class="pv-dot-em"/><text x="212" y="60" text-anchor="middle" class="pv-mono-em">YR</text>
      <text x="22" y="96" class="pv-mono-sub">4d / 7d safe-by .ics alerts</text>
      <rect x="242" y="44" width="102" height="58" rx="5" class="pv-box-em"/>
      <text x="293" y="68" text-anchor="middle" class="pv-mono-em">14 MCP</text>
      <text x="293" y="84" text-anchor="middle" class="pv-mono-sub">88 cards · 376</text>
      <text x="16" y="129" class="pv-mono-sub">Local stdio + OAuth 2.1 Remote MCP · 0 bank logins</text>
    </svg>`,
  brief: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">PRIMARY-RECEIPT DISTILLATION</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-em">10/10 VERIFIED</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <!-- Funnel polygon -->
      <polygon points="18,42 126,56 126,96 18,110" class="pv-node-single"/>
      <text x="68" y="73" text-anchor="middle" class="pv-mono">140+ RAW</text>
      <text x="68" y="88" text-anchor="middle" class="pv-mono-sub">Commits·ArXiv</text>
      <line x1="126" y1="76" x2="162" y2="76" class="pv-wire-accent pv-wire-flow"/>
      <rect x="162" y="50" width="84" height="52" rx="5" class="pv-box-accent"/>
      <text x="204" y="73" text-anchor="middle" class="pv-mono-accent">EVIDENCE</text>
      <text x="204" y="88" text-anchor="middle" class="pv-mono-sub">URL Gate</text>
      <line x1="246" y1="76" x2="274" y2="76" class="pv-wire-em pv-wire-flow"/>
      <rect x="274" y="50" width="70" height="52" rx="5" class="pv-box-em"/>
      <text x="309" y="73" text-anchor="middle" class="pv-mono-em">TOP 10</text>
      <text x="309" y="88" text-anchor="middle" class="pv-mono-sub">Daily</text>
      <text x="16" y="130" class="pv-mono-sub">Source-linked EN / 中文 archive</text>
    </svg>`,
  nitan: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">DUAL-HOST ZH AUDIO SYNTH</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-accent">6:00 WEEKLY</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <!-- Spectral bars -->
      <g class="pv-wave-bars">
        <rect x="28" y="68" width="8" height="28" rx="2" class="pv-bar-muted"/>
        <rect x="44" y="54" width="8" height="42" rx="2" class="pv-bar-accent"/>
        <rect x="60" y="62" width="8" height="34" rx="2" class="pv-bar-em"/>
        <rect x="76" y="44" width="8" height="52" rx="2" class="pv-bar-em"/>
        <rect x="92" y="58" width="8" height="38" rx="2" class="pv-bar-accent"/>
        <rect x="108" y="48" width="8" height="48" rx="2" class="pv-bar-em"/>
        <rect x="124" y="64" width="8" height="32" rx="2" class="pv-bar-muted"/>
        <rect x="140" y="50" width="8" height="46" rx="2" class="pv-bar-accent"/>
        <rect x="156" y="42" width="8" height="54" rx="2" class="pv-bar-em"/>
        <rect x="172" y="60" width="8" height="36" rx="2" class="pv-bar-accent"/>
        <rect x="188" y="52" width="8" height="44" rx="2" class="pv-bar-em"/>
        <rect x="204" y="66" width="8" height="30" rx="2" class="pv-bar-muted"/>
      </g>
      <line x1="222" y1="74" x2="250" y2="74" class="pv-wire-em pv-wire-flow"/>
      <rect x="250" y="46" width="94" height="54" rx="5" class="pv-box-em"/>
      <text x="297" y="69" text-anchor="middle" class="pv-mono-em">RSS + NOTES</text>
      <text x="297" y="84" text-anchor="middle" class="pv-mono-sub">Cited threads</text>
      <text x="16" y="129" class="pv-mono-sub">USCardForum clusters → Apple · Spotify · Web</text>
    </svg>`,
  foliofen: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">PATIENT-SCOPED MYCHART EXPORT</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-em">POSIX 0600</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <rect x="16" y="50" width="84" height="48" rx="5" class="pv-node-single"/>
      <text x="58" y="71" text-anchor="middle" class="pv-mono">MYCHART</text>
      <text x="58" y="85" text-anchor="middle" class="pv-mono-sub">Local tab</text>
      <line x1="100" y1="74" x2="132" y2="74" class="pv-wire-accent pv-wire-flow"/>
      <rect x="132" y="50" width="96" height="48" rx="5" class="pv-box-accent"/>
      <text x="180" y="71" text-anchor="middle" class="pv-mono-accent">OWNER GUARD</text>
      <text x="180" y="85" text-anchor="middle" class="pv-mono-sub">Exact patient</text>
      <line x1="228" y1="74" x2="260" y2="74" class="pv-wire-em pv-wire-flow"/>
      <rect x="260" y="50" width="84" height="48" rx="5" class="pv-box-em"/>
      <text x="302" y="71" text-anchor="middle" class="pv-mono-em">MD+JSONL</text>
      <text x="302" y="85" text-anchor="middle" class="pv-mono-sub">0 cloud</text>
      <text x="16" y="129" class="pv-mono-sub">Vision OCR · Deterministic local archive</text>
    </svg>`,
  echoframe: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">16:10 DIPTYCH + JUNO SINKHOLE</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-em">0 ADS · 24/7</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <!-- 16:10 paired portrait frame -->
      <rect x="16" y="42" width="136" height="68" rx="5" class="pv-box-em"/>
      <rect x="24" y="50" width="56" height="52" rx="3" class="pv-node-single"/>
      <circle cx="52" cy="68" r="7" class="pv-dot-accent"/>
      <rect x="88" y="50" width="56" height="52" rx="3" class="pv-node-single"/>
      <circle cx="116" cy="68" r="7" class="pv-dot-em"/>
      <line x1="152" y1="76" x2="188" y2="76" class="pv-wire-em pv-wire-flow"/>
      <!-- Juno DNS sinkhole -->
      <rect x="188" y="42" width="156" height="28" rx="4" class="pv-box-warn"/>
      <text x="266" y="60" text-anchor="middle" class="pv-label-warn">✗ 4 Juno beacons → 0.0.0.0</text>
      <rect x="188" y="82" width="156" height="28" rx="4" class="pv-box-em"/>
      <text x="266" y="100" text-anchor="middle" class="pv-mono-em">✓ 1600×960 Vega / Fire OS</text>
      <text x="16" y="131" class="pv-mono-sub">Face-safe focal_xy pairing · Mac closed 24/7</text>
    </svg>`,
  castforge: `
    <svg class="proc-svg" viewBox="0 0 360 144" role="presentation" aria-hidden="true">
      <rect width="360" height="144" class="pv-bg"/>
      <text x="16" y="21" class="pv-label-muted">FAIL-CLOSED PODCAST PIPELINE</text>
      <text x="344" y="21" text-anchor="end" class="pv-label-em">PYPI 0.1.3</text>
      <line x1="16" y1="29" x2="344" y2="29" class="pv-rule"/>
      <rect x="16" y="52" width="68" height="44" rx="4" class="pv-node-single"/>
      <text x="50" y="71" text-anchor="middle" class="pv-mono">CLUSTER</text>
      <text x="50" y="85" text-anchor="middle" class="pv-mono-sub">Cited</text>
      <line x1="84" y1="74" x2="104" y2="74" class="pv-wire-accent pv-wire-flow"/>
      <rect x="104" y="52" width="68" height="44" rx="4" class="pv-node-single"/>
      <text x="138" y="71" text-anchor="middle" class="pv-mono">SCHEMA</text>
      <text x="138" y="85" text-anchor="middle" class="pv-mono-sub">v2 gate</text>
      <line x1="172" y1="74" x2="192" y2="74" class="pv-wire-accent pv-wire-flow"/>
      <rect x="192" y="52" width="68" height="44" rx="4" class="pv-box-accent"/>
      <text x="226" y="71" text-anchor="middle" class="pv-mono-accent">AUDIO</text>
      <text x="226" y="85" text-anchor="middle" class="pv-mono-sub">Ceiling</text>
      <line x1="260" y1="74" x2="280" y2="74" class="pv-wire-em pv-wire-flow"/>
      <rect x="280" y="52" width="64" height="44" rx="4" class="pv-box-em"/>
      <text x="312" y="71" text-anchor="middle" class="pv-mono-em">R2+RSS</text>
      <text x="312" y="85" text-anchor="middle" class="pv-mono-sub">HEAD ✓</text>
      <text x="16" y="129" class="pv-mono-sub">Atomic byte-length verification before feed publish</text>
    </svg>`
};

export function mountBuildCardVisuals() {
  for (const el of document.querySelectorAll('.release-card-visual[data-visual]')) {
    const key = el.dataset.visual;
    if (BUILD_CARD_SVGS[key]) el.innerHTML = BUILD_CARD_SVGS[key];
  }
}

// =============================================================================
// 4. WORKBENCH STAGE PROCEDURAL TELEMETRY SCOPE (replaces #stage-art-img raster)
// =============================================================================

const STAGE_SCOPE_SVGS = {
  fmu: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="Faster Mac Use engine latency scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">10-STEP WEB ORDER (MS)</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">114× TOK</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <text x="12" y="44" class="pv-dk-em">WebMCP</text>
      <rect x="86" y="36" width="128" height="9" rx="2" class="pv-dk-track"/>
      <rect x="86" y="36" width="10" height="9" rx="2" class="pv-dk-bar-em"/>
      <text x="268" y="44" text-anchor="end" class="pv-dk-em">104 ms</text>
      <text x="12" y="64" class="pv-dk-accent">DOM diff</text>
      <rect x="86" y="56" width="128" height="9" rx="2" class="pv-dk-track"/>
      <rect x="86" y="56" width="22" height="9" rx="2" class="pv-dk-bar-accent"/>
      <text x="268" y="64" text-anchor="end" class="pv-dk-accent">281 ms</text>
      <text x="12" y="84" class="pv-dk-sub">Playwright</text>
      <rect x="86" y="76" width="128" height="9" rx="2" class="pv-dk-track"/>
      <rect x="86" y="76" width="128" height="9" rx="2" class="pv-dk-bar-muted"/>
      <text x="268" y="84" text-anchor="end" class="pv-dk-sub">1,850 ms</text>
      <text x="12" y="102" class="pv-dk-sub">0.0 px physical cursor drift · MV3</text>
    </svg>`,
  autofill: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="Agent Autofill boundary telemetry">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">VAULT → ORIGIN HANDOFF</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">0 LEAKS</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <rect x="12" y="42" width="68" height="36" rx="4" class="pv-dk-box-em"/>
      <text x="46" y="58" text-anchor="middle" class="pv-dk-em">KEYCHAIN</text>
      <text x="46" y="70" text-anchor="middle" class="pv-dk-sub">AES-GCM</text>
      <line x1="80" y1="60" x2="106" y2="60" class="pv-dk-wire-em pv-wire-flow"/>
      <rect x="106" y="42" width="68" height="36" rx="4" class="pv-dk-box-accent"/>
      <text x="140" y="58" text-anchor="middle" class="pv-dk-accent">GATE ✓</text>
      <text x="140" y="70" text-anchor="middle" class="pv-dk-sub">1-time</text>
      <line x1="174" y1="60" x2="200" y2="60" class="pv-dk-wire-em pv-wire-flow"/>
      <rect x="200" y="42" width="68" height="36" rx="4" class="pv-dk-box-em"/>
      <text x="234" y="58" text-anchor="middle" class="pv-dk-em">FORM</text>
      <text x="234" y="70" text-anchor="middle" class="pv-dk-sub">Origin</text>
      <text x="12" y="100" class="pv-dk-sub">Secret stays outside model prompt</text>
    </svg>`,
  quotaswitch: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="QuotaSwitch failover scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">LOCAL :18455/V1 POOL</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">18.4 MS</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <circle cx="54" cy="64" r="24" fill="none" stroke="#243849" stroke-width="5"/>
      <circle cx="54" cy="64" r="24" fill="none" stroke="#34d399" stroke-width="5" stroke-dasharray="116 36" stroke-linecap="round"/>
      <text x="54" y="68" text-anchor="middle" class="pv-dk-em">6 SEATS</text>
      <path d="M84 64 L126 64" class="pv-dk-wire-em pv-wire-flow"/>
      <rect x="126" y="40" width="142" height="48" rx="5" class="pv-dk-box"/>
      <text x="197" y="58" text-anchor="middle" class="pv-dk-accent">HTTP 429 → NEXT SEAT</text>
      <text x="197" y="74" text-anchor="middle" class="pv-dk-sub">0 dropped · 30s watch</text>
      <text x="12" y="103" class="pv-dk-sub">Expiry-first credit drain active</text>
    </svg>`,
  echoframe: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="EchoFrame diptych layout scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">1600×960 DIPTYCH FRAME</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">0 ADS</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <rect x="14" y="34" width="120" height="58" rx="4" class="pv-dk-box-em"/>
      <rect x="22" y="40" width="48" height="46" rx="2" class="pv-dk-box"/>
      <rect x="78" y="40" width="48" height="46" rx="2" class="pv-dk-box"/>
      <circle cx="46" cy="56" r="5" class="pv-dk-dot-accent"/>
      <circle cx="102" cy="56" r="5" class="pv-dk-dot-em"/>
      <text x="148" y="54" class="pv-dk-em">Juno DNS</text>
      <text x="148" y="69" class="pv-dk-sub">4 domains → 0.0.0.0</text>
      <text x="148" y="84" class="pv-dk-sub">390 16:10 slides</text>
      <text x="12" y="104" class="pv-dk-sub">Vega OS &amp; Fire OS · Mac closed</text>
    </svg>`,
  poe2brain: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="poe2brain corpus scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">HEADLESS POB2 CORPUS</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">45 MCP</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <path d="M22 86 C76 74, 152 54, 256 38" class="pv-dk-wire-em pv-wire-flow"/>
      <circle cx="52" cy="80" r="3" class="pv-dk-dot-accent"/>
      <circle cx="118" cy="64" r="3.5" class="pv-dk-dot-accent"/>
      <circle cx="192" cy="49" r="4" class="pv-dk-dot-em"/>
      <circle cx="256" cy="38" r="4.5" class="pv-dk-dot-em"/>
      <text x="256" y="56" text-anchor="end" class="pv-dk-em">15.15M DPS</text>
      <text x="12" y="102" class="pv-dk-sub">353 pre-audited builds · 0 POESESSID</text>
    </svg>`,
  clearcut: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="Clearcut 5-world catalog scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">5 GEAR WORLDS · 100 SHOPS</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">1,412 TESTS</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <rect x="12" y="38" width="46" height="44" rx="4" class="pv-dk-box-em"/><text x="35" y="64" text-anchor="middle" class="pv-dk-em">SNOW</text>
      <rect x="64" y="38" width="46" height="44" rx="4" class="pv-dk-box"/><text x="87" y="64" text-anchor="middle" class="pv-dk-txt">BIKE</text>
      <rect x="116" y="38" width="46" height="44" rx="4" class="pv-dk-box"/><text x="139" y="64" text-anchor="middle" class="pv-dk-txt">TOOL</text>
      <rect x="168" y="38" width="46" height="44" rx="4" class="pv-dk-box"/><text x="191" y="64" text-anchor="middle" class="pv-dk-txt">CAMP</text>
      <rect x="220" y="38" width="48" height="44" rx="4" class="pv-dk-box-accent"/><text x="244" y="64" text-anchor="middle" class="pv-dk-accent">WATER</text>
      <text x="12" y="101" class="pv-dk-sub">Variant-bound exact-size clearance</text>
    </svg>`,
  freshpowder: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="FreshPowder discount distribution">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">28 SHOPS · USD/CAD FX</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">-36% QST</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <rect x="16" y="62" width="24" height="24" rx="2" class="pv-dk-bar-muted"/>
      <rect x="50" y="48" width="24" height="38" rx="2" class="pv-dk-bar-accent"/>
      <rect x="84" y="38" width="24" height="48" rx="2" class="pv-dk-bar-em"/>
      <rect x="118" y="54" width="24" height="32" rx="2" class="pv-dk-bar-accent"/>
      <rect x="152" y="66" width="24" height="20" rx="2" class="pv-dk-bar-muted"/>
      <text x="192" y="54" class="pv-dk-em">$449 evo</text>
      <text x="192" y="69" class="pv-dk-sub">178 cm verified</text>
      <text x="12" y="102" class="pv-dk-sub">Exact length &amp; mondo filter</text>
    </svg>`,
  perks: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="Perks Reminder 88-card MCP scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">88 CARDS · 376 CREDITS</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">14 MCP</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <path d="M18 60 L262 60" class="pv-dk-wire-em pv-wire-flow"/>
      <circle cx="42" cy="60" r="6" class="pv-dk-dot-em"/>
      <circle cx="114" cy="60" r="6" class="pv-dk-dot-accent"/>
      <circle cx="186" cy="60" r="6" class="pv-dk-dot-accent"/>
      <circle cx="244" cy="60" r="7" class="pv-dk-dot-em"/>
      <text x="42" y="80" text-anchor="middle" class="pv-dk-sub">Month</text>
      <text x="114" y="80" text-anchor="middle" class="pv-dk-sub">Quarter</text>
      <text x="186" y="80" text-anchor="middle" class="pv-dk-sub">Semi</text>
      <text x="244" y="80" text-anchor="middle" class="pv-dk-em">Year</text>
      <text x="12" y="102" class="pv-dk-sub">Glama A (#1) · 0 bank logins</text>
    </svg>`,
  brief: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="AI Builder Brief evidence gate scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">EVIDENCE-GATED BRIEF</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">95 EDITIONS</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <polygon points="14,36 106,46 106,76 14,86" class="pv-dk-box"/>
      <text x="58" y="64" text-anchor="middle" class="pv-dk-txt">140+ RAW</text>
      <line x1="106" y1="61" x2="140" y2="61" class="pv-dk-wire-accent pv-wire-flow"/>
      <rect x="140" y="42" width="54" height="38" rx="4" class="pv-dk-box-accent"/>
      <text x="167" y="64" text-anchor="middle" class="pv-dk-accent">GATE</text>
      <line x1="194" y1="61" x2="216" y2="61" class="pv-dk-wire-em pv-wire-flow"/>
      <rect x="216" y="42" width="52" height="38" rx="4" class="pv-dk-box-em"/>
      <text x="242" y="64" text-anchor="middle" class="pv-dk-em">TOP 10</text>
      <text x="12" y="102" class="pv-dk-sub">100% primary commits &amp; papers</text>
    </svg>`,
  nitan: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="Nitan Podcast audio waveform scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">6-MIN DUAL-HOST AUDIO</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">RSS LIVE</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <g>
        <rect x="20" y="54" width="7" height="28" rx="2" class="pv-dk-bar-muted"/>
        <rect x="34" y="42" width="7" height="40" rx="2" class="pv-dk-bar-accent"/>
        <rect x="48" y="34" width="7" height="48" rx="2" class="pv-dk-bar-em"/>
        <rect x="62" y="48" width="7" height="34" rx="2" class="pv-dk-bar-accent"/>
        <rect x="76" y="38" width="7" height="44" rx="2" class="pv-dk-bar-em"/>
        <rect x="90" y="52" width="7" height="30" rx="2" class="pv-dk-bar-muted"/>
        <rect x="104" y="40" width="7" height="42" rx="2" class="pv-dk-bar-em"/>
        <rect x="118" y="46" width="7" height="36" rx="2" class="pv-dk-bar-accent"/>
        <rect x="132" y="36" width="7" height="46" rx="2" class="pv-dk-bar-em"/>
        <rect x="146" y="50" width="7" height="32" rx="2" class="pv-dk-bar-accent"/>
      </g>
      <text x="172" y="54" class="pv-dk-em">CastForge</text>
      <text x="172" y="69" class="pv-dk-sub">Thread receipts</text>
      <text x="12" y="102" class="pv-dk-sub">Apple · Spotify · Web feed</text>
    </svg>`,
  foliofen: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="Foliofen CLI local export scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">LOCAL HEALTH ARCHIVE</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">0600</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <rect x="14" y="42" width="72" height="38" rx="4" class="pv-dk-box"/>
      <text x="50" y="64" text-anchor="middle" class="pv-dk-txt">MYCHART</text>
      <line x1="86" y1="61" x2="114" y2="61" class="pv-dk-wire-accent pv-wire-flow"/>
      <rect x="114" y="42" width="64" height="38" rx="4" class="pv-dk-box-accent"/>
      <text x="146" y="64" text-anchor="middle" class="pv-dk-accent">GUARD</text>
      <line x1="178" y1="61" x2="202" y2="61" class="pv-dk-wire-em pv-wire-flow"/>
      <rect x="202" y="42" width="64" height="38" rx="4" class="pv-dk-box-em"/>
      <text x="234" y="64" text-anchor="middle" class="pv-dk-em">MD+JSON</text>
      <text x="12" y="102" class="pv-dk-sub">0 cloud custody · Vision OCR</text>
    </svg>`,
  castforge: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="CastForge pipeline validation scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">ATOMIC R2 + RSS GATE</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">V0.1.3</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <rect x="14" y="44" width="52" height="34" rx="4" class="pv-dk-box"/><text x="40" y="65" text-anchor="middle" class="pv-dk-txt">1.SRC</text>
      <line x1="66" y1="61" x2="82" y2="61" class="pv-dk-wire-accent pv-wire-flow"/>
      <rect x="82" y="44" width="52" height="34" rx="4" class="pv-dk-box"/><text x="108" y="65" text-anchor="middle" class="pv-dk-txt">2.V2</text>
      <line x1="134" y1="61" x2="150" y2="61" class="pv-dk-wire-accent pv-wire-flow"/>
      <rect x="150" y="44" width="52" height="34" rx="4" class="pv-dk-box-accent"/><text x="176" y="65" text-anchor="middle" class="pv-dk-accent">3.MP3</text>
      <line x1="202" y1="61" x2="218" y2="61" class="pv-dk-wire-em pv-wire-flow"/>
      <rect x="218" y="44" width="48" height="34" rx="4" class="pv-dk-box-em"/><text x="242" y="65" text-anchor="middle" class="pv-dk-em">4.R2</text>
      <text x="12" y="102" class="pv-dk-sub">Fail-closed StoryCluster manifest</text>
    </svg>`,
  closesnow: `
    <svg class="proc-svg" viewBox="0 0 280 112" role="img" aria-label="CloseSnow Olallie SNOTEL storm scope">
      <rect width="280" height="112" class="pv-bg-dark"/>
      <text x="12" y="18" class="pv-dk-muted">221 SNOTEL STORMS (48H)</text>
      <text x="268" y="18" text-anchor="end" class="pv-dk-em">2.37&quot; MAE</text>
      <line x1="12" y1="25" x2="268" y2="25" class="pv-dk-rule"/>
      <path d="M18 84 L78 70 L138 78 L198 38 L262 62 L262 82 L198 60 L138 90 L78 86 L18 94 Z" class="pv-dk-band"/>
      <polyline points="18,89 78,78 138,84 198,49 262,72" fill="none" class="pv-dk-wire-accent pv-wire-flow"/>
      <circle cx="198" cy="43" r="4" class="pv-dk-dot-em"/>
      <text x="12" y="104" class="pv-dk-sub">±1σ bars · 120 resorts · $0 free</text>
    </svg>`
};

export function renderStageProceduralScope(container, buildKey, buildName) {
  if (!container) return;
  container.dataset.build = buildKey;
  container.setAttribute('aria-label', `${buildName || buildKey} live procedural telemetry`);
  container.innerHTML = STAGE_SCOPE_SVGS[buildKey] || STAGE_SCOPE_SVGS.fmu;
}
