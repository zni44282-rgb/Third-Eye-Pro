/* ============================================================================
 * table.js (v3) — Trisakka SVG Charts, Tables, Full Graha Bala + Cards,
 * Bhava Bala Bell-Curves, Dasha & Readings Renderers
 * ============================================================================ */
(function (global) {
  'use strict';

  const EAST_BOXES = [
    [0.5, 0.165, 0.275, 0.27], [0.25, 0.12, 0.175, 0.175], [0.085, 0.22, 0.15, 0.21],
    [0.165, 0.5, 0.27, 0.285], [0.085, 0.78, 0.15, 0.21], [0.25, 0.88, 0.175, 0.175],
    [0.5, 0.835, 0.275, 0.27], [0.75, 0.88, 0.175, 0.175], [0.915, 0.78, 0.15, 0.21],
    [0.835, 0.5, 0.27, 0.285], [0.915, 0.22, 0.15, 0.21], [0.75, 0.12, 0.175, 0.175]
  ];
  const NORTH_BOXES = [
    [0.5, 0.21, 0.19, 0.17], [0.27, 0.12, 0.19, 0.17], [0.13, 0.28, 0.19, 0.17],
    [0.22, 0.5, 0.19, 0.17], [0.13, 0.72, 0.19, 0.17], [0.27, 0.88, 0.19, 0.17],
    [0.5, 0.79, 0.19, 0.17], [0.73, 0.88, 0.19, 0.17], [0.87, 0.72, 0.19, 0.17],
    [0.78, 0.5, 0.19, 0.17], [0.87, 0.28, 0.19, 0.17], [0.73, 0.12, 0.19, 0.17]
  ];
  const SOUTH_CELLS = [
    [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3],
    [2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0]
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  function norm360(x) {
    const r = x % 360;
    return r < 0 ? r + 360 : r;
  }

  function mmDigits(s, en) {
    if (en) return String(s);
    return String(s).replace(/[0-9]/g, d => '၀၁၂၃၄၅၆၇၈၉'[Number(d)]);
  }

  function fmtDeg(deg) {
    const t = norm360(deg) % 30;
    let d = Math.floor(t);
    let m = Math.round((t - d) * 60);
    if (m === 60) { d = (d + 1) % 30; m = 0; }
    return `${String(d).padStart(2, '0')}°${String(m).padStart(2, '0')}'`;
  }

  function fmtDate(ms, tzHours) {
    const d = new Date(ms + (Number(tzHours) || 0) * 3600000);
    return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`;
  }

  function line(x1, y1, x2, y2) {
    return `<path d="M${x1} ${y1}L${x2} ${y2}"/>`;
  }

  function buildTokensBySign(items, signIdx, cfg, en, showSignLabel) {
    const list = items
      .filter(it => it.sign === signIdx)
      .sort((a, b) => {
        if (a.kind === 'asc' && b.kind !== 'asc') return -1;
        if (b.kind === 'asc' && a.kind !== 'asc') return 1;
        return signIdx >= 8 ? (b.degInSign - a.degInSign) : (a.degInSign - b.degInSign);
      });
    if (showSignLabel) {
      list.unshift({ text: en ? cfg.signs[signIdx].en.slice(0, 3) : cfg.signs[signIdx].mm, kind: 'sign' });
    }
    return list;
  }

  function renderBoxTokens(tokens, box, compact) {
    if (!tokens.length) return '';
    const [cx, cy, bw, bh] = box;
    const x = cx * 420;
    const y = cy * 420;
    const hPx = bh * 420 - 6;
    const wPx = bw * 420 - 6;
    const maxLen = Math.max(...tokens.map(t => t.text.length), 2);
    const baseFont = compact
      ? (tokens.length > 7 ? 5.6 : tokens.length > 5 ? 6.5 : tokens.length > 3 ? 7.6 : 9)
      : Math.max(6.2, Math.min(11.8, (hPx / tokens.length) * 0.72, (wPx / maxLen) * 1.55));
    const step = Math.min(compact ? baseFont + 1.4 : baseFont + 1.2, hPx / tokens.length);
    const startY = y - ((tokens.length - 1) * step) / 2;
    return tokens.map((tok, i) => {
      const fs = tok.kind === 'sign' ? Math.max(6.5, baseFont * 0.85) : baseFont;
      return `<text x="${x.toFixed(1)}" y="${(startY + i * step).toFixed(1)}" class="chart-token ${tok.kind}" font-size="${fs.toFixed(1)}">${esc(tok.text)}</text>`;
    }).join('');
  }

  function renderChartSVG(opts) {
    const { items, ascSign, style, themeName, centerLabel, subLabel, cfg, en } = opts;
    const theme = (cfg.chartThemes && cfg.chartThemes[themeName]) || cfg.chartThemes.Classic;
    const openSvg = `<svg class="kp-chart" viewBox="0 0 420 420" role="img" aria-label="${esc(centerLabel)}" style="--chart-bg:${theme.background};--chart-ink:${theme.ink};--chart-line:${theme.line};--chart-accent:${theme.accent};--chart-planet:${theme.planet}"><rect width="420" height="420" rx="10" class="chart-background"/>`;

    if (style === 'North Indian') {
      const grid = `<path d="M0 0H420V420H0Z M210 0L420 210L210 420L0 210Z M0 0L420 420 M420 0L0 420" class="chart-grid"/>`;
      const content = NORTH_BOXES.map((box, hIdx) => {
        const sIdx = (ascSign + hIdx) % 12;
        return renderBoxTokens(buildTokensBySign(items, sIdx, cfg, en, true), box, true);
      }).join('');
      return openSvg + grid + content + '</svg>';
    }

    if (style === 'South Indian') {
      const lines = [];
      for (let i = 1; i < 4; i++) lines.push(line(i * 105, 0, i * 105, 420), line(0, i * 105, 420, i * 105));
      const grid = `<path d="M0 0H420V420H0Z" class="chart-grid"/><g class="chart-grid">${lines.join('')}</g><rect x="105" y="105" width="210" height="210" fill="${theme.background}" stroke="${theme.line}" stroke-width="1.35"/>`;
      const content = SOUTH_CELLS.map(([col, row], sIdx) =>
        renderBoxTokens(buildTokensBySign(items, sIdx, cfg, en, true), [(col + 0.5) / 4, (row + 0.5) / 4, 0.24, 0.24], true)
      ).join('');
      const center = `<text x="210" y="205" class="chart-center">${esc(centerLabel)}</text>${subLabel ? `<text x="210" y="226" class="chart-caption">${esc(subLabel)}</text>` : ''}`;
      return openSvg + grid + center + content + '</svg>';
    }

    if (style === 'Circular') {
      const cx = 210, cy = 210, rOut = 188, rMid = 148, rIn = 78;
      const rings = `<circle cx="${cx}" cy="${cy}" r="${rOut}" class="chart-grid"/><circle cx="${cx}" cy="${cy}" r="${rMid}" class="chart-grid"/><circle cx="${cx}" cy="${cy}" r="${rIn}" class="chart-grid"/>`;
      const spokes = [], labels = [];
      for (let i = 0; i < 12; i++) {
        const ang = ((i - ascSign) * 30 - 105) * Math.PI / 180;
        spokes.push(line((cx + Math.cos(ang) * rIn).toFixed(1), (cy + Math.sin(ang) * rIn).toFixed(1), (cx + Math.cos(ang) * rOut).toFixed(1), (cy + Math.sin(ang) * rOut).toFixed(1)));
        const midAng = ang + 15 * Math.PI / 180;
        const sx = cx + Math.cos(midAng) * ((rOut + rMid) / 2);
        const sy = cy + Math.sin(midAng) * ((rOut + rMid) / 2);
        labels.push(`<text x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" class="chart-token sign" font-size="9.5">${esc(en ? cfg.signs[i].en.slice(0, 3) : cfg.signs[i].mm)}</text>`);
        buildTokensBySign(items, i, cfg, en, false).forEach((tok, idx) => {
          const rad = rMid - 14 - idx * 13;
          if (rad < rIn + 8) return;
          labels.push(`<text x="${(cx + Math.cos(midAng) * rad).toFixed(1)}" y="${(cy + Math.sin(midAng) * rad).toFixed(1)}" class="chart-token ${tok.kind}" font-size="9">${esc(tok.text)}</text>`);
        });
      }
      const center = `<text x="210" y="205" class="chart-center">${esc(centerLabel)}</text>${subLabel ? `<text x="210" y="225" class="chart-caption">${esc(subLabel)}</text>` : ''}`;
      return openSvg + rings + `<g class="chart-grid">${spokes.join('')}</g>` + labels.join('') + center + '</svg>';
    }

    const lines = [
      line(140, 0, 140, 420), line(280, 0, 280, 420),
      line(0, 140, 420, 140), line(0, 280, 420, 280),
      line(0, 0, 140, 140), line(420, 0, 280, 140),
      line(0, 420, 140, 280), line(420, 420, 280, 280)
    ];
    const grid = `<path d="M0 0H420V420H0Z" class="chart-grid"/><g class="chart-grid">${lines.join('')}</g>`;
    const content = EAST_BOXES.map((box, sIdx) =>
      renderBoxTokens(buildTokensBySign(items, sIdx, cfg, en, false), box, false)
    ).join('');
    const center = `<text x="210" y="${subLabel ? 204 : 214}" class="chart-center">${esc(centerLabel)}</text>${subLabel ? `<text x="210" y="224" class="chart-caption">${esc(subLabel)}</text>` : ''}`;
    return openSvg + grid + center + content + '</svg>';
  }

  function buildChartItemsFromLongitudes(planets, ascLon, cfg, en, mode) {
    const items = [];
    const ascSign = Math.floor(norm360(ascLon) / 30);
    items.push({
      sign: ascSign,
      text: `${en ? 'Asc' : 'လ'} ${fmtDeg(ascLon)}`,
      kind: 'asc',
      degInSign: norm360(ascLon) % 30
    });
    planets.forEach(p => {
      const s = mode === 'bhava'
        ? (ascSign + (p.bhavaHouse - 1)) % 12
        : (mode === 'navamsa' ? p.navamsaSign : p.sign);
      const deg = mode === 'navamsa' ? (norm360(p.navamsaLon) % 30) : (norm360(p.lon) % 30);
      const sym = en ? cfg.planets[p.index].shortEn : cfg.planets[p.index].shortMm;
      items.push({
        sign: s,
        text: `${sym} ${fmtDeg(deg)}${p.retro ? 'R' : ''}`,
        kind: p.retro ? 'retro' : 'planet',
        degInSign: deg
      });
    });
    return { items, ascSign };
  }

  function renderBasicInfoHTML(chart, cfg, en) {
    const p = chart.profile;
    const moon = chart.planets[1];
    const maha0 = chart.mahaDasha[0];
    const nakLordIdx = cfg.nakshatras[moon.nakshatra].lord;
    const nakLordName = en ? cfg.planets[nakLordIdx].en : cfg.planets[nakLordIdx].mm;
    const dtStr = `${String(p.day).padStart(2, '0')}/${String(p.month).padStart(2, '0')}/${p.year} ${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}:${String(p.second).padStart(2, '0')}`;
    const locStr = `${p.cityName} (${p.lat}, ${p.lon} · UTC${p.timezone >= 0 ? '+' : ''}${p.timezone})`;

    const rows = [
      [en ? 'Native' : 'ဇာတာရှင်', p.name || (en ? 'Native' : 'ဇာတာရှင်'), false],
      [en ? 'City' : 'မြို့', p.cityName, false],
      [en ? 'Date & Time' : 'ရက်စွဲနှင့်အချိန်', dtStr, false],
      [en ? 'Coordinates' : 'တည်နေရာ', locStr, false],
      [en ? 'Ayanamsa' : 'အယနအံသာ', `${chart.ayanamsa.toFixed(4)}°`, false],
      [en ? 'Lagna' : 'လဂ်', `${en ? cfg.signs[chart.ascSign].en : cfg.signs[chart.ascSign].mm} ${fmtDeg(chart.ascLon)}`, true],
      [en ? 'Moon' : 'စန်း', `${en ? cfg.signs[moon.sign].en : cfg.signs[moon.sign].mm} ${fmtDeg(moon.lon)}`, false],
      [en ? 'Birth Nakshatra' : 'မွေးနက္ခတ်', `${moon.nakshatra + 1} · ${nakLordName}`, false],
      [en ? 'Dasha Balance' : 'ဒသာလက်ကျန်', `${nakLordName} · ${maha0.activeYears.toFixed(2)}`, false]
    ];
    if (chart.myanmarDate) {
      rows.push([en ? 'Myanmar Date' : 'မြန်မာသက္ကရာဇ်', chart.myanmarDate.text, false]);
      if (chart.myanmarDate.astroText) rows.push([en ? 'Traditional Day' : 'ရိုးရာရက်', chart.myanmarDate.astroText, false]);
    }

    return `
      <div class="tri-table-card">
        <h3 class="tri-table-title">${en ? 'Basic Chart Information' : 'အခြေခံအချက်အလက်'}</h3>
        <table class="tri-android-table">
          <thead><tr><th style="width:42%">${en ? 'Category' : 'အမျိုးအစား'}</th><th>${en ? 'Details' : 'အချက်အလက်များ'}</th></tr></thead>
          <tbody>${rows.map(([k, v, acc]) => `<tr${acc ? ' class="accent"' : ''}><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</tbody>
        </table>
      </div>`;
  }

  function renderPlanetsTableHTML(chart, cfg, en) {
    const rows = chart.planets.map((p, idx) => {
      const pMeta = cfg.planets[p.index];
      const signName = en ? cfg.signs[p.sign].en : cfg.signs[p.sign].mm;
      const navName = en ? cfg.signs[p.navamsaSign].en : cfg.signs[p.navamsaSign].mm;
      const starName = en ? cfg.planets[p.lords.starLord].en : cfg.planets[p.lords.starLord].mm;
      const subName = en ? cfg.planets[p.lords.subLord].en : cfg.planets[p.lords.subLord].mm;
      const subSubName = en ? cfg.planets[p.lords.subSubLord].en : cfg.planets[p.lords.subSubLord].mm;
      return `
        <tr${idx === 1 ? ' class="accent"' : ''}>
          <td>${esc(en ? pMeta.en : pMeta.mm)}</td>
          <td>
            <div class="tri-table-cell-multi">
              <span>${esc(signName)} ${fmtDeg(p.lon)}${p.retro ? ' <span class="retro-tag">R</span>' : ''}</span>
              <small>${en ? 'Nak' : 'နက္ခတ်'} ${p.nakshatra + 1}</small>
              <small>${en ? 'Nav' : 'နဝင်း'}: ${esc(navName)} / ${en ? 'House' : 'ဘာဝ'} ${p.bhavaHouse} ${en ? '' : 'တန့်'}</small>
            </div>
          </td>
          <td>
            <div class="tri-table-cell-multi">
              <span>${en ? 'Star' : 'နက္ခတ်သခင်'} ${esc(starName)}</span>
              <span>${en ? 'Sub' : 'ဘုတ္တိ'} ${esc(subName)}</span>
              <span>${en ? 'Sub-Sub' : 'ဝိဘုတ္တိ'} ${esc(subSubName)}</span>
            </div>
          </td>
        </tr>`;
    }).join('');
    return `
      <div class="tri-table-card">
        <h3 class="tri-table-title">${en ? 'Planetary Positions' : 'ဂြိုဟ်တည်ရာဇယား'}</h3>
        <table class="tri-android-table">
          <thead><tr><th style="width:26%">${en ? 'Planet' : 'ဂြိုဟ်'}</th><th style="width:40%">${en ? 'Position' : 'တည်ရာ'}</th><th>${en ? 'Details' : 'အသေးစိတ်'}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  function renderCuspsTableHTML(chart, cfg, en) {
    const rows = chart.cuspDetails.map((c, idx) => {
      const signName = en ? cfg.signs[c.sign].en : cfg.signs[c.sign].mm;
      const starName = en ? cfg.planets[c.lords.starLord].en : cfg.planets[c.lords.starLord].mm;
      const subName = en ? cfg.planets[c.lords.subLord].en : cfg.planets[c.lords.subLord].mm;
      const subSubName = en ? cfg.planets[c.lords.subSubLord].en : cfg.planets[c.lords.subSubLord].mm;
      return `
        <tr${idx === 0 ? ' class="accent"' : ''}>
          <td>${c.house}</td>
          <td><div class="tri-table-cell-multi"><span>${esc(signName)} ${fmtDeg(c.lon)}</span><small>${en ? 'Nak' : 'နက္ခတ်'} ${c.nakshatra + 1}</small></div></td>
          <td><div class="tri-table-cell-multi"><span>${en ? 'Star' : 'နက္ခတ်သခင်'} ${esc(starName)}</span><span>${en ? 'Sub' : 'ဘုတ္တိ'} ${esc(subName)}</span><span>${en ? 'Sub-Sub' : 'ဝိဘုတ္တိ'} ${esc(subSubName)}</span></div></td>
        </tr>`;
    }).join('');
    return `
      <div class="tri-table-card">
        <h3 class="tri-table-title">${en ? 'Bhava Cusps Table' : 'ဘာဝတည်ရာဇယား'}</h3>
        <table class="tri-android-table">
          <thead><tr><th style="width:20%">${en ? 'House' : 'ဘာဝ'}</th><th style="width:42%">${en ? 'Position' : 'တည်ရာ'}</th><th>${en ? 'Details' : 'အသေးစိတ်'}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  function renderNavamsaTableHTML(chart, cfg, en) {
    const ascNavLon = norm360(chart.ascLon * 9);
    const ascNavSign = Math.floor(ascNavLon / 30);
    const ascNavNak = Math.floor(ascNavLon / (360 / 27)) % 27;
    const allRows = [
      { name: en ? 'Ascendant' : 'လဂ်', sign: ascNavSign, lon: ascNavLon, nak: ascNavNak, lord: cfg.nakshatras[ascNavNak].lord, accent: true },
      ...chart.planets.map((p, idx) => {
        const nNak = Math.floor(p.navamsaLon / (360 / 27)) % 27;
        return { name: en ? cfg.planets[p.index].en : cfg.planets[p.index].mm, sign: p.navamsaSign, lon: p.navamsaLon, nak: nNak, lord: cfg.nakshatras[nNak].lord, accent: idx === 1 };
      })
    ];
    return `
      <div class="tri-table-card">
        <h3 class="tri-table-title">${en ? 'Navamsa Positions Table' : 'နဝင်းတည်ရာဇယား'}</h3>
        <table class="tri-android-table">
          <thead><tr><th style="width:30%">${en ? 'Name' : 'အမည်'}</th><th style="width:40%">${en ? 'Navamsa Position' : 'နဝင်းတည်ရာ'}</th><th>${en ? 'Star Lord' : 'နက္ခတ်သခင်'}</th></tr></thead>
          <tbody>${allRows.map(r => `<tr${r.accent ? ' class="accent"' : ''}><td>${esc(r.name)}</td><td><div class="tri-table-cell-multi"><span>${esc(en ? cfg.signs[r.sign].en : cfg.signs[r.sign].mm)} ${fmtDeg(r.lon)}</span><small>${r.nak + 1}</small></div></td><td>${esc(en ? cfg.planets[r.lord].en : cfg.planets[r.lord].mm)}</td></tr>`).join('')}</tbody>
        </table>
      </div>`;
  }

  function renderAspectsTableHTML(chart, cfg, en) {
    const pRows = chart.aspects.map((a, idx) => {
      const pName = en ? cfg.planets[a.planet].en : cfg.planets[a.planet].mm;
      const aspP = a.aspectedPlanets.length ? a.aspectedPlanets.map(it => `${en ? cfg.planets[it.target].en : cfg.planets[it.target].mm} (${it.house})`).join(', ') : '-';
      const conj = a.conjunctions.length ? a.conjunctions.map(i => en ? cfg.planets[i].en : cfg.planets[i].mm).join(', ') : '-';
      return `<tr${idx === 1 ? ' class="accent"' : ''}><td>${esc(pName)}</td><td>${esc(aspP)}</td><td>${esc(conj)}</td></tr>`;
    }).join('');
    const hRows = chart.aspects.map((a, idx) => {
      const pName = en ? cfg.planets[a.planet].en : cfg.planets[a.planet].mm;
      const aspH = a.aspectedHousePairs.map(it => `${it.house} (${it.aspect})`).join(', ');
      return `<tr${idx === 1 ? ' class="accent"' : ''}><td>${esc(pName)}</td><td>${esc(aspH)}</td></tr>`;
    }).join('');
    return `
      <div class="tri-panel-stack">
        <div class="tri-table-card">
          <h3 class="tri-table-title">${en ? 'Planetary Aspects & Conjunctions' : 'ဂြိုဟ်မြင် ဂြိုဟ်ယှဉ်'}</h3>
          <table class="tri-android-table">
            <thead><tr><th style="width:28%">${en ? 'Planet' : 'ဂြိုဟ်'}</th><th style="width:42%">${en ? 'Aspected Planets' : 'မြင်သောဂြိုဟ်'}</th><th>${en ? 'Conjunct' : 'ယှဉ်သောဂြိုဟ်'}</th></tr></thead>
            <tbody>${pRows}</tbody>
          </table>
        </div>
        <div class="tri-table-card">
          <h3 class="tri-table-title">${en ? 'Planetary Aspects to Houses' : 'ဂြိုဟ်မှ ဘာဝများသို့ အမြင်'}</h3>
          <table class="tri-android-table">
            <thead><tr><th style="width:35%">${en ? 'Planet' : 'ဂြိုဟ်'}</th><th>${en ? 'Aspected Houses' : 'မြင်သောဘာဝများ'}</th></tr></thead>
            <tbody>${hRows}</tbody>
          </table>
        </div>
      </div>`;
  }

  // Smooth Overlapping Bell-Curve SVG (matching 1000099807.jpg & 1000099808.jpg)
  function renderBellCurveSVG(items, refLineVal, refLineLabel, en) {
    const n = items.length;
    const w = 540, h = 195, padL = 36, padR = 18, padT = 30, padB = 30;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxVal = Math.max(refLineVal * 1.25, ...items.map(it => it.value)) * 1.08;
    const baseY = h - padB;
    const colW = plotW / n;
    const palette = ['#28a898', '#2a9db8', '#337ec2', '#d99a26', '#4a7de0', '#6c5ce7', '#8b72d9'];

    let refLine = '';
    if (refLineVal > 0) {
      const ry = baseY - (refLineVal / maxVal) * plotH;
      refLine = `
        <line x1="${padL}" y1="${ry.toFixed(1)}" x2="${w - padR}" y2="${ry.toFixed(1)}" stroke="#4f46e5" stroke-width="1.2" opacity="0.72"/>
        <text x="${padL - 5}" y="${(ry + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="#4f46e5" font-weight="700">${esc(refLineLabel)}</text>`;
    }

    const hills = items.map((it, i) => {
      const cx = padL + (i + 0.5) * colW;
      const halfW = colW * 0.68;
      const topY = baseY - (it.value / maxVal) * plotH;
      const col = it.color || palette[i % palette.length];
      const path = `M ${(cx - halfW).toFixed(1)} ${baseY} C ${(cx - halfW * 0.45).toFixed(1)} ${baseY}, ${(cx - halfW * 0.35).toFixed(1)} ${topY.toFixed(1)}, ${cx.toFixed(1)} ${topY.toFixed(1)} C ${(cx + halfW * 0.35).toFixed(1)} ${topY.toFixed(1)}, ${(cx + halfW * 0.45).toFixed(1)} ${baseY}, ${(cx + halfW).toFixed(1)} ${baseY} Z`;
      return `
        <path d="${path}" fill="${col}" opacity="0.83"/>
        <text x="${cx.toFixed(1)}" y="${(topY - 6).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="700" fill="${col}">${esc(mmDigits(it.valueText, en))}</text>
        <circle cx="${cx.toFixed(1)}" cy="${(baseY - 12).toFixed(1)}" r="8" fill="rgba(255,255,255,0.42)"/>
        <text x="${cx.toFixed(1)}" y="${(baseY - 9).toFixed(1)}" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fff">${esc(mmDigits(it.rank, en))}</text>
        <text x="${cx.toFixed(1)}" y="${(baseY + 15).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">${esc(it.label)}</text>`;
    }).join('');

    return `<svg class="tri-bala-wave" viewBox="0 0 ${w} ${h}" role="img">${hills}${refLine}</svg>`;
  }

  // Tab 8: Full Graha Bala (Bell-Curve + 26-row Detailed Table + 7 Planet Interpretation Cards)
  function renderGrahaBalaHTML(chart, cfg, en) {
    const bala = chart.grahaBala;
    const bellItems = bala.map(b => {
      const pMeta = cfg.planets[b.planet];
      const rVal = b.ratioVal;
      return {
        label: en ? pMeta.shortEn : pMeta.shortMm,
        value: rVal,
        valueText: rVal.toFixed(2),
        rank: b.rank,
        color: rVal < 1 ? '#d99a26' : null
      };
    });

    const pHeaders = bala.map(b => `<th>${esc(en ? cfg.planets[b.planet].en : cfg.planets[b.planet].mm)}</th>`).join('');
    const metricRows = [
      [en ? 'Uchcha' : 'ဥစ္စာ', b => b.uchcha.toFixed(2), ''],
      [en ? 'Saptavargaja' : 'သတ္တဝဂ္ဂဇ', b => b.sapta.toFixed(2), ''],
      [en ? 'Ojayugma' : 'အောဇယုဂ္မ', b => b.ojayugma.toFixed(2), ''],
      [en ? 'Kendradi' : 'ကေန္ဒြာဒိ', b => b.kendra.toFixed(2), ''],
      [en ? 'Drekkana' : 'ဒြေက္ကာဏ', b => b.drekkana.toFixed(2), ''],
      [en ? 'Sthana Bala' : 'ဌာနဗလ', b => b.sthana.toFixed(2), 'subtotal'],
      [en ? 'Dig Bala' : 'ဒိဂ်ဗလ', b => b.dig.toFixed(2), 'subtotal'],
      [en ? 'Nathonnatha' : 'နတောန္နတ', b => b.nathonnatha.toFixed(2), ''],
      [en ? 'Paksha' : 'ပက္ခ', b => b.paksha.toFixed(2), ''],
      [en ? 'Tribhaga' : 'တြိဘာဂ', b => b.tribhaga.toFixed(2), ''],
      [en ? 'Abda' : 'အဗ္ဒ', b => b.abda.toFixed(2), ''],
      [en ? 'Masa' : 'မာသ', b => b.masa.toFixed(2), ''],
      [en ? 'Vara' : 'ဝါရ', b => b.vara.toFixed(2), ''],
      [en ? 'Hora' : 'ဟောရာ', b => b.hora.toFixed(2), ''],
      [en ? 'Ayana' : 'အယန', b => b.ayana.toFixed(2), ''],
      [en ? 'Kala Bala' : 'ကာလဗလ', b => b.kala.toFixed(2), 'subtotal'],
      [en ? 'Cheshta Bala' : 'စေဋ္ဌာဗလ', b => b.cheshta.toFixed(2), 'subtotal'],
      [en ? 'Naisargika Bala' : 'နိုင်သဂ္ဂိကဗလ', b => b.naisargika.toFixed(2), 'subtotal'],
      [en ? 'Drik Bala' : 'ဒြိက်ဗလ', b => b.drik.toFixed(2), 'subtotal'],
      [en ? 'Shadbala (Virupa)' : 'ရှဉ်ဗလ', b => b.totalVirupa.toFixed(2), 'emph'],
      [en ? 'Rupa' : 'ရူပ', b => b.rupa.toFixed(2), ''],
      [en ? 'Minimum' : 'အနည်းဆုံး', b => b.minRupa.toFixed(2), ''],
      [en ? 'Strength Ratio' : 'အားအချိုး', b => b.ratioVal.toFixed(2), 'emph'],
      [en ? 'Rank' : 'အဆင့်', b => String(b.rank), ''],
      [en ? 'Ishta Phala' : 'ဣဋ္ဌဖလ', b => b.ishta.toFixed(2), ''],
      [en ? 'Kashta Phala' : 'ကဋ္ဌဖလ', b => b.kashta.toFixed(2), '']
    ];

    const tBody = metricRows.map(([lbl, fn, cls]) => `
      <tr${cls ? ` class="${cls}"` : ''}>
        <td>${esc(lbl)}</td>
        ${bala.map(b => `<td>${mmDigits(fn(b), en)}</td>`).join('')}
      </tr>`).join('');

    const cards = bala.map(b => {
      const pMeta = cfg.planets[b.planet];
      const ok = b.ratioVal >= 1.0;
      const badgeCol = ok ? '#0f8a73' : '#d97706';
      const statusText = ok ? (en ? 'Strong' : 'အားကောင်း') : (en ? 'Below Benchmark' : 'စံအောက်');
      const pct = Math.min(100, Math.max(12, Math.round((b.ratioVal / 1.8) * 100)));
      const readingObj = (cfg.balaReadings && cfg.balaReadings[String(b.planet)]) || null;
      const readingText = readingObj ? (ok ? readingObj.strong : readingObj.weak) : '';

      return `
        <div class="tri-bala-card">
          <div class="tri-bala-planet-head">
            <div class="tri-bala-badge" style="background:${badgeCol}">${mmDigits(b.ratioVal.toFixed(2), en)}</div>
            <div class="tri-bala-planet-meta">
              <strong>${esc(en ? pMeta.en : pMeta.mm)}</strong>
              <span style="color:${badgeCol}">${esc(statusText)} · ${mmDigits(b.rupa.toFixed(2), en)} Rupa</span>
            </div>
          </div>
          <div class="tri-bala-progress"><div style="width:${pct}%;background:${badgeCol}"></div></div>
          <div class="tri-bala-mini-grid">
            <div><small>${en ? 'Position' : 'တည်နေရာ'}</small><b>${mmDigits(b.sthana.toFixed(1), en)}</b></div>
            <div><small>${en ? 'Direction' : 'အရပ်မျက်နှာ'}</small><b>${mmDigits(b.dig.toFixed(1), en)}</b></div>
            <div><small>${en ? 'Time' : 'အချိန်'}</small><b>${mmDigits(b.kala.toFixed(1), en)}</b></div>
            <div><small>${en ? 'Motion' : 'အသွားအလာ'}</small><b>${mmDigits(b.cheshta.toFixed(1), en)}</b></div>
            <div><small>${en ? 'Natural' : 'မူလသဘာဝ'}</small><b>${mmDigits(b.naisargika.toFixed(1), en)}</b></div>
            <div><small>${en ? 'Aspect' : 'အမြင်အယှဉ်'}</small><b>${mmDigits(b.drik.toFixed(1), en)}</b></div>
          </div>
          ${readingText ? `<div class="tri-bala-reading">${esc(readingText)}</div>` : ''}
        </div>`;
    }).join('');

    return `
      <div class="tri-bala-panel">
        <div class="tri-bala-card">
          <h3 class="tri-table-title" style="margin:0">${en ? 'Planetary Strength Comparison' : 'ဂြိုဟ်အင်အား နှိုင်းယှဉ်ချက်'}</h3>
          <p class="tri-bala-caption">${en ? 'Ratio = Total Virupa ÷ Required Minimum. Line shows 1.00 benchmark.' : 'အချိုး = စုစုပေါင်း Virupa ÷ သတ်မှတ်အနည်းဆုံးအင်အား ဖြစ်ပြီး ခရမ်းပြာမျဉ်းသည် ၁.၀၀ စံအင်အားကို ပြထားပါသည်။'}</p>
          ${renderBellCurveSVG(bellItems, 1.0, mmDigits('1.00', en), en)}
          <p class="tri-bala-caption">${en ? 'Wave height = Strength Ratio · Amber = Below 1.00 · Circle = Rank' : 'လှိုင်းအမြင့် = အင်အားအချိုး · ပယင်း/အနီ = စံအောက် · စက်ဝိုင်းအတွင်း = အဆင့်'}</p>
        </div>
        <div class="tri-bala-card">
          <h3 class="tri-table-title" style="margin:0">${en ? 'Detailed Graha Bala Calculation' : 'ဂြဟဗလ အသေးစိတ်တွက်ချက်မှု'}</h3>
          <div class="tri-bala-table-wrap">
            <table class="tri-bala-table">
              <thead><tr><th>${en ? 'Strength Type' : 'အားအမျိုးအစား'}</th>${pHeaders}</tr></thead>
              <tbody>${tBody}</tbody>
            </table>
          </div>
          <p class="tri-bala-caption">${en ? 'Swipe horizontally to view all planets. Values are in Virupas except Rupa, Ratio, and Rank.' : 'တန်ဖိုးအားလုံးကို အပြည့်အစုံကြည့်ရန် ဇယားကို ဘယ်ညာဆွဲနိုင်ပါသည်။ ရူပ၊ အားအချိုးနှင့် အဆင့်တန်းမှလွဲ၍ ကျန်တန်ဖိုးများကို Virupa ဖြင့် ဖော်ပြထားပါသည်။'}</p>
        </div>
        ${cards}
      </div>`;
  }

  // Tab 9: Bhava Bala (matching 1000099808.jpg & 1000099812.jpg)
  function renderBhavaBalaHTML(chart, cfg, en) {
    const bellItems = chart.bhavaBala.map(b => ({
      label: mmDigits(b.house, en),
      value: b.rupa,
      valueText: b.rupa.toFixed(2),
      rank: b.rank
    }));

    const rows = chart.bhavaBala.map(b => {
      const signName = en ? cfg.signs[b.sign].en : cfg.signs[b.sign].mm;
      const lordName = en ? cfg.planets[b.lord].en : cfg.planets[b.lord].mm;
      return `
        <tr${b.rank <= 3 ? ' class="emph"' : ''}>
          <td>${mmDigits(b.house, en)}</td>
          <td>${mmDigits(b.totalVirupa.toFixed(2), en)}</td>
          <td><b>${mmDigits(b.rupa.toFixed(2), en)}</b></td>
          <td>${esc(signName)}</td>
          <td>${esc(lordName)}</td>
          <td>${mmDigits(b.adhipati.toFixed(2), en)}</td>
          <td>${mmDigits(b.dig.toFixed(2), en)}</td>
          <td>${mmDigits(b.drishti.toFixed(2), en)}</td>
          <td>${mmDigits(b.rank, en)}</td>
        </tr>`;
    }).join('');

    return `
      <div class="tri-bala-panel">
        <div class="tri-bala-card" style="background:transparent;border:0;padding:4px 2px">
          <h3 class="tri-table-title" style="margin:0">${en ? 'House Strength (Bhava Bala)' : 'ဘာဝများ၏အင်အား (ဘာဝဗလ)'}</h3>
          <p class="tri-bala-intro">${en ? 'Each house strength combines House Lord strength (Adhipati), Directional strength (Dig), and Aspectual strength (Drishti), shown in Virupa and Rupa.' : 'ဘာဝတစ်ခုချင်းစီ၏အင်အားကို ဘာဝသခင်အင်အား၊ ဒိဂ်ဗလနှင့် ဘာဝအပေါ်သက်ရောက်သော ဂြိုဟ်မြင်အားတို့ ပေါင်းစပ်တွက်ချက်ထားပါတယ်ခင်ဗျာ။ ရလဒ်ကို Virupa နဲ့ Rupa နှစ်မျိုးလုံး ဖော်ပြထားပါတယ်။'}</p>
        </div>
        <div class="tri-bala-card">
          <h3 class="tri-table-title" style="margin:0">${en ? 'Bhava Bala (in Rupas)' : 'ဘာဝဗလ (Rupa ဖြင့်)'}</h3>
          ${renderBellCurveSVG(bellItems, 0, '', en)}
        </div>
        <div class="tri-bala-card">
          <h3 class="tri-table-title" style="margin:0">${en ? 'Detailed Bhava Bala Calculation' : 'ဘာဝဗလ အသေးစိတ်တွက်ချက်မှု'}</h3>
          <div class="tri-bala-table-wrap">
            <table class="tri-bala-table">
              <thead>
                <tr>
                  <th>${en ? 'House' : 'ဘာဝ'}</th>
                  <th>${en ? 'Bhava Bala' : 'ဘာဝဗလ'}</th>
                  <th>Rupa</th>
                  <th>${en ? 'Bhava Sign' : 'ဘာဝရာသီ'}</th>
                  <th>${en ? 'Lord' : 'သခင်'}</th>
                  <th>${en ? 'Adhipati' : 'ဘာဝဓိပတိ'}</th>
                  <th>${en ? 'Dig' : 'ဒိဂ်ဗလ'}</th>
                  <th>${en ? 'Drishti' : 'ဒြိက်ဗလ'}</th>
                  <th>${en ? 'Rank' : 'အဆင့်'}</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <p class="tri-bala-caption">${en ? 'Swipe horizontally to view all values. Values are in Virupas except Rupa, Ratio, and Rank.' : 'တန်ဖိုးအားလုံးကို အပြည့်အစုံကြည့်ရန် ဇယားကို ဘယ်ညာဆွဲနိုင်ပါသည်။ ရူပ၊ အားအချိုးနှင့် အဆင့်တန်းမှလွဲ၍ ကျန်တန်ဖိုးများကို Virupa ဖြင့် ဖော်ပြထားပါသည်။'}</p>
        </div>
        ${chart.bhavaBala.map(b => {
          const themesMm = [
            'ကိုယ်ခံအား၊ မိမိကိုယ်ကိုယုံကြည်မှု၊ ဘဝဦးတည်ချက်နဲ့ ပြန်လည်စတင်နိုင်စွမ်း',
            'ဝင်ငွေ၊ စုဆောင်းငွေ၊ မိသားစုအထောက်အပံ့၊ စကားပြောဆိုမှုနဲ့ စုဆောင်းပိုင်ဆိုင်မှု',
            'သတ္တိ၊ ဆက်သွယ်ရေး၊ လက်တွေ့ကျွမ်းကျင်မှု၊ ခရီးတိုနဲ့ မောင်နှမဆက်ဆံရေး',
            'နေအိမ်၊ စိတ်လုံခြုံမှု၊ အိမ်ခြံမြေ၊ ပညာရေးနဲ့ စိတ်အေးချမ်းမှု',
            'အသိဉာဏ်၊ ဖန်တီးနိုင်စွမ်း၊ သားသမီး၊ ဆုံးဖြတ်နိုင်စွမ်းနဲ့ ကောင်းကျိုးရလဒ်',
            'ကျန်းမာရေးအလေ့အထ၊ ဝန်ဆောင်မှု၊ ယှဉ်ပြိုင်မှု၊ အကြွေးနဲ့ အခက်အခဲကျော်လွှားနိုင်စွမ်း',
            'အိမ်ထောင်ရေး၊ မိတ်ဖက်လုပ်ငန်း၊ သဘောတူစာချုပ်၊ ဖောက်သည်နဲ့ လူမှုဆက်ဆံရေး',
            'ဘဝပြောင်းလဲမှု၊ သက်တမ်း၊ အတူပိုင်ပစ္စည်း၊ သုတေသနနဲ့ လျှို့ဝှက်ကိစ္စများ',
            'အဆင့်မြင့်ပညာ၊ ဆရာသမား၊ ယုံကြည်ချက်၊ ခရီးဝေးနဲ့ ကံအထောက်အပံ့',
            'အလုပ်အကိုင်၊ တာဝန်ယူမှု၊ ဂုဏ်သတင်း၊ အာဏာနဲ့ ထင်ရှားသောအောင်မြင်မှု',
            'အမြတ်အစွန်း၊ ဆန္ဒပြည့်ဝမှု၊ မိတ်ဆွေ၊ လူမှုကွန်ရက်နဲ့ ရေရှည်ရည်မှန်းချက်',
            'အသုံးစရိတ်၊ အိပ်စက်အနားယူမှု၊ တစ်ကိုယ်တည်းနေခြင်း၊ နိုင်ငံခြားနဲ့ စိတ်ပိုင်းဆိုင်ရာလွတ်မြောက်မှု'
          ];
          const themesEn = [
            'vitality, confidence, personal direction and the ability to begin again',
            'income, savings, family support, speech and accumulated resources',
            'courage, communication, practical skills, short journeys and sibling relations',
            'home, emotional security, property, education and inner peace',
            'intelligence, creativity, children, judgement and the results of past merit',
            'health routines, service, competition, debt and the ability to overcome obstacles',
            'marriage, partnership, agreements, clients and public relationships',
            'major change, longevity, shared assets, research and hidden matters',
            'higher learning, teachers, principles, long journeys and good fortune',
            'career, responsibility, reputation, authority and visible achievement',
            'profits, fulfilment, friendships, networks and long-term ambitions',
            'expenses, sleep, retreat, foreign residence, release and spiritual growth'
          ];
          const f = b.totalVirupa / 60;
          const lvl = f >= 7.5 ? 2 : (f >= 6.0 ? 1 : 0);
          const rankStr = mmDigits(b.rank, en);
          const desc = en
            ? `${['This house is comparatively delicate and may develop through patience and experience.', 'This house has workable, moderate strength.', 'This house carries clear and dependable strength.'][lvl]} It chiefly describes ${themesEn[b.house - 1]}. Its current rank among the twelve houses is ${rankStr}.`
            : `${['ဒီဘာဝဟာ အခြားဘာဝတွေနဲ့နှိုင်းယှဉ်ရင် အင်အားနူးညံ့တဲ့အတွက် အချိန်ယူပြီး တည်ငြိမ်စွာဖော်ဆောင်ရမယ့် အခြေအနေရှိပါတယ်ခင်ဗျာ။', 'ဒီဘာဝဟာ အသင့်အတင့်ကောင်းမွန်တဲ့အင်အားရှိပြီး ကြိုးစားမှုနဲ့အတူ ရလဒ်ကောင်းတွေ ဖော်ဆောင်နိုင်ပါတယ်ခင်ဗျာ။', 'ဒီဘာဝဟာ ဇာတာထဲမှာ အင်အားကောင်းပြီး အားကိုးရတဲ့အခြေအနေရှိပါတယ်ခင်ဗျာ။'][lvl]} အဓိကအားဖြင့် ${themesMm[b.house - 1]}တို့ကို ဖော်ပြပေးနေပါတယ်။ ဘာဝ ၁၂ တန့်အနက် အင်အားအဆင့် ${rankStr} မှာ ရပ်တည်နေပါတယ်။`;
          return `
            <div class="tri-bala-card">
              <h4 class="tri-bhava-card-title">${en ? 'House' : 'ဘာဝ'} ${mmDigits(b.house, en)} &nbsp;•&nbsp; ${mmDigits(f.toFixed(2), en)} Rupa</h4>
              <div class="tri-bala-reading-box">${esc(desc)}</div>
            </div>`;
        }).join('')}
      </div>`;
  }

  function renderVargaTableHTML(vargaData, cfg, en) {
    const ascRow = `<tr class="accent"><td>${en ? 'Ascendant' : 'လဂ်'}</td><td>${esc(en ? cfg.signs[vargaData.ascSign].en : cfg.signs[vargaData.ascSign].mm)}</td><td>1</td></tr>`;
    const rows = vargaData.planets.map(p => {
      const pMeta = cfg.planets[p.index];
      const h = ((p.sign - vargaData.ascSign + 12) % 12) + 1;
      return `<tr><td>${esc(en ? pMeta.en : pMeta.mm)}${p.retro ? ' <span class="retro-tag">R</span>' : ''}</td><td>${esc(en ? cfg.signs[p.sign].en : cfg.signs[p.sign].mm)}</td><td>${h}</td></tr>`;
    }).join('');
    return `
      <div class="tri-table-card">
        <h3 class="tri-table-title">${esc(en ? vargaData.meta.en : vargaData.meta.mm)}</h3>
        <table class="tri-android-table">
          <thead><tr><th>${en ? 'Planet' : 'ဂြိုဟ်'}</th><th>${en ? 'Sign' : 'ရာသီ'}</th><th>${en ? 'House' : 'ဘာဝ'}</th></tr></thead>
          <tbody>${ascRow}${rows}</tbody>
        </table>
      </div>`;
  }

  function renderDashaHTML(dashaList, levelNames, breadcrumb, tz, cfg, en, canGoBack, canDrill) {
    const now = Date.now();
    const levelTitle = levelNames[breadcrumb.length];
    const trail = breadcrumb.length ? breadcrumb.map(b => en ? cfg.planets[b.planetIndex].en : cfg.planets[b.planetIndex].mm).join(' › ') : '';
    const rows = dashaList.map((item, idx) => {
      const pMeta = cfg.planets[item.planetIndex];
      const active = now >= item.start && now < item.end;
      const cls = `${canDrill ? 'clickable' : ''} ${active ? 'active' : ''}`.trim();
      return `<tr class="${cls}" ${canDrill ? `data-dasha-idx="${idx}"` : ''}><td>${esc(en ? pMeta.en : pMeta.mm)}</td><td>${fmtDate(item.start, tz)}</td><td>${fmtDate(item.end, tz)}</td></tr>`;
    }).join('');
    return `
      <div class="tri-panel-stack">
        <h3 class="tri-table-title" style="margin:2px 0 0">${en ? 'Vimshottari Dasha System' : 'ဝိသောတ္ထရီ ဒသာစနစ်'}${trail ? ` · ${esc(trail)}` : ''}</h3>
        <div class="tri-dasha-box">
          <table class="tri-dasha-table">
            <thead><tr><th>${esc(levelTitle)}</th><th>${en ? 'Start' : 'ဒသာအစ'}</th><th>${en ? 'End' : 'ဒသာအဆုံး'}</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          ${canGoBack ? `<button type="button" class="tri-dasha-back-btn" id="dashaBackBtn">‹ ${en ? 'Back to Previous Level' : 'အရှေ့အဆင့်သို့ ပြန်သွားရန်'}</button>` : ''}
        </div>
      </div>`;
  }

  function renderReadingsHTML(categories, selectedIdx, en) {
    if (!categories || !categories.length) {
      return `<div class="tri-reading-article"><h3>${en ? 'Trisakka Readings' : 'တြိစက္က ဟောစာတမ်း'}</h3><p class="tri-reading-body">${en ? 'Readings engine (TrisakkaAndroidReadings.js) was not loaded.' : 'အဟောစနစ် (TrisakkaAndroidReadings.js) ကို ချိတ်ဆက်ဖတ်ရှုမရသေးပါ။'}</p></div>`;
    }
    const idx = Math.max(0, Math.min(selectedIdx, categories.length - 1));
    const current = categories[idx];
    const buttons = categories.map((c, i) => `<button type="button" class="tri-cat-btn${i === idx ? ' selected' : ''}" data-read-idx="${i}">${esc(c.title)}</button>`).join('');
    return `
      <div class="tri-panel-stack">
        <div class="tri-cat-grid">${buttons}</div>
        <article class="tri-reading-article">
          <h3>${esc(current.title)}</h3>
          ${current.subtitle ? `<p class="tri-reading-sub">${esc(current.subtitle)}</p>` : ''}
          <div class="tri-reading-body">${esc(current.content)}</div>
        </article>
      </div>`;
  }

  global.MhktTable = {
    esc, norm360, mmDigits, fmtDeg, fmtDate,
    renderChartSVG, buildChartItemsFromLongitudes,
    renderBasicInfoHTML, renderPlanetsTableHTML, renderCuspsTableHTML,
    renderNavamsaTableHTML, renderAspectsTableHTML,
    renderGrahaBalaHTML, renderBhavaBalaHTML,
    renderVargaTableHTML, renderDashaHTML, renderReadingsHTML
  };
})(window);