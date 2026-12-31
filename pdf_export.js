/* ============================================================================
 * pdf_export.js — Modular Multi-Page A4 PDF Generator (~50-65 Pages)
 * Uses html2canvas.min.js + Built-in Zero-Dependency PDF 1.4 Binary Builder
 * Supports Android WebView (AstroKAndroid.savePdfBase64) & Browser Download
 * ============================================================================ */
(function (global) {
  'use strict';

  const A4_W_PX = 794;
  const A4_H_PX = 1123;
  const A4_W_PT = 595.28;
  const A4_H_PT = 841.89;
  const BODY_MAX_H = 960; // Safe content height inside 1123px A4 page (header + footer reserved)

  let cancelRequested = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  function formatInlineText(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  // Make SVG 100% html2canvas-safe by setting explicit width/height attributes & inlining colors
  function prepareSvgForPdf(svgStr, sizePx) {
    return svgStr.replace(
      '<svg class="kp-chart" viewBox="0 0 420 420"',
      `<svg class="kp-chart" width="${sizePx}" height="${sizePx}" viewBox="0 0 420 420"`
    );
  }

  function mmNum(val, en) {
    return en ? String(val) : String(val).replace(/[0-9]/g, d => '၀၁၂၃၄၅၆၇၈၉'[Number(d)]);
  }

  function norm360(x) {
    const r = x % 360;
    return r < 0 ? r + 360 : r;
  }

  function fmtDeg(deg, en) {
    const t = norm360(deg) % 30;
    let d = Math.floor(t);
    let m = Math.round((t - d) * 60);
    if (m === 60) { d = (d + 1) % 30; m = 0; }
    const s = `${String(d).padStart(2, '0')}°${String(m).padStart(2, '0')}'`;
    return mmNum(s, en);
  }

  function fmtCoordDM(val, posLabel, negLabel, en) {
    const abs = Math.abs(Number(val) || 0);
    const d = Math.floor(abs);
    const m = Math.round((abs - d) * 60);
    const dir = val >= 0 ? posLabel : negLabel;
    return en
      ? `${d}° ${m}' ${dir}`
      : `${dir} ${mmNum(d, false)} ဒီဂရီ ${mmNum(m, false)} မိနစ်`;
  }

  // --------------------------------------------------------------------------
  // 1. Pure-JS PDF 1.4 Binary Assembler (Zero external jsPDF dependency!)
  // --------------------------------------------------------------------------
  function dataUrlToUint8Array(dataUrl) {
    const base64 = dataUrl.split(',')[1];
    const bin = atob(base64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function strToBytes(str) {
    const out = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 0xff;
    return out;
  }

  function buildPdfFromJpegs(pages) {
    // pages: [{ bytes: Uint8Array, width: number, height: number }]
    const chunks = [];
    const offsets = [0]; // 1-indexed object offsets
    let cursor = 0;

    function pushBytes(u8) {
      chunks.push(u8);
      cursor += u8.length;
    }
    function pushStr(s) {
      pushBytes(strToBytes(s));
    }

    pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

    const totalObjs = 2 + pages.length * 3;
    const pageObjIds = [];
    for (let i = 0; i < pages.length; i++) pageObjIds.push(3 + i * 3);

    // Obj 1: Catalog
    offsets[1] = cursor;
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    // Obj 2: Pages
    offsets[2] = cursor;
    pushStr(`2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map(id => id + ' 0 R').join(' ')}] /Count ${pages.length} >>\nendobj\n`);

    // Each Page = 3 objects: Page, Content Stream, JPEG Image XObject
    for (let i = 0; i < pages.length; i++) {
      const p = pages[i];
      const pageId = 3 + i * 3;
      const contentId = pageId + 1;
      const imgId = pageId + 2;

      offsets[pageId] = cursor;
      pushStr(
        `${pageId} 0 obj\n` +
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4_W_PT} ${A4_H_PT}] ` +
        `/Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\n` +
        `endobj\n`
      );

      const streamStr = `q ${A4_W_PT} 0 0 ${A4_H_PT} 0 0 cm /Im0 Do Q\n`;
      offsets[contentId] = cursor;
      pushStr(
        `${contentId} 0 obj\n<< /Length ${streamStr.length} >>\nstream\n` +
        streamStr +
        `endstream\nendobj\n`
      );

      offsets[imgId] = cursor;
      pushStr(
        `${imgId} 0 obj\n` +
        `<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`
      );
      pushBytes(p.bytes);
      pushStr('\nendstream\nendobj\n');
    }

    const xrefStart = cursor;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr('0000000000 65535 f \n');
    for (let id = 1; id <= totalObjs; id++) {
      pushStr(String(offsets[id]).padStart(10, '0') + ' 00000 n \n');
    }
    pushStr(
      `trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\n` +
      `startxref\n${xrefStart}\n%%EOF`
    );

    const finalBytes = new Uint8Array(cursor);
    let pos = 0;
    for (const c of chunks) {
      finalBytes.set(c, pos);
      pos += c.length;
    }
    return finalBytes;
  }

  function uint8ToBase64(u8) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < u8.length; i += chunk) {
      bin += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  // --------------------------------------------------------------------------
  // 2. Progress Overlay UI
  // --------------------------------------------------------------------------
  function ensureOverlay() {
    let el = document.getElementById('pdfExportOverlay');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'pdfExportOverlay';
    el.className = 'pdf-overlay no-print';
    el.innerHTML = `
      <div class="pdf-overlay-box">
        <div class="pdf-spinner"></div>
        <h3 id="pdfProgressTitle">PDF စာအုပ် ထုတ်နေပါသည်...</h3>
        <p id="pdfProgressText">စာမျက်နှာများ ပြင်ဆင်နေပါသည်...</p>
        <div class="pdf-progress-track"><div id="pdfProgressBar" class="pdf-progress-fill"></div></div>
        <button type="button" id="pdfCancelBtn" class="mhkt-mini-btn" style="margin-top:12px">ရပ်ဆိုင်းရန်</button>
      </div>`;
    document.body.appendChild(el);
    document.getElementById('pdfCancelBtn').addEventListener('click', () => {
      cancelRequested = true;
      document.getElementById('pdfProgressText').textContent = 'ရပ်ဆိုင်းနေပါသည်...';
    });
    return el;
  }

  function updateProgress(curr, total, msg) {
    const pct = total > 0 ? Math.min(100, Math.round((curr / total) * 100)) : 5;
    const t = document.getElementById('pdfProgressText');
    const b = document.getElementById('pdfProgressBar');
    if (t) t.textContent = msg || `စာမျက်နှာ ${curr} / ${total} (${pct}%)`;
    if (b) b.style.width = pct + '%';
  }

  function extractCleanFileName(rawPath, fallbackName) {
    const s = String(rawPath || '').trim();
    if (!s || s.startsWith('Error:')) return fallbackName;
    const parts = s.replace(/\\/g, '/').split('/');
    return parts[parts.length - 1] || fallbackName;
  }

  function showPdfSuccessCard(fileName, totalPages, en) {
    let modal = document.getElementById('pdfSuccessModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'pdfSuccessModal';
      modal.className = 'pdf-overlay no-print';
      document.body.appendChild(modal);
    }
    const pagesStr = mmNum(totalPages, en);
    const title = en ? 'PDF Saved Successfully' : 'PDF ဖိုင် သိမ်းဆည်းပြီးပါပြီ';
    const body = en
      ? `Your horoscope report (${pagesStr} pages) has been saved in your <b>File Manager → Download</b> folder as <span class="pdf-file-chip">${esc(fileName)}</span>.`
      : `သင်၏ ဟောစာတမ်းအား <b>File Manager</b> မှ <b>Download</b> folder ထဲတွင် <span class="pdf-file-chip">${esc(fileName)}</span> နာမည်ဖြင့် (စာမျက်နှာ ${pagesStr} မျက်နှာ) အောင်မြင်စွာ သိမ်းဆည်းပြီးပါပြီ။`;
    const btnText = en ? 'OK' : 'အိုကေ (ပိတ်ရန်)';

    modal.innerHTML = `
      <div class="pdf-success-card">
        <div class="pdf-success-icon">✓</div>
        <h3>${title}</h3>
        <p>${body}</p>
        <button type="button" id="pdfSuccessOkBtn" class="tri-submit-btn" style="height:44px;margin-top:4px">${btnText}</button>
      </div>`;
    modal.hidden = false;

    const close = () => { modal.hidden = true; };
    document.getElementById('pdfSuccessOkBtn').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
  }

  // --------------------------------------------------------------------------
  // 3. Page Shell Helpers (matching 1000101175.png - 1000101184.jpg)
  // --------------------------------------------------------------------------
  function pageShell(title, nativeName, pageNum, bodyHtml, isCover) {
    if (isCover) {
      return `
        <div class="pdf-a4-page pdf-cover-page">
          <div class="pdf-cover-outer">
            <div class="pdf-cover-inner">
              ${bodyHtml}
            </div>
          </div>
          <div class="pdf-footer">
            <span>${esc(nativeName)}</span>
            <span class="pdf-footer-brand">Moe Htet Kyaw - Astrology</span>
            <span>${pageNum}</span>
          </div>
        </div>`;
    }
    return `
      <div class="pdf-a4-page">
        <div class="pdf-banner">${esc(title)}</div>
        <div class="pdf-body">${bodyHtml}</div>
        <div class="pdf-footer">
          <span>${esc(nativeName)}</span>
          <span class="pdf-footer-brand">Moe Htet Kyaw - Astrology</span>
          <span>${pageNum}</span>
        </div>
      </div>`;
  }

  // Compute current Transit (ကောဇာ) planet positions if astrokTransit is available
  function buildTransitItems(chart, cfg, en) {
    if (typeof global.astrokTransit !== 'function') return null;
    try {
      const now = new Date();
      const jdNow = now.getTime() / 86400000 + 2440587.5;
      const tPlanets = [];
      for (let i = 0; i < 8; i++) {
        const lon = norm360(global.astrokTransit(jdNow, cfg.planets[i].sweId));
        const lonPrev = norm360(global.astrokTransit(jdNow - 1, cfg.planets[i].sweId));
        let spd = lon - lonPrev;
        if (spd > 180) spd -= 360;
        if (spd < -180) spd += 360;
        tPlanets.push({
          index: i, lon, sign: Math.floor(lon / 30),
          navamsaLon: norm360(lon * 9), navamsaSign: Math.floor(norm360(lon * 9) / 30),
          bhavaHouse: ((Math.floor(lon / 30) - chart.ascSign + 12) % 12) + 1,
          retro: i === 7 ? true : (spd < 0)
        });
      }
      const ketuLon = norm360(tPlanets[7].lon + 180);
      tPlanets.push({
        index: 8, lon: ketuLon, sign: Math.floor(ketuLon / 30),
        navamsaLon: norm360(ketuLon * 9), navamsaSign: Math.floor(norm360(ketuLon * 9) / 30),
        bhavaHouse: ((Math.floor(ketuLon / 30) - chart.ascSign + 12) % 12) + 1,
        retro: true
      });
      return MhktTable.buildChartItemsFromLongitudes(tPlanets, chart.ascLon, cfg, en, 'rasi');
    } catch (_) { return null; }
  }

  // Varga sign helper (identical to mhkt.js)
  function vargaSign(lon, div) {
    const n = norm360(lon), s = Math.floor(n / 30), deg = n % 30, odd = (s % 2 === 0);
    if (div === 1) return s;
    if (div === 2) return odd ? (deg < 15 ? 4 : 3) : (deg < 15 ? 3 : 4);
    if (div === 3) return (s + Math.floor(deg / 10) * 4) % 12;
    if (div === 4) return (s + Math.floor(deg / 7.5) * 3) % 12;
    if (div === 7) return ((odd ? s : s + 6) + Math.floor(deg / (30 / 7))) % 12;
    if (div === 9) return Math.floor(norm360(n * 9) / 30);
    if (div === 10) return ((odd ? s : s + 8) + Math.floor(deg / 3)) % 12;
    if (div === 12) return (s + Math.floor(deg / 2.5)) % 12;
    if (div === 16) return (([0, 4, 8][s % 3]) + Math.floor(deg / (30 / 16))) % 12;
    if (div === 20) return (([0, 8, 4][s % 3]) + Math.floor(deg / 1.5)) % 12;
    if (div === 24) return ((odd ? 4 : 3) + Math.floor(deg / 1.25)) % 12;
    if (div === 27) return (([0, 3, 6, 9][s % 4]) + Math.floor(deg / (30 / 27))) % 12;
    if (div === 30) {
      if (odd) return deg < 5 ? 0 : deg < 10 ? 10 : deg < 18 ? 8 : deg < 25 ? 2 : 6;
      return deg < 5 ? 1 : deg < 12 ? 5 : deg < 20 ? 11 : deg < 25 ? 9 : 7;
    }
    if (div === 40) return ((odd ? 0 : 6) + Math.floor(deg / 0.75)) % 12;
    if (div === 45) return (([0, 4, 8][s % 3]) + Math.floor(deg / (30 / 45))) % 12;
    if (div === 60) return (s + Math.floor(deg / 0.5)) % 12;
    return Math.floor(norm360(n * div) / 30);
  }

  function renderSmallVargaCard(chart, meta, cfg, en, chartStyle, chartTheme) {
    let built;
    if (meta.div === 1) {
      built = MhktTable.buildChartItemsFromLongitudes(chart.planets, chart.ascLon, cfg, en, 'rasi');
    } else if (meta.div === 9) {
      built = MhktTable.buildChartItemsFromLongitudes(chart.planets, norm360(chart.ascLon * 9), cfg, en, 'navamsa');
    } else {
      const ascS = vargaSign(chart.ascLon, meta.div);
      const ascD = norm360((chart.ascLon % 30) * meta.div) % 30;
      const items = [{ sign: ascS, text: `${en ? 'Asc' : 'လ'} ${MhktTable.fmtDeg(ascD)}`, kind: 'asc', degInSign: ascD }];
      chart.planets.forEach(p => {
        const vs = vargaSign(p.lon, meta.div);
        const vd = norm360((p.lon % 30) * meta.div) % 30;
        const pm = cfg.planets[p.index];
        items.push({ sign: vs, text: `${en ? pm.shortEn : pm.shortMm} ${MhktTable.fmtDeg(vd)}${p.retro ? 'R' : ''}`, kind: p.retro ? 'retro' : 'planet', degInSign: vd });
      });
      built = { items, ascSign: ascS };
    }
    const svg = prepareSvgForPdf(MhktTable.renderChartSVG({
      items: built.items, ascSign: built.ascSign, style: chartStyle, themeName: chartTheme,
      centerLabel: meta.code, subLabel: '', cfg, en
    }), 186);
    return `
      <div class="pdf-varga-box">
        <div class="pdf-varga-title">${esc(en ? meta.en : meta.mm)}</div>
        <div class="pdf-varga-svg">${svg}</div>
      </div>`;
  }

  // Dignity Summary Box (Page 8 right column — matching 1000101181.png)
  function renderDignitiesHTML(chart, cfg, en) {
    const ownList = [], exaltList = [], debilList = [], moolaList = [], vargottamaList = [], retroList = [];
    chart.planets.slice(0, 7).forEach(p => {
      const pm = cfg.planets[p.index];
      const pName = en ? pm.en : pm.mm;
      const sName = en ? cfg.signs[p.sign].en : cfg.signs[p.sign].mm;
      const label = `${pName} (${sName})`;
      if (pm.own && pm.own.includes(p.sign)) ownList.push(label);
      if (pm.exalt === p.sign) exaltList.push(label);
      if (pm.debil === p.sign) debilList.push(label);
      const deg = p.lon % 30;
      if (pm.moola && pm.moola.sign === p.sign && deg >= pm.moola.from && deg <= pm.moola.to) moolaList.push(label);
      if (p.sign === p.navamsaSign) vargottamaList.push(label);
      if (p.retro) retroList.push(label);
    });
    const none = en ? 'None' : 'မရှိပါ';
    const join = arr => arr.length ? arr.join(en ? ', ' : '၊ ') : none;

    return `
      <div class="pdf-dignity-card">
        <h4>${en ? 'Planetary Sign Dignities' : 'ဂြိုဟ်တို့၏ ရာသီဂုဏ်အဆင့်'}</h4>
        <div class="pdf-dignity-row"><b>${en ? 'Own Sign:' : 'ကသစ်:'}</b> ${esc(join(ownList))}</div>
        <div class="pdf-dignity-row"><b>${en ? 'Moolatrikona:' : 'မူလတြိဂုဏ်း:'}</b> ${esc(join(moolaList))}</div>
        <div class="pdf-dignity-row"><b>${en ? 'Exalted:' : 'ဥစ်:'}</b> ${esc(join(exaltList))}</div>
        <div class="pdf-dignity-row"><b>${en ? 'Debilitated:' : 'နိစ်:'}</b> ${esc(join(debilList))}</div>
        <div class="pdf-dignity-row"><b>${en ? 'Vargottama:' : 'ဝဂ္ဂုတ္တမ:'}</b> ${esc(join(vargottamaList))}</div>
        <div class="pdf-dignity-row"><b>${en ? 'Retrograde:' : 'ဝကြ (နောက်ပြန်):'}</b> ${esc(join(retroList))}</div>
      </div>`;
  }

  // Sub-Dasha (Bhukti) Builder for PDF Pages 9–10
  function buildSubDashaForPdf(parent, cfg) {
    const DAYS_PER_YEAR = 365.2425, MS_PER_DAY = 86400000;
    const elapsedYears = Math.max(0, parent.fullYears - parent.activeYears);
    let accYears = 0, cursor = parent.start;
    const out = [];
    for (let i = 0; i < 9; i++) {
      const idx = (parent.orderIdx + i) % 9;
      const entry = cfg.dashaOrder[idx];
      const subFullYears = (parent.fullYears * entry.years) / 120;
      const before = accYears;
      accYears += subFullYears;
      if (accYears > elapsedYears + 1e-9) {
        const subActive = before < elapsedYears ? (accYears - elapsedYears) : subFullYears;
        const end = Math.min(parent.end, cursor + Math.round(subActive * DAYS_PER_YEAR) * MS_PER_DAY);
        out.push({ planetIndex: entry.planetIndex, start: cursor, end });
        cursor = end;
      }
    }
    return out;
  }

  function renderBhuktiGridPage(mahaListSlice, tz, cfg, en) {
    const cards = mahaListSlice.map(m => {
      const mName = en ? cfg.planets[m.planetIndex].en : cfg.planets[m.planetIndex].mm;
      const subs = buildSubDashaForPdf(m, cfg);
      const now = Date.now();
      const rows = subs.map(s => {
        const sName = en ? cfg.planets[s.planetIndex].en : cfg.planets[s.planetIndex].mm;
        const act = now >= s.start && now < s.end;
        return `<tr${act ? ' class="active"' : ''}><td>${esc(sName)}</td><td>${MhktTable.fmtDate(s.start, tz)}</td><td>${MhktTable.fmtDate(s.end, tz)}</td></tr>`;
      }).join('');
      return `
        <div class="pdf-bhukti-card">
          <div class="pdf-bhukti-head">${esc(mName)} ${en ? 'Maha Dasha' : 'မဟာဒသာ'} (${MhktTable.fmtDate(m.start, tz)} – ${MhktTable.fmtDate(m.end, tz)})</div>
          <table class="tri-dasha-table pdf-compact-table">
            <thead><tr><th>${en ? 'Bhukti' : 'ဘုတ္တိ'}</th><th>${en ? 'Start' : 'အစ'}</th><th>${en ? 'End' : 'အဆုံး'}</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    }).join('');
    return `<div class="pdf-bhukti-grid">${cards}</div>`;
  }

  // --------------------------------------------------------------------------
  // 4. Dynamic A4 Paginator for Long Readings (guarantees zero cut-off lines)
  // --------------------------------------------------------------------------
  function paginateBlocksToPages(blocks, stageEl) {
    // stageEl is a hidden A4 body container with exact width (726px)
    const pages = [];
    let currentHtml = [];
    stageEl.innerHTML = '';

    for (const block of blocks) {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = block;
      const node = wrapper.firstElementChild;
      if (!node) continue;

      stageEl.appendChild(node);
      if (stageEl.scrollHeight > BODY_MAX_H && currentHtml.length > 0) {
        // Move this node to the next page
        stageEl.removeChild(node);
        pages.push(currentHtml.join(''));
        stageEl.innerHTML = '';
        currentHtml = [block];
        stageEl.appendChild(node);
      } else {
        currentHtml.push(block);
      }
    }
    if (currentHtml.length > 0) pages.push(currentHtml.join(''));
    stageEl.innerHTML = '';
    return pages;
  }

  function buildReadingBlocks(readings, en) {
    const blocks = [];
    if (!readings || !readings.length) {
      blocks.push(`<p class="pdf-para">${en ? 'No detailed readings available.' : 'အသေးစိတ်ဟောစာတမ်း မရှိသေးပါ။'}</p>`);
      return blocks;
    }
    for (const cat of readings) {
      blocks.push(`<h3 class="pdf-read-h1">${esc(cat.title)}</h3>`);
      if (cat.subtitle) {
        blocks.push(`<div class="pdf-read-h2">${esc(cat.subtitle)}</div>`);
      }
      const rawParas = String(cat.content || '').split(/\n+/).map(s => s.trim()).filter(Boolean);
      for (const para of rawParas) {
        // Split very long paragraphs (> 650 chars) at sentence boundaries so pagination stays balanced
        if (para.length > 650) {
          const parts = para.split(/(?<=[။.!?])\s*/);
          let buf = '';
          for (const part of parts) {
            if ((buf + part).length > 520 && buf) {
              blocks.push(`<p class="pdf-para">${formatInlineText(buf.trim())}</p>`);
              buf = part;
            } else {
              buf += (buf ? ' ' : '') + part;
            }
          }
          if (buf.trim()) blocks.push(`<p class="pdf-para">${formatInlineText(buf.trim())}</p>`);
        } else {
          blocks.push(`<p class="pdf-para">${formatInlineText(para)}</p>`);
        }
      }
      blocks.push(`<div class="pdf-read-spacer"></div>`);
    }
    return blocks;
  }

  // --------------------------------------------------------------------------
  // 5. Build All A4 Page HTMLs
  // --------------------------------------------------------------------------
  function buildAllPages(chart, readings, cfg, opts) {
    const en = !!opts.english;
    const chartStyle = opts.chartStyle || 'East Indian';
    const chartTheme = opts.chartTheme || 'Classic';
    const p = chart.profile;
    const nativeName = p.name || (en ? 'Native' : 'ဇာတာရှင်');
    const moon = chart.planets[1];
    const nakName = en ? cfg.nakshatras[moon.nakshatra].en : cfg.nakshatras[moon.nakshatra].mm;
    const ascSignName = en ? cfg.signs[chart.ascSign].en : cfg.signs[chart.ascSign].mm;
    const moonSignName = en ? cfg.signs[moon.sign].en : cfg.signs[moon.sign].mm;
    const dtStr = `${String(p.day).padStart(2, '0')}/${String(p.month).padStart(2, '0')}/${p.year}`;
    const tmStr = `${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}:${String(p.second).padStart(2, '0')}`;

    const GREG_MM = ['ဇန်နဝါရီ', 'ဖေဖော်ဝါရီ', 'မတ်', 'ဧပြီ', 'မေ', 'ဇွန်', 'ဇူလိုင်', 'ဩဂုတ်', 'စက်တင်ဘာ', 'အောက်တိုဘာ', 'နိုဝင်ဘာ', 'ဒီဇင်ဘာ'];
    const rawPages = [];

    // PAGE 1: Cover Page (1000101184.jpg)
    const coverHtml = `
      <div class="pdf-cover-top">${en ? 'VEDIC & TRISAKKA HOROSCOPE' : 'နက္ခတ်ဗေဒင်ဟောစာတမ်း'}</div>
      <div class="pdf-cover-divider"><span></span><i></i><span></span></div>
      <div class="pdf-cover-brand">Moe Htet Kyaw - Astrology</div>
      <div class="pdf-cover-main-title">${en ? 'Trisakka Horoscope & Detailed Readings' : 'တြိစက္ကဇာတာနှင့် အသေးစိတ်<br/>ဟောစာတမ်း'}</div>
      <div class="pdf-cover-sub">${en ? 'Comprehensive Natal, Vargas, Shadbala, Bhava Bala & Dasha Report' : 'တြိစက္ကဇာတာနှင့် အသေးစိတ်ဟောစာတမ်း'}</div>
      <div class="pdf-cover-namebox">
        <div class="pdf-cover-name-lbl">${en ? 'Native' : 'ဇာတာရှင်'}</div>
        <div class="pdf-cover-name-val">${esc(nativeName)}</div>
        <div class="pdf-cover-name-meta">${esc(mmNum(dtStr, en))} · ${esc(mmNum(tmStr, en))} · ${esc(p.cityName)}</div>
      </div>`;
    rawPages.push({ title: '', body: coverHtml, cover: true });

    // PAGE 2: Birth Info + 4 Main Charts (1000101175.png)
    const rasi = MhktTable.buildChartItemsFromLongitudes(chart.planets, chart.ascLon, cfg, en, 'rasi');
    const nav = MhktTable.buildChartItemsFromLongitudes(chart.planets, norm360(chart.ascLon * 9), cfg, en, 'navamsa');
    const bhava = MhktTable.buildChartItemsFromLongitudes(chart.planets, chart.ascLon, cfg, en, 'bhava');
    const transit = buildTransitItems(chart, cfg, en) || rasi;

    const mmDateLine = chart.myanmarDate ? chart.myanmarDate.text : '';
    const tradPara = en
      ? `Born on ${dtStr} at ${tmStr} (UTC${p.timezone >= 0 ? '+' : ''}${p.timezone}) in ${p.cityName} (${p.lat}°, ${p.lon}°), with Ascendant in ${ascSignName}, Moon in ${moonSignName} (${nakName} Nakshatra). May the native ${nativeName} enjoy a long, healthy and prosperous life of 120 years.`
      : `မြန်မာသက္ကရာဇ် ${mmDateLine}၊ ခရစ်နှစ် ${mmNum(p.year, false)} ခုနှစ် ${GREG_MM[p.month - 1]}လ ${mmNum(p.day, false)} ရက်၊ မြန်မာစံတော်ချိန် ${mmNum(p.hour, false)} နာရီ ${mmNum(p.minute, false)} မိနစ် ${mmNum(p.second, false)} စက္ကန့်တွင် ${fmtCoordDM(p.lon, 'အရှေ့ လောင်ဂျီတွဒ်', 'အနောက် လောင်ဂျီတွဒ်', false)} ${fmtCoordDM(p.lat, 'မြောက် လတ္တီတွဒ်', 'တောင် လတ္တီတွဒ်', false)} ရှိ ${p.cityName} ၌ ${ascSignName}လဂ်၊ ${moonSignName}စန်း၊ ${nakName}နက္ခတ်နှင့် စန်းယှဉ်သောအခါတွင် ဖွားမြင်သော ဇာတာရှင် အမည် - ${nativeName} ကို မာတာမိခင် ဖွားသန့်စင်သည် အာယုသက်တမ်း (၁၂၀) ရှည်စေသော် .......`;

    const page2Html = `
      <div class="pdf-bio-grid">
        <div><b>${en ? 'Name' : 'အမည်'}</b> - ${esc(nativeName)}</div>
        <div><b>${en ? 'Birth Date' : 'မွေးသက္ကရာဇ်'}</b> - ${esc(mmNum(dtStr, en))}</div>
        <div><b>${en ? 'Birth Time' : 'အချိန်'}</b> - ${esc(mmNum(tmStr, en))}</div>
        <div><b>${en ? 'Place' : 'မြို့'}</b> - ${esc(p.cityName)}</div>
        <div><b>${en ? 'Moon Nakshatra' : 'စန်းယှဉ်နက္ခတ်'}</b> - ${esc(nakName)}</div>
      </div>
      <p class="pdf-trad-para">${esc(tradPara)}</p>
      <div class="pdf-chart-2x2">
        <div class="pdf-chart-cell">
          <div class="pdf-chart-lbl">${en ? 'Rasi Chart (D1)' : 'ရာသီစက် (D1)'}</div>
          ${prepareSvgForPdf(MhktTable.renderChartSVG({ items: rasi.items, ascSign: rasi.ascSign, style: chartStyle, themeName: chartTheme, centerLabel: en ? 'D1' : 'ရာသီ', subLabel: '', cfg, en }), 290)}
        </div>
        <div class="pdf-chart-cell">
          <div class="pdf-chart-lbl">${en ? 'Navamsa Chart (D9)' : 'နဝင်းစက်'}</div>
          ${prepareSvgForPdf(MhktTable.renderChartSVG({ items: nav.items, ascSign: nav.ascSign, style: chartStyle, themeName: chartTheme, centerLabel: en ? 'D9' : 'နဝင်း', subLabel: '', cfg, en }), 290)}
        </div>
        <div class="pdf-chart-cell">
          <div class="pdf-chart-lbl">${en ? 'Bhava Chart' : 'ဘာဝစက်'}</div>
          ${prepareSvgForPdf(MhktTable.renderChartSVG({ items: bhava.items, ascSign: bhava.ascSign, style: chartStyle, themeName: chartTheme, centerLabel: en ? 'Bhava' : 'ဘာဝ', subLabel: '', cfg, en }), 290)}
        </div>
        <div class="pdf-chart-cell">
          <div class="pdf-chart-lbl">${en ? 'Transit Chart (Gochara)' : 'ကောဇာ'}</div>
          ${prepareSvgForPdf(MhktTable.renderChartSVG({ items: transit.items, ascSign: transit.ascSign, style: chartStyle, themeName: chartTheme, centerLabel: en ? 'Transit' : 'ကောဇာ', subLabel: '', cfg, en }), 290)}
        </div>
      </div>`;
    rawPages.push({ title: en ? 'Chart & Birth Information' : 'ဇာတာနှင့် မွေးဖွားမှုအချက်အလက်', body: page2Html });

    // PAGES 3 & 4: 16 Varga Charts (2x4 per page — matching 1000101176.png & 1000101177.png)
    const vargas16 = cfg.vargas.filter(v => v.div > 0).slice(0, 16);
    rawPages.push({
      title: en ? '16 Divisional Charts (1/2)' : 'ဝဂ္ဂစက် ၁၆ မျိုး (1/2)',
      body: `<div class="pdf-varga-grid">${vargas16.slice(0, 8).map(v => renderSmallVargaCard(chart, v, cfg, en, chartStyle, chartTheme)).join('')}</div>`
    });
    rawPages.push({
      title: en ? '16 Divisional Charts (2/2)' : 'ဝဂ္ဂစက် ၁၆ မျိုး (2/2)',
      body: `<div class="pdf-varga-grid">${vargas16.slice(8, 16).map(v => renderSmallVargaCard(chart, v, cfg, en, chartStyle, chartTheme)).join('')}</div>`
    });

    // PAGE 5: Basic Info + Planetary Positions (1000101178.png)
    rawPages.push({
      title: en ? 'Horoscope Tables' : 'ဇာတာဆိုင်ရာဇယားများ',
      body: `<div class="pdf-two-col">
        <div class="pdf-col">${MhktTable.renderBasicInfoHTML(chart, cfg, en)}</div>
        <div class="pdf-col">${MhktTable.renderPlanetsTableHTML(chart, cfg, en)}</div>
      </div>`
    });

    // PAGE 6: Bhava Cusps + Navamsa Table (1000101179.png)
    rawPages.push({
      title: en ? 'Horoscope Tables' : 'ဇာတာဆိုင်ရာဇယားများ',
      body: `<div class="pdf-two-col">
        <div class="pdf-col">${MhktTable.renderCuspsTableHTML(chart, cfg, en)}</div>
        <div class="pdf-col">${MhktTable.renderNavamsaTableHTML(chart, cfg, en)}</div>
      </div>`
    });

    // PAGE 7: Planetary Aspects + Aspects to Houses (1000101180.png)
    const aspectsWrap = document.createElement('div');
    aspectsWrap.innerHTML = MhktTable.renderAspectsTableHTML(chart, cfg, en);
    const aspCards = aspectsWrap.querySelectorAll('.tri-table-card');
    rawPages.push({
      title: en ? 'Horoscope Tables' : 'ဇာတာဆိုင်ရာဇယားများ',
      body: `<div class="pdf-two-col">
        <div class="pdf-col">${aspCards[0] ? aspCards[0].outerHTML : ''}</div>
        <div class="pdf-col">${aspCards[1] ? aspCards[1].outerHTML : ''}</div>
      </div>`
    });

    // PAGE 8: Vimshottari Maha Dasha + Dignities (1000101181.png)
    const mahaHtml = MhktTable.renderDashaHTML(
      chart.mahaDasha, [en ? 'Maha Dasha' : 'မဟာဒသာ'], [], p.timezone, cfg, en, false, false
    );
    rawPages.push({
      title: en ? 'Horoscope Tables' : 'ဇာတာဆိုင်ရာဇယားများ',
      body: `<div class="pdf-two-col">
        <div class="pdf-col">${mahaHtml}</div>
        <div class="pdf-col">${renderDignitiesHTML(chart, cfg, en)}</div>
      </div>`
    });

    // PAGES 9 & 10: Complete Maha + Bhukti Dasha Reference Tables (all 9 Maha Dashas)
    rawPages.push({
      title: en ? 'Vimshottari Bhukti Dasha Tables (1/2)' : 'ဝိသောတ္ထရီ ဘုတ္တိဒသာအသေးစိတ် (၁/၂)',
      body: renderBhuktiGridPage(chart.mahaDasha.slice(0, 4), p.timezone, cfg, en)
    });
    rawPages.push({
      title: en ? 'Vimshottari Bhukti Dasha Tables (2/2)' : 'ဝိသောတ္ထရီ ဘုတ္တိဒသာအသေးစိတ် (၂/၂)',
      body: renderBhuktiGridPage(chart.mahaDasha.slice(4, 9), p.timezone, cfg, en)
    });

    // PAGES 11–13: Graha Bala (Table + Bell-Curve + 7 Planet Cards)
    const gbWrap = document.createElement('div');
    gbWrap.innerHTML = MhktTable.renderGrahaBalaHTML(chart, cfg, en);
    const gbCards = Array.from(gbWrap.querySelectorAll('.tri-bala-card'));
    if (gbCards.length >= 2) {
      rawPages.push({
        title: en ? 'Graha Bala (Shadbala) Calculation' : 'ဂြဟဗလ (ရှဉ်ဗလ) တွက်ချက်မှု',
        body: `<div class="pdf-bala-compact">${gbCards[0].outerHTML}${gbCards[1].outerHTML}</div>`
      });
      const planetCards = gbCards.slice(2);
      for (let i = 0; i < planetCards.length; i += 3) {
        rawPages.push({
          title: en ? 'Graha Bala Interpretations' : 'ဂြဟဗလ အသေးစိတ်ရှင်းလင်းချက်',
          body: `<div class="pdf-bala-cards">${planetCards.slice(i, i + 3).map(c => c.outerHTML).join('')}</div>`
        });
      }
    }

    // PAGES 14–16: Bhava Bala (Bell-Curve + Table + 12 House Cards)
    const bbWrap = document.createElement('div');
    bbWrap.innerHTML = MhktTable.renderBhavaBalaHTML(chart, cfg, en);
    const bbCards = Array.from(bbWrap.querySelectorAll('.tri-bala-card'));
    if (bbCards.length >= 3) {
      rawPages.push({
        title: en ? 'Bhava Bala (House Strength) Calculation' : 'ဘာဝဗလ အသေးစိတ်တွက်ချက်မှု',
        body: `<div class="pdf-bala-compact">${bbCards[1].outerHTML}${bbCards[2].outerHTML}</div>`
      });
      const houseCards = bbCards.slice(3);
      for (let i = 0; i < houseCards.length; i += 6) {
        rawPages.push({
          title: en ? 'Bhava Bala House Interpretations' : 'ဘာဝဗလ အသေးစိတ်အဟောများ',
          body: `<div class="pdf-two-col-grid">${houseCards.slice(i, i + 6).map(c => c.outerHTML).join('')}</div>`
        });
      }
    }

    // PAGES 17+: Detailed Readings (paginated cleanly across A4 pages — ~30 to 50 pages!)
    const measurer = document.createElement('div');
    measurer.className = 'pdf-measurer';
    document.body.appendChild(measurer);
    try {
      const blocks = buildReadingBlocks(readings, en);
      const readingPages = paginateBlocksToPages(blocks, measurer);
      const readTitle = en ? 'Trisakka Horoscope & Detailed Readings' : 'တြိစက္ကဇာတာနှင့် အသေးစိတ်ဟောစာတမ်း';
      readingPages.forEach(pgHtml => {
        rawPages.push({ title: readTitle, body: pgHtml });
      });
    } finally {
      document.body.removeChild(measurer);
    }

    return rawPages.map((pg, idx) => pageShell(pg.title, nativeName, idx + 1, pg.body, pg.cover));
  }


  const PDF_INLINE_CSS = `
    * { box-sizing: border-box; font-family: 'Noto Sans Myanmar', 'Myanmar Text', 'Padauk', sans-serif; letter-spacing: 0 !important; word-spacing: normal !important; }
    body, div, p, h1, h2, h3, h4, table, th, td, span, b, strong { margin: 0; padding: 0; }
    .pdf-a4-page { width: 794px; height: 1123px; background: #ffffff; color: #141a2e; position: relative; overflow: hidden; display: flex; flex-direction: column; }
    .pdf-banner { background: #0f2442; color: #ffffff; padding: 15px 34px; font-size: 18px; font-weight: 700; flex: none; }
    .pdf-body { flex: 1; padding: 18px 34px 12px; overflow: hidden; }
    .pdf-footer { height: 36px; padding: 0 34px; border-top: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: #64748b; flex: none; }
    .pdf-footer-brand { color: #9a7b3f; font-weight: 700; }
    .pdf-cover-page { background: #fdfcf9; padding: 28px 28px 0; }
    .pdf-cover-outer { flex: 1; border: 2.5px solid #a38754; padding: 7px; display: flex; margin-bottom: 10px; }
    .pdf-cover-inner { flex: 1; border: 1px solid #c9b07e; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 44px; text-align: center; gap: 18px; }
    .pdf-cover-top { font-size: 26px; font-weight: 700; color: #0f2442; margin-bottom: 24px; }
    .pdf-cover-divider { width: 78%; display: flex; align-items: center; gap: 10px; margin: 12px 0; }
    .pdf-cover-divider span { flex: 1; height: 1.5px; background: #c9b07e; }
    .pdf-cover-divider i { width: 8px; height: 8px; border-radius: 50%; background: #a38754; display: block; }
    .pdf-cover-brand { font-size: 18px; font-weight: 700; color: #9a7b3f; }
    .pdf-cover-main-title { font-size: 30px; font-weight: 700; color: #8b1d24; line-height: 1.5; }
    .pdf-cover-sub { font-size: 15px; color: #475569; margin-bottom: 24px; }
    .pdf-cover-namebox { width: 76%; background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 14px; padding: 20px 24px; }
    .pdf-cover-name-lbl { font-size: 13px; color: #64748b; margin-bottom: 6px; }
    .pdf-cover-name-val { font-size: 22px; font-weight: 700; color: #0f2442; }
    .pdf-cover-name-meta { font-size: 12px; color: #64748b; margin-top: 8px; line-height: 1.5; }
    .pdf-bio-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 18px; font-size: 13px; line-height: 1.65; margin-bottom: 10px; color: #1e293b; }
    .pdf-trad-para { margin: 0 0 14px; font-size: 12.2px; line-height: 1.72; color: #1e293b; text-align: left; }
    .pdf-chart-2x2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 16px; }
    .pdf-chart-cell { border: 1px solid #d5e5d8; border-radius: 8px; padding: 6px; background: #fff; text-align: center; }
    .pdf-chart-lbl { text-align: center; font-size: 12.5px; font-weight: 700; color: #166534; background: #f0fdf4; padding: 4px 6px; border-radius: 5px; margin-bottom: 6px; }
    .pdf-chart-cell .kp-chart { display: inline-block; width: 290px; height: 290px; }
    .pdf-varga-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 14px; }
    .pdf-varga-box { border: 1px solid #e2d8c8; border-radius: 8px; padding: 6px 8px; background: #fff; }
    .pdf-varga-title { text-align: center; font-size: 12px; font-weight: 700; color: #7c2d12; margin-bottom: 4px; }
    .pdf-varga-svg { display: block; text-align: center; line-height: 0; }
    .pdf-varga-svg .kp-chart { display: inline-block; width: 186px; height: 186px; }
    .kp-chart .chart-background { fill: var(--chart-bg, #fffbf4); }
    .kp-chart .chart-grid { fill: none; stroke: var(--chart-line, rgba(87,69,46,0.78)); stroke-width: 1.35; stroke-linecap: round; stroke-linejoin: round; }
    .kp-chart .chart-token, .kp-chart .chart-center, .kp-chart .chart-caption { text-anchor: middle; dominant-baseline: middle; fill: var(--chart-ink, #141a2e); }
    .kp-chart .chart-token.planet { fill: var(--chart-planet, #141a2e); font-weight: 700; }
    .kp-chart .chart-token.retro { fill: #d52a31; font-weight: 700; }
    .kp-chart .chart-token.asc, .kp-chart .chart-center { fill: var(--chart-accent, #ab3829); font-weight: 700; }
    .kp-chart .chart-token.sign { fill: var(--chart-accent, #ab3829); font-weight: 700; }
    .kp-chart .chart-center { font-size: 18px; }
    .kp-chart .chart-caption { font-size: 10px; opacity: 0.8; }
    .pdf-two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; align-items: start; }
    .tri-table-card { background: #fff; padding: 9px; border-radius: 10px; border: 1px solid #dce2ec; }
    .tri-table-title { margin: 0 0 6px; font-size: 13px; font-weight: 700; color: #0f2442; }
    .tri-android-table { width: 100%; border-collapse: collapse; font-size: 10.2px; }
    .tri-android-table th, .tri-android-table td { border: 0.8px solid #65d276; padding: 4px 3px; text-align: center; vertical-align: middle; line-height: 1.38; }
    .tri-android-table th { background: #f4fff6; color: #5b32c7; font-weight: 700; }
    .tri-android-table td { background: #fff; color: #1e318a; font-weight: 600; }
    .tri-android-table tr.accent td { background: #fff8f4; color: #7048c8; font-weight: 700; }
    .retro-tag { color: #d32f2f; font-weight: 700; }
    .tri-table-cell-multi { display: flex; flex-direction: column; gap: 1px; align-items: center; justify-content: center; }
    .tri-table-cell-multi small { font-size: 9.2px; color: #334155; }
    .pdf-dignity-card { border: 1px solid #cbd5e1; border-radius: 10px; padding: 14px; background: #f8fafc; }
    .pdf-dignity-card h4 { margin: 0 0 10px; font-size: 13.5px; color: #0f2442; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
    .pdf-dignity-row { font-size: 11.5px; line-height: 1.78; color: #1e293b; margin-bottom: 4px; }
    .tri-dasha-box { background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; }
    .tri-dasha-table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
    .tri-dasha-table th { background: #303f9f; color: #fff; font-weight: 700; padding: 7px 4px; text-align: center; }
    .tri-dasha-table td { padding: 7px 4px; text-align: center; border-bottom: 1px solid #e5e7eb; color: #222; }
    .tri-dasha-table tr.active td { color: #d32f2f; font-weight: 700; background: #fff5f5; }
    .pdf-bhukti-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .pdf-bhukti-card { border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; background: #fff; }
    .pdf-bhukti-head { background: #1e3a8a; color: #fff; font-size: 10.5px; font-weight: 700; padding: 5px 8px; text-align: center; }
    .pdf-compact-table { font-size: 9.5px; }
    .pdf-compact-table th { padding: 4px 3px; background: #e0e7ff; color: #1e3a8a; }
    .pdf-compact-table td { padding: 3.5px 3px; }
    .tri-bala-card { background: #fff; border: 1px solid #dce3eb; border-radius: 10px; padding: 9px; display: flex; flex-direction: column; gap: 6px; }
    .tri-bala-wave { width: 100%; height: auto; display: block; max-height: 155px; }
    .tri-bala-caption { margin: 0; font-size: 10px; line-height: 1.45; color: #64748b; }
    .tri-bala-table-wrap { overflow: hidden; border-radius: 8px; border: 1px solid #d5dbe6; }
    .tri-bala-table { width: 100%; border-collapse: collapse; font-size: 9.2px; }
    .tri-bala-table th, .tri-bala-table td { border-bottom: 0.7px solid #e2e8f0; border-right: 0.6px solid #edf2f7; padding: 3px 4px; text-align: center; white-space: nowrap; }
    .tri-bala-table th { background: #f4f6fc; color: #142945; font-weight: 700; }
    .tri-bala-table th:first-child, .tri-bala-table td:first-child { text-align: left; font-weight: 700; color: #1e293b; border-right: 1px solid #cbd5e1; }
    .tri-bala-table tr.emph td { background: #eefcf7; font-weight: 700; color: #0f172a; }
    .tri-bala-table tr.subtotal td { background: #f4f7ff; font-weight: 700; color: #1e3a8a; }
    .pdf-bala-compact .tri-bala-card { margin-bottom: 8px; }
    .pdf-bala-cards { display: flex; flex-direction: column; gap: 10px; }
    .tri-bala-planet-head { display: flex; align-items: center; gap: 10px; }
    .tri-bala-badge { width: 42px; height: 42px; border-radius: 50%; color: #fff; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none; }
    .tri-bala-planet-meta strong { display: block; font-size: 13px; color: #141a2e; }
    .tri-bala-planet-meta span { display: block; font-size: 11px; font-weight: 700; margin-top: 2px; }
    .tri-bala-progress { height: 6px; border-radius: 999px; background: #e5ebf3; overflow: hidden; }
    .tri-bala-progress > div { height: 100%; border-radius: 999px; }
    .tri-bala-mini-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
    .tri-bala-mini-grid > div { background: #f3f6fb; border-radius: 6px; padding: 5px 4px; text-align: center; }
    .tri-bala-mini-grid small { display: block; font-size: 9.5px; color: #64748b; margin-bottom: 2px; }
    .tri-bala-mini-grid b { font-size: 11px; color: #0f172a; }
    .tri-bala-reading { padding-top: 6px; border-top: 1px solid #eef2f6; font-size: 11px; line-height: 1.65; color: #1e293b; white-space: pre-line; }
    .pdf-two-col-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .tri-bhava-card-title { margin: 0 0 4px; font-size: 12.5px; font-weight: 700; color: #0d9488; }
    .tri-bala-reading-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 7px 8px; font-size: 10.5px; line-height: 1.6; color: #1e293b; }
    .pdf-read-h1 { margin: 10px 0 4px; font-size: 15.5px; font-weight: 700; color: #0f2442; }
    .pdf-read-h2 { margin: 0 0 8px; font-size: 12.5px; font-weight: 700; color: #8b1d24; }
    .pdf-para { margin: 0 0 8px; font-size: 12.5px; line-height: 1.75; color: #1e293b; text-align: left; }
    .pdf-para strong { color: #0f2442; font-weight: 700; }
    .pdf-read-spacer { height: 10px; }
  `;

  // Native SVG foreignObject -> High-DPI (2.0x = 1588x2246) Canvas Renderer
  // Uses Android WebView's native HarfBuzz/Skia engine -> 100% perfect Burmese conjuncts & crystal-clear text!
  function renderPageNativeSvgToCanvas(pageHtml, scale) {
    return new Promise((resolve, reject) => {
      const w = A4_W_PX, h = A4_H_PX;
      // Convert HTML to valid XHTML for XML SVG foreignObject
      // CRITICAL: Nested <svg> inside XHTML <foreignObject> MUST have xmlns="http://www.w3.org/2000/svg"
      const xhtml = pageHtml
        .replace(/<br\s*>/gi, '<br/>')
        .replace(/&nbsp;/g, '&#160;')
        .replace(/<svg(?![^>]*xmlns=)/gi, '<svg xmlns="http://www.w3.org/2000/svg"');

      const svgDoc =
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
        `<foreignObject width="100%" height="100%" x="0" y="0">` +
        `<div xmlns="http://www.w3.org/1999/xhtml">` +
        `<style>${PDF_INLINE_CSS}</style>` +
        xhtml +
        `</div>` +
        `</foreignObject>` +
        `</svg>`;

      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(w * scale);
          canvas.height = Math.round(h * scale);
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas);
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error('SVG foreignObject render error'));
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgDoc);
    });
  }

  // --------------------------------------------------------------------------
  // 6. Main Export Runner (One A4 Page at a Time -> Low RAM -> 60+ Pages OK!)
  // --------------------------------------------------------------------------
  async function exportHoroscopePDF(chart, readings, cfg, opts) {
    if (!chart) {
      alert(opts && opts.english ? 'Please calculate a chart first.' : 'ကျေးဇူးပြု၍ ဇာတာအရင်တွက်ချက်ပါ။');
      return;
    }


    cancelRequested = false;
    const overlay = ensureOverlay();
    overlay.hidden = false;
    updateProgress(0, 1, 'စာမျက်နှာများ စီစဉ်နေပါသည်...');

    // Ensure fonts are fully loaded before canvas capture
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (_) {} }
    await new Promise(r => setTimeout(r, 80));

    const stage = document.createElement('div');
    stage.className = 'pdf-render-stage';
    document.body.appendChild(stage);

    try {
      const pageHtmlList = buildAllPages(chart, readings, cfg, opts || {});
      const total = pageHtmlList.length;
      const renderedJpegs = [];

      for (let i = 0; i < total; i++) {
        if (cancelRequested) {
          overlay.hidden = true;
          return;
        }
        updateProgress(i + 1, total, `PDF စာမျက်နှာ ${i + 1} / ${total} ထုတ်နေပါသည်...`);

        // Yield briefly so UI progress bar updates smoothly
        await new Promise(r => setTimeout(r, 14));

        let canvas;
        try {
          canvas = await renderPageNativeSvgToCanvas(pageHtmlList[i], 2.0);
        } catch (_) {
          stage.innerHTML = pageHtmlList[i];
          const pageEl = stage.firstElementChild;
          canvas = await global.html2canvas(pageEl, {
            scale: 2.0,
            useCORS: true,
            backgroundColor: '#ffffff',
            width: A4_W_PX,
            height: A4_H_PX,
            windowWidth: A4_W_PX,
            windowHeight: A4_H_PX,
            logging: false
          });
        }

        const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
        const bytes = dataUrlToUint8Array(dataUrl);
        renderedJpegs.push({ bytes, width: canvas.width, height: canvas.height });

        // Immediately release canvas memory to prevent Android WebView OOM on 60+ pages
        canvas.width = 0;
        canvas.height = 0;
        stage.innerHTML = '';
      }

      updateProgress(total, total, `PDF ဖိုင် (${total} မျက်နှာ) ပေါင်းစည်းသိမ်းဆည်းနေပါသည်...`);
      await new Promise(r => setTimeout(r, 40));

      const pdfBytes = buildPdfFromJpegs(renderedJpegs);
      const safeName = String(chart.profile.name || 'Horoscope').replace(/[^\w\u1000-\u109F-]+/g, '_');
      const fileName = `Trisakka_${safeName}_${chart.profile.day}-${chart.profile.month}-${chart.profile.year}.pdf`;

      // Option A: Native Android WebView bridge (saves straight to Downloads/ folder)
      if (global.AstroKAndroid && typeof global.AstroKAndroid.savePdfBase64 === 'function') {
        const b64 = uint8ToBase64(pdfBytes);
        const savedPath = global.AstroKAndroid.savePdfBase64(fileName, b64);
        overlay.hidden = true;
        const cleanName = extractCleanFileName(savedPath, fileName);
        showPdfSuccessCard(cleanName, total, !!(opts && opts.english));
        return;
      }

      // Option B: Standard Browser Blob Download
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      overlay.hidden = true;
      showPdfSuccessCard(fileName, total, !!(opts && opts.english));
    } catch (err) {
      overlay.hidden = true;
      alert('PDF ထုတ်ရာတွင် အမှားဖြစ်ပွားပါသည်: ' + (err && err.message ? err.message : String(err)));
    } finally {
      if (stage.parentNode) stage.parentNode.removeChild(stage);
    }
  }

  global.MhktPdf = { exportHoroscopePDF };
})(window);