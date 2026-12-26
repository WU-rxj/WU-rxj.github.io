(() => {
  function setupFilterGroup({ buttonAttr, itemAttr, countId, allLabel, unitLabel }) {
    const buttons = [...document.querySelectorAll(`[${buttonAttr}]`)];
    const items = [...document.querySelectorAll(`[${itemAttr}]`)];
    const countEl = document.getElementById(countId);
    if (!buttons.length || !items.length) return;

    let active = '全部';

    function render() {
      let shown = 0;
      buttons.forEach((btn) => {
        const val = btn.getAttribute(buttonAttr) || '全部';
        btn.setAttribute('aria-pressed', String(val === active));
      });
      items.forEach((el) => {
        const cat = el.dataset.category || '';
        const ok = active === '全部' || cat === active;
        el.hidden = !ok;
        if (ok) shown += 1;
      });
      if (countEl) {
        countEl.textContent =
          active === '全部'
            ? `${allLabel} ${shown} ${unitLabel}`
            : `「${active}」共 ${shown} ${unitLabel}`;
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.getAttribute(buttonAttr) || '全部';
        render();
      });
    });

    render();
  }

  setupFilterGroup({
    buttonAttr: 'data-campus-filter',
    itemAttr: 'data-campus-item',
    countId: 'campus-count',
    allLabel: '当前共展示',
    unitLabel: '项活动与组织工作记录',
  });

  setupFilterGroup({
    buttonAttr: 'data-press-filter',
    itemAttr: 'data-press-item',
    countId: 'press-count',
    allLabel: '当前共收录',
    unitLabel: '篇官方平台与媒体报道',
  });
})();
