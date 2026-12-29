(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const image = document.getElementById('showcase-image');
  const link = document.getElementById('showcase-link');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const requested = new URLSearchParams(location.search).get('theme');
  let saved;
  try { saved = localStorage.getItem('nexmux-site-theme'); } catch { /* Private mode may deny storage. */ }

  function setTheme(theme) {
    const dark = theme === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
    button.querySelector('.theme-label').textContent = dark ? 'Светлая тема' : 'Тёмная тема';
    const screenshot = `docs/images/workspace-${dark ? 'dark' : 'light'}.png?v=0.7.4`;
    image.src = screenshot;
    link.href = screenshot;
    themeMeta.content = dark ? '#151b24' : '#f5f8fb';
  }

  setTheme(requested === 'light' || requested === 'dark' ? requested : saved === 'dark' ? 'dark' : 'light');
  button.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try { localStorage.setItem('nexmux-site-theme', theme); } catch { /* Theme still works without storage. */ }
    try {
      const url = new URL(location.href);
      url.searchParams.set('theme', theme);
      history.replaceState(history.state, '', url);
    } catch { /* The selected theme still works without URL updates. */ }
  });
})();
