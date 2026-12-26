// Apply the saved theme before paint to avoid a flash of the wrong theme.
// Loaded by index.html and 404.html; keep in sync with src/composables/useAppTheme.js.
(function () {
  try {
    var m = localStorage.getItem('theme');
    if (['light', 'dark', 'system'].indexOf(m) === -1) m = 'system';
    var dark = m === 'dark' ||
      (m === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  } catch {
    // Storage blocked: main.css falls back to the light theme.
  }
})();
