    (() => {
      const tabs = [...document.querySelectorAll('.showcase-tab')];
      const list = document.querySelector('.showcase-tabs');
      const image = document.getElementById('showcase-image');
      const link = document.getElementById('showcase-link');
      const panel = document.getElementById('showcase-panel');
      const caption = document.querySelector('.showcase-caption');
      const title = document.getElementById('showcase-title');
      const description = document.getElementById('showcase-description');
      list.hidden = false;
      function select(tab, focus = false) {
        tabs.forEach(item => { const active = item === tab; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1; });
        image.src = tab.dataset.image;
        image.alt = `${tab.dataset.title}: ${tab.dataset.description}`;
        link.href = tab.dataset.image;
        link.setAttribute('aria-label', `Открыть снимок «${tab.dataset.title}» в полном размере`);
        title.textContent = tab.dataset.title;
        description.textContent = tab.dataset.description;
        const overview = tab.dataset.overview === 'true';
        panel.classList.toggle('overview', overview);
        caption.classList.toggle('overview', overview);
        requestAnimationFrame(() => { if (window.innerWidth <= 620) panel.scrollLeft = overview ? 0 : tab.dataset.position === 'right' ? panel.scrollWidth : (panel.scrollWidth - panel.clientWidth) / 2; });
        if (focus) tab.focus();
      }
      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => select(tab));
        tab.addEventListener('keydown', event => {
          const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length : event.key === 'ArrowLeft' ? (index - 1 + tabs.length) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : -1;
          if (next < 0) return;
          event.preventDefault(); select(tabs[next], true);
        });
      });
      select(tabs[0]);
      for (const tab of tabs.slice(1)) { const preload = new Image(); preload.src = tab.dataset.image; }
    })();
