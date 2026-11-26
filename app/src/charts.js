// Hand-drawn Canvas 2D charts for the Meridia statistics site. No library:
// each function takes a canvas element, a series of {label, value} points
// and draws axes, gridlines, labels and the data, crisp on retina screens.

function setupCanvas(canvas, height) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

function niceMax(maxValue) {
  const power = Math.pow(10, Math.floor(Math.log10(maxValue)));
  const scaled = maxValue / power;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10;
  return step * power;
}

function drawFrame(ctx, width, height, labels, values, unit) {
  const padLeft = 56;
  const padRight = 12;
  const padTop = 14;
  const padBottom = 30;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;
  const rawMin = Math.min(0, ...values);
  const minValue = rawMin < 0 ? -niceMax(-rawMin) : 0;
  const maxValue = niceMax(Math.max(...values, 1));
  const span = maxValue - minValue || 1;
  const yFor = (v) => padTop + plotHeight - ((v - minValue) / span) * plotHeight;
  const xFor = (i) => padLeft + (plotWidth * (labels.length === 1 ? 0.5 : i / (labels.length - 1)));

  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#5a6672';
  ctx.strokeStyle = '#dfe5ea';
  ctx.lineWidth = 1;
  // Gridlines and y labels: four steps from min to max.
  for (let step = 0; step <= 4; step += 1) {
    const v = minValue + (span * step) / 4;
    const y = yFor(v);
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - padRight, y);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(formatNumber(v), padLeft - 8, y + 4);
  }
  // X labels, every other year so they never collide.
  ctx.textAlign = 'center';
  labels.forEach((label, i) => {
    if (i % 2 === 0) ctx.fillText(label, xFor(i), height - 10);
  });
  if (unit) {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#8a949e';
    ctx.fillText(unit, padLeft, 12);
  }
  return { xFor, yFor, padTop, plotHeight, padLeft, plotWidth };
}

export function formatNumber(v) {
  if (Math.abs(v) >= 100) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

export function drawLineChart(canvas, labels, values, unit) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const { xFor, yFor, padTop, plotHeight } = drawFrame(ctx, width, height, labels, values, unit);
  ctx.strokeStyle = '#0e7a6b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => {
    if (i === 0) ctx.moveTo(xFor(i), yFor(v));
    else ctx.lineTo(xFor(i), yFor(v));
  });
  ctx.stroke();
  ctx.fillStyle = '#0e7a6b';
  values.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(xFor(i), yFor(v), 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
  // Value label above the last point only: a first-point label collides
  // with the y-axis tick labels at the chart's left edge.
  ctx.fillStyle = '#12395b';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(formatNumber(values[values.length - 1]), xFor(values.length - 1) - 6, yFor(values[values.length - 1]) - 10);
  void padTop;
  void plotHeight;
}

export function drawBarChart(canvas, labels, values, unit) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const { xFor, yFor, padTop, plotHeight, padLeft, plotWidth } = drawFrame(ctx, width, height, labels, values, unit);
  const slot = plotWidth / labels.length;
  const barWidth = Math.min(42, slot * 0.62);
  values.forEach((v, i) => {
    const x = xFor(i) - barWidth / 2;
    const y = yFor(Math.max(v, 0));
    const base = yFor(Math.min(v, 0));
    ctx.fillStyle = v < 0 ? '#b4452f' : '#0e7a6b';
    ctx.fillRect(x, Math.min(y, base), barWidth, Math.abs(base - y));
    ctx.fillStyle = '#12395b';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(formatNumber(v), xFor(i), (v < 0 ? base : y) + (v < 0 ? 14 : -6));
  });
  void padTop;
  void plotHeight;
  void padLeft;
}

// Horizontal bars for shares and breakdowns: label on the left, bar, value.
export function drawShareBars(canvas, items, valueKey, unit) {
  const rowHeight = 34;
  const height = items.length * rowHeight + 16;
  const { ctx, width } = setupCanvas(canvas, height);
  ctx.clearRect(0, 0, width, height);
  const maxValue = Math.max(...items.map((item) => item[valueKey]), 1);
  const labelWidth = 190;
  const barMax = width - labelWidth - 70;
  ctx.font = '13px system-ui, sans-serif';
  items.forEach((item, i) => {
    const y = 8 + i * rowHeight;
    ctx.fillStyle = '#12395b';
    ctx.textAlign = 'left';
    ctx.fillText(item.label || item.sector || item.item || item.partner, 0, y + 17);
    const barWidth = Math.max(2, (item[valueKey] / maxValue) * barMax);
    ctx.fillStyle = '#0e7a6b';
    ctx.fillRect(labelWidth, y + 4, barWidth, 18);
    ctx.fillStyle = '#5a6672';
    ctx.fillText(formatNumber(item[valueKey]) + (unit ? ' ' + unit : ''), labelWidth + barWidth + 8, y + 17);
  });
}
