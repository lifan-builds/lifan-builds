// V4.5 Kinetic Hero Dossier, Pointer-Reactive Stage & Front-Loaded Quick Thoughts
// Pure vanilla ESM, zero dependencies, full prefers-reduced-motion compliance.

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(pointer: fine)');

// 1. Mirror the selected flagship build's bespoke miniature into the Hero Live Stage
const stageViewport = document.getElementById('stage-visual-viewport');
const galleryTiles = [...document.querySelectorAll('.bento-tile[data-build]')];

const STAGE_TEMPLATES = new Map();
for (const tile of galleryTiles) {
  const key = tile.dataset.build;
  const stageEl = tile.querySelector('.tile-stage');
  if (key && stageEl) {
    STAGE_TEMPLATES.set(key, stageEl.innerHTML);
  }
}

function renderStageVisual(key) {
  if (!stageViewport) return;
  const markup = STAGE_TEMPLATES.get(key) || STAGE_TEMPLATES.get('fmu');
  if (!markup) return;
  if (stageViewport.dataset.activeVisual === key && stageViewport.childElementCount > 0) return;
  stageViewport.dataset.activeVisual = key;
  stageViewport.innerHTML = markup
    .replaceAll('id="snowRidge"', 'id="snowRidgeStage"')
    .replaceAll('url(#snowRidge)', 'url(#snowRidgeStage)');
}

renderStageVisual(new URLSearchParams(location.search).get('build') || 'fmu');

window.addEventListener('clifan:build-select', (e) => {
  const key = e.detail?.key;
  if (key) renderStageVisual(key);
});

// 2. Kinetic Role/Focus Phrase Cycling in Hero Headline (zero layout shift)
const kineticEl = document.getElementById('kinetic-phrase');
if (kineticEl && !reducedMotion.matches) {
  const phrases = (kineticEl.dataset.phrases || '')
    .split('|')
    .map((p) => p.trim())
    .filter(Boolean);

  if (phrases.length > 1) {
    let idx = 0;
    let paused = false;
    const swapPhrase = () => {
      if (paused || document.hidden) return;
      idx = (idx + 1) % phrases.length;
      kineticEl.classList.add('is-exiting');
      window.setTimeout(() => {
        kineticEl.textContent = phrases[idx];
        kineticEl.classList.remove('is-exiting');
        kineticEl.classList.add('is-entering');
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            kineticEl.classList.remove('is-entering');
          });
        });
      }, 210);
    };

    const timer = window.setInterval(swapPhrase, 3800);
    const heroIdentity = document.querySelector('.hero-identity');
    heroIdentity?.addEventListener('mouseenter', () => { paused = true; });
    heroIdentity?.addEventListener('mouseleave', () => { paused = false; });
    heroIdentity?.addEventListener('focusin', () => { paused = true; });
    heroIdentity?.addEventListener('focusout', () => { paused = false; });
    reducedMotion.addEventListener('change', (ev) => {
      if (ev.matches) window.clearInterval(timer);
    });
  }
}

// 3. Interactive Self-Intro Dossier Chapter Switcher (Who / How / Obsess)
const dossierRoot = document.querySelector('[data-hero-dossier]');
if (dossierRoot) {
  const switcher = dossierRoot.querySelector('.dossier-switcher');
  const indicator = dossierRoot.querySelector('.dossier-indicator');
  const buttons = [...dossierRoot.querySelectorAll('.dossier-btn[data-chapter]')];
  const panels = [...dossierRoot.querySelectorAll('.dossier-panel[data-chapter-panel]')];
  const dossierCard = dossierRoot.querySelector('.dossier-card');

  const positionIndicator = (activeBtn) => {
    if (!switcher || !indicator || !activeBtn) return;
    const swRect = switcher.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    indicator.style.setProperty('--ind-x', `${(btnRect.left - swRect.left).toFixed(1)}px`);
    indicator.style.setProperty('--ind-w', `${btnRect.width.toFixed(1)}px`);
    indicator.style.opacity = '1';
  };

  const selectChapter = (chapterKey, focusBtn = false) => {
    let activeBtn = buttons[0];
    for (const btn of buttons) {
      const isMatch = btn.dataset.chapter === chapterKey;
      btn.setAttribute('aria-pressed', String(isMatch));
      if (isMatch) activeBtn = btn;
    }
    for (const panel of panels) {
      const isMatch = panel.dataset.chapterPanel === chapterKey;
      panel.hidden = !isMatch;
      panel.classList.toggle('is-active', isMatch);
    }
    positionIndicator(activeBtn);
    if (dossierCard && !reducedMotion.matches) {
      dossierCard.classList.remove('is-pulsing');
      void dossierCard.offsetWidth;
      dossierCard.classList.add('is-pulsing');
    }
    if (focusBtn) activeBtn?.focus();
  };

  for (let i = 0; i < buttons.length; i++) {
    const btn = buttons[i];
    btn.addEventListener('click', () => selectChapter(btn.dataset.chapter));
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
      e.preventDefault();
      let nextIdx = i;
      if (e.key === 'ArrowRight') nextIdx = (i + 1) % buttons.length;
      else if (e.key === 'ArrowLeft') nextIdx = (i - 1 + buttons.length) % buttons.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = buttons.length - 1;
      selectChapter(buttons[nextIdx].dataset.chapter, true);
    });
  }

  // Interactive proof-jump chips in "What I obsess over" switch the Hero Live Stage directly
  const jumpChips = [...dossierRoot.querySelectorAll('.obsess-chip[data-jump-build]')];
  for (const chip of jumpChips) {
    chip.addEventListener('click', () => {
      const buildKey = chip.dataset.jumpBuild;
      const tab = document.querySelector(`.stage-tab[data-build="${buildKey}"]`);
      if (tab) tab.click();
      for (const c of jumpChips) {
        c.classList.toggle('is-selected', c === chip);
      }
    });
  }

  const syncIndicator = () => {
    const current = buttons.find((b) => b.getAttribute('aria-pressed') === 'true') || buttons[0];
    positionIndicator(current);
  };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncIndicator).catch(syncIndicator);
  }
  syncIndicator();
  window.addEventListener('resize', syncIndicator, { passive: true });
}

