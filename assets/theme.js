/* Apply saved theme before rendering; dark is the first-visit default. */
(function () {
  var theme='dark';
  try { if (localStorage.getItem('amerivora-theme')==='light') theme='light'; } catch (_) {}
  document.documentElement.dataset.theme=theme;
})();
