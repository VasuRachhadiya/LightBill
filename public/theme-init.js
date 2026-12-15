(function () {
  try {
    var saved = localStorage.getItem('lightbill:theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    // Ignore storage access errors in restricted environments
  }
})();