// 4. Tactile Pointer-Reactive Sheen & Micro-Parallax Stage Depth (Desktop fine pointer only)
if (!reducedMotion.matches && finePointer.matches) {
  const sheenTargets = [...document.querySelectorAll('[data-sheen], .bento-tile, .thoughts-rail .ledger-row')];
  for (const el of sheenTargets) {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
      el.style.setProperty('--mx', `${x.toFixed(1)}%`);
      el.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  }

  // Subtle hardware perspective tilt on the Hero Showcase Stage
  const stageEl = document.querySelector('[data-stage-tilt]');
  if (stageEl) {
    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;
    let rafId = 0;

    const animateTilt = () => {
      curRx += (targetRx - curRx) * 0.14;
      curRy += (targetRy - curRy) * 0.14;
      stageEl.style.setProperty('--tilt-rx', `${curRx.toFixed(2)}deg`);
      stageEl.style.setProperty('--tilt-ry', `${curRy.toFixed(2)}deg`);
      if (Math.abs(targetRx - curRx) > 0.02 || Math.abs(targetRy - curRy) > 0.02) {
        rafId = window.requestAnimationFrame(animateTilt);
      } else {
        rafId = 0;
      }
    };

    stageEl.addEventListener('pointermove', (e) => {
      const rect = stageEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      targetRy = nx * 2.8;
      targetRx = -ny * 2.2;
      stageEl.style.setProperty('--sx', `${((nx + 0.5) * 100).toFixed(1)}%`);
      stageEl.style.setProperty('--sy', `${((ny + 0.5) * 100).toFixed(1)}%`);
      if (!rafId) rafId = window.requestAnimationFrame(animateTilt);
    });

    stageEl.addEventListener('pointerleave', () => {
      targetRx = 0;
      targetRy = 0;
      if (!rafId) rafId = window.requestAnimationFrame(animateTilt);
    });
  }
}

// 5. Make full gallery cards cleanly clickable into their dedicated detail page
for (const tile of galleryTiles) {
  const href = tile.dataset.href;
  if (!href) continue;
  tile.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    window.location.href = href;
  });
}

// 6. Scroll-linked choreography (progressive reveal + subtle hero depth parallax)
if (!reducedMotion.matches) {
  document.body.classList.add('js-flow');

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
  );

  for (const tile of galleryTiles) {
    io.observe(tile);
  }

  const heroStage = document.querySelector('.workbench-stage');
  let rafPending = false;
  const syncScrollDepth = () => {
    rafPending = false;
    const y = Math.min(window.scrollY || 0, 560);
    if (heroStage) {
      heroStage.style.setProperty('--hero-parallax', `${(y * 0.028).toFixed(1)}px`);
    }
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(syncScrollDepth);
      }
    },
    { passive: true }
  );
}

// 7. Quick Thoughts horizontal kinetic deck controls
const rail = document.getElementById('thoughts-stream');
const railBtns = [...document.querySelectorAll('.rail-btn[data-rail-dir]')];
if (rail && railBtns.length > 0) {
  for (const btn of railBtns) {
    btn.addEventListener('click', () => {
      const dir = Number(btn.dataset.railDir) || 1;
      rail.scrollBy({
        left: dir * 340,
        behavior: reducedMotion.matches ? 'auto' : 'smooth',
      });
    });
  }
}
