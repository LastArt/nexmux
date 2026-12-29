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

  const imageDialog = document.getElementById('image-dialog');
  const dialogImage = document.getElementById('image-dialog-image');
  const fitImageDialog = (width) => { imageDialog.style.width = `${Math.min(1500, Math.max(460, width || 700))}px`; };
  dialogImage.addEventListener('load', () => { if (imageDialog.open) fitImageDialog(dialogImage.naturalWidth); });
  let imageReturnFocus;
  for (const imageLink of document.querySelectorAll('#showcase-link, .feature-shot-link')) {
    imageLink.setAttribute('aria-haspopup', 'dialog');
    imageLink.addEventListener('click', (event) => {
      event.preventDefault();
      const sourceImage = imageLink.querySelector('img');
      imageReturnFocus = imageLink;
      dialogImage.src = imageLink.href;
      dialogImage.alt = sourceImage.alt;
      document.getElementById('image-dialog-title').textContent = imageLink.closest('article')?.querySelector('h3')?.textContent || 'Рабочее окно nexmux';
      fitImageDialog(sourceImage.naturalWidth || dialogImage.naturalWidth);
      imageDialog.showModal();
      document.getElementById('image-dialog-close').focus();
    });
  }
  document.getElementById('image-dialog-close').addEventListener('click', () => imageDialog.close());
  imageDialog.addEventListener('click', (event) => { if (event.target === imageDialog) imageDialog.close(); });
  imageDialog.addEventListener('close', () => imageReturnFocus?.focus());

  const starPrompt = document.getElementById('star-prompt');
  const starClose = document.getElementById('star-prompt-close');
  const starLink = document.getElementById('star-prompt-link');
  const inlineStarLink = document.getElementById('star-inline-link');
  const starConfirm = document.getElementById('star-prompt-confirm');
  let dismissed = false;
  let completed = false;
  let visited = false;
  try { dismissed = sessionStorage.getItem('nexmux-star-prompt-dismissed') === 'true'; } catch { /* A private window may deny storage. */ }
  try {
    completed = localStorage.getItem('nexmux-star-prompt-completed') === 'true';
    visited = localStorage.getItem('nexmux-star-prompt-visited') === 'true';
  } catch { /* The invitation still works for this page. */ }
  const renderStarPrompt = () => {
    starPrompt.hidden = completed || dismissed;
    starLink.hidden = visited;
    starConfirm.hidden = !visited;
  };
  renderStarPrompt();
  const markStarVisit = () => {
    if (completed) return;
    visited = true;
    dismissed = false;
    try { localStorage.setItem('nexmux-star-prompt-visited', 'true'); } catch { /* The button still updates on this page. */ }
    try { sessionStorage.removeItem('nexmux-star-prompt-dismissed'); } catch { /* The invitation still reopens on this page. */ }
    renderStarPrompt();
  };
  starClose.addEventListener('click', () => {
    dismissed = true;
    try { sessionStorage.setItem('nexmux-star-prompt-dismissed', 'true'); } catch { /* The invitation still closes on this page. */ }
    renderStarPrompt();
  });
  starLink.addEventListener('click', markStarVisit);
  inlineStarLink.addEventListener('click', markStarVisit);
  starConfirm.addEventListener('click', () => {
    completed = true;
    try { localStorage.setItem('nexmux-star-prompt-completed', 'true'); } catch { /* The current page still closes the prompt. */ }
    renderStarPrompt();
  });
})();
