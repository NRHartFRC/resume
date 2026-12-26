// The skills bars already provide the text equivalent of each radar.
(() => {
  const section = document.querySelector('.resume-radars');
  if (!section || !window.Chart) return;

  // Optional per-category radar_color in _data/data.yml, e.g. "#3564B4".
  const palette = [
    '#3564B4', '#008578', '#8054AC', '#BE571E', '#B13C68',
    '#15769B', '#548038', '#A67205', '#5156BC', '#A44436'
  ];
  const canvases = [...section.querySelectorAll('canvas')];
  if (!canvases.length) return;
  // Earlier includes hide the whole section until Chart.js loads.
  section.hidden = false;
  const colors = canvases.map(c => (c.dataset.color || '').trim().toUpperCase());
  const valid = color => /^#[0-9A-F]{6}$/.test(color);
  const available = palette.filter(color => !colors.includes(color));
  let next = 0;
  const grid = '#d9e2ea';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function wrapLabel(text, limit) {
    const lines = [];
    for (const word of text.split(/\s+/)) {
      const last = lines.length - 1;
      if (last < 0 || lines[last].length + word.length >= limit) lines.push(word);
      else lines[last] += ' ' + word;
    }
    return lines;
  }


  for (const [index, canvas] of canvases.entries()) {
    const card = canvas.closest('.radar-card');
    const body = card?.querySelector('.radar-body');
    if (Chart.getChart(canvas)) continue;
    try {
      const accent = valid(colors[index]) ? colors[index]
        : available.shift() || palette[next++ % palette.length];
      const tools = JSON.parse(canvas.dataset.tools);
      const values = tools.map(tool => {
        const raw = String(tool.level ?? '').trim().replace(/%$/, '').trim();
        return raw ? Number(raw) : NaN;
      });
      if (values.some(v => !Number.isFinite(v) || v < 0 || v > 100) ||
          tools.some(t => !t.name)) throw Error('Check names and levels in data.yml');

      canvas.parentElement.hidden = false;
      body?.classList.add('has-chart');
      const ctx = canvas.getContext('2d');
      new Chart(ctx, {
        type: 'radar',
        // Keep the scale just left of the top spoke, clear of its data points.
        plugins: [{
          id: 'ringLabels',
          afterDatasetsDraw(chart) {
            const r = chart.scales.r;
            const ctx = chart.ctx;
            const size = r.drawingArea < 85 ? 9 : r.drawingArea < 130 ? 10 : 11;
            ctx.save();
            ctx.font = '500 ' + size + 'px ' + getComputedStyle(section).fontFamily;
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(255,255,255,0.93)';
            ctx.fillStyle = '#405368';
            for (const value of [20, 40, 60, 80, 100]) {
              const { x, y } = r.getPointPositionForValue(0, value);
              ctx.strokeText(value + '%', x - 7, y);
              ctx.fillText(value + '%', x - 7, y);
            }
            ctx.restore();
          }
        }],
        data: {
          labels: tools.map(t => t.radar_name || t.name),
          datasets: [{
            data: values,
            fill: true,
            backgroundColor: accent + '29',
            borderColor: accent,
            borderWidth: 2,
            pointBackgroundColor: accent,
            pointBorderColor: '#fff',
            pointBorderWidth: 1.5,
            pointRadius: 3.5,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: accent,
            pointHoverBorderColor: '#fff',
            pointHitRadius: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: reducedMotion ? false : { duration: 650 },
          layout: { padding: 4 },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#203346',
              callbacks: {
                title: items => tools[items[0].dataIndex].name,
                label: item => item.raw + '%'
              }
            }
          },
          scales: {
            r: {
              min: 0, max: 100,
              grid: { color: grid },
              angleLines: { color: grid },
              ticks: { display: false, stepSize: 20 },
              pointLabels: {
                color: '#33485c',
                padding: 6,
                font: context => ({
                  family: getComputedStyle(section).fontFamily,
                  size: context.chart.width < 400 ? 11 : 13,
                  weight: '500'
                }),
                callback: text => wrapLabel(text, canvas.parentElement.clientWidth < 400 ? 11 : 18)
              }
            }
          }
        }
      });
    } catch (error) {
      canvas.parentElement.hidden = true;
      body?.classList.remove('has-chart');
      console.warn('Could not render', card?.querySelector('h3')?.textContent || 'radar', error);
    }
  }
  const note = section.querySelector('.radar-note');
  if (note) note.hidden = !canvases.some(canvas => Chart.getChart(canvas));
})();
