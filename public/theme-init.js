// Apply the saved theme before paint to avoid a flash of the wrong theme.
// Loaded by every HTML page; keep in sync with src/composables/useAppTheme.js.
(function () {
  var m = null;
  try {
    m = localStorage.getItem('theme');
  } catch {
    // Storage blocked: follow the system theme.
  }
  var dark = m === 'dark' ||
    (m !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  // English pages offer the Italian version to browsers set to Italian (PageShell.vue).
  if (navigator.language.startsWith('it')) document.documentElement.setAttribute('data-suggest-it', '');
})();
