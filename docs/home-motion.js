// V4 Dynamic Showcase Controller — Hero Visual Stage, Scroll Choreography & Kinetic Rail
// Pure vanilla ESM, zero dependencies, full prefers-reduced-motion compliance.

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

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

// 2. Make full gallery cards cleanly clickable into their dedicated detail page
for (const tile of galleryTiles) {
  const href = tile.dataset.href;
  if (!href) continue;
  tile.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    window.location.href = href;
  });
}

// 3. Scroll-linked choreography (progressive reveal + subtle hero depth parallax)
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
      heroStage.style.setProperty('--hero-parallax', `${(y * 0.032).toFixed(1)}px`);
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

// 4. Quick Thoughts horizontal kinetic deck controls
const rail = document.getElementById('thoughts-stream');
const railBtns = [...document.querySelectorAll('.rail-btn[data-rail-dir]')];
if (rail && railBtns.length > 0) {
  for (const btn of railBtns) {
    btn.addEventListener('click', () => {
      const dir = Number(btn.dataset.railDir) || 1;
      rail.scrollBy({
        left: dir * 320,
        behavior: reducedMotion.matches ? 'auto' : 'smooth',
      });
    });
  }
}
