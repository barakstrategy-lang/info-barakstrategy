/* Accessibility toolbar — Barak Strategy & Entrepreneurship Ltd.
   Keyboard operable, screen-reader labelled, remembers choices on this device only (localStorage).
   Complements — does not replace — the site's own IS 5568 / WCAG 2.1 AA conformance. */
{
  const he = (document.documentElement.lang || '').startsWith('he');
  const T = he ? {
    open: 'פתיחת תפריט נגישות', title: 'תפריט נגישות', close: 'סגירת תפריט הנגישות',
    bigger: 'הגדלת טקסט', smaller: 'הקטנת טקסט', contrast: 'ניגודיות גבוהה', light: 'רקע בהיר',
    gray: 'גווני אפור', links: 'הדגשת קישורים', headings: 'הדגשת כותרות', readable: 'גופן קריא',
    spacing: 'ריווח שורות', cursor: 'סמן גדול', still: 'עצירת אנימציות',
    reset: 'איפוס הגדרות', statement: 'הצהרת נגישות', size: 'גודל טקסט', done: 'ההגדרות אופסו'
  } : {
    open: 'Open accessibility menu', title: 'Accessibility menu', close: 'Close accessibility menu',
    bigger: 'Larger text', smaller: 'Smaller text', contrast: 'High contrast', light: 'Light background',
    gray: 'Grayscale', links: 'Highlight links', headings: 'Highlight headings', readable: 'Readable font',
    spacing: 'Line spacing', cursor: 'Big cursor', still: 'Stop animations',
    reset: 'Reset settings', statement: 'Accessibility statement', size: 'Text size', done: 'Settings reset'
  };
  const statementHref = document.querySelector('link[rel=accessibility-statement]')?.getAttribute('href') || (he ? 'accessibility.html' : 'accessibility.html');
  const toggles = ['contrast', 'light', 'gray', 'links', 'headings', 'readable', 'spacing', 'cursor', 'still'];
  const KEY = 'bs-a11y';
  const root = document.documentElement;

  let state = { fs: 1, on: [] };
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  const apply = () => {
    root.style.setProperty('--fs', state.fs);
    toggles.forEach(k => root.classList.toggle('a-' + k, state.on.includes(k)));
    panel.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', state.on.includes(b.dataset.t)));
    live.textContent = T.size + ': ' + Math.round(state.fs * 100) + '%';
  };

  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="4" r="2" fill="currentColor"/><path d="M4 7.5l8 1.6 8-1.6M12 9.1V14m0 0l-3.2 7M12 14l3.2 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const btn = document.createElement('button');
  btn.className = 'a11y-btn'; btn.type = 'button'; btn.id = 'a11y-open';
  btn.setAttribute('aria-label', T.open); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'a11y-panel');
  btn.innerHTML = icon;

  const panel = document.createElement('div');
  panel.className = 'a11y-panel'; panel.id = 'a11y-panel'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'false'); panel.setAttribute('aria-labelledby', 'a11y-title');
  panel.innerHTML =
    '<div class="a11y-head"><h2 id="a11y-title">' + T.title + '</h2>' +
    '<button type="button" class="a11y-close" id="a11y-close" aria-label="' + T.close + '">×</button></div>' +
    '<div class="a11y-grid">' +
      '<button type="button" id="a11y-bigger">' + T.bigger + ' A+</button>' +
      '<button type="button" id="a11y-smaller">' + T.smaller + ' A−</button>' +
      toggles.map(k => '<button type="button" id="a11y-' + k + '" data-t="' + k + '" aria-pressed="false">' + T[k] + '</button>').join('') +
    '</div>' +
    '<p class="sr" role="status" aria-live="polite" id="a11y-live"></p>' +
    '<div class="a11y-foot"><button type="button" id="a11y-reset">' + T.reset + '</button>' +
    '<a href="' + statementHref + '">' + T.statement + '</a></div>';
  const live = panel.querySelector('#a11y-live');

  document.body.append(btn, panel);

  const open = show => {
    panel.hidden = !show; btn.setAttribute('aria-expanded', String(show));
    (show ? panel.querySelector('#a11y-close') : btn).focus();
  };
  btn.addEventListener('click', () => open(panel.hidden));
  panel.querySelector('#a11y-close').addEventListener('click', () => open(false));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
  document.addEventListener('keydown', e => {
    if (e.altKey && (e.key === 'a' || e.key === 'A' || e.code === 'KeyA')) { e.preventDefault(); open(panel.hidden); }
  });

  panel.querySelector('#a11y-bigger').addEventListener('click', () => { state.fs = Math.min(1.6, +(state.fs + .1).toFixed(2)); save(); apply(); });
  panel.querySelector('#a11y-smaller').addEventListener('click', () => { state.fs = Math.max(.9, +(state.fs - .1).toFixed(2)); save(); apply(); });
  panel.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.t;
    state.on = state.on.includes(k) ? state.on.filter(x => x !== k) : state.on.concat(k);
    const rival = { contrast: 'light', light: 'contrast' }[k];
    if (rival && state.on.includes(k)) state.on = state.on.filter(x => x !== rival);
    save(); apply();
  }));
  panel.querySelector('#a11y-reset').addEventListener('click', () => { state = { fs: 1, on: [] }; save(); apply(); live.textContent = T.done; });

  apply();
}
