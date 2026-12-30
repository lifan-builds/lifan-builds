// V4.6 Real-Media Workbench Stage, Kinetic Hero Phrase & Quick Thoughts Rail
// Pure vanilla ESM, zero dependencies, full prefers-reduced-motion compliance.

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(pointer: fine)');

// 1. Real Media Clips + <picture> Reduced-Motion PNG Fallbacks for the 6-Tab Workbench Stage
const STAGE_MEDIA = {
  fmu: {
    type: 'webp',
    src: 'faster-mac-use/assets/demo1-hero.webp',
    fallbackPng: 'assets/stage-fmu-static.png',
    width: 1200,
    height: 675,
    alt: 'Faster Mac Use 0.0 px background capture running Chrome MV3 and macOS Calculator while typing in Cursor',
  },
  closesnow: {
    type: 'video',
    mp4: 'close-snow/assets/broll-storm.mp4',
    fallbackPng: 'assets/stage-closesnow-static.png',
    width: 1280,
    height: 720,
    alt: 'CloseSnow 72-hour mountain storm accumulation and ECMWF ensemble plume verified against USDA SNOTEL',
  },
  autofill: {
    type: 'video',
    mp4: 'assets/stage-autofill-split.mp4',
    fallbackPng: 'assets/stage-autofill-static.png',
    width: 960,
    height: 540,
    alt: 'Agent Autofill side-by-side split demo moving saved Chrome entries into a local encrypted macOS vault',
  },
  quotaswitch: {
    type: 'video',
    mp4: 'quotaswitch/assets/broll-gateway.mp4',
    fallbackPng: 'assets/stage-quotaswitch-static.png',
    width: 1280,
    height: 720,
    alt: 'QuotaSwitch local gateway hot-swapping Codex and Antigravity model pools in under 30 milliseconds',
  },
  perks: {
    type: 'video',
    mp4: 'assets/stage-perks-cli.mp4',
    fallbackPng: 'assets/stage-perks-static.png',
    width: 960,
    height: 540,
    alt: 'Perks Reminder local CLI ledger recording card benefits and SHA-256 reconciliation with zero bank logins',
  },
  brief: {
    type: 'webp',
    src: 'assets/stage-brief-prism.webp',
    fallbackPng: 'assets/stage-brief-static.png',
    width: 960,
    height: 540,
    alt: 'AI Builder Brief editorial prism distilling raw engineering signals into verified daily briefs',
  },
};

const stageViewport = document.getElementById('stage-visual-viewport');

function buildStageMediaMarkup(spec) {
  if (spec.type === 'video' && !reducedMotion.matches) {
    return (
      `<video class="stage-media-video" autoplay loop muted playsinline preload="metadata" poster="${spec.fallbackPng}" width="${spec.width}" height="${spec.height}" aria-label="${spec.alt}">` +
      `<source src="${spec.mp4}" type="video/mp4">` +
      `</video>` +
      `<picture class="stage-media-picture stage-media-fallback">` +
      `<source srcset="${spec.fallbackPng}" media="(prefers-reduced-motion: reduce)" type="image/png">` +
      `<img class="stage-media-img" src="${spec.fallbackPng}" alt="${spec.alt}" width="${spec.width}" height="${spec.height}" decoding="async">` +
      `</picture>`
    );
  }
  return (
    `<picture class="stage-media-picture">` +
    `<source srcset="${spec.fallbackPng}" media="(prefers-reduced-motion: reduce)" type="image/png">` +
    `<img class="stage-media-img" src="${spec.type === 'webp' ? spec.src : spec.fallbackPng}" alt="${spec.alt}" width="${spec.width}" height="${spec.height}" decoding="async">` +
    `</picture>`
  );
}

function renderStageVisual(key, force = false) {
  if (!stageViewport) return;
  const spec = STAGE_MEDIA[key] || STAGE_MEDIA.fmu;
  if (!force && stageViewport.dataset.activeVisual === key && stageViewport.childElementCount > 0) {
    return;
  }
  stageViewport.dataset.activeVisual = key;
  stageViewport.innerHTML = buildStageMediaMarkup(spec);
  const video = stageViewport.querySelector('video');
  if (video) {
    video.play().catch(() => {});
  }
}

const initialKey = new URLSearchParams(location.search).get('build') || 'fmu';
if (initialKey !== 'fmu' && STAGE_MEDIA[initialKey]) {
  renderStageVisual(initialKey, true);
}

window.addEventListener('clifan:build-select', (e) => {
  const key = e.detail?.key;
  if (key && STAGE_MEDIA[key]) renderStageVisual(key);
});

reducedMotion.addEventListener('change', () => {
  const current = stageViewport?.dataset.activeVisual || 'fmu';
  renderStageVisual(current, true);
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

// 3. Subtle Hardware Perspective Tilt on the Hero Showcase Stage (Desktop fine pointer only)
if (!reducedMotion.matches && finePointer.matches) {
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
      targetRy = nx * 2.2;
      targetRx = -ny * 1.8;
      if (!rafId) rafId = window.requestAnimationFrame(animateTilt);
    });

    stageEl.addEventListener('pointerleave', () => {
      targetRx = 0;
      targetRy = 0;
      if (!rafId) rafId = window.requestAnimationFrame(animateTilt);
    });
  }
}

// 4. Scroll-linked choreography (progressive reveal + subtle hero depth parallax)
const galleryTiles = [...document.querySelectorAll('.bento-tile[data-build]')];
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
      heroStage.style.setProperty('--hero-parallax', `${(y * 0.024).toFixed(1)}px`);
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

// 5. Quick Thoughts horizontal kinetic deck controls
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
