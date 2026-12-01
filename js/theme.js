/* Local appearance preference, independent of analytics and learning progress. */
(() => {
  'use strict';
  const key = 'braille-learning:theme';
  const root = document.documentElement;
  let theme = 'light';
  try { if (localStorage.getItem(key) === 'dark') theme = 'dark'; } catch (_) {}
  function apply() {
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#142331' : '#173954';
    const button = document.getElementById('theme-toggle');
    if (button) {
      button.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    apply();
    if (button) {
      button.hidden = false;
      button.addEventListener('click', () => {
        theme = theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(key, theme); } catch (_) {}
        apply();
      });
    }
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      theme = event.newValue === 'dark' ? 'dark' : 'light';
      apply();
    }
  });
})();
