(() => {
  const root = document.documentElement;
  const storageKey = 'ricky-ren-portfolio-v2-theme';
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  let theme = 'light';
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'dark' || saved === 'light') {
      theme = saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments.
  }

  function applyTheme(next) {
    theme = next;
    root.dataset.theme = theme;
    if (themeMeta) {
      themeMeta.content = theme === 'dark' ? '#0e141b' : '#f7f8fa';
    }
    const btn = document.getElementById('theme-switch');
    if (btn) {
      const label = theme === 'dark' ? '浅色' : '深色';
      const span = btn.querySelector('.theme-label');
      if (span) span.textContent = label;
      btn.setAttribute('aria-label', `切换至${label}外观`);
    }
  }

  applyTheme(theme);

  document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-switch');
    if (themeBtn) {
      applyTheme(theme);
      themeBtn.addEventListener('click', () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
          localStorage.setItem(storageKey, next);
        } catch {
          // Non-fatal
        }
      });
    }

    // Mobile drawer toggle
    const menuBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', String(!expanded));
        drawer.hidden = expanded;
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.hidden) {
          menuBtn.setAttribute('aria-expanded', 'false');
          drawer.hidden = true;
          menuBtn.focus();
        }
      });
    }

    // Lightbox modal for charts and real photography
    const triggers = document.querySelectorAll('.lightbox-trigger');
    if (triggers.length) {
      const modal = document.createElement('div');
      modal.className = 'lightbox';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', '图片预览');
      modal.hidden = true;
      modal.innerHTML = `
        <div class="lightbox-inner">
          <div class="lightbox-bar">
            <span id="lightbox-caption"></span>
            <button type="button" class="icon-btn" id="lightbox-close" aria-label="关闭大图预览">关闭</button>
          </div>
          <div class="lightbox-img-wrap">
            <img id="lightbox-img" alt="">
          </div>
        </div>
      `;
      document.body.append(modal);

      const img = modal.querySelector('#lightbox-img');
      const cap = modal.querySelector('#lightbox-caption');
      const closeBtn = modal.querySelector('#lightbox-close');
      let lastTrigger = null;

      function closeModal() {
        modal.hidden = true;
        img.removeAttribute('src');
        document.body.style.overflow = '';
        if (lastTrigger) lastTrigger.focus();
      }

      triggers.forEach((btn) => {
        btn.addEventListener('click', () => {
          lastTrigger = btn;
          img.src = btn.dataset.src || '';
          img.alt = btn.dataset.caption || '';
          cap.textContent = btn.dataset.caption || '';
          modal.hidden = false;
          document.body.style.overflow = 'hidden';
          closeBtn.focus();
        });
      });

      closeBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
      });
    }
  });
})();
