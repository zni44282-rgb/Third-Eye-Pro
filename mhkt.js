/* ============================================================================
 * mhkt.js (v3) — Trisakka Horoscope Core Engine & Controller
 * Full BPHS Graha Bala (Shadbala) + Bhava Bala + Font1..6 Switcher + Global Zoom
 * ============================================================================ */
(function (global) {
  'use strict';

  const SEFLG_MOSEPH = 4;
  const SEFLG_SPEED = 256;
  const SEFLG_SIDEREAL = 65536;
  const CALC_FLAGS = SEFLG_MOSEPH | SEFLG_SIDEREAL | SEFLG_SPEED;
  const DAYS_PER_YEAR = 365.2425;
  const MS_PER_DAY = 86400000;
  const STORAGE_KEY = 'mhkt_trisakka_saved_v1';
  const PREFS_KEY = 'mhkt_trisakka_prefs_v3';

  const KP_LORDS = [8, 5, 0, 1, 2, 7, 4, 6, 3];
  const KP_YEARS = [7, 20, 6, 10, 7, 18, 16, 19, 17];
  const NAK_SPAN = 360 / 27;
  const EPS = 1 / 3600;
  const OBLIQ = 23.4393 * Math.PI / 180;

  // Natural friendship (0=Sun..6=Sat): 1=friend, 0=neutral, -1=enemy
  const NAT_REL = [
    [ 0,  1,  1,  0,  1, -1, -1],
    [ 1,  0,  0,  1,  0,  0,  0],
    [ 1,  1,  0, -1,  1,  0,  0],
    [ 1, -1,  0,  0,  0,  1,  0],
    [ 1,  1,  1, -1,  0, -1,  0],
    [-1, -1,  0,  1,  0,  0,  1],
    [-1, -1, -1,  1,  0,  1,  0]
  ];

  // Chaldean order for Hora lord: Sun(0), Ven(5), Mer(3), Moon(1), Sat(6), Jup(4), Mars(2)
  const CHALDEAN = [0, 5, 3, 1, 6, 4, 2];

  const state = {
    cfg: null,
    swe: null,
    cities: [],
    english: false,
    chartStyle: 'East Indian',
    chartTheme: 'Classic',
    activeTab: 'charts',
    vargaDiv: 1,
    dashaPath: [],
    selectedReadingIdx: 0,
    fontIndex: 0,   // 0..5 -> font1..font6
    fontScale: 1.0, // 0.80 .. 1.40
    chart: null,
    readings: []
  };

  function norm360(x) {
    const r = x % 360;
    return r < 0 ? r + 360 : r;
  }

  function angDiff(a, b) {
    const d = Math.abs(norm360(a - b));
    return Math.min(d, 360 - d);
  }

  function $(id) { return document.getElementById(id); }

  function loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      if (Number.isInteger(p.fontIndex) && p.fontIndex >= 0 && p.fontIndex < 6) state.fontIndex = p.fontIndex;
      if (typeof p.fontScale === 'number' && p.fontScale >= 0.8 && p.fontScale <= 1.4) state.fontScale = p.fontScale;
    } catch (_) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ fontIndex: state.fontIndex, fontScale: state.fontScale }));
    } catch (_) {}
  }

  function applyTypography() {
    const fonts = (state.cfg && state.cfg.fonts) || [
      { id: 1, label: 'F1', family: "'MhktFont1', 'Noto Sans Myanmar', sans-serif" },
      { id: 2, label: 'F2', family: "'MhktFont2', 'Noto Sans Myanmar', sans-serif" },
      { id: 3, label: 'F3', family: "'MhktFont3', 'Noto Sans Myanmar', sans-serif" },
      { id: 4, label: 'F4', family: "'MhktFont4', 'Noto Sans Myanmar', sans-serif" },
      { id: 5, label: 'F5', family: "'MhktFont5', 'Noto Sans Myanmar', sans-serif" },
      { id: 6, label: 'F6', family: "'MhktFont6', 'Noto Sans Myanmar', sans-serif" }
    ];
    const idx = state.fontIndex % fonts.length;
    const f = fonts[idx];
    document.documentElement.style.setProperty('--app-font', f.family);
    document.documentElement.style.setProperty('--font-scale', state.fontScale.toFixed(2));
    if (document.body) {
      for (let k = 1; k <= 6; k++) document.body.classList.remove('mhkt-f' + k);
      document.body.classList.add('mhkt-f' + (idx + 1));
      document.body.style.fontFamily = f.family;
    }
    const btn = $('btnFontCycle');
    if (btn) btn.textContent = f.label;
  }

  function calcKpLords(lon) {
    const t = norm360(lon);
    const n = Math.min(Math.floor(t / NAK_SPAN), 26);
    const r = n % 9;
    const o = t - n * NAK_SPAN;

    let s = r, i = 0, c = 0;
    for (let f = 0; f < 9; f++) {
      const h = (r + f) % 9;
      const g = (NAK_SPAN * KP_YEARS[h]) / 120;
      if (o < c + g - EPS) { s = h; i = c; break; }
      c += g;
      if (Math.abs(o - c) <= EPS && f < 8) { s = (r + f + 1) % 9; i = c; break; }
    }

    const l = (NAK_SPAN * KP_YEARS[s]) / 120;
    const d = Math.max(0, o - i);
    let u = s, p = 0;
    for (let f = 0; f < 9; f++) {
      const h = (s + f) % 9;
      p += (l * KP_YEARS[h]) / 120;
      if (d < p - EPS) { u = h; break; }
      if (Math.abs(d - p) <= EPS && f < 8) { u = (s + f + 1) % 9; break; }
    }
    return { starLord: KP_LORDS[r], subLord: KP_LORDS[s], subSubLord: KP_LORDS[u] };
  }

  // --------------------------------------------------------------------------
  // 1. Swiss Ephemeris WASM Loader
  // --------------------------------------------------------------------------
  async function initSwissEph(cfg) {
    if (state.swe) return state.swe;

    if (global.AndroidSwe && typeof global.AndroidSwe.calcPlanet === 'function') {
      state.swe = { native: true, api: global.AndroidSwe };
      installTransitBridge();
      return state.swe;
    }

    let factory = null, lastErr = null;
    for (const jsPath of cfg.paths.swissephJs) {
      try {
        const mod = await import(new URL(jsPath, global.location.href).href);
        factory = mod.default || mod.SwissEphModule || mod;
        if (typeof factory === 'function') break;
      } catch (e) { lastErr = e; }
    }
    if (typeof factory !== 'function') {
      throw new Error('Swiss Ephemeris JS (swisseph-DKVjrG3P.js) ကို ဖွင့်မရပါ: ' + (lastErr ? lastErr.message : ''));
    }

    let wasmUrl = cfg.paths.swissephWasm[0];
    for (const wp of cfg.paths.swissephWasm) {
      try {
        const u = new URL(wp, global.location.href).href;
        const head = await fetch(u, { method: 'HEAD' });
        if (head.ok) { wasmUrl = u; break; }
      } catch (_) {}
    }

    const Module = await factory({
      locateFile: (file, prefix) => file.endsWith('.wasm') ? wasmUrl : (prefix ? prefix + file : file)
    });

    const swe = {
      Module,
      julday: Module.cwrap('swe_julday_wrap', 'number', ['number', 'number', 'number', 'number', 'number']),
      setSidMode: Module.cwrap('swe_set_sid_mode_wrap', null, ['number', 'number', 'number']),
      getAyanamsa: Module.cwrap('swe_get_ayanamsa_ut_wrap', 'number', ['number']),
      calcUt(jd, ipl, flags) {
        const xx = Module._malloc(48);
        const serr = Module._malloc(256);
        try {
          const ret = Module.ccall('swe_calc_ut_wrap', 'number',
            ['number', 'number', 'number', 'number', 'number'],
            [jd, ipl, flags, xx, serr]);
          if (ret < 0) throw new Error(Module.UTF8ToString(serr) || 'swe_calc_ut error');
          return { longitude: Module.getValue(xx, 'double'), speed: Module.getValue(xx + 24, 'double') };
        } finally { Module._free(xx); Module._free(serr); }
      },
      houses(jd, lat, lon, hsys) {
        const cuspsPtr = Module._malloc(104);
        const ascmcPtr = Module._malloc(80);
        try {
          Module.ccall('swe_houses_wrap', 'number',
            ['number', 'number', 'number', 'number', 'number', 'number'],
            [jd, lat, lon, hsys.charCodeAt(0), cuspsPtr, ascmcPtr]);
          const cusps = new Array(13).fill(0);
          for (let i = 0; i < 13; i++) cusps[i] = Module.getValue(cuspsPtr + i * 8, 'double');
          return { cusps, ascendant: Module.getValue(ascmcPtr, 'double') };
        } finally { Module._free(cuspsPtr); Module._free(ascmcPtr); }
      }
    };

    state.swe = swe;
    installTransitBridge();
    return swe;
  }

  function installTransitBridge() {
    global.astrokTransit = function (jd, swissPlanetId) {
      if (!state.swe) return 0;
      if (state.swe.native) return norm360(Number(state.swe.api.calcPlanet(jd, swissPlanetId)));
      return norm360(state.swe.calcUt(jd, swissPlanetId, CALC_FLAGS).longitude);
    };
  }

  // --------------------------------------------------------------------------
  // 2. Cities Loader
  // --------------------------------------------------------------------------
  function normalizeQuery(str) {
    return String(str || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }

  async function loadCities(cfg) {
    const list = [...(cfg.defaultCities || [])];
    const seen = new Set(list.map(c => `${c.cityName}|${c.lat}|${c.lon}`));

    async function tryLoad(paths) {
      for (const p of paths) {
        try {
          const res = await fetch(p);
          if (res.ok) { const arr = await res.json(); if (Array.isArray(arr)) return arr; }
        } catch (_) {}
      }
      return [];
    }

    const [mmList, worldList] = await Promise.all([
      tryLoad(cfg.paths.townshipsJson),
      tryLoad(cfg.paths.worldCitiesJson)
    ]);

    for (const item of [...mmList, ...worldList]) {
      if (!item || !item.cityName) continue;
      const cleanName = String(item.cityName).replace(/^[:\s]+/, '').trim();
      const key = `${cleanName}|${item.lat}|${item.lon}`;
      if (seen.has(key)) continue;
      seen.add(key);
      list.push({
        cityName: cleanName, country: item.country || '', region: item.region || '',
        searchName: item.searchName || '', lat: Number(item.lat), lon: Number(item.lon), tz: Number(item.tz)
      });
    }
    state.cities = list;
  }

  function searchCities(query, limit = 40) {
    const tokens = normalizeQuery(query).split(/\s+/).filter(Boolean);
    if (!tokens.length) return state.cities.slice(0, 20);
    const out = [];
    for (let i = 0; i < state.cities.length; i++) {
      const c = state.cities[i];
      const hay = normalizeQuery(`${c.cityName} ${c.region} ${c.country} ${c.searchName}`);
      if (!tokens.every(t => hay.includes(t))) continue;
      const cn = normalizeQuery(c.cityName);
      let score = cn === tokens.join(' ') ? 0 : cn.startsWith(tokens[0]) ? 1 : cn.includes(tokens[0]) ? 2 : 3;
      if (i < 5) score -= 0.5;
      out.push({ c, score });
      if (out.length > 400) break;
    }
    out.sort((a, b) => a.score - b.score);
    return out.slice(0, limit).map(x => x.c);
  }

  // --------------------------------------------------------------------------
  // 3. Vargas, Bhava & BPHS Shadbala / Bhava Bala
  // --------------------------------------------------------------------------
  function vargaSign(lon, div) {
    const n = norm360(lon);
    const s = Math.floor(n / 30);
    const deg = n % 30;
    const odd = (s % 2 === 0);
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

  function computeBhavaSandhi(cusps) {
    const starts = new Array(13).fill(0);
    for (let h = 1; h <= 12; h++) {
      const prev = cusps[h === 1 ? 12 : h - 1];
      const curr = cusps[h];
      starts[h] = norm360(prev + norm360(curr - prev) / 2);
    }
    return starts;
  }

  function findBhavaHouse(lon, bhavaStarts) {
    const l = norm360(lon);
    for (let h = 1; h <= 12; h++) {
      const s = bhavaStarts[h];
      const e = bhavaStarts[h === 12 ? 1 : h + 1];
      if (norm360(l - s) < norm360(e - s)) return h;
    }
    return 12;
  }

  function aspectOffsets(pIdx) {
    if (pIdx === 2) return [4, 7, 8];
    if (pIdx === 4) return [5, 7, 9];
    if (pIdx === 6) return [3, 7, 10];
    return [7];
  }

  function computeAspects(planets, ascSign) {
    return planets.map(p => {
      const offsets = aspectOffsets(p.index);
      const conjunctions = planets.filter(o => o.index !== p.index && o.sign === p.sign).map(o => o.index);
      const aspectedPlanets = [];
      for (const o of planets) {
        if (o.index === p.index) continue;
        const diff = ((o.sign - p.sign + 12) % 12) + 1;
        if (offsets.includes(diff)) aspectedPlanets.push({ target: o.index, house: diff });
      }
      const aspectedHousePairs = offsets.map(off => {
        const targetSign = (p.sign + off - 1) % 12;
        return { house: ((targetSign - ascSign + 12) % 12) + 1, aspect: off };
      });
      return { planet: p.index, conjunctions, aspectedPlanets, aspectedHousePairs };
    });
  }

  // Continuous Parashara Drishti (0..60 Virupas) from aspectingPlanet onto targetLon
  function parasharaDrishti(fromLon, toLon, pIdx) {
    const d = norm360(toLon - fromLon);
    let v = 0;
    if (d >= 30 && d < 60) v = (d - 30) / 2;
    else if (d >= 60 && d < 90) v = (d - 60) + 15;
    else if (d >= 90 && d < 120) v = 45 - (d - 90) / 2;
    else if (d >= 120 && d < 150) v = 30 - (d - 120);
    else if (d >= 150 && d < 180) v = (d - 150) * 2;
    else if (d >= 180 && d < 300) v = (300 - d) / 2;

    // Special full aspects (Mars: 4th/8th, Jupiter: 5th/9th, Saturn: 3rd/10th)
    if (pIdx === 2 && ((d >= 90 && d < 120) || (d >= 210 && d < 240))) v = Math.min(60, v + 15);
    if (pIdx === 4 && ((d >= 120 && d < 150) || (d >= 240 && d < 270))) v = Math.min(60, v + 30);
    if (pIdx === 6 && ((d >= 60 && d < 90) || (d >= 270 && d < 300))) v = Math.min(60, v + 45);
    return v;
  }

  const ASTROK_UP = [[],[],[[0,0,0,0],[.524,52.4,164.02,200.19],[1.048,104.8,328.04,40.39],[1.572,157.21,132.06,240.58],[2.096,209.61,296.08,80.78],[2.62,262.01,100.1,280.97],[3.144,314.41,264.12,121.16],[3.668,6.81,68.14,321.36],[4.192,59.22,232.15,161.55],[4.716,111.62,36.17,1.74]],[[0,0,0,0,0],[4.09,40.92,49.23,132.32,243.18],[8.18,81.84,98.46,264.64,126.36],[12.28,122.77,147.7,36.95,9.54],[16.37,163.69,196.93,169.27,252.72],[20.46,204.62,246.16,301.59,135.9],[24.55,245.54,295.39,73.91,19.08],[28.65,286.46,344.62,206.23,262.26],[32.74,327.38,33.85,338.54,145.44],[36.83,8.31,83.09,110.86,28.63]],[[0,0,0,0,0],[.08,.83,8.31,83.1,110.96],[.17,1.66,16.62,166.19,221.93],[.25,2.49,24.93,249.29,332.89],[.33,3.32,33.24,332.39,83.85],[.41,4.15,41.55,55.48,194.82],[.5,4.99,49.86,138.58,305.78],[.58,5.82,58.17,221.67,56.74],[.66,6.65,66.48,304.77,167.71],[.75,7.48,74.79,27.87,278.67]],[[0,0,0,0,0],[1.6,16.02,160.21,162.15,181.46],[3.2,32.04,320.43,324.29,2.93],[4.81,48.06,120.64,126.44,184.39],[6.41,64.09,280.86,288.59,5.86],[8.01,80.11,81.07,90.73,187.32],[9.61,96.13,241.29,252.88,8.78],[11.21,112.15,41.5,55.02,190.25],[12.82,128.17,201.72,217.17,11.71],[14.42,144.19,1.93,19.32,193.18]],[[0,0,0,0,0],[.03,.33,3.34,33.44,334.39],[.07,.67,6.69,66.88,308.79],[.1,1,10.03,100.32,283.18],[.13,1.34,13.38,133.76,257.57],[.17,1.67,16.72,167.2,231.97],[.2,2.01,20.06,200.64,206.36],[.23,2.34,23.41,234.08,180.75],[.27,2.68,26.75,267.51,155.14],[.3,3.01,30.1,300.95,129.54]]];

  function akRound2(e) { return Math.floor(e * 100 + 0.5) / 100; }
  function akMod(e, t) { return (e % t + t) % t; }
  function akVargaLon(e, t) {
    const a = norm360(e), n = Math.floor(a / 30), r = a % 30;
    if (t <= 1) return a;
    if (t === 9) {
      const d = 3.3333333333333335, u = Math.min(8, Math.floor(r / d));
      const p = n % 3 === 0 ? n : (n % 3 === 1 ? (n + 8) % 12 : (n + 4) % 12);
      return norm360(((p + u) % 12) * 30 + (r - u * d) * 9);
    }
    if (t === 30) {
      const d = n % 2 === 0;
      const u = d ? [0, 5, 10, 18, 25, 30] : [0, 5, 12, 20, 25, 30];
      const p = d ? [0, 10, 8, 2, 6] : [1, 5, 11, 9, 7];
      let f = 0;
      while (f < 4 && r >= u[f + 1]) f++;
      const h = u[f + 1] - u[f];
      return norm360(p[f] * 30 + ((r - u[f]) / h) * 30);
    }
    const o = Math.min(t - 1, Math.floor((r * t) / 30)), s = (r * t) % 30;
    const i = n % 2 === 0, c = (d, u, p) => n % 3 === 0 ? d : (n % 3 === 1 ? u : p);
    let l;
    switch (t) {
      case 2: l = i ? (o === 0 ? 4 : 3) : (o === 0 ? 3 : 4); break;
      case 3: l = n + o * 4; break;
      case 4: l = n + o * 3; break;
      case 7: l = (i ? n : n + 6) + o; break;
      case 10: l = (i ? n : n + 8) + o; break;
      case 12: l = n + o; break;
      case 16: l = c(0, 4, 8) + o; break;
      case 20: l = c(0, 8, 4) + o; break;
      case 24: l = (i ? 4 : 3) + o; break;
      case 27: l = (n % 4) * 3 + o; break;
      case 40: l = (i ? 0 : 6) + o; break;
      case 45: l = c(0, 4, 8) + o; break;
      default: l = n + o; break;
    }
    return norm360(akMod(l, 12) * 30 + s);
  }
  function akDrishtiPlanet(e, t) {
    let a = 0;
    if (e < 30 || e >= 300) a = 0;
    else if (e < 60) a = 0.5 * (e - 30);
    else if (e < 90) a = e - 45;
    else if (e < 120) a = 0.5 * (120 - e) + 30;
    else if (e < 150) a = 150 - e;
    else if (e < 180) a = 2 * (e - 150);
    else a = 0.5 * (300 - e);
    if (t === 6 && e >= 60 && e < 90) a += 45;
    if (t === 2 && e >= 90 && e < 120) a += 15;
    if (t === 4 && e >= 120 && e < 150) a += 30;
    if (t === 2 && e >= 210 && e < 240) a += 15;
    if (t === 4 && e >= 240 && e < 270) a += 30;
    if (t === 6 && e >= 270 && e < 300) a += 45;
    return a;
  }
  function akDrishtiBhava(e, t) {
    let a = 0;
    if (t < 30 || t >= 300) a = 0;
    else if (t < 60) a = 0.5 * (t - 30);
    else if (t < 90) a = t - 45;
    else if (t < 120) a = 0.5 * (120 - t) + 30;
    else if (t < 150) a = 150 - t;
    else if (t < 180) a = 2 * (t - 150);
    else a = 0.5 * (300 - t);
    if (e === 6) {
      if (t >= 30 && t < 60) a = 2 * (t - 30);
      else if (t >= 60 && t < 90) a = 45 + 0.5 * (90 - t);
      else if (t >= 270 && t < 300) a = 2 * (300 - t);
    } else if (e === 2 || e === 4) {
      if (t >= 90 && t < 120) a = 45 + 0.5 * (t - 90);
      else if (t >= 120 && t < 150) a = 2 * (150 - t);
      else if (t >= 210 && t < 240) a = e === 2 ? 270 - t : 45 + 0.5 * (t - 210);
    }
    return Math.max(0, Math.min(60, a));
  }
  function akSunriseSunset(y, m, d, lat, lon, tz) {
    const s = new Date(Date.UTC(y, 0, 1)), i = new Date(Date.UTC(y, m - 1, d));
    const c = Math.floor((i - s) / 864e5) + 1, l = (2 * Math.PI / 365) * (c - 1);
    const eq = 229.18 * (75e-6 + 0.001868 * Math.cos(l) - 0.032077 * Math.sin(l) - 0.014615 * Math.cos(2 * l) - 0.040849 * Math.sin(2 * l));
    const dec = 0.006918 - 0.399912 * Math.cos(l) + 0.070257 * Math.sin(l) - 0.006758 * Math.cos(2 * l) + 907e-6 * Math.sin(2 * l);
    const p = lat * Math.PI / 180;
    const f = Math.cos(90.833 * Math.PI / 180) / (Math.cos(p) * Math.cos(dec)) - Math.tan(p) * Math.tan(dec);
    const h = Math.acos(Math.max(-0.99, Math.min(0.99, f))) * 180 / Math.PI;
    const g = (720 - 4 * (lon + h) - eq + tz * 60) / 60;
    const v = (720 - 4 * (lon - h) - eq + tz * 60) / 60;
    return { sunrise: Math.max(3, Math.min(9, g)), sunset: Math.max(15, Math.min(21, v)) };
  }

  // Exact AstroK Pro Graha Bala + Bhava Bala (100% identical to index-Arwz75f_.js Jp())
  function computeAstrokBala(planets, cusps, ayanamsa, jd, profile) {
    const a = planets.slice(0, 7).map(Q => norm360(Q.lon));
    const n = a.map(Q => Math.floor(Q / 30));
    const cuspList = [];
    for (let h = 1; h <= 12; h++) cuspList.push({ number: h, longitude: norm360(cusps[h]) });
    const r = Math.floor(cuspList[0].longitude / 30);

    const o = [190, 213, 118, 345, 275, 177, 20];
    const s = [4, 1, 0, 5, 8, 6, 10];
    const ownSigns = [[4], [3], [0, 7], [2, 5], [8, 11], [1, 6], [9, 10]];
    const friends = [[1, 2, 4], [0, 3], [0, 1, 4], [0, 5], [0, 1, 2], [3, 6], [3, 5]];
    const enemies = [[5, 6], [], [3], [1], [3, 5], [0, 1], [0, 1, 2]];
    const signLord = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];
    const digZeroHouse = [4, 10, 4, 7, 7, 10, 1];
    const naisargikaArr = [60, 51.43, 17.14, 25.71, 34.29, 42.86, 8.57];
    const moonBenefic = angDiff(a[0], a[1]) > 90;

    const base = a.map((ye, ee) => {
      const uchcha = angDiff(ye, o[ee]) / 3;
      let sapta = 0;
      for (const div of [1, 2, 3, 7, 9, 12, 30]) {
        const wn = Math.floor(akVargaLon(ye, div) / 30);
        if (div === 1 && wn === s[ee]) { sapta += 45; continue; }
        if (ownSigns[ee].includes(wn)) { sapta += 30; continue; }
        const lord = signLord[wn];
        const isFr = friends[ee].includes(lord);
        const isEn = enemies[ee].includes(lord);
        const od = ((n[lord] - n[ee] + 12) % 12) + 1;
        const tempFr = [2, 3, 4, 10, 11, 12].includes(od);
        if (isFr && tempFr) sapta += 22.5;
        else if ((isFr && !tempFr) || (!isFr && !isEn && tempFr)) sapta += 15;
        else if (isEn && tempFr) sapta += 7.5;
        else if (!isFr && !isEn && !tempFr) sapta += 3.75;
        else if (isEn) sapta += 1.875;
        else sapta += 7.5;
      }
      const isFem = ee === 1 || ee === 5;
      const d9Sign = Math.floor(akVargaLon(ye, 9) / 30);
      const ojayugma = (((n[ee] % 2 === 1) === isFem) ? 15 : 0) + (((d9Sign % 2 === 1) === isFem) ? 15 : 0);
      const kendra = [60, 30, 15][((n[ee] - r + 12) % 12) % 3];
      const dec = Math.floor((ye % 30) / 10);
      const drekkana = [[0, 2, 4], [1, 5], [3, 6]][dec].includes(ee) ? 15 : 0;
      const dig = angDiff(ye, cuspList[digZeroHouse[ee] - 1].longitude) / 3;
      let drikSum = 0;
      for (let Mt = 0; Mt < 7; Mt++) {
        if (Mt === ee) continue;
        const dr = akDrishtiPlanet(norm360(ye - a[Mt]), Mt);
        const isBen = [3, 4, 5].includes(Mt) || (Mt === 1 && moonBenefic);
        drikSum += isBen ? dr : -dr;
      }
      return {
        id: ee,
        components: [uchcha, sapta, ojayugma, kendra, drekkana, dig, naisargikaArr[ee], drikSum / 4],
        positional: uchcha + sapta + ojayugma + kendra + drekkana,
        directional: dig
      };
    });

    const v = Number(profile.year || 2000), m = Number(profile.month || 1), y = Number(profile.day || 1);
    const T = Number(profile.hour || 12), min = Number(profile.minute || 0), sec = Number(profile.second || 0);
    const tz = Number(profile.timezone ?? 6.5), lat = Number(profile.lat ?? 16.84), lon = Number(profile.lon ?? 96.17);
    const M = T + min / 60 + sec / 3600;
    const D = jd + tz / 24;
    const { sunrise: N, sunset: j } = akSunriseSunset(v, m, y, lat, lon, tz);
    const R = 23.4393 * Math.PI / 180;
    const decl = a.map(Q => Math.asin(Math.sin(R) * Math.sin(norm360(Q + (ayanamsa || 24)) * Math.PI / 180)) * 180 / Math.PI);

    const q = Array.from({ length: 8 }, () => Array(7).fill(0));
    const z = M < 12 ? M * 5 : (24 - M) * 5;
    for (const Q of [0, 4, 5]) q[0][Q] = z;
    for (const Q of [1, 2, 6]) q[0][Q] = 60 - z;
    q[0][3] = 60;

    const B = angDiff(a[0], a[1]) / 3;
    for (let Q = 0; Q < 7; Q++) {
      const isBen = [3, 4, 5].includes(Q) || (Q === 1 && B >= 30);
      q[1][Q] = isBen ? B : 60 - B;
    }
    q[1][1] = 2 * B;
    q[2][4] = 60;

    const isDay = M >= N && M < j;
    const span = isDay ? Math.max(1, j - N) : 24 - Math.max(1, j - N);
    const elapsed = isDay ? (M - N) : (M >= j ? M - j : M + 24 - j);
    const part = Math.min(2, Math.max(0, Math.floor(elapsed / (span / 3))));
    q[2][(isDay ? [3, 0, 6] : [1, 5, 2])[part]] = 60;

    const isLeap = yr => yr % 400 === 0 || (yr % 4 === 0 && yr % 100 !== 0);
    const mdays = [31, isLeap(v) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const doy = y + mdays.slice(0, m - 1).reduce((acc, val) => acc + val, 0);
    const daysSince = (yr0, off) => {
      let tot = off;
      for (let yr = yr0 + 1; yr < v; yr++) tot += isLeap(yr) ? 366 : 365;
      return tot;
    };
    const ae = [2, 3, 4, 5, 6, 0, 1];
    const ue = daysSince(1951, 174) + doy;
    q[3][ae[akMod(Math.floor(ue / 360) * 3 + 1, 7)]] = 15;
    q[4][ae[akMod(Math.floor(ue / 30) * 2 + 1, 7)]] = 30;
    const we = daysSince(1827, 244) + doy - (M < N ? 1 : 0);
    q[5][ae[akMod(we, 7)]] = 45;

    let he = v, fe = m;
    if (fe < 3) { he -= 1; fe += 12; }
    const Be = he % 100, lt = Math.floor(he / 100);
    let dt = akMod((y + Math.floor(13 * (fe + 1) / 5) + Be + Math.floor(Be / 4) + Math.floor(lt / 4) + 5 * lt) % 7 + 6, 7);
    let vt = M;
    if (vt < N) { dt = akMod(dt + 6, 7); vt += 24; }
    q[6][[6, 4, 2, 0, 5, 3, 1][akMod(Math.floor(vt - N) + dt + 1, 7)]] = 60;

    for (let Q = 0; Q < 7; Q++) q[7][Q] = (24 + decl[Q]) * 1.25 * (Q === 0 ? 2 : 1);

    const ja = [257.4568, 0, 270.22, 164, 220.04, 328.51, 236.74];
    const ut = [[1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 6.67, -0.00133], [-1, 3.3, 0.0067], [-1, 5, 1e-4], [1, 5, 0.001]];
    const ke = D - 2415020.5 + (76 - lon) / 360;
    const wt = norm360(ja[0] + ke * 0.9856);
    const meanLon = Q => {
      const ee = ASTROK_UP[Q], ye = Math.max(0, Math.floor(ke));
      const d4 = Math.floor(ye / 1e4) % 10, d3 = Math.floor(ye / 1e3) % 10, d2 = Math.floor(ye / 100) % 10;
      let Ue = ee[d4][ee[d4].length - 1] + ee[d3][ee[d3].length - 2] + ee[d2][ee[d2].length - 3];
      if (ee[0].length === 5) Ue += ee[Math.floor(ye / 10) % 10][1] + ee[ye % 10][0];
      else Ue += ee[Math.floor((ye % 100) / 10)][0] * 10;
      Ue += ee[1][0] * (ke - Math.floor(ke));
      Ue += ja[Q] + ut[Q][0] * (ut[Q][1] + ut[Q][2] * (v - 1900));
      return norm360(Ue);
    };

    const motion = Array(7).fill(0);
    motion[0] = q[7][0] / 2;
    motion[1] = Math.min(60, q[1][1] / 2);
    for (let Q = 2; Q < 7; Q++) {
      const ee = meanLon(Q), isOuter = [2, 4, 6].includes(Q);
      motion[Q] = angDiff(isOuter ? wt : ee, (a[Q] + (isOuter ? ee : wt)) / 2) / 3;
    }

    const war = Array(7).fill(0);
    for (let Q = 2; Q < 6; Q++) {
      for (let ee = Q + 1; ee <= 6; ee++) {
        if (angDiff(a[Q], a[ee]) <= 1) {
          const sumP = idx => base[idx].positional + base[idx].directional + [0, 1, 2, 6].reduce((acc, k) => acc + q[k][idx], 0);
          const s1 = sumP(Q), s2 = sumP(ee), diff = Math.min(60, Math.abs(s1 - s2) / 4);
          if (s1 >= s2) { war[Q] += diff; war[ee] -= diff; } else { war[ee] += diff; war[Q] -= diff; }
        }
      }
    }

    const Ql = [0.85826, 0.99238, 1.0923, 1.1024, 0.99476, 0.96407, 0.90364];
    const Zl = [5, 6, 5, 7, 6.5, 5.5, 5];

    const grahaBala = base.map(Q => {
      const ee = Q.id;
      const comp = Q.components.map(akRound2);
      const temp = q.map(row => akRound2(row[ee]));
      const kala = akRound2(q.reduce((acc, row) => acc + row[ee], 0) + war[ee]);
      const sthana = akRound2(Q.positional);
      const dig = akRound2(Q.directional);
      const cheshta = akRound2(motion[ee]);
      const totalVirupa = akRound2((sthana + dig + kala + cheshta + comp[6] + comp[7]) * Ql[ee]);
      const rupa = akRound2(totalVirupa / 60);
      return {
        planet: ee,
        uchcha: comp[0], sapta: comp[1], ojayugma: comp[2], kendra: comp[3], drekkana: comp[4],
        sthana, dig,
        nathonnatha: temp[0], paksha: temp[1], tribhaga: temp[2], abda: temp[3],
        masa: temp[4], vara: temp[5], hora: temp[6], ayana: temp[7],
        kala, cheshta, naisargika: comp[6], drik: comp[7],
        totalVirupa, rupa, minRupa: Zl[ee], ratioVal: akRound2(rupa / Zl[ee]),
        ishta: akRound2(Math.sqrt(Math.max(0, comp[0] * cheshta))),
        kashta: akRound2(Math.sqrt(Math.max(0, (60 - comp[0]) * (60 - cheshta)))),
        rank: 0
      };
    });
    [...grahaBala].sort((x, y) => y.ratioVal - x.ratioVal).forEach((it, idx) => { it.rank = idx + 1; });

    const Xl = [0.948293400861, 1.123902498926, 0.829326077702, 0.879352623835, 0.851826649088, 0.876645768025, 1.05927073891];
    const Ps = [30, 20, 10, 30, 50, 20, 0, 10, 40, 30, 50, 50];
    const ed = [58.37, 90.7, 36.57, -0.4, -3.84, -4.41, -7.23, -1.37, 26.34, 62.47, 29.15, 43.37];
    const td = [22.66, 36.24, 42.58, -44.76, -46.42, 119.67, 29.07, -36.98, 9.31, 7.14, -28.02, 14.76];

    const bhavaBala = cuspList.map(Q => {
      const ee = Q.number - 1;
      const sign = Math.floor(norm360(Q.longitude - 30) / 30);
      const lord = signLord[sign];
      const Ye = a.reduce((acc, plon, pidx) => {
        const dr = akDrishtiBhava(pidx, norm360(Q.longitude - plon));
        return acc + ([1, 3, 4, 5].includes(pidx) ? dr : -dr);
      }, 0);
      const adhipati = akRound2(grahaBala[lord].totalVirupa * Xl[lord]);
      const drishti = akRound2(ed[ee] + Ye - td[ee]);
      const totalVirupa = akRound2(Math.max(0, adhipati + Ps[ee] + drishti));
      return {
        house: Q.number, sign, lord, adhipati, dig: Ps[ee], drishti,
        totalVirupa, rupa: akRound2(totalVirupa / 60), rank: 0
      };
    });
    [...bhavaBala].sort((x, y) => y.totalVirupa - x.totalVirupa).forEach((it, idx) => { it.rank = idx + 1; });

    return { grahaBala, bhavaBala };
  }

  function computeMyanmarDate(y, m, d, cfg) {
    if (typeof global.g2j !== 'function' || typeof global.j2m !== 'function') return null;
    try {
      const jdn = global.g2j(y, m, d);
      const md = global.j2m(jdn);
      const mName = cfg.myanmarMonths[md.mm] || '';
      const moonPhases = ['လဆန်း', 'လပြည့်', 'လဆုတ်', 'လကွယ်'];
      const phase = moonPhases[md.ms] || '';
      const dayPart = (md.ms === 1 || md.ms === 3) ? phase : `${phase} ${MhktTable.mmDigits(md.d, false)} ရက်`;
      const wdName = cfg.myanmarWeekdays[md.wd] || '';
      const text = `${MhktTable.mmDigits(md.my, false)} ခုနှစ်၊ ${mName} ${dayPart} (${wdName}နေ့)`;
      let astroText = '';
      if (typeof global.astro === 'function') {
        const a = global.astro(md.mm, md.mml, md.md, md.wd);
        const tags = [];
        if (a.sabbath) tags.push('ဥပုသ်');
        if (a.yatyaza) tags.push('ရက်ရာဇာ');
        if (a.pyathada) tags.push('ပြဿဒါး');
        if (a.thamanyo) tags.push('သမားညို');
        if (a.thamaphyu) tags.push('သမားဖြူ');
        astroText = tags.join(' · ');
      }
      return { text, astroText };
    } catch (_) { return null; }
  }

  function buildMahaDasha(moonLon, utcMs, cfg) {
    const nakIdx = Math.floor(norm360(moonLon) / NAK_SPAN);
    const startIdx = nakIdx % 9;
    const remFrac = 1 - ((norm360(moonLon) % NAK_SPAN) / NAK_SPAN);
    let cursor = utcMs;
    const out = [];
    for (let i = 0; i < 9; i++) {
      const idx = (startIdx + i) % 9;
      const entry = cfg.dashaOrder[idx];
      const fullYears = entry.years;
      const activeYears = i === 0 ? fullYears * remFrac : fullYears;
      const end = cursor + Math.round(activeYears * DAYS_PER_YEAR) * MS_PER_DAY;
      out.push({ orderIdx: idx, planetIndex: entry.planetIndex, start: cursor, end, fullYears, activeYears });
      cursor = end;
    }
    return out;
  }

  function buildSubDasha(parent, cfg) {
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
        out.push({ orderIdx: idx, planetIndex: entry.planetIndex, start: cursor, end, fullYears: subFullYears, activeYears: subActive });
        cursor = end;
      }
    }
    return out;
  }

  // --------------------------------------------------------------------------
  // 4. Main Chart Calculation
  // --------------------------------------------------------------------------
  async function calculateChart(profile) {
    const cfg = state.cfg;
    const swe = await initSwissEph(cfg);

    const utcMs = Date.UTC(profile.year, profile.month - 1, profile.day, profile.hour, profile.minute, profile.second) - profile.timezone * 3600000;
    const utcDate = new Date(utcMs);
    const utHour = utcDate.getUTCHours() + utcDate.getUTCMinutes() / 60 + utcDate.getUTCSeconds() / 3600;

    let jd, ayanamsa, planets = [], cusps = new Array(13).fill(0), ascLon = 0;
    const sidMode = profile.ayanamsaId === 45 ? 5 : profile.ayanamsaId;

    if (swe.native) {
      jd = Number(swe.api.julday(utcDate.getUTCFullYear(), utcDate.getUTCMonth() + 1, utcDate.getUTCDate(), utHour));
      swe.api.setSidMode(sidMode);
      ayanamsa = Number(swe.api.getAyanamsa(jd));
      for (let i = 0; i < 8; i++) {
        const lon = norm360(Number(swe.api.calcPlanet(jd, cfg.planets[i].sweId)));
        const spd = typeof swe.api.calcSpeed === 'function' ? Number(swe.api.calcSpeed(jd, cfg.planets[i].sweId)) : (i === 7 ? -0.05 : 1);
        planets.push({ index: i, lon, speed: spd, retro: spd < 0 });
      }
      planets.push({ index: 8, lon: norm360(planets[7].lon + 180), speed: planets[7].speed, retro: true });
      const hJson = JSON.parse(swe.api.calcHouses(jd, profile.lat, profile.lon, profile.houseSystem));
      ascLon = norm360(hJson.ascendant - ayanamsa);
      for (let h = 1; h <= 12; h++) cusps[h] = norm360(hJson.cusps[h] - ayanamsa);
    } else {
      jd = swe.julday(utcDate.getUTCFullYear(), utcDate.getUTCMonth() + 1, utcDate.getUTCDate(), utHour, 1);
      swe.setSidMode(sidMode, 0, 0);
      ayanamsa = swe.getAyanamsa(jd);
      for (let i = 0; i < 8; i++) {
        const res = swe.calcUt(jd, cfg.planets[i].sweId, CALC_FLAGS);
        planets.push({ index: i, lon: norm360(res.longitude), speed: res.speed, retro: res.speed < 0 });
      }
      planets.push({ index: 8, lon: norm360(planets[7].lon + 180), speed: planets[7].speed, retro: true });
      const hData = swe.houses(jd, profile.lat, profile.lon, profile.houseSystem);
      ascLon = norm360(hData.ascendant - ayanamsa);
      for (let h = 1; h <= 12; h++) {
        cusps[h] = profile.houseSystem === 'W'
          ? norm360(Math.floor(ascLon / 30) * 30 + (h - 1) * 30)
          : norm360(hData.cusps[h] - ayanamsa);
      }
    }

    const ascSign = Math.floor(ascLon / 30);
    const bhavaStarts = computeBhavaSandhi(cusps);

    planets.forEach(p => {
      p.sign = Math.floor(p.lon / 30);
      p.nakshatra = Math.floor(p.lon / NAK_SPAN) % 27;
      p.bhavaHouse = findBhavaHouse(p.lon, bhavaStarts);
      p.navamsaLon = norm360(p.lon * 9);
      p.navamsaSign = Math.floor(p.navamsaLon / 30);
      p.lords = calcKpLords(p.lon);
    });

    const cuspDetails = [];
    for (let h = 1; h <= 12; h++) {
      const cLon = cusps[h];
      cuspDetails.push({
        house: h, lon: cLon, sign: Math.floor(cLon / 30),
        nakshatra: Math.floor(cLon / NAK_SPAN) % 27, lords: calcKpLords(cLon)
      });
    }

    const { grahaBala, bhavaBala } = computeAstrokBala(planets, cusps, ayanamsa, jd, profile);

    return {
      profile, utcMs, julianDay: jd, ayanamsa, ascLon, ascSign,
      cusps, cuspDetails, bhavaStarts, planets, grahaBala, bhavaBala,
      aspects: computeAspects(planets, ascSign),
      myanmarDate: computeMyanmarDate(profile.year, profile.month, profile.day, cfg),
      mahaDasha: buildMahaDasha(planets[1].lon, utcMs, cfg)
    };
  }

  function runOriginalReadings(chart) {
    if (typeof global.runTrisakkaReadings !== 'function') return [];
    try {
      const p = chart.profile;
      const res = global.runTrisakkaReadings({
        name: p.name, english: state.english, male: p.male,
        day: p.day, month: p.month, year: p.year,
        hour: p.hour, minute: p.minute, second: p.second,
        timezone: p.timezone, lat: p.lat, lon: p.lon, now: Date.now(),
        planets: chart.planets.map(x => x.lon),
        cusps: chart.cusps.slice(),
        speeds: chart.planets.map(x => x.speed),
        retrograde: chart.planets.map(x => x.retro),
        ayanamsa: chart.ayanamsa, julianDay: chart.julianDay
      });
      return Array.isArray(res) ? res : [];
    } catch (err) {
      return [{ id: 0, title: state.english ? 'Readings Notice' : 'အဟောစနစ် မှတ်ချက်', subtitle: '', content: String(err.message || err) }];
    }
  }

  // --------------------------------------------------------------------------
  // 5. Render Active Tab
  // --------------------------------------------------------------------------
  function renderActiveTab() {
    const host = $('resultContent');
    const chart = state.chart, cfg = state.cfg, en = state.english;
    if (!host || !chart) return;

    const cta = $('bottomCtaWrap');
    if (cta) cta.hidden = (state.activeTab === 'readings');

    if (state.activeTab === 'charts') {
      const rasi = MhktTable.buildChartItemsFromLongitudes(chart.planets, chart.ascLon, cfg, en, 'rasi');
      const bhava = MhktTable.buildChartItemsFromLongitudes(chart.planets, chart.ascLon, cfg, en, 'bhava');
      const nav = MhktTable.buildChartItemsFromLongitudes(chart.planets, norm360(chart.ascLon * 9), cfg, en, 'navamsa');
      const styleOpts = cfg.chartStyles.map(s => `<option value="${s}"${s === state.chartStyle ? ' selected' : ''}>${s}</option>`).join('');
      const themeOpts = Object.keys(cfg.chartThemes).map(t => `<option value="${t}"${t === state.chartTheme ? ' selected' : ''}>${t}</option>`).join('');

      host.innerHTML = `
        <div class="tri-panel-stack">
          <div class="tri-picker-row no-print">
            <select id="selChartStyle">${styleOpts}</select>
            <select id="selChartTheme">${themeOpts}</select>
          </div>
          <div class="tri-chart-card">
            <h3 class="tri-chart-title">${en ? 'Rasi Chart (D1)' : 'ရာသီစက် (D1)'}</h3>
            ${MhktTable.renderChartSVG({ items: rasi.items, ascSign: rasi.ascSign, style: state.chartStyle, themeName: state.chartTheme, centerLabel: en ? 'Trisakka' : 'တြိစက္က', subLabel: '', cfg, en })}
          </div>
          <div class="tri-chart-card">
            <h3 class="tri-chart-title">${en ? 'Bhava Chart' : 'ဘာဝစက်'}</h3>
            ${MhktTable.renderChartSVG({ items: bhava.items, ascSign: bhava.ascSign, style: state.chartStyle, themeName: state.chartTheme, centerLabel: en ? 'Bhava' : 'ဘာဝ', subLabel: '', cfg, en })}
          </div>
          <div class="tri-chart-card">
            <h3 class="tri-chart-title">${en ? 'Navamsa Chart (D9)' : 'နဝင်းစက် (D9)'}</h3>
            ${MhktTable.renderChartSVG({ items: nav.items, ascSign: nav.ascSign, style: state.chartStyle, themeName: state.chartTheme, centerLabel: en ? 'Navamsa' : 'နဝင်း', subLabel: '', cfg, en })}
          </div>
        </div>`;
      $('selChartStyle').addEventListener('change', e => { state.chartStyle = e.target.value; renderActiveTab(); });
      $('selChartTheme').addEventListener('change', e => { state.chartTheme = e.target.value; renderActiveTab(); });
      return;
    }

    if (state.activeTab === 'basic') { host.innerHTML = MhktTable.renderBasicInfoHTML(chart, cfg, en); return; }
    if (state.activeTab === 'planets') { host.innerHTML = MhktTable.renderPlanetsTableHTML(chart, cfg, en); return; }
    if (state.activeTab === 'bhava') { host.innerHTML = MhktTable.renderCuspsTableHTML(chart, cfg, en); return; }
    if (state.activeTab === 'navamsa') { host.innerHTML = MhktTable.renderNavamsaTableHTML(chart, cfg, en); return; }
    if (state.activeTab === 'aspects') { host.innerHTML = MhktTable.renderAspectsTableHTML(chart, cfg, en); return; }
    if (state.activeTab === 'grahabala') { host.innerHTML = MhktTable.renderGrahaBalaHTML(chart, cfg, en); return; }
    if (state.activeTab === 'bhavabala') { host.innerHTML = MhktTable.renderBhavaBalaHTML(chart, cfg, en); return; }

    if (state.activeTab === 'vargas') {
      const meta = cfg.vargas.find(v => v.div === state.vargaDiv) || cfg.vargas[0];
      const vOpts = cfg.vargas.map(v => `<option value="${v.div}"${v.div === meta.div ? ' selected' : ''}>${en ? v.en : v.mm}</option>`).join('');
      let built, vPlanets, ascVSign;
      if (meta.div === 0) {
        built = MhktTable.buildChartItemsFromLongitudes(chart.planets, chart.ascLon, cfg, en, 'bhava');
        ascVSign = built.ascSign;
        vPlanets = chart.planets.map(p => ({ index: p.index, sign: (ascVSign + p.bhavaHouse - 1) % 12, retro: p.retro }));
      } else if (meta.div === 1) {
        built = MhktTable.buildChartItemsFromLongitudes(chart.planets, chart.ascLon, cfg, en, 'rasi');
        ascVSign = built.ascSign;
        vPlanets = chart.planets.map(p => ({ index: p.index, sign: p.sign, retro: p.retro }));
      } else {
        ascVSign = vargaSign(chart.ascLon, meta.div);
        const ascVDeg = norm360((chart.ascLon % 30) * meta.div) % 30;
        vPlanets = chart.planets.map(p => {
          const vSign = vargaSign(p.lon, meta.div);
          const vDeg = norm360((p.lon % 30) * meta.div) % 30;
          return { index: p.index, sign: vSign, deg: vDeg, retro: p.retro };
        });
        const items = [{
          sign: ascVSign,
          text: `${en ? 'Asc' : 'လ'} ${MhktTable.fmtDeg(ascVDeg)}`,
          kind: 'asc',
          degInSign: ascVDeg
        }];
        vPlanets.forEach(vp => {
          const pMeta = cfg.planets[vp.index];
          items.push({
            sign: vp.sign,
            text: `${en ? pMeta.shortEn : pMeta.shortMm} ${MhktTable.fmtDeg(vp.deg)}${vp.retro ? 'R' : ''}`,
            kind: vp.retro ? 'retro' : 'planet',
            degInSign: vp.deg
          });
        });
        built = { items, ascSign: ascVSign };
      }
      host.innerHTML = `
        <div class="tri-panel-stack">
          <select id="selVarga" class="tri-varga-select no-print">${vOpts}</select>
          <div class="tri-chart-card">
            ${MhktTable.renderChartSVG({ items: built.items, ascSign: built.ascSign, style: state.chartStyle, themeName: state.chartTheme, centerLabel: en ? 'Trisakka' : 'တြိစက္က', subLabel: '', cfg, en })}
          </div>
          ${MhktTable.renderVargaTableHTML({ meta, ascSign: ascVSign, planets: vPlanets }, cfg, en)}
        </div>`;
      $('selVarga').addEventListener('change', e => { state.vargaDiv = Number(e.target.value); renderActiveTab(); });
      return;
    }

    if (state.activeTab === 'dasha') {
      const levelNames = en ? ['Maha Dasha', 'Bhukti', 'Antara', 'Sukshma'] : ['မဟာဒသာ', 'ဘုတ္တိဒသာ', 'အန္တရဒသာ', 'သုခုမဒသာ'];
      let currentList = chart.mahaDasha;
      for (const node of state.dashaPath) currentList = buildSubDasha(node, cfg);
      host.innerHTML = MhktTable.renderDashaHTML(
        currentList, levelNames, state.dashaPath, chart.profile.timezone, cfg, en,
        state.dashaPath.length > 0, state.dashaPath.length < 3
      );
      host.querySelectorAll('tr[data-dasha-idx]').forEach(tr => {
        tr.addEventListener('click', () => {
          state.dashaPath.push(currentList[Number(tr.getAttribute('data-dasha-idx'))]);
          renderActiveTab();
        });
      });
      const backBtn = $('dashaBackBtn');
      if (backBtn) backBtn.addEventListener('click', () => { state.dashaPath.pop(); renderActiveTab(); });
      return;
    }

    if (state.activeTab === 'readings') {
      host.innerHTML = MhktTable.renderReadingsHTML(state.readings, state.selectedReadingIdx, en);
      host.querySelectorAll('button[data-read-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedReadingIdx = Number(btn.getAttribute('data-read-idx'));
          renderActiveTab();
        });
      });
    }
  }

  // --------------------------------------------------------------------------
  // 6. Saved Charts
  // --------------------------------------------------------------------------
  function getSaved() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (_) { return []; } }
  function saveProfile(profile) {
    const arr = getSaved();
    const id = `${profile.name}|${profile.year}-${profile.month}-${profile.day}|${profile.hour}:${profile.minute}`;
    const filtered = arr.filter(x => x.id !== id);
    filtered.unshift({ id, ...profile });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered.slice(0, 50)));
  }
  function openSavedModal() {
    const arr = getSaved();
    const list = $('savedList');
    if (!arr.length) {
      list.innerHTML = `<p style="text-align:center;color:var(--muted);font-size:0.85rem">${state.english ? 'No saved charts yet.' : 'သိမ်းထားသော ဇာတာ မရှိသေးပါ။'}</p>`;
    } else {
      list.innerHTML = arr.map((it, idx) => `
        <div class="saved-item">
          <button type="button" class="saved-item-open" data-open-idx="${idx}">
            <strong>${MhktTable.esc(it.name || 'ဇာတာရှင်')}</strong>
            <small>${it.day}/${it.month}/${it.year} ${String(it.hour).padStart(2, '0')}:${String(it.minute).padStart(2, '0')} · ${MhktTable.esc(it.cityName)}</small>
          </button>
          <button type="button" class="saved-del" data-del-idx="${idx}">×</button>
        </div>`).join('');
      list.querySelectorAll('[data-open-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          fillForm(arr[Number(btn.getAttribute('data-open-idx'))]);
          $('savedModal').hidden = true;
          $('entryForm').requestSubmit();
        });
      });
      list.querySelectorAll('[data-del-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-del-idx'));
          const item = arr[idx];
          const label = item ? (item.name || 'ဇာတာရှင်') : '';
          const msg = state.english
            ? `Are you sure you want to delete "${label}"?`
            : `"${label}" ၏ ဇာတာကို ဖျက်ရန် သေချာပါသလား?`;
          if (!window.confirm(msg)) return;
          arr.splice(idx, 1);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
          openSavedModal();
        });
      });
    }
    $('savedModal').hidden = false;
  }

  function set12HourInputs(hour24) {
    const h24 = ((Number(hour24) || 0) % 24 + 24) % 24;
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 === 0 ? 12 : (h24 % 12);
    $('inHour').value = h12;
    if ($('inAmPm')) $('inAmPm').value = ampm;
  }

  function get24HourFromInputs() {
    let h = Number($('inHour').value);
    if (!Number.isFinite(h)) h = 12;
    h = Math.max(1, Math.min(12, Math.floor(h)));
    const ampm = $('inAmPm') ? $('inAmPm').value : 'AM';
    if (ampm === 'AM') return h === 12 ? 0 : h;
    return h === 12 ? 12 : (h + 12);
  }

  function fillForm(p) {
    $('inName').value = p.name || '';
    $('inGender').value = p.male ? 'male' : 'female';
    $('inDay').value = p.day; $('inMonth').value = p.month; $('inYear').value = p.year;
    set12HourInputs(p.hour); $('inMin').value = p.minute; $('inSec').value = p.second || 0;
    $('inCity').value = p.cityName || 'Yangon, Myanmar';
    $('inLat').value = p.lat; $('inLon').value = p.lon; $('inTz').value = p.timezone;
    if (p.ayanamsaId) $('inAyanamsa').value = String(p.ayanamsaId);
    if (p.houseSystem) $('inHouse').value = p.houseSystem;
  }

  function setStatus(msg, isError) {
    const el = $('statusBar');
    if (!el) return;
    if (!msg) { el.hidden = true; return; }
    el.hidden = false;
    el.className = 'tri-status-bar' + (isError ? ' error' : '');
    el.textContent = msg;
  }

  // --------------------------------------------------------------------------
  // 7. Bootstrap
  // --------------------------------------------------------------------------

  const GREG_MONTHS_MM = [
    'ဇန်နဝါရီလ', 'ဖေဖော်ဝါရီလ', 'မတ်လ', 'ဧပြီလ', 'မေလ', 'ဇွန်လ',
    'ဇူလိုင်လ', 'ဩဂုတ်လ', 'စက်တင်ဘာလ', 'အောက်တိုဘာလ', 'နိုဝင်ဘာလ', 'ဒီဇင်ဘာလ'
  ];

  function updateTodayBanner() {
    const now = new Date();
    const y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    let hh = now.getHours();
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ampm = hh >= 12 ? 'PM' : 'AM';
    hh = hh % 12;
    if (hh === 0) hh = 12;

    const clockEl = $('todayClock');
    if (clockEl) clockEl.textContent = `${hh}:${mm} ${ampm}`;

    const gregEl = $('todayGregDate');
    if (gregEl) gregEl.textContent = `ခရစ်နှစ် ${y} ခုနှစ် ${GREG_MONTHS_MM[m - 1]} ${d} ရက်`;

    const mmEl = $('todayMmDate');
    const astroEl = $('todayAstro');
    if (state.cfg && mmEl) {
      const md = computeMyanmarDate(y, m, d, state.cfg);
      if (md) {
        mmEl.textContent = `မြန်မာသက္ကရာဇ် ${md.text}`;
        if (astroEl) {
          if (md.astroText) {
            astroEl.textContent = md.astroText;
            astroEl.hidden = false;
          } else {
            astroEl.hidden = true;
          }
        }
      } else {
        mmEl.textContent = `မြန်မာသက္ကရာဇ် (myCalendar.js မတွေ့ပါ)`;
      }
    }
  }

  let pendingAndroidCoords = null;
  let locationAppliedByNative = false;

  function applyDetectedCoords(lat, lon) {
    const rLat = Number(Number(lat).toFixed(4));
    const rLon = Number(Number(lon).toFixed(4));
    if (!Number.isFinite(rLat) || !Number.isFinite(rLon)) return;

    const latEl = $('inLat'), lonEl = $('inLon'), cityEl = $('inCity'), tzEl = $('inTz');
    if (!latEl || !lonEl || !cityEl) {
      pendingAndroidCoords = { lat: rLat, lon: rLon };
      return;
    }

    latEl.value = rLat;
    lonEl.value = rLon;

    if (state.cities && state.cities.length) {
      let best = null, bestDist = Infinity;
      for (const c of state.cities) {
        const dist = Math.hypot(c.lat - rLat, c.lon - rLon);
        if (dist < bestDist) { bestDist = dist; best = c; }
      }
      if (best && bestDist < 1.5) {
        cityEl.value = best.country ? `${best.cityName}, ${best.country}` : best.cityName;
        if (tzEl && Number.isFinite(best.tz)) tzEl.value = best.tz;
      } else {
        cityEl.value = `${rLat}, ${rLon}`;
      }
      pendingAndroidCoords = null;
    } else {
      cityEl.value = `${rLat}, ${rLon}`;
      pendingAndroidCoords = { lat: rLat, lon: rLon };
    }
  }

  // Called directly from Android WebView (onCreate / LocationManager)
  global.onAndroidLocation = function (lat, lon) {
    if (Number.isFinite(Number(lat)) && Number.isFinite(Number(lon))) {
      locationAppliedByNative = true;
      applyDetectedCoords(Number(lat), Number(lon));
    }
  };

  function autoFillNowAndLocation() {
    const now = new Date();
    $('inDay').value = now.getDate();
    $('inMonth').value = now.getMonth() + 1;
    $('inYear').value = now.getFullYear();
    set12HourInputs(now.getHours());
    $('inMin').value = now.getMinutes();
    $('inSec').value = now.getSeconds();

    const tzHours = Number((-now.getTimezoneOffset() / 60).toFixed(2));
    if (Number.isFinite(tzHours)) $('inTz').value = tzHours;

    if (pendingAndroidCoords) {
      applyDetectedCoords(pendingAndroidCoords.lat, pendingAndroidCoords.lon);
    }

    if (!locationAppliedByNative && navigator.geolocation && typeof navigator.geolocation.getCurrentPosition === 'function') {
      navigator.geolocation.getCurrentPosition(
        pos => {
          if (!locationAppliedByNative) {
            applyDetectedCoords(pos.coords.latitude, pos.coords.longitude);
          }
        },
        () => { /* Keep default Yangon or manual search silently */ },
        { enableHighAccuracy: false, timeout: 6000, maximumAge: 600000 }
      );
    }
  }

  function setFieldError(inputId, errId, msg) {
    const inp = $(inputId), err = $(errId);
    if (!inp || !err) return;
    if (msg) {
      inp.classList.add('invalid');
      err.textContent = msg;
      err.hidden = false;
    } else {
      inp.classList.remove('invalid');
      err.textContent = '';
      err.hidden = true;
    }
  }

  function validateDayField() {
    const raw = String($('inDay').value || '').trim();
    const n = Number(raw);
    if (!raw || raw.length > 2 || !Number.isInteger(n) || n < 1 || n > 31) {
      setFieldError('inDay', 'errDay', 'ရက်မှားနေပါတယ်');
      return false;
    }
    setFieldError('inDay', 'errDay', '');
    return true;
  }

  function validateMonthField() {
    const raw = String($('inMonth').value || '').trim();
    const n = Number(raw);
    if (!raw || raw.length > 2 || !Number.isInteger(n) || n < 1 || n > 12) {
      setFieldError('inMonth', 'errMonth', 'လမှားနေပါတယ်');
      return false;
    }
    setFieldError('inMonth', 'errMonth', '');
    return true;
  }

  function validateYearField() {
    const raw = String($('inYear').value || '').trim();
    const n = Number(raw);
    if (!raw || raw.length > 4 || !Number.isInteger(n) || n < 1600 || n > 2400) {
      setFieldError('inYear', 'errYear', 'သင်ရွေးသည့် ခုနှစ် အား မထောက်ပံ့ပါ');
      return false;
    }
    setFieldError('inYear', 'errYear', '');
    return true;
  }

  async function boot() {
    loadPrefs();
    try {
      const res = await fetch('./mhkt.json');
      state.cfg = await res.json();
    } catch (e) {
      setStatus('mhkt.json ဖတ်မရပါ: ' + e.message, true);
      return;
    }

    applyTypography();

    $('inAyanamsa').innerHTML = state.cfg.ayanamsas.map(a => `<option value="${a.id}">${a.nameMm}</option>`).join('');
    $('inHouse').innerHTML = state.cfg.houseSystems.map(h => `<option value="${h.id}">${h.nameMm}</option>`).join('');
    $('inAyanamsa').value = String(state.cfg.app.defaultAyanamsa);
    $('inHouse').value = state.cfg.app.defaultHouseSystem;

    updateTodayBanner();
    setInterval(updateTodayBanner, 15000);
    autoFillNowAndLocation();
    loadCities(state.cfg).then(() => {
      if (pendingAndroidCoords) {
        applyDetectedCoords(pendingAndroidCoords.lat, pendingAndroidCoords.lon);
      }
    });

    $('inDay').addEventListener('input', validateDayField);
    $('inDay').addEventListener('blur', validateDayField);
    $('inMonth').addEventListener('input', validateMonthField);
    $('inMonth').addEventListener('blur', validateMonthField);
    $('inYear').addEventListener('input', validateYearField);
    $('inYear').addEventListener('blur', validateYearField);

    const cityIn = $('inCity'), cityDrop = $('cityDropdown');
    function showCityResults() {
      const hits = searchCities(cityIn.value);
      if (!hits.length) { cityDrop.hidden = true; return; }
      cityDrop.innerHTML = hits.map((c, i) => `
        <button type="button" class="city-item" data-cidx="${i}">
          <strong>${MhktTable.esc(c.cityName)}</strong>
          <small>${MhktTable.esc([c.region, c.country].filter(Boolean).join(', '))} · ${c.lat.toFixed(4)}, ${c.lon.toFixed(4)} (UTC${c.tz >= 0 ? '+' : ''}${c.tz})</small>
        </button>`).join('');
      cityDrop.querySelectorAll('.city-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = hits[Number(btn.getAttribute('data-cidx'))];
          cityIn.value = picked.country ? `${picked.cityName}, ${picked.country}` : picked.cityName;
          $('inLat').value = picked.lat; $('inLon').value = picked.lon; $('inTz').value = picked.tz;
          cityDrop.hidden = true;
        });
      });
      cityDrop.hidden = false;
    }
    cityIn.addEventListener('input', showCityResults);
    cityIn.addEventListener('focus', showCityResults);
    document.addEventListener('click', e => { if (!e.target.closest('.city-search-wrap')) cityDrop.hidden = true; });

    $('entryForm').addEventListener('submit', async e => {
      e.preventDefault();
      const okD = validateDayField();
      const okM = validateMonthField();
      const okY = validateYearField();
      if (!okD || !okM || !okY) {
        setStatus('ရက်၊ လ၊ ခုနှစ် အချက်အလက်များကို ပြန်လည်စစ်ဆေးပါ။', true);
        return;
      }
      const btn = $('btnCalculate');
      btn.disabled = true;
      setStatus(state.english ? 'Calculating...' : 'Swiss Ephemeris ဖြင့် ဇာတာတွက်ချက်နေပါသည်...', false);
      try {
        const profile = {
          name: $('inName').value.trim() || (state.english ? 'Native' : 'ဇာတာရှင်'),
          male: $('inGender').value === 'male',
          day: Number($('inDay').value), month: Number($('inMonth').value), year: Number($('inYear').value),
          hour: get24HourFromInputs(), minute: Number($('inMin').value), second: Number($('inSec').value) || 0,
          cityName: $('inCity').value.trim() || 'Yangon, Myanmar',
          lat: Number($('inLat').value), lon: Number($('inLon').value), timezone: Number($('inTz').value),
          ayanamsaId: Number($('inAyanamsa').value), houseSystem: $('inHouse').value
        };
        state.chart = await calculateChart(profile);
        state.dashaPath = [];
        state.selectedReadingIdx = 0;
        state.readings = runOriginalReadings(state.chart);
        saveProfile(profile);

        setStatus('', false);
        $('entrySection').hidden = true;
        if ($('todayCard')) $('todayCard').hidden = true;
        $('resultSection').hidden = false;
        $('btnBackEntry').hidden = false;
        if ($('btnExportPdf')) $('btnExportPdf').hidden = false;
        $('bottomCtaWrap').hidden = false;
        renderActiveTab();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        setStatus(err.message || String(err), true);
      } finally {
        btn.disabled = false;
      }
    });

    document.querySelectorAll('#resultTabs button').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#resultTabs button').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.activeTab = btn.getAttribute('data-tab');
        renderActiveTab();
      });
    });

    $('btnOpenReadings').addEventListener('click', () => {
      document.querySelectorAll('#resultTabs button').forEach(b => b.classList.remove('selected'));
      state.activeTab = 'readings';
      renderActiveTab();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    $('btnBackEntry').addEventListener('click', () => {
      if (state.activeTab === 'readings') {
        state.activeTab = 'basic';
        document.querySelectorAll('#resultTabs button').forEach(b => b.classList.toggle('selected', b.getAttribute('data-tab') === 'basic'));
        renderActiveTab();
        return;
      }
      $('resultSection').hidden = true;
      $('bottomCtaWrap').hidden = true;
      $('entrySection').hidden = false;
      if ($('todayCard')) $('todayCard').hidden = false;
      $('btnBackEntry').hidden = true;
      if ($('btnExportPdf')) $('btnExportPdf').hidden = true;
    });

    $('btnSaved').addEventListener('click', openSavedModal);
    $('btnCloseSaved').addEventListener('click', () => { $('savedModal').hidden = true; });
    $('savedModal').addEventListener('click', e => { if (e.target === $('savedModal')) $('savedModal').hidden = true; });

    // Font Switcher Button: Cycles assets/font1.ttf .. assets/font6.ttf on each tap
    $('btnFontCycle').addEventListener('click', () => {
      const count = (state.cfg && state.cfg.fonts) ? state.cfg.fonts.length : 6;
      state.fontIndex = (state.fontIndex + 1) % count;
      applyTypography();
      savePrefs();
    });

    // Global Font Size Decrease / Increase
    $('btnFontDec').addEventListener('click', () => {
      state.fontScale = Math.max(0.80, Number((state.fontScale - 0.06).toFixed(2)));
      applyTypography();
      savePrefs();
    });
    $('btnFontInc').addEventListener('click', () => {
      state.fontScale = Math.min(1.40, Number((state.fontScale + 0.06).toFixed(2)));
      applyTypography();
      savePrefs();
    });


    // Export Multi-Page A4 PDF
    const pdfBtn = $('btnExportPdf');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => {
        if (global.MhktPdf && typeof global.MhktPdf.exportHoroscopePDF === 'function') {
          global.MhktPdf.exportHoroscopePDF(state.chart, state.readings, state.cfg, {
            english: state.english,
            chartStyle: state.chartStyle,
            chartTheme: state.chartTheme
          });
        } else {
          alert('pdf_export.js ကို ဖတ်မရပါ။');
        }
      });
    }

    // Language Toggle
    $('btnLang').addEventListener('click', () => {
      state.english = !state.english;
      $('btnLang').textContent = state.english ? 'မြန်မာ' : 'EN';
      $('btnLang').classList.toggle('active', state.english);
      if (state.chart) { state.readings = runOriginalReadings(state.chart); renderActiveTab(); }
    });
  }

  document.addEventListener('DOMContentLoaded', boot);
})(window);