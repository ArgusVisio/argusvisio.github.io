// Runs in <head>: marks JavaScript as available, then wires up the page once it is parsed.
// Kept out of index.html so the Content-Security-Policy can forbid inline scripts.
document.documentElement.className = 'js';

document.addEventListener('DOMContentLoaded', () => {
// Hero clip: no autoplay for visitors who prefer reduced motion
(() => {
  const v = document.getElementById('hero-video');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const apply = () => { if (still.matches) { v.pause(); v.removeAttribute('autoplay'); v.controls = true; } else { v.play().catch(() => {}); } };
  apply();
  still.addEventListener('change', apply);
})();
// Perspective tabs: one panel visible, linkable via #fahrer etc. Without JavaScript all panels show.
(() => {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  const show = (id, focus) => {
    tabs.forEach((t, i) => {
      const on = panels[i].id === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
      if (on && focus) t.focus();
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { show(panels[i].id); history.replaceState(null, '', '#' + panels[i].id); });
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) show(panels[(i + d + tabs.length) % tabs.length].id, true);
    });
  });
  const fromHash = () => {
    const id = location.hash.slice(1);
    if (panels.some((p) => p.id === id)) {
      show(id);
      document.getElementById('perspektiven').scrollIntoView();
    }
  };
  show(panels[0].id);
  fromHash();
  window.addEventListener('hashchange', fromHash);
})();
});
