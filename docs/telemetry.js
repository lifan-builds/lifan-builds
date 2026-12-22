// Cookieless first-party anonymous counts (excludes /agent-autofill/ per OAuth policy and skips localhost).
(() => {
  if (typeof window === 'undefined') return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  const host = location.hostname.toLowerCase();
  if (host !== 'clifan.com' && host !== 'www.clifan.com') return;
  if (location.pathname.startsWith('/agent-autofill')) return;

  const ENDPOINTS = [
    'https://stats.clifan.com/api/event',
    'https://clifan-umami.vercel.app/api/event',
  ];
  let activeIdx = 0;

  const postPayload = (idx, body) => {
    if (idx >= ENDPOINTS.length) return;
    fetch(ENDPOINTS[idx], {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
      mode: 'cors',
    }).then(
      (res) => { if (res.ok) activeIdx = idx; },
      () => postPayload(idx + 1, body),
    );
  };

  const send = (event, dims = {}) => {
    const body = JSON.stringify({
      site: 'clifan.com',
      event,
      path: location.pathname || '/',
      ref: document.referrer || '',
      dims,
    });
    postPayload(activeIdx, body);
  };

  const detectInstallMethod = (btn) => {
    const scope = btn.closest('pre, .code-block, .install-box, .cmd-box, section, div');
    const txt = `${btn.getAttribute('data-copy') || ''} ${btn.getAttribute('aria-label') || ''} ${scope?.textContent || ''}`.toLowerCase();
    if (txt.includes('uvx ') || txt.includes('uv tool')) return 'uvx';
    if (txt.includes('npx ') || txt.includes('npm i')) return 'npx';
    if (txt.includes('pip install')) return 'pip';
    if (txt.includes('brew install')) return 'brew';
    if (txt.includes('mcp') || txt.includes('claude mcp')) return 'mcp';
    if (txt.includes('curl ') || txt.includes('irm ')) return 'script';
    return 'command';
  };

  const LIVE_APP_HOSTS = new Set([
    'poe2brain.clifan.com',
    'cn.poe2brain.clifan.com',
    'www.perks-reminder.com',
    'perks-reminder.com',
    'close-snow.clifan.com',
    'clearcut.clifan.com',
    'freshpowder.clifan.com',
    'bigring.clifan.com',
    'benchdrop.clifan.com',
  ]);

  window.clifanTrack = send;
  if (!window.umami || typeof window.umami.track !== 'function') {
    window.umami = { track: send };
  }
  send('pageview');

  document.addEventListener('click', (e) => {
    const el = e.target?.closest?.('a[href], button');
    if (!el) return;
    if (el.tagName === 'A') {
      const href = el.getAttribute('href') || '';
      if (href.includes('github.com/lifan-builds')) {
        send('github_outbound', { href: href.slice(0, 120), path: location.pathname });
        return;
      }
      try {
        const parsed = new URL(href, location.origin);
        const h = parsed.hostname.toLowerCase();
        if (h === 'pypi.org' || h === 'www.npmjs.com' || h === 'npmjs.com' || h === 'glama.ai' || h.endsWith('clawhub.ai')) {
          send('registry_outbound', { registry: h, path: location.pathname });
        } else if (h.includes('youtube.com') || h === 'youtu.be' || h.includes('bilibili.com')) {
          send('video_outbound', { platform: h.includes('bilibili') ? 'bilibili' : 'youtube', path: location.pathname });
        } else if (LIVE_APP_HOSTS.has(h)) {
          send('live_demo_outbound', { target: h, path: location.pathname });
        }
      } catch {}
      return;
    }
    if (el.hasAttribute('data-lang-btn')) {
      const card = el.closest('[data-thought-card]');
      send('journal_lang_switch', {
        lang: el.getAttribute('data-lang-btn') || '',
        entry: card?.id || '',
        path: location.pathname,
      });
      return;
    }
    if (!el.hasAttribute('data-theme-toggle')) {
      const idCls = `${el.id || ''} ${el.className || ''} ${el.getAttribute('aria-label') || ''}`.toLowerCase();
      const txt = (el.innerText || '').trim().toLowerCase();
      if (idCls.includes('copy') || txt === 'copy' || txt.startsWith('copy ')) {
        send('copy_install', { path: location.pathname, method: detectInstallMethod(el) });
      }
    }
  }, { capture: true, passive: true });
})();

// The standalone Brief reader shares this entry point but has no portfolio shell.
if (document.querySelector('.publication .topbar.reader')) import('./jump.js');
