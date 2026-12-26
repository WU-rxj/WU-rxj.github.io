(() => {
  const dataEl = document.getElementById('transcript-data');
  const form = document.getElementById('course-filters');
  const query = document.getElementById('course-query');
  const termSelect = document.getElementById('course-term');
  const catSelect = document.getElementById('course-category');
  const count = document.getElementById('course-count');
  const table = document.getElementById('course-table');
  const rows = document.getElementById('course-rows');
  const details = document.getElementById('transcript');

  if (!dataEl || !form || !rows) return;
  const semesters = JSON.parse(dataEl.textContent);

  const normalize = (v) => String(v || '').normalize('NFKC').toLowerCase().replace(/\s+/g, '');

  function render() {
    const q = normalize(query.value);
    const termVal = termSelect.value;
    const catVal = catSelect.value;
    const frag = document.createDocumentFragment();
    let matches = 0;

    for (const { term, courses } of semesters) {
      if (termVal && termVal !== term) continue;
      for (const [name, category, credit, grade] of courses) {
        if (catVal && catVal !== category) continue;
        if (q && !normalize(name).includes(q)) continue;

        const tr = document.createElement('tr');
        const cells = [name, term, category, String(credit), String(grade)];
        cells.forEach((val, idx) => {
          const td = document.createElement('td');
          td.textContent = val;
          if (idx === 4) td.className = 'score-col';
          tr.append(td);
        });
        frag.append(tr);
        matches += 1;
      }
    }

    rows.replaceChildren(frag);
    count.textContent = matches ? `共匹配 ${matches} 条课程记录` : '未找到符合筛选条件的课程，可清空关键词重试。';
    table.hidden = matches === 0;
  }

  form.addEventListener('submit', (e) => e.preventDefault());
  query.addEventListener('input', render);
  termSelect.addEventListener('change', render);
  catSelect.addEventListener('change', render);
  render();

  function openIfAnchored() {
    if (window.location.hash === '#transcript' && details) {
      details.open = true;
    }
  }
  openIfAnchored();
  window.addEventListener('hashchange', openIfAnchored);
})();
