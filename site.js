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
    for (const shot of document.querySelectorAll('[data-shot]')) {
      const path = `docs/images/features/${shot.dataset.shot}-${dark ? 'dark' : 'light'}.png`;
      if (shot.tagName === 'IMG') shot.src = path;
      else if (shot.tagName === 'A') shot.href = path;
    }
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

  const starPrompt = document.getElementById('star-prompt');
  const starClose = document.getElementById('star-prompt-close');
  const starLink = document.getElementById('star-prompt-link');
  const inlineStarLink = document.getElementById('star-inline-link');
  const starConfirm = document.getElementById('star-prompt-confirm');
  let dismissed = false;
  try { dismissed = sessionStorage.getItem('nexmux-star-prompt-dismissed') === 'true'; } catch { /* A private window may deny storage. */ }
  try { dismissed ||= localStorage.getItem('nexmux-star-prompt-completed') === 'true'; } catch { /* The current page can still show the invitation. */ }
  if (!dismissed) {
    let shown = false;
    const show = () => {
      if (shown || dismissed || document.visibilityState !== 'visible') return;
      shown = true;
      starPrompt.hidden = false;
    };
    const featureSection = document.getElementById('features');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setTimeout(show, 8000);
      }, { threshold: 0.05 });
      observer.observe(featureSection);
    }
    setTimeout(show, 30000);
  }
  const dismissStarPrompt = () => {
    dismissed = true;
    starPrompt.hidden = true;
    try { sessionStorage.setItem('nexmux-star-prompt-dismissed', 'true'); } catch { /* The current page still closes the prompt. */ }
  };
  starClose.addEventListener('click', dismissStarPrompt);
  const showStarConfirmation = () => {
    let completed = false;
    try { completed = localStorage.getItem('nexmux-star-prompt-completed') === 'true'; } catch { /* Confirmation can still appear without storage. */ }
    if (completed) return;
    starPrompt.hidden = false;
    starLink.hidden = true;
    starConfirm.hidden = false;
    document.getElementById('star-prompt-message').textContent = 'Если вы поставили звезду, подтвердите это здесь — и напоминание больше не появится.';
  };
  starLink.addEventListener('click', showStarConfirmation);
  inlineStarLink.addEventListener('click', showStarConfirmation);
  starConfirm.addEventListener('click', () => {
    try { localStorage.setItem('nexmux-star-prompt-completed', 'true'); } catch { /* The current page still closes the prompt. */ }
    dismissStarPrompt();
  });
})();
