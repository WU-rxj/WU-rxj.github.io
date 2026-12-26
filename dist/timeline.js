(() => {
  const buttons = [...document.querySelectorAll('[data-timeline-filter]')];
  const entries = [...document.querySelectorAll('[data-timeline-entry]')];
  const count = document.getElementById('timeline-count');
  if (!buttons.length || !entries.length) return;

  let active = '全部';

  function render() {
    let shown = 0;
    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.timelineFilter === active));
    });
    entries.forEach((el) => {
      const ok = active === '全部' || el.dataset.category === active;
      el.hidden = !ok;
      if (ok) shown += 1;
    });
    if (count) {
      count.textContent = active === '全部'
        ? `共记录 ${shown} 个阶段节点（2024.08 — 2026.12）`
        : `「${active}」共 ${shown} 个节点`;
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      active = btn.dataset.timelineFilter || '全部';
      render();
    });
  });

  render();
})();
