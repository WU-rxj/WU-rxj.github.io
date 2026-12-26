(() => {
  const form = document.getElementById('project-filters');
  const search = document.getElementById('project-query');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const items = [...document.querySelectorAll('[data-project]')];
  const count = document.getElementById('project-count');
  const empty = document.getElementById('project-empty');

  if (!form || !items.length) return;

  const url = new URL(window.location.href);
  let activeCat = url.searchParams.get('category') || '';
  if (!buttons.some((b) => b.dataset.filter === activeCat)) activeCat = '';
  search.value = url.searchParams.get('q') || '';

  const normalize = (s) => String(s || '').normalize('NFKC').toLowerCase().replace(/\s+/g, '');

  function render() {
    const q = normalize(search.value);
    let shown = 0;

    for (const btn of buttons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === activeCat));
    }

    for (const item of items) {
      const catOk = !activeCat || item.dataset.category === activeCat;
      const textOk = !q || normalize(item.dataset.search).includes(q);
      const visible = catOk && textOk;
      item.hidden = !visible;
      if (visible) shown += 1;
    }

    count.textContent = activeCat
      ? `「${activeCat}」下共 ${shown} 项作品与经历`
      : `当前共显示 ${shown} 项作品与经历`;
    empty.hidden = shown > 0;

    if (activeCat) url.searchParams.set('category', activeCat);
    else url.searchParams.delete('category');
    if (search.value.trim()) url.searchParams.set('q', search.value.trim());
    else url.searchParams.delete('q');
    if (window.location.protocol !== 'file:') {
      window.history.replaceState(null, '', url);
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.filter || '';
      render();
    });
  });

  form.addEventListener('submit', (e) => e.preventDefault());
  search.addEventListener('input', render);
  render();
})();
