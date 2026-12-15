// Pure SVG chart renderer for Describe Image tasks (theme-aware, accessible, crisp at any DPI).

function escapeXmlChars(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderDescribeImageSvg(chartSpec) {
  if (!chartSpec || !chartSpec.type) {
    return '<p class="muted-note">Diagram tidak tersedia.</p>';
  }

  const title = escapeXmlChars(chartSpec.title || 'Chart');

  if (chartSpec.type === 'horizontalBar') {
    const items = chartSpec.items || [];
    const maxVal = Math.max(...items.map((d) => d.value), 1);
    const height = 70 + items.length * 46;
    const rows = items
      .map((item, idx) => {
        const y = 58 + idx * 46;
        const barW = Math.max(12, Math.round((item.value / maxVal) * 290));
        return `
          <text x="16" y="${y + 18}" class="svg-label">${escapeXmlChars(item.label)}</text>
          <rect x="195" y="${y + 4}" width="${barW}" height="22" rx="4" class="svg-bar-primary"></rect>
          <text x="${203 + barW}" y="${y + 19}" class="svg-value">${escapeXmlChars(item.display || String(item.value))}</text>
        `;
      })
      .join('');

    return `
      <svg class="di-svg" viewBox="0 0 580 ${height}" width="580" height="${height}" role="img" aria-label="${title}">
        <title>${title}</title>
        <rect x="1" y="1" width="578" height="${height - 2}" rx="8" class="svg-frame"></rect>
        <text x="16" y="32" class="svg-title">${title}</text>
        <line x1="195" y1="48" x2="195" y2="${height - 18}" class="svg-axis"></line>
        ${rows}
      </svg>
    `;
  }

  if (chartSpec.type === 'groupedBar') {
    const cats = chartSpec.categories || [];
    const height = 300;
    const baseY = 242;
    const maxY = 100;
    const scaleY = 165 / maxY;
    const gridLines = [0, 25, 50, 75, 100]
      .map((tick) => {
        const y = Math.round(baseY - tick * scaleY);
        return `
          <line x1="56" y1="${y}" x2="548" y2="${y}" class="svg-grid"></line>
          <text x="46" y="${y + 4}" text-anchor="end" class="svg-tick">${tick}%</text>
        `;
      })
      .join('');

    const bars = cats
      .map((cat, idx) => {
        const groupX = 82 + idx * 92;
        const hA = Math.round(cat.a * scaleY);
        const hB = Math.round(cat.b * scaleY);
        return `
          <rect x="${groupX}" y="${baseY - hA}" width="26" height="${hA}" rx="3" class="svg-bar-primary"></rect>
          <text x="${groupX + 13}" y="${baseY - hA - 5}" text-anchor="middle" class="svg-small-val">${cat.a}</text>
          <rect x="${groupX + 30}" y="${baseY - hB}" width="26" height="${hB}" rx="3" class="svg-bar-secondary"></rect>
          <text x="${groupX + 43}" y="${baseY - hB - 5}" text-anchor="middle" class="svg-small-val">${cat.b}</text>
          <text x="${groupX + 28}" y="${baseY + 20}" text-anchor="middle" class="svg-label">${escapeXmlChars(cat.label)}</text>
        `;
      })
      .join('');

    return `
      <svg class="di-svg" viewBox="0 0 580 ${height}" width="580" height="${height}" role="img" aria-label="${title}">
        <title>${title}</title>
        <rect x="1" y="1" width="578" height="${height - 2}" rx="8" class="svg-frame"></rect>
        <text x="20" y="30" class="svg-title">${title}</text>
        <rect x="370" y="18" width="12" height="12" rx="2" class="svg-bar-primary"></rect>
        <text x="388" y="29" class="svg-legend">${escapeXmlChars(chartSpec.seriesAName || 'A')}</text>
        <rect x="460" y="18" width="12" height="12" rx="2" class="svg-bar-secondary"></rect>
        <text x="478" y="29" class="svg-legend">${escapeXmlChars(chartSpec.seriesBName || 'B')}</text>
        ${gridLines}
        <line x1="56" y1="${baseY}" x2="548" y2="${baseY}" class="svg-axis"></line>
        ${bars}
      </svg>
    `;
  }

  if (chartSpec.type === 'lineChart') {
    const xLabels = chartSpec.xLabels || [];
    const series = chartSpec.series || [];
    const allVals = series.flatMap((s) => s.values);
    const maxVal = Math.max(...allVals, 100);
    const ceilMax = Math.ceil(maxVal / 50) * 50;
    const height = 310;
    const baseY = 250;
    const leftX = 62;
    const rightX = 540;
    const stepX = (rightX - leftX) / Math.max(1, xLabels.length - 1);
    const scaleY = 170 / ceilMax;
    const lineClasses = ['svg-line-1', 'svg-line-2', 'svg-line-3'];
    const dotClasses = ['svg-dot-1', 'svg-dot-2', 'svg-dot-3'];

    const grid = [0, 0.25, 0.5, 0.75, 1]
      .map((frac) => {
        const val = Math.round(ceilMax * frac);
        const y = Math.round(baseY - val * scaleY);
        return `
          <line x1="${leftX}" y1="${y}" x2="${rightX}" y2="${y}" class="svg-grid"></line>
          <text x="${leftX - 10}" y="${y + 4}" text-anchor="end" class="svg-tick">${val}${escapeXmlChars(chartSpec.unit || '')}</text>
        `;
      })
      .join('');

    const xTicks = xLabels
      .map((lbl, idx) => `<text x="${Math.round(leftX + idx * stepX)}" y="${baseY + 22}" text-anchor="middle" class="svg-label">${escapeXmlChars(lbl)}</text>`)
      .join('');

    const linesSvg = series
      .map((s, sIdx) => {
        const pts = s.values.map((v, i) => `${Math.round(leftX + i * stepX)},${Math.round(baseY - v * scaleY)}`);
        const dots = s.values
          .map((v, i) => {
            const cx = Math.round(leftX + i * stepX);
            const cy = Math.round(baseY - v * scaleY);
            return `<circle cx="${cx}" cy="${cy}" r="4.5" class="${dotClasses[sIdx % 3]}"></circle>`;
          })
          .join('');
        return `
          <polyline fill="none" stroke-width="3" points="${pts.join(' ')}" class="${lineClasses[sIdx % 3]}"></polyline>
          ${dots}
        `;
      })
      .join('');

    const legend = series
      .map((s, idx) => {
        const lx = 20 + idx * 175;
        return `
          <rect x="${lx}" y="46" width="14" height="4" rx="2" class="${dotClasses[idx % 3]}"></rect>
          <text x="${lx + 20}" y="52" class="svg-legend">${escapeXmlChars(s.name)}</text>
        `;
      })
      .join('');

    return `
      <svg class="di-svg" viewBox="0 0 580 ${height}" width="580" height="${height}" role="img" aria-label="${title}">
        <title>${title}</title>
        <rect x="1" y="1" width="578" height="${height - 2}" rx="8" class="svg-frame"></rect>
        <text x="20" y="30" class="svg-title">${title}</text>
        ${legend}
        ${grid}
        <line x1="${leftX}" y1="${baseY}" x2="${rightX}" y2="${baseY}" class="svg-axis"></line>
        ${xTicks}
        ${linesSvg}
      </svg>
    `;
  }

  if (chartSpec.type === 'pieChart') {
    const items = chartSpec.items || [];
    const total = items.reduce((acc, it) => acc + it.value, 0) || 1;
    const cx = 175;
    const cy = 165;
    const r = 96;
    const sliceClasses = ['svg-slice-1', 'svg-slice-2', 'svg-slice-3', 'svg-slice-4'];
    let angle = -Math.PI / 2;

    const slices = items
      .map((item, idx) => {
        const sliceAngle = (item.value / total) * Math.PI * 2;
        const x1 = cx + r * Math.cos(angle);
        const y1 = cy + r * Math.sin(angle);
        const endAngle = angle + sliceAngle;
        const x2 = cx + r * Math.cos(endAngle);
        const y2 = cy + r * Math.sin(endAngle);
        const largeArc = sliceAngle > Math.PI ? 1 : 0;
        const midAngle = angle + sliceAngle / 2;
        const tx = Math.round(cx + (r * 0.62) * Math.cos(midAngle));
        const ty = Math.round(cy + (r * 0.62) * Math.sin(midAngle));
        angle = endAngle;
        return `
          <path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" class="${sliceClasses[idx % 4]}"></path>
          <text x="${tx}" y="${ty + 4}" text-anchor="middle" class="svg-pie-pct">${item.value}%</text>
        `;
      })
      .join('');

    const legend = items
      .map((item, idx) => {
        const y = 98 + idx * 36;
        return `
          <rect x="315" y="${y - 11}" width="14" height="14" rx="3" class="${sliceClasses[idx % 4]}"></rect>
          <text x="338" y="${y}" class="svg-label">${escapeXmlChars(item.label)} (${item.value}%)</text>
        `;
      })
      .join('');

    return `
      <svg class="di-svg" viewBox="0 0 580 290" width="580" height="290" role="img" aria-label="${title}">
        <title>${title}</title>
        <rect x="1" y="1" width="578" height="288" rx="8" class="svg-frame"></rect>
        <text x="20" y="32" class="svg-title">${title}</text>
        ${slices}
        ${legend}
      </svg>
    `;
  }

  if (chartSpec.type === 'processFlow') {
    const steps = chartSpec.steps || [];
    const height = 74 + steps.length * 52;
    const nodes = steps
      .map((st, idx) => {
        const y = 54 + idx * 52;
        const arrow = idx < steps.length - 1
          ? `<line x1="290" y1="${y + 38}" x2="290" y2="${y + 50}" class="svg-axis" marker-end="url(#di-arrow)"></line>`
          : '';
        return `
          <rect x="44" y="${y}" width="492" height="38" rx="6" class="svg-node"></rect>
          <text x="60" y="${y + 23}" class="svg-node-title">${escapeXmlChars(st.step)}</text>
          <text x="210" y="${y + 23}" class="svg-label">${escapeXmlChars(st.detail)}</text>
          ${arrow}
        `;
      })
      .join('');

    return `
      <svg class="di-svg" viewBox="0 0 580 ${height}" width="580" height="${height}" role="img" aria-label="${title}">
        <title>${title}</title>
        <defs>
          <marker id="di-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" class="svg-arrow-fill"></path>
          </marker>
        </defs>
        <rect x="1" y="1" width="578" height="${height - 2}" rx="8" class="svg-frame"></rect>
        <text x="20" y="32" class="svg-title">${title}</text>
        ${nodes}
      </svg>
    `;
  }

  if (chartSpec.type === 'dataTable') {
    const headers = chartSpec.headers || [];
    const rows = chartSpec.rows || [];
    const colW = Math.floor(540 / Math.max(1, headers.length));
    const height = 94 + rows.length * 42;

    const headSvg = headers
      .map((h, i) => `<text x="${28 + i * colW}" y="70" class="svg-node-title">${escapeXmlChars(h)}</text>`)
      .join('');

    const rowsSvg = rows
      .map((row, rIdx) => {
        const y = 84 + rIdx * 42;
        const cells = row
          .map((cell, cIdx) => `<text x="${28 + cIdx * colW}" y="${y + 25}" class="svg-label">${escapeXmlChars(cell)}</text>`)
          .join('');
        return `
          <line x1="20" y1="${y}" x2="560" y2="${y}" class="svg-grid"></line>
          ${cells}
        `;
      })
      .join('');

    return `
      <svg class="di-svg" viewBox="0 0 580 ${height}" width="580" height="${height}" role="img" aria-label="${title}">
        <title>${title}</title>
        <rect x="1" y="1" width="578" height="${height - 2}" rx="8" class="svg-frame"></rect>
        <text x="20" y="32" class="svg-title">${title}</text>
        <rect x="20" y="46" width="540" height="36" rx="4" class="svg-node"></rect>
        ${headSvg}
        ${rowsSvg}
      </svg>
    `;
  }

  return '<p class="muted-note">Tipe grafik belum didukung.</p>';
}
