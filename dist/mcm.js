(() => {
  const slider = document.getElementById('mcm-week');
  const weekOut = document.getElementById('week-number');
  const judgeOut = document.getElementById('judge-weight');
  const fanOut = document.getElementById('fan-weight');
  const stageOut = document.getElementById('stage-label');
  const bar = document.getElementById('judge-share');

  if (!slider || !judgeOut || !fanOut || !bar) return;

  const fmt = new Intl.NumberFormat('zh-CN', { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });

  function update() {
    const w = Number(slider.value);
    const judge = Math.min(0.40 + 0.045 * (w - 1), 0.80);
    const fan = 1 - judge;
    weekOut.value = `第 ${w} 周`;
    judgeOut.textContent = fmt.format(judge);
    fanOut.textContent = fmt.format(fan);
    bar.style.width = `${(judge * 100).toFixed(1)}%`;

    if (stageOut) {
      if (w <= 3) stageOut.textContent = '前期热度积累';
      else if (w <= 7) stageOut.textContent = '中段权重均衡';
      else stageOut.textContent = '后期专业定调';
    }
    slider.setAttribute('aria-valuetext', `第 ${w} 周，评委权重 ${fmt.format(judge)}，观众权重 ${fmt.format(fan)}`);
  }

  slider.addEventListener('input', update);
  update();
})();
