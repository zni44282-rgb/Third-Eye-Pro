/* =====================================================================
   KP Astrology System — ihj.js
   100% Parity with Original AstroK Pro KP Engine + html2canvas PDF Export
   Assets:
     - swisseph-DKVjrG3P.js + swisseph-DtC20N0P.wasm (or swisseph.wasm)
     - kp_horary.json
     - horary_questions.bilingual.json
     - myanmar_townships.json, world_cities.json
     - font1.ttf .. font6.ttf
     - html2canvas.min.js, jspdf.umd.min.js
   ===================================================================== */

// ==================== 1. SWISS EPHEMERIS WASM ENGINE ====================
const SE_CAL = { Julian: 0, Gregorian: 1 };
const SE_PLANET = {
  Sun: 0, Moon: 1, Mercury: 2, Venus: 3, Mars: 4,
  Jupiter: 5, Saturn: 6, Uranus: 7, Neptune: 8, Pluto: 9
};
const SE_NODE = { MeanNode: 10, TrueNode: 11 };
const SE_HOUSE = { Placidus: "P", Koch: "K", Equal: "A", WholeSign: "W" };
const SE_FLAG = {
  SwissEphemeris: 2, MoshierEphemeris: 4, Speed: 256, Sidereal: 65536
};
const SE_AYANAMSA = { Lahiri: 1, Raman: 3, Krishnamurti: 5 };

class SwissEphemeris {
  constructor() {
    this.module = null;
    this.ready = false;
  }
  async init(wasmPath) {
    if (this.ready) return;
    let factory = null;
    try {
      const mod = await import("./swisseph-DKVjrG3P.js");
      factory = typeof mod.default === "function" ? mod.default
        : typeof mod === "function" ? mod
        : (mod.SwissEphModule || mod.default);
    } catch (err) {
      if (typeof window.SwissEphModule === "function") {
        factory = window.SwissEphModule;
      } else {
        throw new Error("swisseph-DKVjrG3P.js ကို ဖွင့်မရပါ: " + (err?.message || err));
      }
    }
    if (typeof factory !== "function") {
      throw new Error("SwissEphModule factory function not found");
    }

    let resolvedWasm = wasmPath;
    if (!resolvedWasm) {
      const candidates = ["./swisseph-DtC20N0P.wasm", "./swisseph.wasm"];
      for (const cand of candidates) {
        try {
          const url = new URL(cand, import.meta.url).href;
          const res = await fetch(url, { method: "HEAD" });
          if (res.ok) { resolvedWasm = url; break; }
        } catch {}
      }
      if (!resolvedWasm) {
        try { resolvedWasm = new URL("./swisseph-DtC20N0P.wasm", import.meta.url).href; }
        catch { resolvedWasm = "swisseph.wasm"; }
      }
    }

    this.module = await factory({
      locateFile: (file, prefix) => (file === "swisseph.wasm" ? resolvedWasm : (prefix ? prefix + file : file))
    });
    this._wrapFunctions();
    this.ready = true;
  }
  _wrapFunctions() {
    const m = this.module;
    this._julday = m.cwrap("swe_julday_wrap", "number", ["number", "number", "number", "number", "number"]);
    this._setSiderealMode = m.cwrap("swe_set_sid_mode_wrap", null, ["number", "number", "number"]);
    this._getAyanamsa = m.cwrap("swe_get_ayanamsa_ut_wrap", "number", ["number"]);
    this._version = m.cwrap("swe_version_wrap", "string", []);
  }
  dateToJulianDay(date, cal = SE_CAL.Gregorian) {
    const y = date.getUTCFullYear();
    const mo = date.getUTCMonth() + 1;
    const d = date.getUTCDate();
    const hr = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600 + date.getUTCMilliseconds() / 36e5;
    return this._julday(y, mo, d, hr, cal);
  }
  setSiderealMode(mode, t0 = 0, ayanT0 = 0) {
    this._setSiderealMode(mode, t0, ayanT0);
  }
  getAyanamsa(jd) {
    return this._getAyanamsa(jd);
  }
  calculatePosition(jd, body, flags) {
    const m = this.module;
    const ptr = m._malloc(48);
    const errPtr = m._malloc(256);
    const ret = m.ccall("swe_calc_ut_wrap", "number", ["number", "number", "number", "number", "number"], [jd, body, flags, ptr, errPtr]);
    if (ret < 0) {
      const msg = m.UTF8ToString(errPtr);
      m._free(ptr); m._free(errPtr);
      throw new Error(msg);
    }
    const vals = [];
    for (let i = 0; i < 6; i++) vals[i] = m.getValue(ptr + i * 8, "double");
    m._free(ptr); m._free(errPtr);
    return {
      longitude: vals[0], latitude: vals[1], distance: vals[2],
      longitudeSpeed: vals[3], latitudeSpeed: vals[4], distanceSpeed: vals[5], flags: ret
    };
  }
  calculateHouses(jd, lat, lon, hsys = SE_HOUSE.Placidus) {
    const m = this.module;
    const cuspsPtr = m._malloc(104);
    const ascmcPtr = m._malloc(80);
    m.ccall("swe_houses_wrap", "number", ["number", "number", "number", "number", "number", "number"], [jd, lat, lon, hsys.charCodeAt(0), cuspsPtr, ascmcPtr]);
    const cusps = [];
    for (let i = 0; i < 13; i++) cusps[i] = m.getValue(cuspsPtr + i * 8, "double");
    const ascmc = [];
    for (let i = 0; i < 10; i++) ascmc[i] = m.getValue(ascmcPtr + i * 8, "double");
    m._free(cuspsPtr); m._free(ascmcPtr);
    return { cusps, ascendant: ascmc[0], mc: ascmc[1], armc: ascmc[2], vertex: ascmc[3], houseSystem: hsys };
  }
}

let swePromise = null;
async function getSwe() {
  if (!swePromise) {
    swePromise = (async () => {
      const s = new SwissEphemeris();
      await s.init();
      return s;
    })().catch(err => {
      swePromise = null;
      throw err;
    });
  }
  return swePromise;
}

// ==================== 2. CORE KP CONSTANTS & MATH ====================
const SIGNS_MM = ["မိဿ","ပြိဿ","မေထုန်","ကရကဋ်","သိဟ်","ကန်","တူ","ဗြိစ္ဆာ","ဓနု","မကာရ","ကုမ်","မိန်"];
const SIGNS_EN = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const PLANET_DEFS = [
  ["တနင်္ဂနွေ", SE_PLANET.Sun],
  ["တနင်္လာ", SE_PLANET.Moon],
  ["အင်္ဂါ", SE_PLANET.Mars],
  ["ဗုဒ္ဓဟူး", SE_PLANET.Mercury],
  ["ကြာသပတေး", SE_PLANET.Jupiter],
  ["သောကြာ", SE_PLANET.Venus],
  ["စနေ", SE_PLANET.Saturn],
  ["ရာဟု", SE_NODE.MeanNode]
];
const VIM_ORDER = ["ကိတ်","သောကြာ","တနင်္ဂနွေ","တနင်္လာ","အင်္ဂါ","ရာဟု","ကြာသပတေး","စနေ","ဗုဒ္ဓဟူး"];
const VIM_YEARS = [7, 20, 6, 10, 7, 18, 16, 19, 17];
const SIGN_LORDS = ["အင်္ဂါ","သောကြာ","ဗုဒ္ဓဟူး","တနင်္လာ","တနင်္ဂနွေ","ဗုဒ္ဓဟူး","သောကြာ","အင်္ဂါ","ကြာသပတေး","စနေ","စနေ","ကြာသပတေး"];
const SIGN_LORD_IDX = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];
const NAK_SPAN = 360 / 27;
const ARC_SEC = 1 / 3600;

const PLANET_MM_TO_EN = {
  "တနင်္ဂနွေ": "Sun", "တနင်္လာ": "Moon", "အင်္ဂါ": "Mars", "ဗုဒ္ဓဟူး": "Mercury",
  "ကြာသပတေး": "Jupiter", "သောကြာ": "Venus", "စနေ": "Saturn", "ရာဟု": "Rahu",
  "ကိတ်": "Ketu", "လဂ်": "Ascendant"
};
const REL_MM_TO_EN = { "ပူးယှဉ်": "Conjunction", "မြင်": "Aspect", "ရာသီသခင်": "Sign lord" };
const RP_MM_TO_EN = {
  "နေ့သခင်": "Day lord",
  "စန်းသခင်": "Moon sign lord",
  "စန်းစီးနက္ခတ်သခင်": "Moon star lord",
  "စန်းစီးဘုတ္တိနက္ခတ်သခင်": "Moon sub lord",
  "လဂ်သခင်": "Ascendant sign lord",
  "လဂ်စီးနက္ခတ်သခင်": "Ascendant star lord",
  "လဂ်စီးဘုတ္တိနက္ခတ်သခင်": "Ascendant sub lord"
};
const METHOD_LIST = [
  ["fourStep", "လေးဆင့်အကျိုးဆောင်", "Four-step significators"],
  ["naadi", "နဒီ", "Naadi"],
  ["spKhullar", "S. P. Khullar", "S. P. Khullar"],
  ["kBaskaran", "K. Baskaran", "K. Baskaran"],
  ["aDevaraj", "A. Devaraj", "A. Devaraj"],
  ["multiStellar", "Multi Stellar", "Multi Stellar"],
  ["fiveLevel", "အဆင့်ငါးဆင့်", "Five-level significators"]
];
const TRANSIT_BODIES = ["လဂ်","တနင်္ဂနွေ","တနင်္လာ","အင်္ဂါ","ဗုဒ္ဓဟူး","ကြာသပတေး","သောကြာ","စနေ","ရာဟု","ကိတ်"];
const CHART_STYLES = ["East Indian", "North Indian", "South Indian", "Circular", "Bengali"];
const CHART_THEMES = ["Classic", "Midnight", "Lavender", "Emerald"];
const ROMAN_HOUSES = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];

const normDeg = e => {
  if (e >= 0 && e < 360) return e;
  const t = e % 360;
  return t < 0 ? t + 360 : t;
};
const angDist = (a, b) => {
  const d = Math.abs(normDeg(a - b));
  return Math.min(d, 360 - d);
};
const snapBoundary = (deg, step) => {
  const a = normDeg(deg);
  const n = Math.round(a / step) * step;
  return Math.abs(a - n) <= ARC_SEC ? normDeg(n) : a;
};
const mmDigits = s => String(s).replace(/\d/g, d => "၀၁၂၃၄၅၆၇၈၉"[Number(d)]);
const escHtml = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" })[ch]);
const pName = (mm, isEn) => (isEn && PLANET_MM_TO_EN[mm]) || mm;
const sName = (mm, isEn) => (isEn && SIGNS_EN[SIGNS_MM.indexOf(mm)]) || mm;
const planetGlyph = mm => ({
  "တနင်္ဂနွေ":"၁","တနင်္လာ":"၂","အင်္ဂါ":"၃","ဗုဒ္ဓဟူး":"၄",
  "ကြာသပတေး":"၅","သောကြာ":"၆","စနေ":"၀","ရာဟု":"၈","ကိတ်":"၉"
})[mm] || mm;

function formatSignDeg(lon, isEn) {
  const a = normDeg(lon);
  const signIdx = Math.floor(a / 30);
  const rem = a - signIdx * 30;
  const deg = Math.floor(rem);
  const min = Math.round((rem - deg) * 60);
  const sign = isEn ? SIGNS_EN[signIdx] : SIGNS_MM[signIdx];
  return `${sign} ${String(deg + (min === 60 ? 1 : 0)).padStart(2, "0")}° ${String(min % 60).padStart(2, "0")}′`;
}
function formatDegInSign(lon) {
  const t = normDeg(lon) % 30;
  let d = Math.floor(t);
  let m = Math.round((t - d) * 60);
  if (m === 60) { d = (d + 1) % 30; m = 0; }
  return `${String(d).padStart(2, "0")}°${String(m).padStart(2, "0")}′`;
}

// Exact KP Sign / Star / Sub / Sub-Sub Lord calculation
function getKPLords(lon) {
  const t = snapBoundary(lon, NAK_SPAN);
  const signIdx = Math.min(Math.floor(snapBoundary(lon, 30) / 30), 11);
  const nakIdx = Math.min(Math.floor(t / NAK_SPAN), 26);
  const starIdx = nakIdx % 9;
  const offset = t - nakIdx * NAK_SPAN;

  let subIdx = starIdx, subStart = 0, acc = 0;
  for (let i = 0; i < 9; i++) {
    const idx = (starIdx + i) % 9;
    const span = NAK_SPAN * VIM_YEARS[idx] / 120;
    if (offset < acc + span - ARC_SEC) { subIdx = idx; subStart = acc; break; }
    acc += span;
    if (Math.abs(offset - acc) <= ARC_SEC && i < 8) { subIdx = (starIdx + i + 1) % 9; subStart = acc; break; }
  }

  const subSpan = NAK_SPAN * VIM_YEARS[subIdx] / 120;
  const subOffset = Math.max(0, offset - subStart);
  let subSubIdx = subIdx, acc2 = 0;
  for (let i = 0; i < 9; i++) {
    const idx = (subIdx + i) % 9;
    acc2 += subSpan * VIM_YEARS[idx] / 120;
    if (subOffset < acc2 - ARC_SEC) { subSubIdx = idx; break; }
    if (Math.abs(subOffset - acc2) <= ARC_SEC && i < 8) { subSubIdx = (subIdx + i + 1) % 9; break; }
  }

  return {
    signLord: SIGN_LORDS[signIdx],
    starLord: VIM_ORDER[starIdx],
    subLord: VIM_ORDER[subIdx],
    subSubLord: VIM_ORDER[subSubIdx],
    star: nakIdx + 1
  };
}

// Exact KP 1–2193 Horary Table generator
function buildKP2193Table() {
  const arr = [];
  for (let n = 0; n < 27; n++) {
    let cur = n * NAK_SPAN;
    for (let s = 0; s < 9; s++) {
      const sIdx = (n % 9 + s) % 9;
      const sSpan = NAK_SPAN * VIM_YEARS[sIdx] / 120;
      for (let ss = 0; ss < 9; ss++) {
        const ssIdx = (sIdx + ss) % 9;
        const end = cur + sSpan * VIM_YEARS[ssIdx] / 120;
        arr.push(normDeg(cur));
        for (let b = (Math.floor((cur + 1e-9) / 30) + 1) * 30; b < end - 1e-9; b += 30) {
          arr.push(normDeg(b));
        }
        cur = end;
      }
    }
  }
  if (arr.length !== 2193) throw new Error("KP ၁–၂၁၉၃ အမှတ်စာရင်း မပြည့်စုံပါ။");
  return arr;
}
const KP_2193_TABLE = buildKP2193Table();

let kp249Cache = null;
async function getHoraryStartDeg(system, num) {
  if (system === 2193) return KP_2193_TABLE[num - 1];
  if (!kp249Cache) {
    kp249Cache = fetch("./kp_horary.json").then(r => {
      if (!r.ok) throw new Error("KP ဟူးရား ၁–၂၄၉ (kp_horary.json) ဖိုင်ကို ဖတ်မရပါ။");
      return r.json();
    });
  }
  const list = await kp249Cache;
  return list.find(item => item.number === num)?.from_deg;
}

function validateProfile(e) {
  const year = Number(e.year), month = Number(e.month), day = Number(e.day);
  const hour = Number(e.hour), minute = Number(e.min), second = Number(e.sec);
  const lat = Number(e.lat), lon = Number(e.lon), tz = Number(e.tz);
  if (![year, month, day, hour, minute, second, lat, lon, tz].every(Number.isFinite) ||
      year < 1600 || year > 2400 || month < 1 || month > 12 || day < 1 || day > 31 ||
      hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second >= 60 ||
      lat < -66 || lat > 66 || lon < -180 || lon > 180 || tz < -12 || tz > 14) {
    throw new Error("ရက်စွဲ၊ အချိန်၊ Lat/Long/TZ အချက်အလက်ကို ပြန်စစ်ပါ။ Placidus အတွက် Lat ±66° အတွင်းလိုအပ်ပါသည်။");
  }
  const check = new Date(Date.UTC(year, month - 1, day));
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
    throw new Error("ရက်စွဲ မမှန်ပါ။");
  }
  if (e.isHorary) {
    const num = Number(e.horaryNumber), sys = Number(e.horaryNumberSystem);
    if (!Number.isInteger(num) || num < 1 || num > sys || ![249, 2193].includes(sys)) {
      throw new Error("ဟူးရားနံပါတ်ကို ရွေးထားသောစနစ်အတွင်း ထည့်ပါ။");
    }
  }
  return { year, month, day, hour, minute, second, lat, lon, tz };
}

function getHouseOfLon(lon, cusps) {
  for (let i = 0; i < 12; i++) {
    const start = cusps[i].longitude;
    const next = cusps[(i + 1) % 12].longitude;
    if (normDeg(lon - start) < normDeg(next - start)) return i + 1;
  }
  return 12;
}

function solveHoraryLon(swe, jd, lat, targetAsc, ayanamsa) {
  let best = { lon: 0, distance: Infinity };
  for (const [step, radius] of [[1, 180], [0.01, 1], [1e-4, 0.01]]) {
    const center = best.lon;
    for (let delta = -radius; delta <= radius + step / 2; delta += step) {
      const testLon = normDeg(center + delta + 180) - 180;
      const ascSid = normDeg(swe.calculateHouses(jd, lat, testLon, SE_HOUSE.Placidus).ascendant - ayanamsa);
      const dist = angDist(ascSid, targetAsc);
      if (dist < best.distance) best = { lon: testLon, distance: dist };
    }
  }
  if (best.distance > 0.02) throw new Error("ဟူးရားလဂ်ကို တိကျစွာ မတွက်နိုင်ပါ။");
  return best.lon;
}

async function calculateKPChart(profile) {
  const t = validateProfile(profile);
  const swe = await getSwe();
  const utcDate = new Date(Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute, t.second) - t.tz * 36e5);
  const jd = swe.dateToJulianDay(utcDate);
  const ayanMode = Number(profile.ayanamsaIndex) === 1 ? SE_AYANAMSA.Lahiri
    : Number(profile.ayanamsaIndex) === 3 ? SE_AYANAMSA.Raman
    : SE_AYANAMSA.Krishnamurti;
  swe.setSiderealMode(ayanMode);
  const ayanamsa = swe.getAyanamsa(jd);
  const flags = SE_FLAG.MoshierEphemeris | SE_FLAG.Sidereal | SE_FLAG.Speed;

  const planets = PLANET_DEFS.map(([name, bodyId], index) => {
    const pos = swe.calculatePosition(jd, bodyId, flags);
    const lon = normDeg(pos.longitude);
    return { index, name, longitude: lon, speed: pos.longitudeSpeed, lords: getKPLords(lon) };
  });
  const rahu = planets[7];
  const ketuLon = normDeg(rahu.longitude + 180);
  planets.push({ index: 8, name: "ကိတ်", longitude: ketuLon, speed: rahu.speed, lords: getKPLords(ketuLon) });

  let calcLon = t.lon;
  let horaryAsc;
  if (profile.isHorary) {
    horaryAsc = await getHoraryStartDeg(Number(profile.horaryNumberSystem), Number(profile.horaryNumber));
    if (!Number.isFinite(horaryAsc)) throw new Error("ဟူးရားနံပါတ် data မတွေ့ပါ။");
    calcLon = solveHoraryLon(swe, jd, t.lat, horaryAsc, ayanamsa);
  }

  const housesRes = swe.calculateHouses(jd, t.lat, calcLon, SE_HOUSE.Placidus);
  const cusps = Array.from({ length: 12 }, (_, idx) => {
    const lon = normDeg(idx === 0 && horaryAsc !== undefined ? horaryAsc : housesRes.cusps[idx + 1] - ayanamsa);
    return { number: idx + 1, longitude: lon, lords: getKPLords(lon) };
  });

  for (const p of planets) p.house = getHouseOfLon(p.longitude, cusps);

  // Live Jupiter (4), Saturn (6), Rahu (7) transit longitudes for Wealth reading confirmation
  const nowJd = swe.dateToJulianDay(new Date());
  const wealthTransitLongitudes = {
    4: normDeg(swe.calculatePosition(nowJd, SE_PLANET.Jupiter, flags).longitude),
    6: normDeg(swe.calculatePosition(nowJd, SE_PLANET.Saturn, flags).longitude),
    7: normDeg(swe.calculatePosition(nowJd, SE_NODE.MeanNode, flags).longitude)
  };

  return {
    profile: { ...profile },
    utc: utcDate.toISOString(),
    julianDay: jd,
    ayanamsa,
    planets,
    cusps,
    dashaTree: buildVimshottariDasha(planets[1].longitude, utcDate.toISOString()),
    wealthTransitLongitudes
  };
}

// ==================== 3. VIMSHOTTARI DASHA (4 LEVELS) ====================
const DAY_MS = 864e5;
const YEAR_DAYS = 365.2425;
const addYears = (ms, yrs) => ms + Math.round(yrs * YEAR_DAYS) * DAY_MS;

function buildSubDasha(startLordIdx, pStart, pEnd, clipStart, clipEnd, depth) {
  if (!depth) return [];
  const list = [];
  let cur = pStart;
  for (let i = 0; i < 9; i++) {
    const idx = (startLordIdx + i) % 9;
    const next = cur + (pEnd - pStart) * VIM_YEARS[idx] / 120;
    const s = Math.max(cur, clipStart);
    const e = Math.min(next, clipEnd);
    if (s < e) {
      list.push({
        lord: VIM_ORDER[idx],
        start: new Date(s).toISOString(),
        end: new Date(e).toISOString(),
        children: buildSubDasha(idx, cur, next, s, e, depth - 1)
      });
    }
    cur = next;
  }
  return list;
}

function buildVimshottariDasha(moonLon, utcIso) {
  const nakSpan = 13.33333333;
  const lon = normDeg(moonLon);
  const nakIdx = Math.floor(lon / nakSpan);
  const startIdx = nakIdx % 9;
  const balanceYrs = VIM_YEARS[startIdx] * (nakSpan - (lon % nakSpan)) / nakSpan;
  let cur = new Date(utcIso).getTime();
  const mahas = [];
  for (let i = 0; i < 9; i++) {
    const idx = (startIdx + i) % 9;
    const yrs = i === 0 ? balanceYrs : VIM_YEARS[idx];
    const end = addYears(cur, yrs);
    let bhStart = addYears(cur, -(VIM_YEARS[idx] - yrs));
    const bhuktis = [];
    for (let j = 0; j < 9; j++) {
      const bIdx = (idx + j) % 9;
      const bhEnd = addYears(bhStart, VIM_YEARS[idx] * VIM_YEARS[bIdx] / 120);
      const s = Math.max(cur, bhStart);
      const e = Math.min(end, bhEnd);
      if (s < e) {
        bhuktis.push({
          lord: VIM_ORDER[bIdx],
          start: new Date(s).toISOString(),
          end: new Date(e).toISOString(),
          children: buildSubDasha(bIdx, bhStart, bhEnd, s, e, 2)
        });
      }
      bhStart = bhEnd;
    }
    mahas.push({
      lord: VIM_ORDER[idx],
      start: new Date(cur).toISOString(),
      end: new Date(end).toISOString(),
      children: bhuktis
    });
    cur = end;
  }
  return mahas;
}

// ==================== 4. SIGNIFICATORS, RULING PLANETS, FORTUNA, ASPECTS ====================
const signOf = lon => Math.floor(normDeg(lon) / 30);
const uniqueHouses = arr => [...new Set(arr.filter(h => Number.isInteger(h) && h >= 1 && h <= 12))].sort((a, b) => a - b);
const findPlanetIdx = (chart, name) => chart.planets.findIndex(p => p.name === name);
const vedicAspectsOf = idx => idx === 2 ? [4, 7, 8] : idx === 4 ? [5, 7, 9] : idx === 6 ? [3, 7, 10] : [7];
const signDiff = (fromLon, toLon) => (signOf(toLon) - signOf(fromLon) + 12) % 12 + 1;
const hasVedicAspect = (chart, pIdx, targetIdx) => vedicAspectsOf(pIdx).includes(signDiff(chart.planets[pIdx].longitude, chart.planets[targetIdx].longitude));
const ownedCusps = (chart, pIdx) => chart.cusps.filter(c => SIGN_LORD_IDX[signOf(c.longitude)] === pIdx).map(c => c.number);

function getRulingPlanets(chart) {
  const p = chart.profile;
  const weekday = new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day))).getUTCDay();
  const moonLords = chart.planets[1].lords;
  const ascLords = chart.cusps[0].lords;
  return [
    ["နေ့သခင်", chart.planets[weekday].name],
    ["စန်းသခင်", moonLords.signLord],
    ["စန်းစီးနက္ခတ်သခင်", moonLords.starLord],
    ["စန်းစီးဘုတ္တိနက္ခတ်သခင်", moonLords.subLord],
    ["လဂ်သခင်", ascLords.signLord],
    ["လဂ်စီးနက္ခတ်သခင်", ascLords.starLord],
    ["လဂ်စီးဘုတ္တိနက္ခတ်သခင်", ascLords.subLord]
  ];
}

function getFortuna(chart) {
  const lon = normDeg(chart.cusps[0].longitude + chart.planets[1].longitude - chart.planets[0].longitude);
  return { longitude: lon, lords: getKPLords(lon) };
}

function basePlanetSig(chart, pIdx) {
  const pl = chart.planets[pIdx];
  const starPl = chart.planets[findPlanetIdx(chart, pl.lords.starLord)];
  return {
    levels: [
      [starPl?.house].filter(Boolean),
      [pl.house].filter(Boolean),
      starPl ? ownedCusps(chart, starPl.index) : [],
      ownedCusps(chart, pIdx)
    ],
    representatives: []
  };
}

function applyNodeAgency(chart, sigObj, nodeIdx) {
  const node = chart.planets[nodeIdx];
  const reps = [];
  for (const pl of chart.planets) {
    if (pl.index !== nodeIdx && signOf(pl.longitude) === signOf(node.longitude) && angDist(pl.longitude, node.longitude) <= 10) {
      reps.push([pl.index, "ပူးယှဉ်"]);
    }
  }
  for (const pl of chart.planets) {
    if (pl.index !== nodeIdx && hasVedicAspect(chart, pl.index, nodeIdx)) {
      reps.push([pl.index, "မြင်"]);
    }
  }
  reps.push([SIGN_LORD_IDX[signOf(node.longitude)], "ရာသီသခင်"]);
  const seen = new Set();
  for (const [idx, rel] of reps) {
    if (idx > 6 || seen.has(idx)) continue;
    seen.add(idx);
    const sub = basePlanetSig(chart, idx);
    for (let lv = 0; lv < 4; lv++) sigObj.levels[lv].push(...sub.levels[lv]);
    sigObj.representatives.push({ name: chart.planets[idx].name, relationship: rel });
  }
}

function getPlanetSignificators(chart) {
  return chart.planets.map(pl => {
    const s = basePlanetSig(chart, pl.index);
    if (pl.index >= 7) applyNodeAgency(chart, s, pl.index);
    s.levels = s.levels.map(uniqueHouses);
    return { planet: pl, ...s };
  });
}

function getHouseSignificators(chart) {
  const pSigs = getPlanetSignificators(chart);
  return chart.cusps.map(c => ({
    house: c.number,
    levels: [0, 1, 2, 3].map(lv => pSigs.filter(ps => ps.levels[lv].includes(c.number)).map(ps => ps.planet.name))
  }));
}

function getMethodSignificators(chart, method) {
  const pSigs = getPlanetSignificators(chart);
  const allOf = idx => idx < 0 ? [] : uniqueHouses(pSigs[idx].levels.flat());
  return chart.planets.map(pl => {
    const starIdx = findPlanetIdx(chart, pl.lords.starLord);
    const subIdx = findPlanetIdx(chart, pl.lords.subLord);
    const subSubIdx = findPlanetIdx(chart, pl.lords.subSubLord);
    const signIdx = SIGN_LORD_IDX[signOf(pl.longitude)];
    let labels, levels;
    switch (method) {
      case "naadi":
        labels = ["Planet", "Star chain", "Sign chain", "Sub chain"];
        levels = [[pl.house], allOf(starIdx), allOf(signIdx), allOf(subIdx)];
        break;
      case "spKhullar":
        labels = ["Star OCC", "Planet OCC", "Star OWN", "Planet OWN", "Sub confirm"];
        levels = [...pSigs[pl.index].levels, allOf(subIdx)];
        break;
      case "kBaskaran":
        labels = ["Sub", "Star", "Planet", "Sub-Sub"];
        levels = [allOf(subIdx), allOf(starIdx), allOf(pl.index), allOf(subSubIdx)];
        break;
      case "multiStellar":
        labels = ["Star", "Sub", "Sub-Sub", "Sign", "Planet"];
        levels = [allOf(starIdx), allOf(subIdx), allOf(subSubIdx), allOf(signIdx), allOf(pl.index)];
        break;
      case "fiveLevel":
        labels = ["Sign Lord", "Star Lord", "Sub Lord", "Sub-Sub Lord", "Planet"];
        levels = [allOf(signIdx), allOf(starIdx), allOf(subIdx), allOf(subSubIdx), allOf(pl.index)];
        break;
      default:
        labels = ["L1", "L2", "L3", "L4"];
        levels = pSigs[pl.index].levels;
    }
    return { planet: pl, labels, levels: levels.map(uniqueHouses) };
  });
}

function westernAspect(lon1, lon2) {
  const d = angDist(lon1, lon2);
  return [[0, "ပူးယှဉ်"], [60, "Sextile"], [90, "Square"], [120, "Trine"], [180, "Opposition"]]
    .find(([deg]) => Math.abs(d - deg) <= 6)?.[1] || null;
}

function getAspects(chart, isEastern, isCusp, isEn) {
  return chart.planets.map(pl => {
    const targets = isCusp ? chart.cusps : chart.planets.filter(o => o.index !== pl.index);
    return {
      planet: pl.name,
      targets: targets.flatMap(t => {
        const label = isCusp ? (isEn ? `House ${t.number}` : `${t.number} တန့်`) : pName(t.name, isEn);
        if (isEastern) {
          const diff = (signOf(t.longitude) - signOf(pl.longitude) + 12) % 12 + 1;
          return vedicAspectsOf(pl.index).includes(diff)
            ? [`${label} (${isEn ? `House ${diff}` : `${diff} တန့်`})`]
            : [];
        }
        const asp = westernAspect(pl.longitude, t.longitude);
        return asp ? [`${label} (${isEn && asp === "ပူးယှဉ်" ? "Conjunction" : asp})`] : [];
      })
    };
  });
}

// ==================== 5. SVG CHART RENDERERS (5 STYLES + OVERLAY) ====================
const CHART_PALETTES = {
  Classic:  { background:"#fffbf4", ink:"#141a2e", line:"rgba(87,69,46,.78)", accent:"#ab3829", planet:"#141a2e" },
  Midnight: { background:"#111a32", ink:"#f7f5ff", line:"#bbc2e8", accent:"#91abff", planet:"#e7efff" },
  Lavender: { background:"#f0edff", ink:"#262141", line:"#6552a0", accent:"#6333c7", planet:"#194b5a" },
  Emerald:  { background:"#ebfaf2", ink:"#141a2e", line:"#626978", accent:"#05784f", planet:"#141a2e" }
};
const SOUTH_GRID = [[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[3,3],[2,3],[1,3],[0,3],[0,2],[0,1]];
const EAST_BOXES = [
  [.5,.165,.275,.27],[.25,.12,.175,.175],[.085,.22,.15,.21],[.165,.5,.27,.285],
  [.085,.78,.15,.21],[.25,.88,.175,.175],[.5,.835,.275,.27],[.75,.88,.175,.175],
  [.915,.78,.15,.21],[.835,.5,.27,.285],[.915,.22,.15,.21],[.75,.12,.175,.175]
];
const NORTH_BOXES = [
  [.5,.21,.19,.17],[.27,.12,.19,.17],[.13,.28,.19,.17],[.22,.5,.19,.17],
  [.13,.72,.19,.17],[.27,.88,.19,.17],[.5,.79,.19,.17],[.73,.88,.19,.17],
  [.87,.72,.19,.17],[.78,.5,.19,.17],[.87,.28,.19,.17],[.73,.12,.19,.17]
];
const svgLine = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}"/>`;

function getTokensForSign(chart, signIdx, rotHouse = 1, opts = {}) {
  const list = chart.planets.filter(p => signOf(p.longitude) === signIdx).map((p, i) => ({
    id: `planet-${p.index ?? i}`,
    longitude: p.longitude,
    text: `${planetGlyph(p.name)} ${formatDegInSign(p.longitude)}${p.speed < 0 ? "R" : ""}`,
    kind: p.speed < 0 ? "retro" : "planet"
  }));
  const asc = chart.cusps.find(c => c.number === 1);
  if (asc && signOf(asc.longitude) === signIdx) {
    list.push({ id: "ascendant", longitude: asc.longitude, text: `လ ${formatDegInSign(asc.longitude)}`, kind: "asc" });
  }
  if (opts.showsFortuna !== false && chart.planets.length >= 2 && asc) {
    const fLon = getFortuna(chart).longitude;
    if (signOf(fLon) === signIdx) {
      list.push({ id: "fortuna", longitude: fLon, text: `F ${formatDegInSign(fLon)}`, kind: "fortuna" });
    }
  }
  const incHouses = opts.includeHouses !== false && opts.showHouseCusps !== false;
  const hList = opts.houseNumber
    ? (opts.showHouseCusps === false ? [] : chart.cusps.filter(c => c.number === opts.houseNumber))
    : (incHouses ? chart.cusps.filter(c => signOf(c.longitude) === signIdx) : []);
  for (const c of hList.filter(c => c.number !== 1)) {
    const idx = (c.number - rotHouse + 12) % 12;
    list.push({ id: `house-${c.number}`, longitude: c.longitude, text: `${ROMAN_HOUSES[idx]} ${formatDegInSign(c.longitude)}`, kind: "house" });
  }
  return list.sort((a, b) => {
    const da = normDeg(a.longitude) % 30, db = normDeg(b.longitude) % 30;
    return da === db ? a.id.localeCompare(b.id) : (signIdx >= 8 ? db - da : da - db);
  });
}

function renderCellTokens(chart, signIdx, box, opts = {}) {
  const [cx, cy, bw, bh] = box;
  const x = cx * 420, y = cy * 420;
  const tokens = getTokensForSign(chart, signIdx, opts.displayHouse || 1, opts);
  if (opts.compact) tokens.unshift({ id: "sign", text: opts.english ? SIGNS_EN[signIdx] : SIGNS_MM[signIdx], kind: "sign" });
  if (!tokens.length) return "";
  const maxH = bh * 420 - 6, maxW = bw * 420 - 6;
  const graphemeLen = s => typeof Intl.Segmenter === "function"
    ? [...new Intl.Segmenter("my", { granularity: "grapheme" }).segment(s)].length
    : Array.from(s).length;
  const longest = Math.max(...tokens.map(t => graphemeLen(t.text)));
  const size = opts.compact
    ? (tokens.length > 8 ? 5 : tokens.length > 6 ? 5.8 : tokens.length > 4 ? 6.8 : 8)
    : Math.max(5.2, Math.min(11.5, maxH / tokens.length * 0.72, maxW / Math.max(longest, 2) * 1.45));
  const step = Math.min(opts.compact ? size + 1 : size, maxH / tokens.length);
  const y0 = y - (tokens.length - 1) * step / 2;
  return tokens.map((tok, i) => {
    const fs = opts.compact ? (tok.kind === "sign" ? Math.max(size, 6) : Math.max(5, size * 0.85)) : size * 0.9;
    return `<text x="${x}" y="${y0 + i * step}" class="chart-token ${tok.kind}" font-size="${fs}">${escHtml(tok.text)}</text>`;
  }).join("");
}

function svgStart(styleName, pal) {
  return `<svg xmlns="http://www.w3.org/2000/svg" class="kp-chart kp-${styleName.toLowerCase().replaceAll(" ","-")}" viewBox="0 0 420 420" role="img" style="--chart-bg:${pal.background};--chart-ink:${pal.ink};--chart-line:${pal.line};--chart-accent:${pal.accent};--chart-planet:${pal.planet}"><rect width="420" height="420" rx="9" class="chart-background"/>`;
}

function renderKPChart(chart, style = "East Indian", theme = "Classic", rotHouse = 1, isEn = false, opts = {}) {
  const st = CHART_STYLES.includes(style) ? style : "East Indian";
  const pal = CHART_PALETTES[theme] || CHART_PALETTES.Classic;

  if (st === "East Indian" || st === "Bengali") {
    const lines = [
      svgLine(140, 0, 140, 420), svgLine(0, 140, 420, 140),
      svgLine(280, 0, 280, 420), svgLine(0, 280, 420, 280),
      svgLine(0, 0, 140, 140), svgLine(420, 0, 280, 140),
      svgLine(0, 420, 140, 280), svgLine(420, 420, 280, 280)
    ];
    const cells = EAST_BOXES.map((b, i) => renderCellTokens(chart, i, b, { displayHouse: rotHouse, english: isEn, ...opts })).join("");
    const center = opts.centerLabel ? `<text x="210" y="214" class="chart-center">${escHtml(opts.centerLabel)}</text>` : "";
    return svgStart(st, pal) + `<path d="M0 0H420V420H0Z" class="chart-grid"/><g class="chart-grid">${lines.join("")}</g>${center}${cells}</svg>`;
  }

  if (st === "North Indian") {
    const ascSign = signOf(chart.cusps[0].longitude);
    const grid = `<path d="M0 0H420V420H0Z M210 0L420 210L210 420L0 210Z M0 0L420 420 M420 0L0 420" class="chart-grid"/>`;
    const cells = NORTH_BOXES.map((b, i) => {
      const hNum = (rotHouse + i - 1) % 12 + 1;
      return renderCellTokens(chart, (ascSign + hNum - 1) % 12, b, { houseNumber: hNum, includeHouses: false, compact: true, english: isEn, displayHouse: rotHouse, ...opts });
    }).join("");
    return svgStart(st, pal) + grid + cells + `</svg>`;
  }

  if (st === "South Indian") {
    const lines = [];
    for (let i = 1; i < 4; i++) lines.push(svgLine(i * 105, 0, i * 105, 420), svgLine(0, i * 105, 420, i * 105));
    const cells = SOUTH_GRID.map(([col, row], i) => renderCellTokens(chart, i, [(col + 0.5) / 4, (row + 0.5) / 4, 0.24, 0.24], { displayHouse: rotHouse, compact: true, english: isEn, ...opts })).join("");
    return svgStart(st, pal) + `<path d="M0 0H420V420H0Z" class="chart-grid"/><g class="chart-grid">${lines.join("")}</g><text x="210" y="202" class="chart-center">${escHtml(opts.centerLabel || "KP")}</text><text x="210" y="225" class="chart-caption">South Indian</text>${cells}</svg>`;
  }

  // Circular wheel
  const ascLon = chart.cusps[0].longitude;
  const cx = 210, R = 170, r2 = R * 0.82, r3 = R * 0.72, r4 = R * 0.6, r5 = R * 0.43;
  const pt = (deg, rad) => {
    const a = (normDeg(deg - ascLon) + 180) * Math.PI / 180;
    return [cx + Math.cos(a) * rad, cx + Math.sin(a) * rad];
  };
  const glyphs = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];
  const gColors = ["#c9453d","#4f964d","#cc9e17","#3069a6"];
  const rings = [R, R * 0.94, r2, r3, r4, r5].map(r => `<circle cx="210" cy="210" r="${r}" class="chart-wheel-ring"/>`).join("");
  const ticks = Array.from({ length: 360 }, (_, d) => {
    const len = d % 10 === 0 ? R * 0.06 : d % 5 === 0 ? R * 0.038 : R * 0.019;
    const p1 = pt(d, R), p2 = pt(d, R - len);
    return `<path d="M${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}" class="chart-wheel-tick"/>`;
  }).join("");
  const signs = Array.from({ length: 12 }, (_, i) => {
    const p1 = pt(i * 30, r3), p2 = pt(i * 30, R);
    const [gx, gy] = pt(i * 30 + 15, R * 0.875);
    const [nx, ny] = pt(i * 30 + 15, R * 1.145);
    return `${svgLine(...p1, ...p2)}<text x="${gx}" y="${gy}" class="chart-zodiac-glyph" fill="${gColors[i % 4]}">${glyphs[i]}</text><text x="${nx}" y="${ny}" class="chart-zodiac-name">${escHtml(isEn ? SIGNS_EN[i] : SIGNS_MM[i])}</text>`;
  }).join("");
  const cuspsSvg = chart.cusps.map((c, i) => {
    const p1 = pt(c.longitude, r5), p2 = pt(c.longitude, r3);
    const nxt = chart.cusps[(i + 1) % 12];
    const mid = normDeg(c.longitude + normDeg(nxt.longitude - c.longitude) / 2);
    const [hx, hy] = pt(mid, r4 * 0.86);
    const hLbl = c.number === 1 ? (isEn ? "Asc" : "လ") : ((c.number - rotHouse + 12) % 12 + 1);
    return `<path d="M${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}" class="chart-wheel-cusp ${c.number === 1 ? "asc" : ""}"/><text x="${hx}" y="${hy}" class="chart-wheel-house">${hLbl}</text>`;
  }).join("");
  const pls = chart.planets.slice(0, 9);
  const aspectsSvg = pls.flatMap((p1, i) => pls.slice(i + 1).map(p2 => {
    const d = angDist(p1.longitude, p2.longitude);
    const hard = Math.abs(d - 180) <= 6 || Math.abs(d - 90) <= 5;
    const soft = Math.abs(d - 120) <= 6 || Math.abs(d - 60) <= 4;
    if (!hard && !soft) return "";
    const a = pt(p1.longitude, r5), b = pt(p2.longitude, r5);
    return `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" class="chart-wheel-aspect ${hard ? "hard" : "soft"}"/>`;
  })).join("");
  let prevLon = -1e3, stack = 0;
  const planetsSvg = [...pls].sort((a, b) => a.longitude - b.longitude).map((pl, idx, arr) => {
    if (normDeg(pl.longitude - prevLon) < 7) stack++; else stack = 0;
    if (idx === 0 && arr.length > 1 && normDeg(pl.longitude - arr[arr.length - 1].longitude) < 7) stack = 1;
    prevLon = pl.longitude;
    const rad = Math.max(r5 * 1.08, r3 * 0.92 - stack * (r3 - r5) * 0.17);
    const p1 = pt(pl.longitude, rad), p2 = pt(pl.longitude, r3);
    return `<path d="M${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}" class="chart-wheel-guide"/><text x="${p1[0]}" y="${p1[1]}" class="chart-wheel-planet${pl.speed < 0 ? " retro" : ""}">${escHtml(planetGlyph(pl.name))}${pl.speed < 0 ? "R" : ""}</text>`;
  }).join("");
  return svgStart("Circular", pal) + `<circle cx="210" cy="210" r="210" class="chart-wheel-background"/>${rings}${ticks}<g class="chart-wheel-signs">${signs}</g>${cuspsSvg}${aspectsSvg}${planetsSvg}</svg>`;
}

function renderOverlayChart(natal, transit, theme = "Emerald", rotHouse = 1, isEn = false) {
  const pal = CHART_PALETTES[theme] || CHART_PALETTES.Emerald;
  const outer = [[.5,.075,.2,.07],[.28,.075,.16,.07],[.09,.205,.12,.105],[.09,.5,.12,.13],[.09,.735,.12,.12],[.28,.925,.16,.07],[.5,.925,.2,.07],[.72,.925,.16,.07],[.91,.735,.12,.12],[.91,.5,.12,.13],[.91,.205,.12,.105],[.72,.075,.16,.07]];
  const inner = [[.5,.267,.168,.149],[.327,.213,.084,.084],[.206,.32,.084,.084],[.267,.5,.149,.168],[.206,.68,.084,.084],[.327,.787,.084,.084],[.5,.733,.168,.149],[.673,.787,.084,.084],[.794,.68,.084,.084],[.733,.5,.149,.168],[.794,.32,.084,.084],[.673,.213,.084,.084]];
  const drawToks = (toks, box, isTr = false) => {
    if (!toks.length) return "";
    const [bx, by, bw, bh] = box;
    const x = bx * 420, y = by * 420;
    const base = isTr ? 420 / 41 : 420 / 45;
    const mult = toks.length > 7 ? 0.68 : toks.length > 5 ? 0.76 : toks.length > 3 ? 0.88 : 1;
    const fs = Math.min(Math.max(base * mult, 5.8), isTr ? 10.8 : 9.8) * (isTr ? 1 : 0.8);
    const step = Math.min(fs * 1.15, bh * 420 / toks.length);
    const y0 = y - (toks.length - 1) * step / 2;
    return toks.map((tk, i) => `<text x="${x}" y="${y0 + i * step}" class="chart-token ${tk.kind}${isTr ? " transit" : ""}" font-size="${fs}">${escHtml(tk.text)}</text>`).join("");
  };
  const natalSvg = inner.map((b, i) => drawToks(getTokensForSign(natal, i, rotHouse), b, false)).join("");
  const transitSvg = outer.map((b, i) => {
    const toks = transit.planets.filter(p => signOf(p.longitude) === i)
      .sort((a, b2) => i >= 8 ? b2.longitude - a.longitude : a.longitude - b2.longitude)
      .map(p => ({ text: `${planetGlyph(p.name)} ${formatDegInSign(p.longitude)}${p.speed < 0 ? "R" : ""}`, kind: p.speed < 0 ? "retro" : "planet" }));
    return drawToks(toks, b, true);
  }).join("");
  const u = 63, p = 357, g = 98;
  const segs = [
    svgLine(0,0,u,u), svgLine(420,0,p,u), svgLine(0,420,u,p), svgLine(420,420,p,p),
    svgLine(u+g,0,u+g,u), svgLine(p-g,0,p-g,u), svgLine(u+g,p,u+g,420), svgLine(p-g,p,p-g,420),
    svgLine(0,u+g,u,u+g), svgLine(p,u+g,420,u+g), svgLine(0,p-g,u,p-g), svgLine(p,p-g,420,p-g),
    svgLine(u+g,u,u+g,p), svgLine(p-g,u,p-g,p), svgLine(u,u+g,p,u+g), svgLine(u,p-g,p,p-g),
    svgLine(u,u,u+g,u+g), svgLine(p,u,p-g,u+g), svgLine(u,p,u+g,p-g), svgLine(p,p,p-g,p-g)
  ];
  return svgStart("Overlay", pal)
    + `<rect x="63" y="63" width="294" height="294" fill="#ebebff"/><rect x="161" y="161" width="98" height="98" fill="#b0abfa"/>`
    + `<path d="M0 0H420V420H0Z M${u} ${u}H${p}V${p}H${u}Z" class="chart-grid"/><g class="chart-grid">${segs.join("")}</g>`
    + natalSvg + transitSvg
    + `<text x="210" y="205" class="chart-center">KP</text><text x="210" y="225" class="chart-caption">${isEn ? "Natal + Transit" : "မူလ + ကောဇာ"}</text></svg>`;
}

// ==================== 6. TRANSIT TIMING FINDER (EXACT ORIGINAL LOGIC, OPTIMIZED) ====================
function getBodyLongitudeSync(swe, date, profile, bodyName, flags) {
  const jd = swe.dateToJulianDay(date);
  if (bodyName === "လဂ်") {
    const ayan = swe.getAyanamsa(jd);
    return normDeg(swe.calculateHouses(jd, Number(profile.lat), Number(profile.lon), SE_HOUSE.Placidus).ascendant - ayan);
  }
  if (bodyName === "ကိတ်") {
    return normDeg(swe.calculatePosition(jd, SE_NODE.MeanNode, flags).longitude + 180);
  }
  const def = PLANET_DEFS.find(([n]) => n === bodyName);
  if (!def) throw new Error("ရွေးထားသော ကောဇာဂြိုဟ် မတွေ့ပါ။");
  return normDeg(swe.calculatePosition(jd, def[1], flags).longitude);
}

async function getBodyLongitudeAt(date, profile, bodyName) {
  const swe = await getSwe();
  const ayanMode = Number(profile.ayanamsaIndex) === 1 ? SE_AYANAMSA.Lahiri
    : Number(profile.ayanamsaIndex) === 3 ? SE_AYANAMSA.Raman
    : SE_AYANAMSA.Krishnamurti;
  swe.setSiderealMode(ayanMode);
  const flags = SE_FLAG.MoshierEphemeris | SE_FLAG.Sidereal | SE_FLAG.Speed;
  return getBodyLongitudeSync(swe, date, profile, bodyName, flags);
}

const signedDiff = (a, b) => { const d = normDeg(a - b); return d > 180 ? d - 360 : d; };

function findKPComboLongitudes(signLord, starLord, subLord) {
  const out = [];
  for (let s = 0; s < 12; s++) {
    if (SIGN_LORDS[s] !== signLord) continue;
    const sStart = s * 30, sEnd = sStart + 30;
    for (let n = 0; n < 27; n++) {
      if (VIM_ORDER[n % 9] !== starLord) continue;
      let cur = n * NAK_SPAN;
      for (let sub = 0; sub < 9; sub++) {
        const subIdx = (n % 9 + sub) % 9;
        const span = NAK_SPAN * VIM_YEARS[subIdx] / 120;
        if (VIM_ORDER[subIdx] === subLord) {
          const st = Math.max(sStart, cur);
          if (st < Math.min(sEnd, cur + span) - 1e-10) out.push(normDeg(st));
        }
        cur += span;
      }
    }
  }
  return out.sort((a, b) => a - b);
}

function getValidStarLordsForSign(signLord) {
  const stars = [];
  for (const st of VIM_ORDER) {
    if (VIM_ORDER.some(sub => findKPComboLongitudes(signLord, st, sub).length > 0)) {
      stars.push(st);
    }
  }
  return stars;
}

function getValidSubLordsForSignStar(signLord, starLord) {
  return VIM_ORDER.filter(sub => findKPComboLongitudes(signLord, starLord, sub).length > 0);
}

async function findTransitEntry({ body, signLord, starLord, subLord, from, profile, onProgress }) {
  if (!TRANSIT_BODIES.includes(body)) throw new Error("ရှာဖွေမည့်ဂြိုဟ် မမှန်ပါ။");
  const targets = findKPComboLongitudes(signLord, starLord, subLord);
  if (!targets.length) throw new Error("ရွေးချယ်ထားသော ရာသီ၊ နက္ခတ်၊ ဘုတ္တိ ပေါင်းစပ်မှု မမှန်ပါ။");
  const startMs = new Date(from).getTime();
  if (!Number.isFinite(startMs)) throw new Error("စတင်ရှာမည့်အချိန် မမှန်ပါ။");

  const swe = await getSwe();
  const ayanMode = Number(profile.ayanamsaIndex) === 1 ? SE_AYANAMSA.Lahiri
    : Number(profile.ayanamsaIndex) === 3 ? SE_AYANAMSA.Raman
    : SE_AYANAMSA.Krishnamurti;
  swe.setSiderealMode(ayanMode);
  const flags = SE_FLAG.MoshierEphemeris | SE_FLAG.Sidereal | SE_FLAG.Speed;

  const stepDays = body === "လဂ်" ? 15 / 86400 : body === "တနင်္လာ" ? 1 / 24 : ["တနင်္ဂနွေ","ဗုဒ္ဓဟူး","သောကြာ"].includes(body) ? 0.25 : 0.5;
  const maxDays = body === "လဂ်" ? 2 : body === "တနင်္လာ" ? 35 : body === "တနင်္ဂနွေ" ? 370 : ["အင်္ဂါ","ဗုဒ္ဓဟူး","သောကြာ"].includes(body) ? 900 : 11000;

  const curLon = getBodyLongitudeSync(swe, new Date(startMs), profile, body, flags);
  targets.sort((a, b) => normDeg(a - curLon) - normDeg(b - curLon));

  let best = null;
  for (const [idx, targetLon] of targets.entries()) {
    const stepMs = stepDays * DAY_MS;
    const maxMs = Math.min(maxDays * DAY_MS, (best ? best.arrival : Infinity) - startMs);
    let prevT = startMs;
    let prevDiff = signedDiff(curLon, targetLon);
    let ticks = 0;
    let found = null;
    for (let off = stepMs; off <= maxMs; off += stepMs) {
      const tNow = startMs + off;
      const dNow = signedDiff(getBodyLongitudeSync(swe, new Date(tNow), profile, body, flags), targetLon);
      if (Math.abs(dNow) < 0.002) { found = tNow; break; }
      if (Math.abs(prevDiff) < 90 && Math.abs(dNow) < 90 && (prevDiff === 0 || dNow === 0 || prevDiff * dNow < 0)) {
        let lo = prevT, hi = tNow, dLo = prevDiff;
        for (let k = 0; k < 48; k++) {
          const mid = (lo + hi) / 2;
          const dMid = signedDiff(getBodyLongitudeSync(swe, new Date(mid), profile, body, flags), targetLon);
          if (Math.abs(dMid) < 1e-6) { lo = hi = mid; break; }
          if (dLo * dMid <= 0) hi = mid; else { lo = mid; dLo = dMid; }
        }
        found = (lo + hi) / 2;
        break;
      }
      prevT = tNow; prevDiff = dNow;
      if (++ticks % 400 === 0) await new Promise(r => setTimeout(r, 0));
    }
    if (found !== null && (!best || found < best.arrival)) {
      best = { arrival: found, target: targetLon };
    }
    onProgress?.((idx + 1) / targets.length);
  }
  if (!best) throw new Error("သတ်မှတ်ထားသော ရှာဖွေကာလအတွင်း မတွေ့ပါ။");
  return { body, signLord, starLord, subLord, arrivalDate: new Date(best.arrival + 1000), targetLongitude: best.target };
}

// ==================== 7. CITY & HORARY QUESTION CATALOGS ====================
const DEFAULT_CITIES = [
  { cityName: "Yangon", country: "Myanmar", lat: 16.8409, lon: 96.1735, tz: 6.5, timeZoneId: "Asia/Yangon" },
  { cityName: "Mandalay", country: "Myanmar", lat: 21.9588, lon: 96.0891, tz: 6.5, timeZoneId: "Asia/Yangon" },
  { cityName: "Naypyidaw", country: "Myanmar", lat: 19.7633, lon: 96.0785, tz: 6.5, timeZoneId: "Asia/Yangon" },
  { cityName: "Taunggyi", country: "Myanmar", lat: 20.7888, lon: 97.0335, tz: 6.5, timeZoneId: "Asia/Yangon" },
  { cityName: "Mawlamyine", country: "Myanmar", lat: 16.4833, lon: 97.6333, tz: 6.5, timeZoneId: "Asia/Yangon" }
];
const normSearch = s => String(s || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().trim();
const cityLabel = c => [c.cityName, c.region, c.country].filter(Boolean).join(", ");

let citiesCache = null;
async function loadCities() {
  if (!citiesCache) {
    citiesCache = (async () => {
      const files = ["./myanmar_townships.json", "./world_cities.json"];
      const res = await Promise.allSettled(files.map(u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })));
      const seen = new Set();
      const merged = [];
      for (const item of [DEFAULT_CITIES, ...res.map(r => r.status === "fulfilled" && Array.isArray(r.value) ? r.value : [])].flat()) {
        const k = `${item.cityName}|${item.country}|${item.lat}|${item.lon}`;
        if (!seen.has(k)) { seen.add(k); merged.push(item); }
      }
      return merged;
    })().catch(() => DEFAULT_CITIES);
  }
  return citiesCache;
}

function searchCities(list, query, limit = 80) {
  const words = normSearch(query).split(/\s+/).filter(Boolean);
  if (!words.length) return list.slice(0, 40);
  const hits = [];
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    const name = normSearch(c.cityName);
    const reg = normSearch(c.region);
    const ctry = normSearch(c.country);
    const extra = normSearch(c.searchName);
    const hay = `${name} ${reg} ${ctry} ${extra}`;
    if (!words.every(w => hay.includes(w))) continue;
    let rank = name === words.join(" ") ? 0 : name.startsWith(words[0]) ? 1 : name.includes(words[0]) ? 2 : reg.includes(words[0]) ? 3 : 4;
    if (i < DEFAULT_CITIES.length) rank -= 0.5;
    hits.push({ c, rank });
    if (hits.length > 900) { hits.sort((a, b) => a.rank - b.rank); hits.length = 300; }
  }
  hits.sort((a, b) => a.rank - b.rank);
  return hits.slice(0, limit).map(x => x.c);
}

let horaryQuestionsCache = null;
async function loadHoraryQuestions() {
  if (!horaryQuestionsCache) {
    horaryQuestionsCache = fetch("./horary_questions.bilingual.json")
      .then(r => { if (!r.ok) throw new Error("horary_questions.bilingual.json ဖတ်မရပါ"); return r.json(); })
      .catch(() => []);
  }
  return horaryQuestionsCache;
}

// ==================== 8. KP NATAL READINGS ENGINE (100% EXACT UNABRIDGED ORIGINAL) ====================
const ORIG_KP_ENGINE = (() => {
  const Bt = getPlanetSignificators;
  const C = normDeg;
  const Dc = (e, t) => (t ? `House ${e}` : `${e} တန့်`);
  const Ot = calculateKPChart;
  const Xr = getRulingPlanets;
  const Ze = buildVimshottariDasha;
  const bt = getKPLords;
  const ne = SIGNS_MM;
  const te = pName;
  const zs = sName;
const ur=e=>[...new Set(e)],Ga=e=>String(e).replace(/\d/g,t=>"၀၁၂၃၄၅၆၇၈၉"[Number(t)]),pu={appearance:[1,5],longevity:[1,3,6,8,11,12],health:[1,6,8,11,12],healthPeriods:[1,6,8,11,12],accident:[1,6,8,12],wealth:[2,3,4,5,6,7,8,9,10,11,12],beneficialCareer:[2,3,4,5,6,7,8,9,10,11,12],natalLottery:[2,5,6,8,11,12],lumpSum:[2,5,6,7,8,11,12],children:[1,2,5,6,8,9,11,12],property:[4,11,12],vehicle:[2,4,6,8,11,12],education:[2,4,5,9,11],educationPeriods:[2,4,5,9,11],marriage:[1,2,3,5,7,9,11,12],marriagePeriods:[1,2,3,5,7,9,11,12],foreignTravel:[3,9,11,12],foreignTravelPeriods:[3,9,11,12],gemstone:[1,2,11],lifeSuccess:[1],birthRectification:[1,5,9,11]},hu={longevity:[1,[8],[1,3,8,5,9,11],[2,6,7,12]],health:[1,[6,8],[1,11,3,5,9],[6,8,12,2,7]],healthPeriods:[1,[8,6],[1,11,3,5,9],[6,8,12,2,7]],accident:[1,[8,6],[1,11,3,5,9],[6,8,12,2,7]],wealth:[2,[11,10,6],[2,6,10,11,3,9],[5,8,12]],natalLottery:[5,[2,8,11],[2,5,6,8,11],[12]],lumpSum:[5,[2,8,11],[2,5,6,8,11],[12]],beneficialCareer:[10,[6,11],[2,6,10,11,3,9],[5,8,12]],children:[5,[11,9],[5,11,1,2,9],[6,8,12]],property:[4,[11,2],[4,11,2,9,10],[6,8,12]],vehicle:[4,[11,2],[4,11,2,9,10],[6,8,12]],education:[4,[5,9,11,2],[2,4,5,9,11],[3,8,12]],marriage:[7,[2,11],[2,7,11,5,8],[1,6,10,12]],foreignTravel:[12,[9,3,1],[3,9,12,8,11],[4]],gemstone:[1,[],[1],[]]},fu={educationPeriods:"education",marriagePeriods:"marriage",foreignTravelPeriods:"foreignTravel"};function gu(e,t,a){const n=hu[fu[t]||t];if(!n)return"";const[r,o,s,i]=n,c=[...i];["longevity","health","healthPeriods","accident"].includes(t)&&c.push([11,9,7][Math.floor(C(e.cusps[0].longitude)/30)%3]);const l=Bt(e),d=new Set,u=$=>ur($).map(y=>a?String(y):Ga(y)).join(", "),p=ur([r,...o]).flatMap($=>{const y=e.cusps.find(b=>b.number===$),T=l.find(b=>b.planet.name===y?.lords.subLord),_=T?ur(T.levels.flat()).sort((b,x)=>b-x):[];return _.length?(_.forEach(b=>d.add(b)),[a?`House ${$} cusp Sub Lord ${te(T.planet.name,!0)} is in the star of ${te(T.planet.lords.starLord,!0)} and signifies ${u(_)}.`:`${Ga($)} တန့်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ် ${T.planet.name} ဟာ ${T.planet.lords.starLord} နက္ခတ်ကို စီးပြီး ${u(_)} တန့်ဘာဝတွေကို အကျိုးဆောင်ပါတယ်။`]):[]});if(!p.length)return"";const f=s.filter($=>d.has($)),h=ur(c).filter($=>d.has($)),g=a?f.length?`supporting houses ${u(f)}`:"no designated supporting house":f.length?`အားပေးတဲ့ ${u(f)} တန့်ဘာဝတွေ ပါဝင်`:"အဓိကအားပေးဘာဝ မတွေ့ရ",v=a?h.length?`obstructing houses ${u(h)}`:"no designated obstructing house":h.length?`ဖိအားပေးတဲ့ ${u(h)} တန့်ဘာဝတွေလည်း ပါဝင်`:"အနှောင့်အယှက်ဘာဝ မတွေ့ရ";return p.join(`
`)+`

`+(a?`These actual significations show ${g} and ${v}. Their balance, together with the detailed assessment above, is the chart basis for this reading.`:`ဒီအကျိုးဆောင်ဆက်စပ်မှုတွေမှာ ${g}ပြီး ${v}တာကို တွေ့ရပါတယ်။ အထက်မှာ စစ်ဆေးထားတဲ့အင်အားနဲ့ ပေါင်းစပ်ပြီး ဒီအချက်တွေကြောင့် အဟောကို ဆုံးဖြတ်ထားတာ ဖြစ်ပါတယ်ခင်ဗျာ။`)}function yu(e,t,a=!1){const n=e.profile,r=t.id,o=n.name?.trim()||(a?"the native":"ဇာတာရှင်"),s=a?t.en:t.mm,i=M=>String(M??0).padStart(2,"0"),c=n.time||`${i(n.hour)}:${i(n.min)}:${i(n.sec)}`,l=`${i(n.day)}/${i(n.month)}/${n.year}  ${c}`,d=`${n.cityName||n.city||`${n.lat}, ${n.lon}`} · UTC${Number(n.tz)>=0?"+":""}${n.tz}`,u=e.cusps[0]?.longitude,p=Math.floor(C(u)/30),f=C(u)%30,h=Math.round(f*60),g=`${i(Math.floor(h/60)%30)}° ${i(h%60)}′`,v=u==null?"":a?` The Ascendant falls in ${zs(ne[p],!0)} at ${g}.`:` လဂ်ဟာ ${zs(ne[p],!1)}ရာသီ ${Ga(g)} မှာ ကျရောက်ပါတယ်။`,$=a?`This natal chart for ${o} was calculated for ${l} at ${d}. The topic under examination is “${s}”.${v}`:`${o}ရဲ့ မူလဇာတာကို ${Ga(l)}၊ ${d} မှာ တွက်ထားပါတယ်။ ယခုလေ့လာစစ်ဆေးမယ့်အကြောင်းအရာက “${s}” ဖြစ်ပါတယ်။${v}`,y=pu[r],T=y?a?y.join(", "):Ga(y.join(", ")):a?"the relevant":"သက်ဆိုင်ရာ",_=a?`For this topic, houses ${T} and their cusp Sub Lords are examined through the KP significator chain. Significator planets describe what can happen; Dasha periods activate the natal promise, while transit and Ruling Planets narrow the timing.`:`ဒီအကြောင်းအရာကို စစ်ဆေးရာမှာ ${T} တန့်ဘာဝတွေနဲ့ သက်ဆိုင်ရာ ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်တွေကို KP အကျိုးဆောင်အဆင့်ဆင့်အတိုင်း စစ်ဆေးရပါတယ်။ ဇာတ်ဆောင်ဂြိုဟ်တွေက ဖြစ်ပျက်မယ့်အကြောင်းအရာကို ဖော်ပြပြီး ဒသာက မူလကံကို အသက်သွင်းကာ ကောဇာနဲ့ စိုးမိုးဂြိုဟ်တွေက ဖြစ်ပျက်မယ့်အချိန်ကို ပိုမိုတိကျစေပါတယ်။`,b=["Day Lord","Moon Sign Lord","Moon Star Lord","Moon Sub Lord","Ascendant Sign Lord","Ascendant Star Lord","Ascendant Sub Lord"],x=Xr(e).map(([M,w],D)=>`(${a?D+1:Ga(D+1)}) ${a?b[D]:M} — ${te(w,a)}`).join(`
`),E=gu(e,r,a),S=[t.analysis?.trim(),E].filter(Boolean).join(`

`);return[[a?"Chart Context":"ဇာတာအခြေအနေ",$],[a?"KP Principle":"KP ဥပဒေသ",_],[a?"Practical Examination":"လက်တွေ့စစ်ဆေးခြင်း",S],[a?"Ruling Planets":"စိုးမိုးဂြိုဟ်များ",x]].map(([M,w])=>`### ${M}

${w}`).join(`

`)}const or={wealth:["exceptionally high wealth potential","very strong wealth potential","strong income and asset-building potential","stable, steadily improving financial potential","moderate potential that improves through sustained effort","financial potential with noticeable fluctuations","financial pressure requiring careful management","limited financial stability requiring strong discipline","ဝင်ငွေနဲ့ ပိုင်ဆိုင်မှု နှစ်မျိုးလုံး အလွန်တရာ မြင့်မားလာနိုင်တဲ့ ကံဇာတာ","ချမ်းသာကြွယ်ဝမှုကို အားကောင်းကောင်းနဲ့ တည်ဆောက်နိုင်မယ့် ကံဇာတာ","ဝင်ငွေကောင်းပြီး ပိုင်ဆိုင်မှုတွေ တိုးပွားလာနိုင်မယ့် ကံဇာတာ","ငွေကြေး တည်ငြိမ်ပြီး တဖြည်းဖြည်း မှန်မှန် တိုးတက်လာမယ့် အခြေအနေ","ပုံမှန်အဆင့်မှာ ရှိနေပြီး ကြိုးစားအားထုတ်မှုပေါ် မူတည်ပြီး တိုးတက်လာမယ့် အခြေအနေ","ငွေကြေးကံ အတက်အကျ ရှိနိုင်ပေမယ့် သေချာ စီမံခန့်ခွဲရင် တည်ငြိမ်လာနိုင်မယ့် အခြေအနေ","ငွေကြေး ဖိအားအနည်းငယ် ရှိနိုင်တာမို့ အသုံးစရိတ်နဲ့ အကြွေးကို သေချာ ထိန်းရမယ့် အခြေအနေ","ငွေကြေး တည်ငြိမ်မှု နည်းနိုင်တာမို့ အစစအရာရာ စည်းကမ်းရှိရှိ စီမံခန့်ခွဲရမယ့် အခြေအနေ","You have a strong ability to retain income and gradually convert it into lasting assets such as a home, land or other valuable property.","ဝင်လာတဲ့ငွေကြေးကို အဖတ်တင်အောင် စုဆောင်းနိုင်စွမ်းကောင်းပြီး အိမ်၊ မြေ ဒါမှမဟုတ် ရေရှည်တန်ဖိုးရှိတဲ့ ပိုင်ဆိုင်မှုတွေအဖြစ် တဖြည်းဖြည်း ပြောင်းလဲပိုင်ဆိုင်နိုင်ပါလိမ့်မယ်။","You can build savings and assets steadily. Money may circulate through ordinary expenses, but a meaningful portion can remain and grow over time.","ငွေကြေးကို စုဆောင်းနိုင်စွမ်းရှိပြီး ပိုင်ဆိုင်မှုကိုလည်း တဖြည်းဖြည်း တည်ဆောက်နိုင်ပါလိမ့်မယ်။ ပုံမှန်အသုံးစရိတ်တွေကြောင့် ငွေအဝင်အထွက်ရှိနေတတ်ပေမယ့် အချိန်ကြာလာတာနဲ့အမျှ အဖတ်တင်ကျန်ရစ်နိုင်တဲ့အခြေအနေ ရှိပါတယ်။","Income is likely to circulate quickly, so accumulated savings and large assets may develop more slowly than earnings themselves.","ဝင်ငွေရလာပေမယ့် ငွေကြေးက လက်ထဲမှာ အကြာကြီးမနေဘဲ ပြန်လည်လည်ပတ်သွားတတ်တာကြောင့် စုဆောင်းငွေနဲ့ ပိုင်ဆိုင်မှုကြီးတွေက ဝင်ငွေရရှိမှုထက် ပိုနှေးနှေးတည်ဆောက်ရနိုင်ပါတယ်။","The present period is especially favorable for stronger income, business growth and increasing valuable assets.","လက်ရှိကာလဟာ ဝင်ငွေပိုကောင်းလာခြင်း၊ လုပ်ငန်းတိုးတက်ခြင်းနဲ့ တန်ဖိုးရှိတဲ့ပိုင်ဆိုင်မှုတွေ ပိုမိုများပြားလာခြင်းတို့ကို အားကောင်းစွာ ရရှိနိုင်မယ့်အချိန်ဖြစ်ပါတယ်။","The present period supports useful financial progress and asset growth.","လက်ရှိကာလမှာ ငွေကြေးအခြေအနေ တိုးတက်လာနိုင်ပြီး စီးပွားရေးနဲ့ ပိုင်ဆိုင်မှုတွေကိုလည်း အကျိုးရှိရှိ တိုးချဲ့နိုင်မယ့်အခွင့်အလမ်း ရှိပါတယ်။","The present period brings moderate financial progress, with income and assets likely to improve gradually rather than suddenly.","လက်ရှိကာလမှာ ငွေကြေးတိုးတက်မှုကို အသင့်အတင့်ရရှိနိုင်ပြီး ရုတ်တရက်ပြောင်းလဲတာမျိုးထက် ဝင်ငွေနဲ့ ပိုင်ဆိုင်မှုတွေ တဖြည်းဖြည်း တိုးတက်လာမယ့်ပုံစံ ပိုများပါတယ်။","The present period is financially quiet. Income may remain ordinary and major asset growth may take more time to become visible.","လက်ရှိကာလက ငွေကြေးပိုင်း တည်ငြိမ်အေးဆေးတဲ့အချိန်ဖြစ်ပြီး ဝင်ငွေက ပုံမှန်အဆင့်မှာရှိနိုင်သလို ပိုင်ဆိုင်မှုကြီးတွေ တိုးပွားလာဖို့လည်း အချိန်အနည်းငယ် ပိုယူရနိုင်ပါတယ်။",`Financial standing

Your overall financial outlook shows \\(natalEn).

Savings and assets

\\(retention)

Current financial outlook

\\(activation)`,`ချမ်းသာကြွယ်ဝမှုအဆင့်အတန်း

ဇာတာရှင်ရဲ့ ငွေကြေးအခြေအနေက \\(natalMm) ဖြစ်ပါတယ်ခင်ဗျာ။

စုဆောင်းငွေနှင့် ပိုင်ဆိုင်မှု

\\(retention)

လက်ရှိငွေကြေးအလားအလာ

\\(activation)`],longevity:["The Ascendant or eighth-cusp data is incomplete.","လဂ် သို့မဟုတ် ၈ တန့်ဘာဝသန္ဓိအချက်အလက် မပြည့်စုံသေးပါ။","Recalculate the chart with complete birth data.","မွေးဖွားမှုအချက်အလက်ပြည့်စုံစွာဖြင့် ဇာတာကို ပြန်တွက်ပါ။",`Ascendant cusp Sub Lord \\(englishPlanet(asc.planet.nameMm)) signifies houses \\(houseList(asc.combinedHouses, isEnglish: true)).
Eighth-cusp Sub Lord \\(englishPlanet(eighth.planet.nameMm)) signifies houses \\(houseList(eighth.combinedHouses, isEnglish: true)).`,`လဂ်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ် \\(asc.planet.nameMm) က \\(houseList(asc.combinedHouses, isEnglish: false)) တန့်ဘာဝတွေကို အကျိုးဆောင်ထားပါတယ်။
၈ တန့်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ် \\(eighth.planet.nameMm) က \\(houseList(eighth.combinedHouses, isEnglish: false)) တန့်ဘာဝတွေကို အကျိုးဆောင်ထားပါတယ်။`,`Longevity outlook

This chart belongs to the Dirghayu, or long-life, group. In the traditional classification, this indicates the potential to live beyond 66 years. It reflects stronger general resilience and the ability to recover from difficult periods when health is cared for consistently.

Practical guidance

Maintain regular health checks, balanced food, adequate rest and timely treatment so that this natural resilience is protected.`,`Longevity outlook

This chart belongs to the Madhyayu, or middle-span, group. In the traditional classification, this indicates a lifespan potential broadly between 33 and 66 years. Consistent health care, prevention and early treatment are especially important for preserving strength.

Practical guidance

Avoid neglecting recurring symptoms and maintain regular medical check-ups, sufficient rest and a balanced daily routine.`,`Longevity outlook

This chart belongs to the Alpayu, or short-span, group. In the traditional classification, this indicates a lifespan potential below 33 years. This is a caution category rather than a fixed age of death, so careful prevention, regular medical supervision and prompt treatment should receive the highest priority.

Practical guidance

Do not delay medical care when symptoms appear. Protect health through professional advice, routine checks, adequate rest and disciplined daily habits.`,`သက်တမ်းတိုရှည်အဟော

ဇာတာရှင်ဟာ ဒီဃာယုလို့ခေါ်တဲ့ အသက်ရှည်နိုင်မယ့် ဇာတာအုပ်စုထဲမှာ ပါဝင်ပါတယ်။ ရိုးရာသက်တမ်းခွဲခြားမှုအရ အသက် ၆၆ နှစ်နဲ့အထက်အထိ အသက်ရှည်နိုင်ခြေရှိသူဖြစ်ပြီး ကိုယ်ခံအားနဲ့ ခက်ခဲတဲ့ကျန်းမာရေးအခြေအနေတွေကို ပြန်လည်ကျော်လွှားနိုင်စွမ်းလည်း ကောင်းမွန်တဲ့ဘက်မှာ ရှိပါတယ်။

ကျန်းမာရေးအတွက် လက်တွေ့လမ်းညွှန်ချက်

မူလရှိထားတဲ့ ကျန်းမာရေးခံနိုင်အားကို ရေရှည်ထိန်းသိမ်းနိုင်ဖို့ အစားအသောက်မျှတအောင်စားတာ၊ အိပ်ရေးဝဝအိပ်တာ၊ ပုံမှန်ကျန်းမာရေးစစ်ဆေးတာနဲ့ လိုအပ်လာရင် အချိန်မီကုသမှုခံယူတာကို ဆက်လက်လုပ်ဆောင်သင့်ပါတယ်။`,`သက်တမ်းတိုရှည်အဟော

ဇာတာရှင်ဟာ မဇ္ဈာယုလို့ခေါ်တဲ့ အလယ်အလတ်သက်တမ်းရှိနိုင်မယ့် ဇာတာအုပ်စုထဲမှာ ပါဝင်ပါတယ်။ ရိုးရာသက်တမ်းခွဲခြားမှုအရ အသက် ၃၃ နှစ်ကနေ ၆၆ နှစ်အတွင်းအထိ အသက်ရှည်နိုင်ခြေရှိသူ ဖြစ်ပါတယ်။ ကျန်းမာရေးကို စနစ်တကျစောင့်ရှောက်ခြင်း၊ ကြိုတင်ကာကွယ်ခြင်းနဲ့ ရောဂါလက္ခဏာတွေကို အချိန်မီကုသခြင်းက သက်တမ်းခံနိုင်အားကို ထိန်းသိမ်းရာမှာ အထူးအရေးကြီးပါတယ်။

ကျန်းမာရေးအတွက် လက်တွေ့လမ်းညွှန်ချက်

ထပ်ခါတလဲလဲဖြစ်တတ်တဲ့ ဝေဒနာတွေကို ပေါ့ပေါ့ဆဆမထားဘဲ ပုံမှန်ဆေးစစ်မှုခံယူတာ၊ လုံလောက်အောင်အနားယူတာနဲ့ နေ့စဉ်လူနေမှုပုံစံကို မျှတအောင်ထိန်းသိမ်းတာ ပိုကောင်းပါတယ်။`,`သက်တမ်းတိုရှည်အဟော

ဇာတာရှင်ဟာ အပ္ပါယုလို့ခေါ်တဲ့ အသက်တိုနိုင်မယ့် ဇာတာအုပ်စုထဲမှာ ပါဝင်ပါတယ်။ ရိုးရာသက်တမ်းခွဲခြားမှုအရ အသက် ၃၃ နှစ်အောက်အထိ အသက်ရှည်နိုင်ခြေရှိတဲ့အုပ်စု ဖြစ်ပါတယ်။ ဒါဟာ သေဆုံးမယ့်အသက်ကို အတိအကျသတ်မှတ်ထားတာမဟုတ်ဘဲ ကျန်းမာရေးကို ပိုမိုဂရုစိုက်ဖို့ သတိပေးထားတဲ့ အုပ်စုသတ်မှတ်ချက်ဖြစ်ပါတယ်။

ကျန်းမာရေးအတွက် လက်တွေ့လမ်းညွှန်ချက်

ကျန်းမာရေးလက္ခဏာတစ်ခုခုပေါ်လာရင် ကုသမှုကို မနှောင့်နှေးဘဲ ကျွမ်းကျင်တဲ့ဆရာဝန်နဲ့ စောစောစစ်ဆေးပါ။ ပုံမှန်ကျန်းမာရေးစစ်ဆေးမှု၊ လုံလောက်တဲ့အနားယူမှု၊ သင့်တော်တဲ့အစားအသောက်နဲ့ စည်းကမ်းရှိတဲ့ လူနေမှုပုံစံကို အထူးဦးစားပေးသင့်ပါတယ်။`],marriage:[`Marriage promise
`,"Marriage is clearly promised. When the supportive period begins, a serious relationship can proceed to marriage without a major obstruction.","Marriage is promised, although the decision may take time because of work, family responsibilities or hesitation. The opportunity becomes more definite during a supportive period.","The marriage promise is weak. Relationships may arise, but turning one into a stable marriage can be difficult and requires a careful choice of partner and timing.",`

Delay and obstacles
Marriage can be delayed by work, family duties, disagreement or uncertainty, but the delay does not remove the marriage promise.`,`

Love-marriage pattern
`,"A relationship that begins through mutual affection has a strong chance of developing into marriage.","A match that includes family agreement or an introduction through the social circle is more suitable than relying only on a private romance.",`

Continuing married life
`,"Married life is supportive and sustainable. The couple can share responsibilities, solve disagreements and build a stable family together.","Married life can face recurring disagreement, distance, mistrust or financial and family pressure. Clear communication and firm boundaries are needed to keep the relationship stable.","Married life has both harmonious and difficult phases. The relationship remains stable when both partners discuss money, family duties and expectations openly.",`

Separation and reconciliation
`,"A serious disagreement or temporary separation can be followed by reconciliation. The relationship recovers when both partners communicate during the next supportive period.","A repeated separation-and-reunion pattern is not prominent. Difficult periods are more likely to show temporary tension than a lasting separation.","",`အိမ်ထောင်ရေးမူလကံ
`,"မူလဇာတာအရ အိမ်ထောင်ကျနိုင်တဲ့ကံ ထင်ရှားပါတယ်ခင်ဗျာ။ အကျိုးပေးကာလရောက်လာတဲ့အခါ အလေးအနက်ထားရမယ့် အချစ်ရေးတစ်ခုကနေ အိမ်ထောင်ရေးအထိ အခက်အခဲကြီးမားစွာမရှိဘဲ ရောက်ရှိနိုင်ပါတယ်။","မူလဇာတာအရ အိမ်ထောင်ပြုကံရှိပါတယ်ခင်ဗျာ။ ဒါပေမယ့် အလုပ်တာဝန်၊ မိသားစုအခြေအနေ ဒါမှမဟုတ် ကိုယ်တိုင်ဆုံးဖြတ်ချက်ချဖို့ အချိန်ယူရတာကြောင့် အိမ်ထောင်ရေးအနည်းငယ်နောက်ကျနိုင်ပါတယ်။ အကျိုးပေးကာလရောက်လာချိန်မှာ အိမ်ထောင်ရေးအခွင့်အလမ်း ပိုမိုပြတ်သားလာပါမယ်။","မူလဇာတာမှာ အိမ်ထောင်ပြုကံအားနည်းပါတယ်ခင်ဗျာ။ အချစ်ရေးအခွင့်အလမ်းတွေ ရှိလာနိုင်ပေမယ့် တည်ငြိမ်တဲ့အိမ်ထောင်ရေးအဖြစ် ရောက်ရှိဖို့ အခက်အခဲများနိုင်တာကြောင့် လက်တွဲဖော်ရွေးချယ်မှုနဲ့ အချိန်ကာလကို သေချာဂရုစိုက်ရပါမယ်။",`

နှောင့်နှေးနိုင်တဲ့အချက်
အလုပ်တာဝန်၊ မိသားစုတာဝန်၊ သဘောထားမတိုက်ဆိုင်မှု ဒါမှမဟုတ် ဆုံးဖြတ်ချက်မပြတ်သားမှုကြောင့် အိမ်ထောင်ရေးနောက်ကျနိုင်ပါတယ်ခင်ဗျာ။ ဒါပေမယ့် အိမ်ထောင်ပြုကံပျက်သွားတာမျိုးတော့ မဟုတ်ပါဘူး။`,`

အချစ်အခြေပြု အိမ်ထောင်ရေး
`,"နှစ်ဦးသဘောတူချစ်ခင်ရာကနေ အိမ်ထောင်ရေးအထိ တိုးတက်သွားနိုင်တဲ့ကံ အားကောင်းပါတယ်ခင်ဗျာ။","ကိုယ်တိုင်ချစ်ကြိုက်ပြီး လျှို့ဝှက်ဆုံးဖြတ်တာထက် မိသားစုသဘောတူညီမှုပါဝင်ပြီး အသိုင်းအဝိုင်းကတစ်ဆင့် ဆုံတွေ့ရတဲ့ပုံစံက ပိုအဆင်ပြေပါမယ်ခင်ဗျာ။",`

အိမ်ထောင်ပြုပြီးနောက်အခြေအနေ
`,"အိမ်ထောင်ပြုပြီးနောက် နှစ်ဦးသား တာဝန်မျှဝေပြီး ပြဿနာတွေကို အတူတကွဖြေရှင်းနိုင်ပါမယ်။ မိသားစုဘဝတည်ငြိမ်ပြီး ရေရှည်လက်တွဲနိုင်တဲ့ကံ အားကောင်းပါတယ်ခင်ဗျာ။","အိမ်ထောင်ပြုပြီးနောက် သဘောထားကွဲလွဲမှု၊ အကွာအဝေး၊ ယုံကြည်မှုအားနည်းခြင်း ဒါမှမဟုတ် ငွေကြေးနဲ့ မိသားစုတာဝန်ဖိအားတွေ ထပ်တလဲလဲကြုံနိုင်ပါတယ်ခင်ဗျာ။ ပြဿနာကို မရှောင်ဘဲ တိုက်ရိုက်ညှိနှိုင်းမှသာ အိမ်ထောင်ရေးတည်ငြိမ်ပါမယ်။","အိမ်ထောင်ရေးမှာ နားလည်မှုကောင်းတဲ့ကာလနဲ့ သဘောထားကွဲလွဲတဲ့ကာလ အလှည့်ကျဖြစ်နိုင်ပါတယ်ခင်ဗျာ။ ငွေကြေး၊ မိသားစုတာဝန်နဲ့ နှစ်ဦးသားမျှော်လင့်ချက်တွေကို ကြိုတင်ညှိနှိုင်းထားနိုင်ရင် အိမ်ထောင်ရေးကို တည်ငြိမ်အောင် ထိန်းသိမ်းနိုင်ပါမယ်။",`

ခွဲခွာမှုနဲ့ ပြန်လည်ပေါင်းစည်းမှု
`,"ပြင်းထန်တဲ့အငြင်းပွားမှု ဒါမှမဟုတ် ယာယီခွဲခွာမှုကြုံရနိုင်ပေမယ့် နောက်ပိုင်းမှာ ပြန်လည်ညှိနှိုင်းပေါင်းစည်းနိုင်တဲ့ကံလည်း ရှိပါတယ်ခင်ဗျာ။ အကျိုးပေးကာလရောက်လာချိန်မှာ နှစ်ဦးသား စကားပြောညှိနှိုင်းနိုင်ရင် ဆက်ဆံရေးပြန်ကောင်းလာပါမယ်။","ခွဲခွာပြီး ပြန်ပေါင်းရတာမျိုး ထပ်တလဲလဲဖြစ်မယ့်ကံ မထင်ရှားပါဘူးခင်ဗျာ။ အခက်အခဲရှိတဲ့ကာလတွေမှာလည်း ရေရှည်ခွဲခွာခြင်းထက် ယာယီသဘောထားကွဲလွဲမှုမျိုးသာ ပိုဖြစ်နိုင်ပါတယ်။",""],property:["You have very strong potential to own a home or land. Over time, more than one property may also become possible.","ဇာတာရှင်ဟာ ကိုယ်ပိုင်နေအိမ် ဒါမှမဟုတ် မြေယာပိုင်ဆိုင်နိုင်မယ့် အလားအလာ အလွန်ကောင်းပါတယ်။ အခြေအနေတိုးတက်လာတာနဲ့အမျှ ပိုင်ဆိုင်မှုတစ်ခုထက်ပိုပြီး ရရှိလာနိုင်ပါတယ်။","You have good potential to own a home or land and can establish a stable personal residence.","ဇာတာရှင်ဟာ ကိုယ်ပိုင်နေအိမ် ဒါမှမဟုတ် မြေယာပိုင်ဆိုင်နိုင်ခြေကောင်းပြီး မိမိအတွက် တည်ငြိမ်တဲ့နေထိုင်ရာတစ်ခုကို တည်ဆောက်နိုင်ပါလိမ့်မယ်။","Owning a home is possible, although it is more likely to develop gradually through savings, family assistance or financing.","ကိုယ်ပိုင်နေအိမ်ပိုင်ဆိုင်နိုင်ခြေ ရှိပါတယ်။ ပိုင်ဆိုင်မှုက ရုတ်တရက်ရလာတာမျိုးထက် ကိုယ်ပိုင်စုဆောင်းငွေ၊ မိသားစုအကူအညီ ဒါမှမဟုတ် ငွေကြေးအထောက်အပံ့တစ်ခုခုနဲ့ တဖြည်းဖြည်း အကောင်အထည်ပေါ်လာနိုင်ပါတယ်။","Home ownership remains possible, but it may take longer and require more than one attempt before becoming established.","ကိုယ်ပိုင်နေအိမ်ရရှိနိုင်ပေမယ့် အချိန်ပိုယူရနိုင်ပြီး တစ်ကြိမ်တည်းနဲ့ အဆင်ပြေတာမျိုးထက် အကြိမ်ကြိမ်ကြိုးစားပြီးမှ ပိုင်ဆိုင်မှုအဖြစ် တည်ငြိမ်လာနိုင်ပါတယ်။","Home ownership potential is limited and may remain dependent on family property, shared ownership or long-term savings.","ကိုယ်ပိုင်နေအိမ်ရရှိနိုင်မှုက အားနည်းတဲ့ဘက်မှာရှိပြီး မိသားစုပိုင်ဆိုင်မှု၊ ပူးတွဲပိုင်ဆိုင်မှု ဒါမှမဟုတ် ရေရှည်စုဆောင်းမှုကနေ အကောင်အထည်ပေါ်လာနိုင်ပါတယ်။",`Home ownership outlook

`,`နေအိမ်ပိုင်ဆိုင်မှုအဟော

`,`

`,`Likely route to ownership

`,`ပိုင်ဆိုင်မှုရရှိလာနိုင်မယ့်ပုံစံ

`],vehicle:["You have strong potential to own a personal vehicle and may later upgrade to a more comfortable or valuable vehicle.","ဇာတာရှင်ဟာ ကိုယ်ပိုင်ယာဉ်ကားပိုင်ဆိုင်နိုင်မယ့် အလားအလာကောင်းပါတယ်။ နောက်ပိုင်းမှာ ပိုမိုသက်တောင့်သက်သာရှိပြီး တန်ဖိုးပိုမြင့်တဲ့ယာဉ်ကားကို ပြောင်းလဲပိုင်ဆိုင်နိုင်ခြေလည်း ရှိပါတယ်။","You can own a personal vehicle. The first vehicle may be chosen mainly for practical use and affordability.","ဇာတာရှင်ဟာ ကိုယ်ပိုင်ယာဉ်ကား ရရှိပိုင်ဆိုင်နိုင်ပါတယ်။ ပထမဆုံးပိုင်ဆိုင်ရမယ့်ယာဉ်က လက်တွေ့အသုံးလိုအပ်ချက်နဲ့ မိမိတတ်နိုင်တဲ့တန်ဖိုးအပေါ် အဓိကမူတည်နိုင်ပါတယ်။","Vehicle ownership is possible, but it may come gradually through instalments, family assistance or a shared arrangement.","ယာဉ်ကားပိုင်ဆိုင်နိုင်ခြေ ရှိပေမယ့် အရစ်ကျစနစ်၊ မိသားစုအကူအညီ ဒါမှမဟုတ် ပူးတွဲအသုံးပြုမှုကနေ တဖြည်းဖြည်း အကောင်အထည်ပေါ်လာနိုင်ပါတယ်။","Personal vehicle ownership potential is limited, so access to a family, work or shared vehicle may appear before sole ownership.","ကိုယ်ပိုင်ယာဉ်ကားပိုင်ဆိုင်နိုင်မှုက အားနည်းတဲ့ဘက်မှာရှိပြီး ကိုယ်တိုင်သီးသန့်ပိုင်ဆိုင်မှုမတိုင်ခင် မိသားစု၊ အလုပ် ဒါမှမဟုတ် ပူးတွဲယာဉ်ကို အသုံးပြုရတဲ့ပုံစံ အရင်ပေါ်လာနိုင်ပါတယ်။",`Vehicle ownership outlook

`,`ယာဉ်ကားပိုင်ဆိုင်မှုအဟော

`,`

`,`Likely route to ownership

`,`ပိုင်ဆိုင်မှုရရှိလာနိုင်မယ့်ပုံစံ

`],foreign:[`Foreign travel outlook
Foreign travel is one of the native's prominent life possibilities. More than one meaningful journey or a long connection with another country can become part of life.`,`နိုင်ငံခြားခရီးမူလကံ
ဇာတာရှင်ဟာ ဘဝမှာ နိုင်ငံခြားခရီးသွားရမယ့်အခွင့်အလမ်း ထင်ထင်ရှားရှားရှိသူဖြစ်ပါတယ်ခင်ဗျာ။ တစ်ကြိမ်တည်းသွားပြီး ပြန်လာရတာမျိုးထက် နိုင်ငံခြားနဲ့ အချိန်ကြာကြာဆက်နွယ်ရခြင်း၊ အကြိမ်ကြိမ်ခရီးသွားရခြင်း ဒါမှမဟုတ် အဝေးနိုင်ငံတစ်ခုမှာ ဘဝရဲ့အရေးပါတဲ့ကာလတစ်ပိုင်းကို ဖြတ်သန်းရခြင်းမျိုး ဖြစ်လာနိုင်ပါတယ်။`,`Foreign travel outlook
The native has a clear possibility of travelling abroad. A practical opportunity through work, education, business or family can turn this potential into an actual journey.`,`နိုင်ငံခြားခရီးမူလကံ
ဇာတာရှင်မှာ နိုင်ငံခြားခရီးသွားနိုင်တဲ့မူလကံ ထင်ရှားပါတယ်ခင်ဗျာ။ အလုပ်အကိုင်၊ ပညာရေး၊ စီးပွားရေး ဒါမှမဟုတ် မိသားစုနဲ့ဆက်စပ်တဲ့ အခွင့်အရေးတစ်ခု ရလာတဲ့အခါ တကယ်နိုင်ငံခြားထွက်ခွာရနိုင်ပါတယ်။ ခရီးအတွက်လိုအပ်တဲ့အခြေအနေတွေ ပြည့်စုံလာတာနဲ့ မိမိနေရပ်နဲ့ဝေးတဲ့နေရာတစ်ခုဆီ သွားရောက်ရမယ့်အလားအလာ ကောင်းပါတယ်။`,`Foreign travel outlook
Foreign travel is possible, although it is more likely to develop through a specific opportunity than to happen automatically. The first opening may begin with an application, invitation, course or job connection.`,`နိုင်ငံခြားခရီးမူလကံ
ဇာတာရှင်မှာ နိုင်ငံခြားသွားနိုင်တဲ့အခွင့်အလမ်း ရှိပါတယ်ခင်ဗျာ။ ဒါပေမယ့် အလိုအလျောက်ဖြစ်လာတာထက် အလုပ်ခေါ်စာ၊ သင်တန်းအခွင့်အရေး၊ မိသားစုဖိတ်ခေါ်မှု ဒါမှမဟုတ် တိကျတဲ့ကိစ္စတစ်ခုကနေ စတင်ဖြစ်ပေါ်လာနိုင်ပါတယ်။ အစပိုင်းမှာ လျှောက်လွှာတင်ခြင်းနဲ့ အဝေးနိုင်ငံကလူတွေနဲ့ ဆက်သွယ်ရခြင်းမျိုး ဖြစ်လာပြီး နောက်ပိုင်းမှာ တကယ်ခရီးထွက်ရတဲ့အဆင့်ကို ရောက်ရှိနိုင်ပါတယ်။`,`Foreign travel outlook
A permanent move abroad is not a dominant life pattern. Short journeys, foreign contacts, online international work or occasional travel are more likely than long-term settlement.`,`နိုင်ငံခြားခရီးမူလကံ
ဇာတာရှင်ရဲ့ဘဝမှာ နိုင်ငံခြားကိုအပြီးတိုင်ပြောင်းရွှေ့နေထိုင်ရမယ့်ပုံစံက သိပ်မထင်ရှားပါဘူးခင်ဗျာ။ ဒါပေမယ့် နိုင်ငံခြားခရီးတိုသွားရခြင်း၊ အဝေးနိုင်ငံကလူတွေနဲ့ အလုပ်လုပ်ရခြင်း၊ အွန်လိုင်းကနေ နိုင်ငံတကာနဲ့ဆက်သွယ်ရခြင်း ဒါမှမဟုတ် လိုအပ်တဲ့ကိစ္စတစ်ခုအတွက် အခါအားလျော်စွာ ခရီးထွက်ရခြင်းမျိုးတော့ ဖြစ်လာနိုင်ပါတယ်။`,"work or employment","အလုပ်အကိုင်","business or partnership","စီးပွားရေး ဒါမှမဟုတ် ပူးပေါင်းလုပ်ငန်း","education","ပညာရေး","spouse or family","အိမ်ထောင်ဖက် ဒါမှမဟုတ် မိသားစု","travel or leisure","အပန်းဖြေခရီး","medical treatment","ဆေးကုသမှု","religious or spiritual purpose","ဘာသာရေး ဒါမှမဟုတ် ဝိညာဉ်ရေး","relocation or settlement","နေရာပြောင်းရွှေ့နေထိုင်ခြင်း"],topics:["Income, service, profession and fulfilment houses are well connected. The chart supports employment, responsibility and steady professional progress.","Career growth is available, but changes of role, delays or uneven recognition may occur. Progress comes through specialization, persistence and well-timed decisions.","The main career houses are weakly connected. Work is still possible, but the native may need to create opportunities, retrain or change direction before finding stability.","အလုပ်အကိုင်ရရှိပြီး တာဝန်ပိုယူရတဲ့နေရာအထိ တိုးတက်နိုင်မယ့် အခွင့်အလမ်းကောင်းရှိပါတယ်ခင်ဗျာ။ ကြိုးစားမှုကို ဆက်ထိန်းနိုင်ရင် ဝင်ငွေလည်း တဖြည်းဖြည်းတိုးနိုင်ပါတယ်။","အလုပ်အကိုင်တိုးတက်နိုင်ပေမယ့် ရာထူးတာဝန်ပြောင်းတာ၊ အသိအမှတ်ပြုခံရဖို့ကြန့်ကြာတာ ဒါမှမဟုတ် တိုးတက်မှုမညီတာမျိုး ရှိနိုင်ပါတယ်။ အထူးပြုကျွမ်းကျင်မှုနဲ့ အချိန်ကိုက်ဆုံးဖြတ်မှုက အရေးကြီးပါတယ်။","အလုပ်အကိုင်တည်ငြိမ်ဖို့ အချိန်ယူရနိုင်ပါတယ်ခင်ဗျာ။ ကျွမ်းကျင်မှုအသစ်သင်ခြင်း၊ အခွင့်အလမ်းအသစ်ရှာခြင်း ဒါမှမဟုတ် လုပ်ငန်းလမ်းကြောင်းပြောင်းခြင်းကနေ တိုးတက်နိုင်ပါတယ်။","The 5th and 11th houses give clear support for children and family happiness. The result still depends on health, circumstances and responsible planning.","သားသမီးရနိုင်ပြီး မိသားစုဘဝမှာ ဝမ်းမြောက်စရာတွေ ရှိလာနိုင်ပါတယ်ခင်ဗျာ။ လက်တွေ့အခြေအနေနဲ့ ကျန်းမာရေးကိုလည်း ဂရုစိုက်ပြီး စီစဉ်သင့်ပါတယ်။","Children are possible, but delay, worry or changing family circumstances may need patience and practical care.","သားသမီးရနိုင်တဲ့အခွင့်အလမ်းရှိပေမယ့် နှောင့်နှေးတာ၊ စိုးရိမ်ရတာ ဒါမှမဟုတ် မိသားစုအခြေအနေပြောင်းတာတွေကြောင့် စိတ်ရှည်ပြီး လက်တွေ့ကျကျ စီမံဖို့လိုပါတယ်။","The children promise is weak or obstructed. This alone cannot deny children; health and real-life circumstances should also be considered.","သားသမီးအကျိုးဆိုင်ရာ မူလကံအင်အားနည်းနေပါတယ်။ ဒီအချက်တစ်ခုတည်းနဲ့ သားသမီးမရဘူးလို့ မဆုံးဖြတ်ဘဲ ကျန်းမာရေးနဲ့ လက်တွေ့အခြေအနေကိုပါ စစ်ဆေးသင့်ပါတယ်။","The family, partnership and fulfilment houses support a stable relationship when both partners communicate and share responsibility.","နှစ်ဦးအပြန်အလှန် နားလည်ပြီး တာဝန်ခွဲဝေတတ်ရင် အိမ်ထောင်ရေးတည်ငြိမ်နိုင်ပါတယ်ခင်ဗျာ။","The relationship can continue, but misunderstandings, distance or outside pressure should be handled openly rather than ignored.","ဆက်ဆံရေးကို ဆက်ထိန်းထားနိုင်ပေမယ့် နားလည်မှုလွဲတာ၊ အကွာအဝေး ဒါမှမဟုတ် ပြင်ပဖိအားတွေကို လျစ်လျူမရှုပဲ ပွင့်ပွင့်လင်းလင်း ဖြေရှင်းသင့်ပါတယ်။","The relationship stability promise is weak or obstructed. This is not a fixed verdict, but communication and clear boundaries are especially important.","အိမ်ထောင်ရေးတည်ငြိမ်မှုဆိုင်ရာ မူလကံအင်အားနည်းနေပါတယ်။ ဆက်ဆံရေးပျက်မယ်လို့ တိတိကျကျမဆိုနိုင်ပေမယ့် ပွင့်ပွင့်လင်းလင်းပြောဆိုမှုနဲ့ နယ်နိမိတ်သတ်မှတ်မှုလိုအပ်ပါတယ်။","The 5th, 7th and 12th houses are strongly involved. Together with Venus condition and actual relationship circumstances, this calls for clear boundaries and honest communication; it is not proof of a specific person's conduct.","အိမ်ထောင်ရေးမှာ နားလည်မှုလွဲခြင်း ဒါမှမဟုတ် အပြင်ကလူတစ်ဦးကြောင့် စိတ်မချမ်းသာရခြင်းမျိုး ကြုံနိုင်ပါတယ်ခင်ဗျာ။ သံသယနဲ့ အလျင်စလိုစွပ်စွဲမယ့်အစား ပွင့်ပွင့်လင်းလင်းပြောဆိုပြီး နှစ်ဦးလက်ခံနိုင်တဲ့ စည်းကမ်းတွေ သတ်မှတ်ထားသင့်ပါတယ်။","Relationship pressure or temptation factors may appear, but the chart does not justify a definite accusation. Communication and boundaries are the practical remedy.","ဆက်ဆံရေးဖိအား ဒါမှမဟုတ် အာရုံလွဲစရာအခြေအနေတွေ ရှိနိုင်ပေမယ့် ဖောက်ပြန်တယ်လို့ တိတိကျကျစွပ်စွဲလို့ မရပါဘူး။ ပွင့်လင်းစွာပြောဆိုပြီး နယ်နိမိတ်သတ်မှတ်တာက အရေးကြီးပါတယ်။","The natal indicators do not strongly support a fidelity-risk period. Normal relationship judgment should still be based on real communication and conduct.","အိမ်ထောင်ရေးဖောက်ပြန်နိုင်ခြေကို အားကောင်းစွာညွှန်ပြတဲ့ မူလဇာတာအချက် မတွေ့ရပါဘူး။ လက်တွေ့ဆက်ဆံရေးမှာတော့ ဆက်သွယ်ပြောဆိုပုံနဲ့ အပြုအမူကိုပဲ အခြေခံဆုံးဖြတ်သင့်ပါတယ်။"],health:["-",", ","၊ ","-","Cusp \\(house): Sub Lord \\(lord); signifies houses \\(houses(profile, isEnglish: true)).","\\(house) တန့် ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင် \\(lord)၊ အကျိုးဆောင်ဘာဝ \\(houses(profile, isEnglish: false))။",`
`,"-","-",`KP cusp analysis
\\(lines)

Advanced KP health workflow
The 6th cusp establishes the principal health field. Its Sub Lord \\(subLord) and Star Lord \\(starLord) refine the natal indication. The cusp sign points to \\(cuspTheme), while the Star Lord's sign adds \\(starTheme). Houses 1, 6, 8, 11 and 12 describe bodily resistance, illness and treatment, chronicity, relief and supervised care respectively. A Dasha period does not create a condition absent from the natal chart.`,`KP ဘာဝသန္ဓိသုံးသပ်ချက်
\\(lines)

အဆင့်မြင့် KP ကျန်းမာရေးစစ်ဆေးပုံ
ရောဂါဖြစ်နိုင်ရာ အဓိကကိုယ်အင်္ဂါအုပ်စုကို ၆ တန့်ဘာဝသန္ဓိက အရင်ဆုံး သတ်မှတ်ပေးပါတယ်။ ဘုတ္တိနက္ခတ်သခင်ဂြိုဟ် \\(subLord) နဲ့ နက္ခတ်သခင် \\(starLord) ကို ဆက်စစ်ထားပါတယ်။ ၆ တန့်ဘာဝသန္ဓိကျရာရာသီက \\(cuspTheme) ကို ညွှန်ပြပြီး နက္ခတ်သခင်ရပ်တည်ရာရာသီက \\(starTheme) ကို ထပ်မံအတည်ပြုပါတယ်။ ၁ တန့်က ကိုယ်ခံအား၊ ၆ တန့်က ရောဂါနဲ့ကုသမှု၊ ၈ တန့်က နာတာရှည်မှု၊ ၁၂ တန့်က အနားယူကုသရမှု၊ ၁၁ တန့်က သက်သာပျောက်ကင်းမှုကို ပြပါတယ်။ မူလဇာတာက မညွှန်ပြတဲ့ ရောဂါကို ဒသာကာလတစ်ခုတည်းနဲ့ မဟောပါဘူး။`,"You have a comparatively sound reserve of vitality and tend to recover well when you respond early to changes in your body. ","ဇာတာရှင်ဟာ အခြေခံကိုယ်ခံအားနဲ့ ပြန်လည်နာလန်ထူနိုင်စွမ်း ကောင်းမွန်တဲ့ဘက်မှာ ရှိပါတယ်ခင်ဗျာ။ ခန္ဓာကိုယ်အပြောင်းအလဲကို စောစောသတိပြုပြီး အချိန်မီကုသမှုခံယူနိုင်ရင် ပြန်လည်သက်သာလွယ်သူဖြစ်ပါတယ်။ ","Your vitality can fluctuate, especially during stress, lack of sleep or prolonged overwork. Minor symptoms should not be ignored or allowed to continue without assessment. ","ဇာတာရှင်ရဲ့ ကိုယ်ခံအားဟာ စိတ်ဖိစီးမှုများချိန်၊ အိပ်ရေးပျက်ချိန်နဲ့ အလုပ်ပင်ပန်းမှုကြာရှည်ချိန်တွေမှာ အားနည်းလွယ်ပါတယ်။ ဒါကြောင့် သာမန်လက္ခဏာလေးဖြစ်တယ်ဆိုပြီး လျစ်လျူရှုထားရင် ဝေဒနာကြာရှည်လာနိုင်တာကြောင့် စောစောစီးစီး စစ်ဆေးသင့်ပါတယ်ခင်ဗျာ။ ","Your health pattern is balanced but sensitive to lifestyle. Regular sleep, suitable food, movement and emotional steadiness make a noticeable difference to your wellbeing. ","ဇာတာရှင်ရဲ့ ကျန်းမာရေးဟာ အကောင်းအဆိုးမျှတနေပေမယ့် နေထိုင်စားသောက်မှုပုံစံကို အလွန်ပဲတုံ့ပြန်လွယ်ပါတယ်။ ဒါကြောင့် အိပ်ချိန်မှန်တာ၊ အစားအသောက်မျှတတာ၊ ကိုယ်လက်လှုပ်ရှားတာတွေနဲ့ စိတ်တည်ငြိမ်အောင် နေထိုင်တာမျိုးက ကျန်းမာရေးအပေါ် သိသိသာသာ အကျိုးပြုပါလိမ့်မယ်ခင်ဗျာ။ ",""," Symptoms may become clear enough to require examination or a structured course of treatment."," လက္ခဏာပေါ်လာချိန်မှာ စမ်းသပ်စစ်ဆေးခြင်းနဲ့ စနစ်တကျကုသမှုခံယူခြင်း လိုအပ်လာနိုင်ပါတယ်။"," An untreated weakness may recur, persist or take longer than expected to settle."," ပေါ့ပေါ့ဆဆထားမိတဲ့ အားနည်းချက်တစ်ခုဟာ ပြန်ဖြစ်တတ်ခြင်း၊ ကြာရှည်ခြင်း ဒါမှမဟုတ် သက်သာဖို့ အချိန်ယူရခြင်းမျိုး ဖြစ်နိုင်ပါတယ်။"," During stronger episodes, proper rest, diagnostic tests or supervised medical care may be necessary."," ဝေဒနာပြင်းထန်လာချိန်မှာ အနားယူကုသခြင်း၊ ဓာတ်ခွဲစမ်းသပ်စစ်ဆေးခြင်း သို့မဟုတ် ဆရာဝန်ကြီးကြပ်မှုနဲ့ ကုသခြင်း လိုအပ်လာနိုင်ပါတယ်။"," Timely treatment and consistent follow-up are likely to improve control and recovery."," ဒါပေမဲ့ အချိန်မီကုသပြီး ဆရာဝန်ညွှန်ကြားချက်ကို ဆက်တိုက်လိုက်နာနိုင်ရင် ရောဂါကို ထိန်းချုပ်ပြီး ပြန်လည်သက်သာလာနိုင်တဲ့ အားကောင်းပါတယ်။",`Overall health condition

\\(vitality)Your constitution deserves particular preventive attention around \\(primary). A secondary sensitivity may involve \\(secondary), together with \\(planet).

Conditions to watch

\\(condition)\\(details)

Practical care

\\(care) Seek qualified medical advice for persistent, severe or unusual symptoms. This reading is preventive guidance and not a medical diagnosis.`,`ကျန်းမာရေးအခြေအနေ

\\(vitality)တစ်ဘဝလုံးအနေနဲ့ အဓိကကြိုတင်ဂရုစိုက်သင့်တာက \\(primary) ပိုင်းဖြစ်ပါတယ်။ ဒုတိယအနေနဲ့ \\(secondary) ပိုင်းနဲ့ \\(planet) ပိုင်းတွေမှာ အားနည်းချက် ပေါ်လာနိုင်ပါတယ်ခင်ဗျာ။

ဖြစ်နိုင်တဲ့ ရောဂါဝေဒနာများ

\\(condition)\\(details)

ကျန်းမာရေးအတွက် လက်တွေ့လမ်းညွှန်ချက်

\\(care) နာကျင်မှု၊ ဖောရောင်မှု၊ အဖျား၊ သွေးထွက်ခြင်း၊ အသက်ရှူခက်ခြင်း ဒါမှမဟုတ် မပျောက်ဘဲကြာရှည်နေတဲ့ လက္ခဏာရှိလာရင် ကိုယ်တိုင်ဆေးသောက်ပြီး ကုနေတာမျိုးထက် ကျွမ်းကျင်ဆရာဝန်နဲ့ စစ်ဆေးကုသမှုခံယူတာက ပိုပြီးစိတ်ချရပါလိမ့်မယ်ခင်ဗျာ။`,"A reliable current health period is not available yet.","လက်ရှိကျန်းမာရေးအခြေအနေကို အချိန်ကာလနဲ့တကွ မတွက်နိုင်သေးပါခင်ဗျာ။",`Current health period

The area needing first attention is \\(primary).`,`လက်ရှိကျန်းမာရေးကာလ

ပထမဦးစားပေးဂရုစိုက်သင့်တဲ့အပိုင်းက \\(primary) ပိုင်းဖြစ်ပါတယ်။`," Symptoms or treatment needs may become clearer."," မသက်မသာလက္ခဏာ ဒါမှမဟုတ် ကုသမှုလိုအပ်ချက် ပိုသိသာလာနိုင်ပါတယ်။"," Existing weakness may linger or recur."," ရှိပြီးသားအားနည်းချက် ကြာရှည်တာ ဒါမှမဟုတ် ပြန်ဖြစ်တာမျိုး ရှိနိုင်ပါတယ်။"," Rest or supervised care may be helpful."," လုံလောက်တဲ့အနားယူမှုနဲ့ ကြီးကြပ်ကုသမှု လိုနိုင်ပါတယ်။"," Timely care supports gradual relief."," အချိန်မီကုသမှုက တဖြည်းဖြည်းသက်သာမှုကို အားပေးပါတယ်။"," No unusually heavy health pressure stands out now."," လက်ရှိမှာ ထူးခြားစွာပြင်းထန်တဲ့ ကျန်းမာရေးဖိအား မထင်ရှားပါဘူး။",`

`,"","en_US_POSIX","my_MM","dd.MM.yyyy","\\(formatter.string(from: item.0)) – \\(formatter.string(from: item.1))","","Coming health outlook","လာမယ့်ကျန်းမာရေးအခြေအနေ","Periods for extra care","ပိုဂရုစိုက်သင့်တဲ့ကာလများ",`
`,`
`,`
`,"Please take extra care of your health during these dates. Rest well and seek a medical check if symptoms appear or continue.","ဇာတာရှင်အနေနဲ့ အထက်ပါကာလတွေမှာ ကျန်းမာရေးကို ပုံမှန်ထက်ပိုဂရုစိုက်ပေးပါခင်ဗျာ။ အနားယူချိန်လုံလောက်အောင်ထားပြီး မသက်မသာလက္ခဏာ ပေါ်လာတာ ဒါမှမဟုတ် မပျောက်ဘဲကြာနေတာရှိရင် ဆေးစစ်ဖို့ မရွှေ့ဆိုင်းပါနဲ့။","Recovery-supportive periods","ပြန်လည်နာလန်ထူနိုင်တဲ့ကာလများ",`
`,`
`,`
`,"If you have been unwell or feeling weak, these dates may support rest, treatment and gradual recovery. Continue the care recommended by your doctor.","အကယ်၍ ဇာတာရှင်ဟာ ကျန်းမာရေးမကောင်းတာ၊ ချူချာအားနည်းတာမျိုး ကြုံခဲ့ရရင် အထက်ပါကာလတွေမှာ အနားယူကုသမှုကို ပိုမိုကောင်းမွန်စွာ တုံ့ပြန်ပြီး တဖြည်းဖြည်း ပြန်လည်နာလန်ထူလာနိုင်တဲ့ အလားအလာရှိပါတယ်ခင်ဗျာ။ ဆရာဝန်ညွှန်ကြားထားတဲ့ ကုသမှုကိုလည်း ဆက်လက်လိုက်နာပါ။",`

`,"ခေါင်းကိုက်ခြင်း၊ မူးဝေခြင်း၊ အဖျားတက်ခြင်း၊ မျက်စိပင်ပန်းခြင်းနဲ့ အပူလွန်ရောင်ရမ်းမှုတွေ ဖြစ်လွယ်ပါတယ်။","လည်ချောင်းနာခြင်း၊ အာသီးရောင်ခြင်း၊ သိုင်းရွိုက်နဲ့ လည်ပင်းတင်းခြင်း၊ သွားနဲ့ခံတွင်းဝေဒနာတွေကို သတိထားရပါမယ်။","ချောင်းဆိုးခြင်း၊ အသက်ရှူလမ်းကြောင်းမကောင်းခြင်း၊ ပခုံးနဲ့လက်မောင်းကိုက်ခဲခြင်း၊ အာရုံကြောအားနည်းခြင်း ဖြစ်လွယ်ပါတယ်။","အစာမကြေခြင်း၊ လေထိုးလေအောင့်ခြင်း၊ အစာအိမ်ရောင်ခြင်း၊ ရင်ဘတ်နဲ့ ကိုယ်တွင်းရေဓာတ်မညီမျှခြင်း ဖြစ်နိုင်ပါတယ်။","နှလုံးတုန်ခြင်း၊ သွေးလည်ပတ်မှုမညီခြင်း၊ သွေးပေါင်အတက်အကျ၊ ကျောရိုးနဲ့ ရင်ဘတ်ပိုင်းမအီမသာဖြစ်ခြင်းကို ဂရုစိုက်ရပါမယ်။","အူလမ်းကြောင်းမကောင်းခြင်း၊ ဝမ်းချုပ်/ဝမ်းလျှောလွယ်ခြင်း၊ အစာမကြေခြင်း၊ အာရုံကြောနဲ့ သွေးချိုဇီဝဖြစ်စဉ် မညီမျှခြင်းတွေ ဖြစ်နိုင်ပါတယ်။","ကျောက်ကပ်နဲ့ ဆီးလမ်းကြောင်းမအီမသာဖြစ်ခြင်း၊ ဆီးပိုးဝင်ခြင်း၊ ခါးနာခြင်း၊ ကိုယ်တွင်းအရည်နဲ့ ဟော်မုန်းမညီမျှခြင်းကို အထူးသတိထားရပါမယ်။","ဆီးအိမ်၊ မျိုးပွားအင်္ဂါနဲ့ အူမကြီးပိုင်းမှာ ရောင်ရမ်းခြင်း၊ ပိုးဝင်ခြင်း၊ ကျောက်တည်ခြင်း သို့မဟုတ် လိပ်ခေါင်းဆိုင်ရာဝေဒနာတွေ ဖြစ်နိုင်ပါတယ်။","အသည်းအဆီဖုံးခြင်း၊ သွေးတွင်းအဆီနဲ့ သကြားမညီခြင်း၊ တင်ပါးနဲ့ ပေါင်ပိုင်းကိုက်ခဲခြင်းကို ကြိုတင်ဂရုစိုက်သင့်ပါတယ်။","အရိုးအဆစ်အားနည်းခြင်း၊ ဒူးနာခြင်း၊ သွားနဲ့အရေပြားဝေဒနာ၊ အအေးမိပြီး ကြာရှည်တတ်တဲ့ နာတာရှည်ဝေဒနာတွေကို သတိထားရပါမယ်။","သွေးလည်ပတ်မှုအားနည်းခြင်း၊ ခြေသလုံးနဲ့ ခြေချင်းဝတ်ဖောခြင်း၊ အာရုံကြောပင်ပန်းခြင်းနဲ့ အိပ်စက်မှုမမှန်ခြင်း ဖြစ်နိုင်ပါတယ်။","ကိုယ်တွင်းအရည်စုခြင်း၊ ဖောရောင်ခြင်း၊ ကိုယ်ခံအားနည်းခြင်း၊ ခြေဖဝါးနာခြင်းနဲ့ ဆေးဝါး/အစားအသောက်ဓာတ်မတည့်မှုကို သတိထားရပါမယ်။","Headache, dizziness, fever, eye strain and acute inflammatory complaints may occur more readily.","Throat, tonsil, thyroid, neck, dental and oral complaints deserve attention.","Respiratory sensitivity, cough, shoulder or arm pain and nervous fatigue may recur.","Indigestion, gastric irritation, bloating, chest sensitivity and fluid imbalance may occur.","Palpitation, circulation or blood-pressure fluctuation, spinal strain and chest discomfort deserve care.","Bowel irregularity, digestive sensitivity, nervous strain and sugar or metabolic imbalance may occur.","Kidney or urinary discomfort, infection, lower-back pain, fluid and hormonal imbalance deserve particular attention.","Bladder, reproductive-organ and colon inflammation, infection, stones or haemorrhoidal complaints may occur.","Liver fat, blood lipid or sugar imbalance, hip and thigh complaints deserve preventive care.","Bone, joint, knee, dental and skin complaints may become persistent or chronic.","Circulatory weakness, calf or ankle swelling, nervous fatigue and disturbed sleep may occur.","Fluid retention, swelling, reduced immunity, foot complaints and medicine or food sensitivity may occur."," These complaints may progress slowly or become persistent if neglected."," ဒီဝေဒနာတွေကို လျစ်လျူရှုထားရင် ဖြည်းဖြည်းချင်း နာတာရှည်လာတတ်ပါတယ်။"," Inflammation, acute pain or a sudden flare-up can be more noticeable."," ရောင်ရမ်းခြင်း၊ ပြင်းပြင်းထန်ထန်နာကျင်ခြင်း ဒါမှမဟုတ် ရုတ်တရက်ပိုဆိုးလာခြင်းမျိုး တွဲဖြစ်တတ်ပါတယ်။"," Weight, liver function, fat and blood-sugar balance should also be monitored."," ကိုယ်အလေးချိန်၊ အသည်းလုပ်ဆောင်ချက်၊ အဆီဓာတ်နဲ့ သွေးချိုညီမျှမှုကိုလည်း ပုံမှန်စောင့်ကြည့်သင့်ပါတယ်။"," Hormonal, urinary and reproductive balance should also be monitored."," ဟော်မုန်း၊ ဆီးလမ်းကြောင်းနဲ့ မျိုးပွားစနစ်ညီမျှမှုကိုလည်း ပုံမှန်ဂရုစိုက်သင့်ပါတယ်။","Keep meals regular, moderate sugar and excess fat, and consider periodic digestive, liver, lipid and glucose checks when clinically appropriate.","Maintain hydration without excess, avoid delaying urination, use medicines responsibly and seek assessment for urinary, swelling or reproductive symptoms.","Use steady low-impact exercise, protect the knees and ankles, avoid prolonged immobility and attend to persistent joint or circulation complaints.","Maintain regular sleep, balanced food, suitable exercise, hydration and routine preventive checks appropriate to age and medical history.","အစားအသောက်အချိန်မှန်ထားပါ။ သကြားနဲ့ အဆီများလွန်းတဲ့အစားအစာကို လျှော့ပါ။ လိုအပ်သလို အစာခြေစနစ်၊ အသည်း၊ သွေးတွင်းအဆီနဲ့ သွေးချိုစစ်ဆေးမှုကို ပုံမှန်ပြုလုပ်ပါ။","ရေကို မျှတစွာသောက်ပါ။ ဆီးအောင့်မထားပါနဲ့။ ဆေးဝါးတွေကို မိမိသဘောနဲ့ ရေရှည်မသောက်ဘဲ ဆီးလမ်းကြောင်း၊ ဖောရောင်မှုနဲ့ မျိုးပွားစနစ်ဆိုင်ရာ လက္ခဏာရှိရင် စောစောစစ်ဆေးပါ။","ကိုယ်လက်လှုပ်ရှားမှုကို ပုံမှန်လုပ်ပေးပါ။ ဒူးနဲ့ ခြေချင်းဝတ်ကို ထိခိုက်မှုမရှိအောင်ကာကွယ်ပြီး အချိန်ကြာကြာ မလှုပ်မရှားမနေပါနဲ့။ အဆစ်နာတာနဲ့ သွေးလည်ပတ်မှုမကောင်းတာ ကြာရှည်ရင် စစ်ဆေးပါ။","အိပ်ချိန်မှန်ခြင်း၊ အစားအသောက်မျှတခြင်း၊ သင့်တော်တဲ့ ကိုယ်လက်လှုပ်ရှားမှု၊ ရေလုံလောက်စွာသောက်ခြင်းနဲ့ အသက်အရွယ်အလိုက် ပုံမှန်ကျန်းမာရေးစစ်ဆေးခြင်းကို လိုက်နာပါ။","head and acute inflammation","throat and neck","lungs, arms and nerves","chest, stomach and fluids","heart, spine and circulation","digestion and metabolism","kidneys and urinary tract","bladder and reproductive organs","liver, hips and thighs","bones, joints and knees","calves, ankles and circulation","feet, immunity and fluid balance","ဦးခေါင်းနဲ့ ရုတ်တရက်ရောင်ရမ်းမှု","လည်ချောင်းနဲ့ လည်ပင်း","အဆုတ်၊ လက်မောင်းနဲ့ အာရုံကြော","ရင်ဘတ်၊ အစာအိမ်နဲ့ ကိုယ်တွင်းအရည်","နှလုံး၊ ကျောရိုးနဲ့ သွေးလည်ပတ်မှု","အစာခြေစနစ်နဲ့ ဇီဝဖြစ်စဉ်","ကျောက်ကပ်နဲ့ ဆီးလမ်းကြောင်း","ဆီးအိမ်နဲ့ မျိုးပွားအင်္ဂါ","အသည်း၊ တင်ပါးနဲ့ ပေါင်","အရိုး၊ အဆစ်နဲ့ ဒူး","ခြေသလုံး၊ ခြေချင်းဝတ်နဲ့ သွေးလည်ပတ်မှု","ခြေဖဝါး၊ ကိုယ်ခံအားနဲ့ ကိုယ်တွင်းအရည်","vitality and circulation","sleep and emotions","muscles and inflammation","nerves and digestion","metabolism","urinary and hormonal balance","bones and joints","unusual sensitivities","hidden symptoms","ကိုယ်အားနဲ့ သွေးလည်ပတ်မှု","အိပ်စက်မှုနဲ့ စိတ်ခံစားမှု","ကြွက်သားနဲ့ ရောင်ရမ်းမှု","အာရုံကြောနဲ့ အစာခြေစနစ်","ဇီဝဖြစ်စဉ်","ဆီးလမ်းကြောင်းနဲ့ ဟော်မုန်းညီမျှမှု","အရိုးနဲ့ အဆစ်","ထူးခြားတဲ့ဓာတ်မတည့်မှု","မထင်ရှားတဲ့လက္ခဏာ"],education:["computerEngineering","it","engineering","medicine","law","accounting","communication","mathematics","teaching","finance","architecture","creative","research","applied","computerEngineering","computer engineering, electronics or embedded systems","Computer Engineering၊ Electronics ဒါမှမဟုတ် Embedded Systems","it","IT, software, data, AI or communication technology","IT၊ Software၊ Data၊ AI ဒါမှမဟုတ် Communication Technology","engineering","mechanical, civil or applied engineering","Mechanical၊ Civil ဒါမှမဟုတ် Applied Engineering","medicine","medicine, health science, pharmacy or clinical research","ဆေးပညာ၊ ကျန်းမာရေးသိပ္ပံ၊ ဆေးဝါး ဒါမှမဟုတ် Clinical Research","law","law, public policy or administration","ဥပဒေ၊ Public Policy ဒါမှမဟုတ် အုပ်ချုပ်ရေး","accounting","accounting, commerce or business analytics","Accounting၊ Commerce ဒါမှမဟုတ် Business Analytics","communication","languages, writing, communication or media","ဘာသာစကား၊ စာရေးခြင်း၊ Communication ဒါမှမဟုတ် Media","mathematics","mathematics, statistics or data","သင်္ချာ၊ စာရင်းအင်း ဒါမှမဟုတ် Data","teaching","teaching, education or higher study","သင်ကြားရေး၊ ပညာရေး ဒါမှမဟုတ် အဆင့်မြင့်ပညာ","finance","finance, banking or economics","Finance၊ Banking ဒါမှမဟုတ် Economics","architecture","architecture or structural design","Architecture ဒါမှမဟုတ် Structural Design","creative","graphic design, media or digital content","Graphic Design၊ Media ဒါမှမဟုတ် Digital Content","research","research, psychology or deep analytical study","သုတေသန၊ စိတ်ပညာ ဒါမှမဟုတ် နက်နဲတဲ့ခွဲခြမ်းစိတ်ဖြာပညာ","applied","an applied or specialized discipline matching demonstrated aptitude","လက်တွေ့ထူးချွန်မှုနဲ့ကိုက်ညီတဲ့ အသုံးချပညာ ဒါမှမဟုတ် အထူးပြုဘာသာ","applied","-","The strongest attainable pattern reaches research, PhD or a deep postgraduate specialization when the matching Dasha and a real opportunity are present.","သက်ဆိုင်ရာဒသာကာလနဲ့ လက်တွေ့အခွင့်အလမ်းရလာရင် သုတေသန၊ PhD ဒါမှမဟုတ် နက်နဲတဲ့ဘွဲ့လွန်အထူးပြုပညာအထိ တက်လှမ်းနိုင်တဲ့အလားအလာရှိပါတယ်။","The chart most strongly supports postgraduate study, an advanced professional degree or a specialized diploma after university.","တက္ကသိုလ်ဘွဲ့ပြီးနောက် Master၊ ဘွဲ့လွန်သင်တန်း ဒါမှမဟုတ် အထူးပြု Diploma တစ်ခုအထိ ဆက်လက်တက်နိုင်မှုကို အားအကောင်းဆုံးပြထားပါတယ်။","University education and completion of a degree or equivalent professional qualification are most clearly supported.","တက္ကသိုလ်အဆင့်ပညာရေးနဲ့ ဘွဲ့ ဒါမှမဟုတ် အလားတူ Professional qualification တစ်ခု ပြီးမြောက်နိုင်မှုကို အထင်ရှားဆုံးပြထားပါတယ်။","Completion of basic formal education is clearest; further progress depends on specialization, timing and sustained effort.","ပုံမှန်အခြေခံပညာရေးပြီးမြောက်နိုင်မှုက အထင်ရှားဆုံးဖြစ်ပြီး ပိုမိုဆက်တက်နိုင်မှုက ဘာသာရပ်ရွေးချယ်မှု၊ အချိန်ကာလနဲ့ ဆက်တိုက်ကြိုးစားမှုအပေါ် မူတည်ပါတယ်။","Applied education, skills, short courses and staged professional certificates are the more realistic route.","လက်တွေ့အသုံးချပညာ၊ Skill training၊ ကာလတိုသင်တန်းနဲ့ အဆင့်လိုက်ယူနိုင်တဲ့ Professional certificate တွေက ပိုလက်တွေ့ကျတဲ့လမ်းကြောင်းဖြစ်ပါတယ်။","The native has a strong capacity to continue education and complete a meaningful qualification.","ဇာတာရှင်ဟာ ပညာရေးကို ကောင်းကောင်းဆက်လက်သင်ယူနိုင်ပြီး အဓိပ္ပာယ်ရှိတဲ့ ပညာအရည်အချင်းတစ်ခုကို ပြီးမြောက်အောင် ရယူနိုင်မယ့်သူဖြစ်ပါတယ်ခင်ဗျာ။","The native can continue education and obtain a useful qualification, although a change of school, subject or study pattern may occur first.","ပညာရေးကို ဆက်လက်သင်ယူပြီး အသုံးဝင်တဲ့ အရည်အချင်းတစ်ခု ရယူနိုင်ပါတယ်ခင်ဗျာ။ မိမိနဲ့ကိုက်ညီတဲ့လမ်းကြောင်းမတွေ့မီ ကျောင်း၊ ဘာသာရပ် ဒါမှမဟုတ် သင်ယူပုံ ပြောင်းလဲရနိုင်ပါတယ်။","Formal education may not follow a long conventional route; practical training and skills learned in stages may be more productive.","ပုံမှန်ဘွဲ့အဆင့်ဆင့်ကို အရှည်ကြီးဆက်သွားမယ့်ပုံစံထက် လက်တွေ့အသုံးချပညာနဲ့ အဆင့်လိုက်သင်ယူရတဲ့ ကျွမ်းကျင်မှုတွေဘက်မှာ ပိုအကျိုးဖြစ်ထွန်းနိုင်ပါတယ်ခင်ဗျာ။","A pause or change of school or subject is possible. A more suitable route can allow study to resume.","ပညာသင်ကာလမှာ ခေတ္တရပ်နားရတာ၊ ကျောင်း ဒါမှမဟုတ် ဘာသာရပ်ပြောင်းရတာမျိုး ဖြစ်နိုင်ပါတယ်ခင်ဗျာ။ ပိုကိုက်ညီတဲ့လမ်းကြောင်းကနေ ပြန်လည်ဆက်သင်နိုင်ပါတယ်။","The education path can continue steadily, with important stages likely to be completed despite occasional delay.","ပညာရေးလမ်းကြောင်းက ယေဘုယျအားဖြင့် တည်တည်ငြိမ်ငြိမ် ဆက်သွားနိုင်ပါတယ်ခင်ဗျာ။ နှေးကွေးမှုရှိရင်တောင် အရေးကြီးတဲ့အဆင့်ကို ပြီးမြောက်အောင် ဆက်လုပ်နိုင်ပါလိမ့်မယ်။","Examination and entrance selection have a better chance during a supportive period.","စာမေးပွဲနဲ့ ဝင်ခွင့်ရွေးချယ်မှုမှာ ရလဒ်ကောင်းရနိုင်တဲ့ အခွင့်အလမ်းရှိပါတယ်ခင်ဗျာ။ စနစ်တကျပြင်ဆင်ပါ။","Examination results depend more on steady preparation and a suitable period.","စာမေးပွဲရလဒ်က ကြိုတင်ပြင်ဆင်မှုနဲ့ အချိန်ကိုက်ကြိုးစားနိုင်မှုအပေါ် ပိုမူတည်ပါတယ်ခင်ဗျာ။"," Scholarship or merit-based support is also possible."," ပညာသင်ဆု ဒါမှမဟုတ် အရည်အချင်းအလိုက် ပညာရေးအထောက်အပံ့ ရရှိနိုင်တဲ့အလားအလာလည်း ရှိပါတယ်။"," International or overseas study is also indicated when admission, finance and documents align."," ဝင်ခွင့်၊ ငွေကြေးနဲ့ စာရွက်စာတမ်းကိုက်ညီချိန်မှာ နိုင်ငံခြား ဒါမှမဟုတ် နိုင်ငံတကာဆက်နွယ်ပညာရေးကို ဆက်သွားနိုင်ပါတယ်။"," The qualification is likely to connect directly with the later career."," ရရှိလာမယ့်ပညာအရည်အချင်းက နောင်အလုပ်အကိုင်မှာ တိုက်ရိုက်အသုံးဝင်နိုင်ပါတယ်။",`Education outlook
\\(opening)

Attainable level
\\(levelText(value.level, isEnglish: true))

Continuity of education
\\(continuity)

Subject and career direction
The most suitable direction is \\(subjectName(value.subject, isEnglish: true)).

Examinations, scholarship and overseas study
\\(final)`,`ပညာရေးအခြေအနေ
\\(opening)

ရနိုင်မယ့်ပညာရေးအဆင့်
\\(levelText(value.level, isEnglish: false))

ပညာရေးဆက်လက်သွားမယ့်ပုံစံ
\\(continuity)

သင့်တော်တဲ့ဘာသာရပ်နဲ့ အသက်မွေးဝမ်းကျောင်း
ဇာတာရှင်နဲ့ အလိုက်ဖက်ဆုံး ပညာရပ်လမ်းကြောင်းက \\(subjectName(value.subject, isEnglish: false)) ဘက်ဖြစ်ပါတယ်ခင်ဗျာ။

စာမေးပွဲ၊ ပညာသင်ဆုနဲ့ နိုင်ငံခြားပညာရေး
\\(final)`,"-",", ","၊ ","-","၊ ","The fourth-cusp Sub Lord is \\(lord). It signifies houses \\(houses). Fourth-cusp education support: \\(value.support); obstruction: \\(value.obstruction). The 2nd, 5th, 9th and 11th cusps confirm the attainable level. Leading education planets: \\(ranked). Exam 4-6-11: \\(value.exam ? "," : ","); scholarship 6-9-11: \\(value.scholarship ? "," : ","); foreign education: \\(value.foreign ? "," : ",").","၄ တန့်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်မှာ \\(lord) ဖြစ်ပါတယ်။ အကျိုးဆောင်ဘာဝများမှာ \\(houses) ဖြစ်ပါတယ်။ ပညာရေးအားပေးအမှတ် \\(value.support)၊ နှောင့်ယှက်အမှတ် \\(value.obstruction) ဖြစ်ပြီး ၂၊ ၅၊ ၉၊ ၁၁ တန့်ဘာဝသန္ဓိတွေနဲ့ အတည်ပြုထားပါတယ်။ ပညာရေးအတွက် အဓိကဂြိုဟ်တွေမှာ \\(ranked) ဖြစ်ပါတယ်။ ၄၊ ၆၊ ၁၁ စာမေးပွဲ Formula \\(value.exam ? "," : ",")၊ ၆၊ ၉၊ ၁၁ ပညာသင်ဆု Formula \\(value.scholarship ? "," : ",")၊ နိုင်ငံခြားပညာရေး Formula \\(value.foreign ? "," : ",")ပါတယ်။","Education periods are calculated from the complete natal timing sequence and age-appropriate event patterns.","ပညာရေးဆိုင်ရာအချိန်ကာလများကို မူလဇာတာ၏ အချိန်စဉ်တစ်ခုလုံးနှင့် အသက်အရွယ်အလိုက် ဖြစ်နိုင်သည့် ပညာရေးဖြစ်ရပ်များကို ပေါင်းစပ်တွက်ချက်ထားပါသည်။","Education-related Periods","ပညာရေးဆိုင်ရာ အချိန်ကာလများ",`
A strong date for long formal education is not clear. Practical study, short courses or skills training can still begin when an opportunity is available.`,`
ပုံမှန်ပညာရေးကို အရှည်ကြီးဆက်သွားဖို့ အထူးအားကောင်းတဲ့ကာလ မထင်ရှားသေးပါဘူးခင်ဗျာ။ လက်တွေ့အသုံးချပညာနဲ့ ကျွမ်းကျင်မှုသင်တန်းတွေကို အခွင့်အရေးရလာချိန်မှာ စတင်နိုင်ပါတယ်။`,`
The Dasha timeline could not be calculated.`,`
ဒသာအချိန်စဉ် တွက်ချက်၍မရပါ။`,`
No single period is strong enough to name. Educational progress depends more on opportunities actively chosen at the time.`,`
တိတိကျကျသတ်မှတ်ပေးနိုင်လောက်အောင် ထင်ရှားတဲ့ကာလ မတွေ့ရသေးပါဘူးခင်ဗျာ။ ပညာရေးတိုးတက်မှုဟာ အဲဒီအချိန်မှာ ကိုယ်တိုင်ရွေးချယ်ဖန်တီးတဲ့ အခွင့်အရေးပေါ် ပိုမူတည်ပါတယ်။`,"The clearest education periods across the native's life are:","ဇာတာရှင်ရဲ့ဘဝမှာ ပညာရေးနဲ့ပတ်သက်ပြီး အထင်ရှားဆုံးဖြစ်လာနိုင်တဲ့ကာလတွေကို ဖော်ပြပေးထားပါတယ်ခင်ဗျာ။",`
`,`

`,`

`,"en_US_POSIX","my_MM","dd.MM.yyyy","school-age study","အခြေခံကျောင်းပညာရေးအဆင့်","higher or professional education","အဆင့်မြင့် ဒါမှမဟုတ် အသက်မွေးဝမ်းကျောင်းပညာအဆင့်","advanced or continuing education","အထူးပြု ဒါမှမဟုတ် ဆက်လက်လေ့လာမှုအဆင့်","returning study or lifelong learning","ပညာပြန်လည်သင်ယူမှုအဆင့်","\\(start) to \\(end). Around age \\(window.age): \\(stage)\\(historical ? "," : ","). \\(event)","\\(start) မှ \\(end) အတွင်း။ အသက် \\(window.age) နှစ်ဝန်းကျင် \\(stage)\\(historical ? "," : ",")။ \\(event)","Research, a doctorate or an important postgraduate specialization is most likely during this period.","ဒီကာလမှာ သုတေသန၊ ပါရဂူဘွဲ့ ဒါမှမဟုတ် အရေးပါတဲ့ ဘွဲ့လွန်အထူးပြုပညာတစ်ခု ဆက်လုပ်နိုင်ခြေများပါတယ်ခင်ဗျာ။","Overseas study or an international program is most likely during this period.","ဒီကာလမှာ နိုင်ငံခြားပညာသင်ခြင်း ဒါမှမဟုတ် နိုင်ငံတကာသင်တန်းတက်ခြင်း ဖြစ်နိုင်ခြေများပါတယ်ခင်ဗျာ။","A scholarship, merit selection or higher-study support is most likely during this period.","ဒီကာလမှာ ပညာသင်ဆု ဒါမှမဟုတ် အရည်အချင်းအလိုက် အထောက်အပံ့ရနိုင်ခြေများပါတယ်ခင်ဗျာ။","An examination, entrance test or competitive selection is most likely to go well during this period.","ဒီကာလမှာ စာမေးပွဲ၊ ဝင်ခွင့် ဒါမှမဟုတ် ယှဉ်ပြိုင်ရွေးချယ်မှု အောင်မြင်နိုင်ခြေများပါတယ်ခင်ဗျာ။","University admission, higher-education progress or graduation is most likely during this period.","ဒီကာလမှာ တက္ကသိုလ်ဝင်ခွင့်၊ အဆင့်မြင့်ပညာတိုးတက်မှု ဒါမှမဟုတ် ဘွဲ့ပြီးမြောက်မှု ဖြစ်နိုင်ခြေများပါတယ်ခင်ဗျာ။","Steady study, course completion or a return to education is most likely during this period.","ဒီကာလမှာ ပညာရေးဆက်လက်သွားနိုင်ခြင်း၊ သင်တန်းပြီးမြောက်ခြင်း ဒါမှမဟုတ် ပြန်လည်ဆက်သင်ခြင်း ဖြစ်နိုင်ခြေများပါတယ်ခင်ဗျာ။","A pause or change of school or subject is possible; it need not be a permanent end to study.","ဒီကာလမှာ ပညာရေးခေတ္တရပ်နားရခြင်း၊ ကျောင်း ဒါမှမဟုတ် ဘာသာရပ်ပြောင်းရခြင်း ဖြစ်နိုင်ပါတယ်ခင်ဗျာ။ ပညာရေးအပြီးတိုင်ဆုံးသွားခြင်းလို့ မဆိုလိုပါဘူး။"],lottery:["၀","၁","၂","၃","၄","၅","၆","၇","၈","၉","က၊ ခ၊ ဂ","စ၊ ဆ၊ ဇ","ည၊ ဋ၊ ဌ","တ၊ ထ၊ ဒ","န၊ ပ၊ ဖ","ဗ၊ ဘ၊ မ","ယ၊ ရ၊ လ","ဝ၊ သ၊ ဟ","The natal chart is incomplete. Please calculate it again.","မူလဇာတာအချက်အလက် မပြည့်စုံသေးပါ။ ဇာတာကို ပြန်တွက်ပေးပါ။","၊ ","၊","–","en_US_POSIX","d.M.yyyy","The strongest upcoming Dasha window is \\(start) to \\(end) (\\(best.lords)).","ထီကံပိုအားကောင်းနိုင်တဲ့ကာလက \\(start) မှ \\(end) အတွင်း ဖြစ်ပါတယ်ခင်ဗျာ။","No clearly supportive Dasha–Bhukti–Antara interval appears within the next ten years.","လာမယ့် ၁၀ နှစ်အတွင်း ထီကံအတွက် အထူးအားကောင်းတဲ့ကာလ မတွေ့ရသေးပါဘူးခင်ဗျာ။","large-prize indicators","ဆုကြီးရနိုင်ခြေ","medium-prize indicators","ဆုလတ်ရနိုင်ခြေ","small-prize indicators","ဆုသေးရနိုင်ခြေ","no clear prize promise","ထီဆုရကံ ထင်ရှားမနေခြင်း","",`

Primary lottery number and letter
For this chart, the first-choice number is \\(primaryDigit) and the first-choice Myanmar letter is \\(primaryLetter). Other chart-linked digits: \\(digits); letter group: \\(letters). These markers do not predict a random draw or guarantee a prize.`,`

ရွေးချယ်ထားသော ဂဏန်းနှင့် အက္ခရာ
ဇာတာရှင်အတွက် ဦးစားပေးရွေးထားတဲ့ နံပါတ်က \\(primaryDigit)၊ အက္ခရာက \\(primaryLetter) ဖြစ်ပါတယ်ခင်ဗျာ။ ဆက်စပ်နံပါတ်များက \\(digits) ဖြစ်ပြီး အက္ခရာအုပ်စုက \\(letters) ဖြစ်ပါတယ်။ ဒီနံပါတ်နဲ့အက္ခရာတွေက ကျပန်းထီရလဒ်ကို အာမခံတာမဟုတ်ပါဘူးခင်ဗျာ။`,"The natal chart does not show a clear lottery-prize promise.","The chart has lottery-gain indicators, but without a qualifying period this is not a confirmed yes.","The natal chart shows some lottery-gain indicators; the strongest tier is \\(tierText).","မူလဇာတာအရ ထီဆုရကံ ထင်ရှားမနေပါဘူးခင်ဗျာ။","ဇာတာရှင်မှာ ထီဆုရနိုင်တဲ့ အလားအလာရှိပေမယ့် အချိန်ကာလ မထင်ရှားသေးလို့ ထီဆုရမယ်လို့ မသတ်မှတ်နိုင်သေးပါဘူးခင်ဗျာ။","ဇာတာရှင်မှာ ထီဆုရနိုင်တဲ့ အလားအလာရှိပြီး \\(tierText) ပိုအားကောင်းပါတယ်ခင်ဗျာ။",`

Timing
`,`

အချိန်ကာလ
`,"The 5th-cusp sub lord \\(chance.planet.nameEn) is tested for houses 2, 5, 6 and 11; the 8th cusp adds unexpected-gain evidence, while the 12th shows loss pressure. The 2nd, 8th and 11th cusp sub lords confirm the pattern. Support \\(support), loss \\(loss). Prize tiers and number/letter tokens are interpretive chart labels, not probabilities.","၅ တန့် ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင် \\(chance.planet.nameMm) ကို ၂၊ ၅၊ ၆၊ ၁၁ တန့်ဘာဝများနဲ့ စစ်ပြီး ၈ တန့်ရဲ့ မမျှော်လင့်တဲ့ငွေဝင်မှု၊ ၁၂ တန့်ရဲ့ ဆုံးရှုံးမှုဖိအားကို နှိုင်းယှဉ်ထားပါတယ်။ ၂၊ ၈၊ ၁၁ တန့် ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်များနဲ့ ထပ်မံတိုက်စစ်ရာ အားပေးချက် \\(support)၊ ဆုံးရှုံးမှုဖိအား \\(loss) ရပါတယ်။ ဆုအရွယ်အစားနဲ့ ဂဏန်းအက္ခရာတွေက ဗေဒင်အရ အညွှန်းသာဖြစ်ပြီး ထီပေါက်နိုင်ခြေရာခိုင်နှုန်း မဟုတ်ပါဘူး။"],lump:["The natal chart is incomplete. Please calculate it again.","မူလဇာတာအချက်အလက် မပြည့်စုံသေးပါ။ ဇာတာကို ပြန်တွက်ပေးပါ။","–","inheritance or family property converted into money","အမွေ သို့မဟုတ် မိသားစုပိုင်ဆိုင်မှုမှ ငွေအဖြစ်ရရှိခြင်း","lottery or a prize-based windfall","ထီဆု သို့မဟုတ် ကံစမ်းဆုငွေ","a benefit, gift, settlement or partner-supported gain","အကျိုးခံစားခွင့်၊ လက်ဆောင်၊ လျော်ကြေး သို့မဟုတ် အိမ်ထောင်ဖက်/မိတ်ဖက်မှ ရရှိငွေ","an unexpected gain or one-time payment","မမျှော်လင့်ထားသောငွေဝင်မှု သို့မဟုတ် တစ်ကြိမ်တည်းရရှိငွေ","major lump sum","ငွေပမာဏကြီးမားတဲ့အဆင့်","substantial lump sum","ငွေပမာဏအသင့်အတင့်များတဲ့အဆင့်","modest one-time gain","တစ်ကြိမ်တည်း ငွေအနည်းငယ်မှ အလတ်စားရမယ့်အဆင့်","no clear lump-sum promise","ငွေအစုလိုက်အပြုံလိုက်ရမယ့်ကံ မထင်ရှားသေးခြင်း","en_US_POSIX","d.M.yyyy","The strongest upcoming period is \\(start) to \\(end) (\\(best.lords)).","ငွေအစုလိုက်ရနိုင်ခြေ ပိုအားကောင်းတဲ့ကာလက \\(start) မှ \\(end) အတွင်း ဖြစ်ပါတယ်ခင်ဗျာ။","No clearly supportive Dasha–Bhukti–Antara interval appears within the next ten years.","လာမယ့် ၁၀ နှစ်အတွင်း ငွေအစုလိုက်အပြုံလိုက်ရနိုင်မယ့် ထင်ရှားတဲ့ကာလ မတွေ့ရသေးပါဘူးခင်ဗျာ။","The natal chart does not show a clear promise of receiving a large lump sum.","The chart has lump-sum indicators, but without a qualifying period this is not a confirmed yes.","The natal chart supports a lump-sum gain. The strongest route is \\(sourceText), and its likely scale is a \\(amountText).",`

Strongest period
\\(timing)

Even when a gain is promised, houses 6 and 12 can redirect part of it toward debt, disputes or expenses.`,"မူလဇာတာအရ ငွေအစုလိုက်အပြုံလိုက်ရမယ့်ကံ ထင်ရှားမနေသေးပါဘူးခင်ဗျာ။","ဇာတာရှင်မှာ ငွေအစုလိုက်ရနိုင်တဲ့ အလားအလာရှိပေမယ့် ဘယ်အချိန်ရမယ်ဆိုတာ မထင်ရှားသေးပါဘူးခင်ဗျာ။","ဇာတာရှင်မှာ ငွေအစုလိုက်အပြုံလိုက်ရရှိနိုင်တဲ့ကံ ရှိပါတယ်ခင်ဗျာ။ အားအကောင်းဆုံးရရှိနိုင်တဲ့လမ်းကြောင်းက \\(sourceText) ဖြစ်ပြီး ရရှိနိုင်တဲ့ပမာဏက \\(amountText) ဖြစ်ပါတယ်ခင်ဗျာ။",`

အင်အားအကောင်းဆုံးကာလ
\\(timing)`,`

ငွေရလာတဲ့အခါ အကြွေးဆပ်ရတာ၊ အငြင်းပွားမှုဖြေရှင်းရတာနဲ့ အခြားကုန်ကျစရိတ်တွေကြောင့် လက်ထဲကျန်မယ့်ပမာဏ လျော့နိုင်ပါတယ်ခင်ဗျာ။`,"","The 2nd cusp is used for money held, the 8th for inheritance and unearned or unexpected assets, and the 11th for realised gain. The 5th distinguishes lottery and speculation. Their cusp sub-lords are compared against houses 6 and 12 for debt, dispute and loss pressure. Support \\(support), loss \\(lossScore).","၂ တန့်ကို လက်ဝယ်ရရှိငွေနဲ့ စုဆောင်းပိုင်ဆိုင်မှုအတွက်၊ ၈ တန့်ကို အမွေ၊ သူတစ်ပါးပိုင်ငွေကြေးနဲ့ မမျှော်လင့်တဲ့ပိုင်ဆိုင်မှုအတွက်၊ ၁၁ တန့်ကို အကျိုးအမြတ်အမှန်တကယ်ရရှိမှုအတွက် စစ်ထားပါတယ်။ ၅ တန့်နဲ့ ထီ၊ ကံစမ်းမှုလမ်းကြောင်းကို ခွဲခြားပြီး ၆ တန့်၊ ၁၂ တန့်ရဲ့ အကြွေး၊ အငြင်းပွားမှုနဲ့ ဆုံးရှုံးမှုဖိအားကို နှိုင်းယှဉ်ရာ အားပေးချက် \\(support)၊ ဆုံးရှုံးမှုဖိအား \\(lossScore) ရပါတယ်။"]},bu=["The sign indicates tall stature. Ketu reduces the apparent height while Rahu lengthens the impression; tall stature remains more likely overall.","The sign indicates tall stature, but Ketu can make the proportions look slightly shorter.","The sign and Rahu both strengthen a tall appearance.","The sign favours tall stature.","The sign indicates medium height; Rahu and Ketu pull the visible impression in opposite directions, so medium height remains more likely.","The sign indicates medium height, though Ketu can make the native look slightly shorter.","The sign indicates medium height, though Rahu can make the native look slightly taller.","The sign favours medium height.","The sign indicates short stature. Rahu lengthens the impression, but Ketu reinforces shortness, so the shorter side remains more likely.","The sign and Ketu both reinforce a shorter appearance.","The sign indicates short stature, but Rahu can make the native look somewhat taller.","The sign favours short stature.","ရာသီအနေအထားက အရပ်ရှည်နိုင်ခြေကို ပြပါတယ်။ ကိတ်က အရပ်ပုသလိုမြင်စေပေမယ့် ရာဟုက အရပ်ရှည်သလိုမြင်စေတဲ့အတွက် စုပေါင်းကြည့်ရင် အရပ်ရှည်တဲ့ဘက်ကို ပိုအားသာပါတယ်။","ရာသီအနေအထားအရ အရပ်ရှည်နိုင်ပေမယ့် ကိတ်ရဲ့သက်ရောက်မှုကြောင့် ကိုယ်ခန္ဓာအချိုးအစားမှာ အနည်းငယ်ပုသလို မြင်ရနိုင်ပါတယ်။","ရာသီအနေအထားက အရပ်ရှည်နိုင်ခြေကို ပြပြီး ရာဟုကလည်း အရပ်ရှည်တာကို ပိုထင်ရှားစေပါတယ်။","ရာသီအနေအထားအရ အရပ်ရှည်တဲ့ဘက်ကို ပိုအားသာနိုင်ပါတယ်။","ရာသီအနေအထားအရ အရပ်အမောင်းပုံမှန်ရှိနိုင်ပါတယ်။ ရာဟုက ရှည်သလိုမြင်စေပြီး ကိတ်က ပုသလိုမြင်စေတဲ့အတွက် ခြုံကြည့်ရင် ပုံမှန်အရပ်အမောင်းဘက်ကို ပိုအားသာပါတယ်။","ရာသီအနေအထားအရ အရပ်အမောင်းပုံမှန်ရှိနိုင်ပေမယ့် ကိတ်ရဲ့သက်ရောက်မှုကြောင့် အနည်းငယ်ပုသလို မြင်ရနိုင်ပါတယ်။","ရာသီအနေအထားအရ အရပ်အမောင်းပုံမှန်ရှိနိုင်ပေမယ့် ရာဟုကြောင့် တကယ့်အရပ်ထက် အနည်းငယ်ရှည်သလို မြင်ရနိုင်ပါတယ်။","ရာသီအနေအထားအရ အလယ်အလတ်အရပ်အမောင်းရှိနိုင်ပါတယ်။","ရာသီအနေအထားက အရပ်ပုနိုင်ခြေကို ပြပါတယ်။ ရာဟုက ရှည်သလိုမြင်စေနိုင်ပေမယ့် ကိတ်က ပုတဲ့သဘောကို ထပ်အားဖြည့်တဲ့အတွက် အရပ်ပုတဲ့ဘက်ကို ပိုအားသာပါတယ်။","ရာသီအနေအထားနဲ့ ကိတ်ရဲ့သက်ရောက်မှု နှစ်မျိုးလုံးက အရပ်ပုတဲ့ဘက်ကို ပိုအားဖြည့်ထားပါတယ်။","ရာသီအနေအထားက အရပ်ပုနိုင်ခြေကို ပြပေမယ့် ရာဟုကြောင့် တကယ့်အရပ်ထက် အနည်းငယ်ရှည်သလို မြင်ရနိုင်ပါတယ်။","ရာသီအနေအထားအရ အရပ်ပုတဲ့ဘက်ကို ပိုအားသာနိုင်ပါတယ်။"],$u=["Replace impulsive decisions with patience, reflection and experienced advice. Long-term principles can make you a respected leader.","Release stubbornness and resentment. Consistent effort, generosity and forgiveness bring steadier progress and peace.","Your quick intelligence needs timely decisions and persistence. Finish what you begin and your advisory talent can flourish.","Reduce worry and emotional attachment, act on time and forgive old hurts. Financial order and calm restore stability.","Temper pride and the desire for authority with fairness and goodwill. Responsible leadership earns lasting respect.","Use your analytical gift without excessive criticism. Keep one clear goal and balance work, relationships and health.","Guard emotions, spending and relationship boundaries. Turn your best ideas into disciplined action.","Control anger and harsh criticism, remain lawful and avoid destructive shortcuts. Ethical courage turns intensity into success.","Replace self-interest, resentment and waste with purpose, honesty and responsibility. Patient decisions prevent regret.","Ambition matures through patience, diplomacy and self-restraint. Avoid overwork and allow steady effort to produce later rewards.","Balance solitude with energetic action and good companionship. Put original ideas into practice instead of endlessly planning.","Do not surrender when expectations fail. Act courageously, live with structure and protect relationships, sobriety and health."],vu=[`သင်ဟာ တစ်စုံတစ်ခုကို သေချာဆင်ခြင်မစဉ်းစားဘဲ ရုတ်တရက် အမြင်ပြောင်းလဲတတ်သူ ဖြစ်ပါတယ်။ ဒီလို စိတ်မြန်လက်မြန် ပြောင်းလဲဆုံးဖြတ်လိုက်တာတွေက ကိုယ့်အတွက် အကျိုးမရှိဘူးဆိုတာကို နောက်ဆုံးကျမှပဲ သိနားလည်လာရတတ်ပါတယ်။ ဒါကြောင့် ဘာကိစ္စပဲဖြစ်ဖြစ် စိတ်အေးအေးထားပြီး လေးလေးနက်နက် ပညာဉာဏ်နဲ့ အရင်စဉ်းစားချင့်ချိန်စေချင်ပါတယ်။ သူတစ်ပါး အကြံပေးတာတွေကို သိပ်လက်မခံချင်တတ်ပေမဲ့ လက်တွေ့ဘဝမှာ မှန်မှန်ကန်ကန် ဆောင်ရွက်တတ်သူတွေ၊ အတွေ့အကြုံရင့်ကျက်ပြီး ပညာရှိတဲ့သူတွေရဲ့ စကားကိုတော့ နားထောင်သင့်ပါတယ်။

ဘာသာရေးနဲ့ အယူအဆပိုင်းတွေမှာ တရားသေဝါဒကို အစွဲပြုပြီး စိတ်ဓာတ်ပြင်းထန်ကာ အစွန်းရောက်တတ်ပါတယ်။ ဒီအချက်ကပဲ ရန်သူတွေ ပေါများလာစေပြီး အခက်အခဲ ဘေးဒုက္ခတွေကို ကြုံစေတတ်ပါတယ်။ အတိုက်အခံတွေနဲ့ ရင်ဆိုင်ရတဲ့အခါ ဒေါသထွက်လွယ်ပြီး မဆင်မခြင် တိုက်ခိုက်ချင်တဲ့ စိတ်ထားမျိုးလည်း ဖြစ်တတ်ပါတယ်။ အခက်အခဲ၊ အတားအဆီးတွေနဲ့ ကြုံလာရင် နည်းလမ်းမှန်ကို မရှာဘဲ မစဉ်းစားဘဲ ဇွတ်ဖယ်ရှားပစ်တတ်တာမို့ စိတ်လိုက်မာန်ပါ တိုက်ခိုက်လိုတဲ့ စိတ်ကို လျှော့ပြီး အရာရာကို သေချာစဉ်းစားလုပ်ကိုင်ဖို့ လိုပါလိမ့်မယ်။

မြေယာ၊ အဆောက်အအုံ ဒါမှမဟုတ် ခြံစည်းရိုးကိစ္စတွေနဲ့ ပတ်သက်လို့ အငြင်းပွားမှုတွေ၊ တရားတဘောင်တွေ ဖြစ်လာခဲ့ရင်လည်း ဇွတ်အနိုင်မယူဘဲ စေ့စပ်ညှိနှိုင်းမှုနဲ့ ဖြေရှင်းတာ အကောင်းဆုံးပါ။ အိမ်ထောင်သည်ဘဝမှာလည်း အိမ်ထောင်ဖက်ရဲ့ အပြစ်ကို ထပ်ခါတလဲလဲ ဖော်ထုတ်ပြောဆိုတာ၊ မကြာခဏ ရန်ဖြစ်တာမျိုးတွေနဲ့ ကိုယ့်အိမ်ထောင်ရေးကို မပျက်စီးပါစေနဲ့။ ကိုယ့်စိတ်ကို ကိုယ်တိုင် ထိန်းသိမ်းစောင့်ရှောက်နိုင်ဖို့ အရေးကြီးပါတယ်။

တစ်ယောက်ယောက်က လာမြှောက်ပင့်ပြောတိုင်းလည်း ဝမ်းသာအားရ မဖြစ်ပါနဲ့။ သူ ဘာကြောင့် ဒီလိုပြောရသလဲဆိုတာကို အရင်စဉ်းစားပြီးမှ သင့်တော်သလို ဆုံးဖြတ်ပါ။ အသုံးအဖြုန်း မကြီးဖို့နဲ့ စိတ်ထင်ရာ မလုပ်မိဖို့လည်း လိုပါတယ်။ စိတ်ထင်တိုင်း ဇွတ်လုပ်မိရင် "အချိန်ကုန်၊ ငွေကုန်၊ လူပန်းရုံပဲ ရှိတော့တယ်" လို့ နောက်မှ နောင်တရတတ်ပါတယ်။ လမ်းမှားလိုက်မိပြီးမှ အလျင်စလို ကြိုးစားနေတာဟာ အချိန်ဖြုန်းတီးတာပဲ ဖြစ်ပါတယ်။ ရုရှားဆိုရိုးစကားတစ်ခုလိုပေါ့၊ "အလျင်စလို မြန်မြန်လုပ်နိုင်တဲ့ တစ်ခုတည်းသော အလုပ်ဟာ ယင်ကောင်ဖမ်းတဲ့ အလုပ်ပဲ ရှိတယ်" ဆိုတာကို သတိရပါ။

ဒါကြောင့် သည်းခံစိတ်ကို အရင်ဆုံး မွေးမြူထားပါ။ သည်းခံနိုင်စွမ်းရှိလာရင် ဇွဲ၊ လုံ့လ၊ ဝီရိယတွေက နောက်က အလိုလို လိုက်ပါလာပြီး တိုးတက်ကြီးပွားမှု အကျိုးတရားကို ခံစားရပါလိမ့်မယ်။ အကယ်၍ သင်ဟာ သူတစ်ပါးစကားကို ဘယ်တော့မှ နားမထောင်ဘူးဆိုရင် ကိုယ်တိုင် အကူအညီလိုလို့ မေးမြန်းစုံစမ်းတဲ့အခါ သူများဆီက ဘယ်လို အဖြေကောင်းမျိုးကို မျှော်လင့်နိုင်တော့မလဲ။ ဒီအချက်ကြောင့်ပဲ ရေရှည်နိုင်ငံရေး ဒါမှမဟုတ် လူထုနဲ့ ဆက်ဆံရတဲ့ ကဏ္ဍတွေမှာ အောင်မြင်ဖို့ ခက်ခဲတတ်ပါတယ်။ ရေတိုစိတ်ခံစားချက်ထက် ရေရှည်အကျိုးရှိမယ့် မူဝါဒကိုပဲ အမြဲ စွဲကိုင်ထားပါ။ အခုပြောခဲ့တဲ့ အချက်တွေကို သေချာလိုက်နာ ဆင်ခြင်နိုင်မယ်ဆိုရင် သင်ဟာ လူအများ လေးစားရတဲ့ ခေါင်းဆောင်ကောင်းတစ်ယောက် ဖြစ်လာမှာ သေချာပါတယ်။`,`သင့်စိတ်နေစိတ်ထားဟာ အစွဲအလမ်း အလွန်ကြီးလွန်းတတ်ပါတယ်။ ဒီလို အစွဲကြီးလွန်းတာကြောင့်ပဲ မလိုလားအပ်တဲ့ ရန်သူတွေကို ဖိတ်ခေါ်သလို ဖြစ်သွားတတ်ပြီး ကိုယ့်အပေါ် ရန်ငြိုးထားတဲ့သူတွေ၊ မနာလိုမရှုစိမ့်သူတွေ ပေါ်ပေါက်လာတတ်ပါတယ်။ ခေါင်းမာတာ၊ စည်းကမ်းတင်းကျပ်လွန်းတာနဲ့ ကိုယ့်ကိုယ်ကိုယ် ထိန်းချုပ်စောင့်စည်းလွန်းတဲ့ အလေ့အထတွေ ရှိနေတတ်တာမို့ အလျော့ပေးသင့်တဲ့ နေရာတွေမှာ အလျော့ပေးတတ်ဖို့ လိုပါတယ်။ စိတ်ကို လျှော့လျှော့ပေါ့ပေါ့ထားပါ။ အမြဲတမ်း ခေါင်းမာနေရင် ဘေးဒုက္ခတွေကိုပဲ ဖိတ်ခေါ်ရာ ရောက်ပါလိမ့်မယ်။ ဒီလို စရိုက်မျိုးရှိရင် တစ်ခါတလေ ဇွတ်တရွတ် တဇောက်ကန်း လုပ်တတ်ပေမဲ့ တခြားလဂ်တွေလောက်တော့ သိပ်မဆိုးလှပါဘူး။ ကိုယ်တိုင်က ဝန်မခံချင်ရင်တောင် တကယ်တော့ သင်ဟာ ကံတရားကို စွဲစွဲမြဲမြဲ ယုံကြည်တဲ့ ကမ္မဝါဒီတစ်ယောက်ပါ။ ကိုယ်ကျိုးစီးပွားကိုလည်း အလွန်အကျွံ မကြည့်ပါနဲ့။ ကိုယ်ကျိုးသမားလို့ ပြောရတာဟာ ကိုယ့်စီးပွားကိုယ် ရှာလို့မဟုတ်ဘဲ ပတ်ဝန်းကျင်နဲ့ အိမ်နီးနားချင်းတွေကို လျစ်လျူရှုတတ်လို့ ဖြစ်ပါတယ်။ ဘယ်လောက်ပဲ အကျင့်စာရိတ္တ ကောင်းမွန်ပါစေ၊ သောက်ရေထဲ ပင်လယ်ဆားငန်ရေ ရောသွားရင် သောက်မရတော့သလိုပါပဲ၊ ကိုယ်ကျိုးပဲ ကြည့်နေမယ်ဆိုရင် သင့်ရဲ့ ကောင်းမြတ်တဲ့ ဂုဏ်သိက္ခာတွေ မှေးမှိန်သွားတတ်ပါတယ်။

ဒေါသကို တတ်နိုင်သမျှ မထွက်တာ အကောင်းဆုံးပါပဲ။ သင့်ရဲ့ အားနည်းချက်က အချိန်ကြာမြင့်စွာ အမှတ်ထားပြီး အာဃာတနဲ့ လက်စားချေလိုစိတ် ရှိနေတတ်တာပါ။ နှစ်တွေ ဘယ်လောက်ပဲ ကြာသွားပါစေ စိတ်ထဲက မမေ့နိုင်ဘဲ ဖြစ်နေတတ်ပါတယ်။ ပြိဿရာသီရဲ့ သဘာဝဟာ နွားထီးရုပ်သဏ္ဌာန် ရှိတာကြောင့် နွားတွေ စားမြုံ့ပြန်သလိုမျိုး အတိတ်က အဖြစ်အပျက်ဟောင်းတွေကို တမြေ့မြေ့ ပြန်တွေးပြီး သတိရနေတတ်တာမျိုးပါ။ ဒါပေမဲ့ ရန်ဘက်တွေကို တုံ့ပြန်တဲ့အခါ ဖြည်းဖြည်းမှန်မှန်နဲ့ ထုထည်ကြီးကြီးမားမား တိုက်ခိုက်တတ်လို့ ရန်သူတွေအတွက်တော့ အလွန်အန္တရာယ်ကြီးပါတယ်။ ဒါကြောင့် ရန်ငြိုးမထားဘဲ ခွင့်လွှတ်တတ်တဲ့ စိတ်ထားမျိုး မွေးမြူထားသင့်ပါတယ်။

အလုပ်ကိစ္စတွေမှာ ပင်ပင်ပန်းပန်း မလုပ်ချင်ဘဲ အလွယ်တကူပဲ ပြီးချင်တဲ့ စိတ်မျိုး ဖြစ်တတ်ပါတယ်။ ကြိုးစားအားထုတ်မှုနဲ့ အနစ်နာခံလိုစိတ် နည်းပါးရင် နောက်ဆုံးမှာ အရှုံးနဲ့ပဲ ရင်ဆိုင်ရတတ်တာမို့ အနည်းဆုံး လိုအပ်တဲ့ ကြိုးစားအားထုတ်မှုကိုတော့ မဖြစ်မနေ ထည့်ဝင်ရပါလိမ့်မယ်။ ကိုယ်တိုင်က အလုပ်မလုပ်ဘဲ ပျင်းနေမယ်ဆိုရင် ဘုရားသခင်တောင် ကူညီမှာ မဟုတ်ပါဘူး။ ဖျတ်ဖျတ်လတ်လတ်နဲ့ သွက်သွက်လက်လက် အလုပ်လုပ်ပါ၊ ဒါမှ စိတ်ချမ်းသာ ပျော်ရွှင်ရပါလိမ့်မယ်။

စိတ်အရမ်းမစောပါနဲ့၊ ဒေါသလည်း မထွက်ပါနဲ့။ ဘာလုပ်လုပ် သေချာဆင်ခြင် စဉ်းစားပြီးမှ လုပ်ကိုင်ပါ။ သက်သာခိုလိုတဲ့ စိတ်ဟာ ပျင်းရိခြင်းကို ဖြစ်စေပြီး ဂုဏ်သိက္ခာကိုပါ ထိခိုက်စေတတ်ပါတယ်။ ဒီလို အကျင့်ဆိုးတွေ များလာရင် တကယ့်အခွင့်အရေးကောင်းတွေ ရောက်လာတဲ့အခါ အခွင့်အရေးနဲ့ မထိုက်တန်သူ ဖြစ်သွားပြီး အခက်အခဲတွေ တွေ့ရတတ်ပါတယ်။ ဒါကြောင့် ဇွဲ၊ လုံ့လ၊ ဝီရိယကို မွေးမြူပါ။ အိပ်ရာက စောစောထပါ၊ အလုပ်ကို သွက်သွက်လက်လက် လုပ်ပါ။ အခြားသူတွေကို ကူညီဖေးမပြီး သူတစ်ပါးရဲ့ အပြစ်အနာအဆာတွေကို မေ့ဖျောက်ကာ ခွင့်လွှတ်ပေးလိုက်ပါ။ ဒါဆိုရင် သင့်ဘဝဟာ သာယာပျော်ရွှင်မှုတွေ အပြည့်နဲ့ အေးချမ်းလာပါလိမ့်မယ်။`,`သင်ဟာ ဉာဏ်ရည်ထက်မြက်ပြီး လှုပ်ရှားရုန်းကန်မှုတွေမှာ အလွန်သွက်လက်မြန်ဆန်သူ ဖြစ်သလို ကိုယ့်အမြင်သဘောထားကိုလည်း ချက်ချင်းဆိုသလို ပြတ်ပြတ်သားသား ပြောင်းလဲပစ်တတ်ပါတယ်။ ဒါပေမဲ့ အားနည်းချက်တစ်ခုကတော့ တစ်ခါတလေ ရှက်စရာကောင်းလောက်အောင် ဇွဲ၊ လုံ့လ ကင်းမဲ့နေတတ်တာပါပဲ။ ကိစ္စတစ်ခုခုကြုံရင် ဆုံးဖြတ်ချက်ကို ချက်ချင်း လောလောဆယ်ဆယ် ချပစ်တတ်သလို၊ တစ်ခါတလေကျတော့လည်း ကောင်းမလား၊ ဆိုးမလားဆိုပြီး အချိန်ဆွဲ စဉ်းစားလွန်းနေတာကြောင့် ရသင့်ရထိုက်တဲ့ အခွင့်အရေးကောင်းတွေ လက်လွတ်ဆုံးရှုံးသွားတတ်ပါတယ်။

ပုံပြင်လေးတစ်ခုလို ပြောရရင်တော့ မေထုန်လဂ်ဖွား သားဖြစ်သူကို သူ့အဖေက သူသဘောကျနေတဲ့ မိန်းကလေး ၃ ယောက်ထဲက ၁ ယောက်ကို ရွေးချယ်လက်ထပ်ဖို့ အကြံပေးသတဲ့။ ဒါပေမဲ့ သားဖြစ်သူက ဘယ်သူ့ကို ရွေးရမလဲဆိုတာ မဆုံးဖြတ်နိုင်ဘဲ အချိန်ဆွဲ တွေဝေနေတုန်းမှာပဲ မိန်းကလေး ၃ ယောက်စလုံးက တခြားသူတွေနဲ့ လက်ထပ်သွားကြတာမျိုးပေါ့။

သင်ဟာ အလုပ်တစ်ခုကို လုပ်မယ်ဆိုရင် တိတိကျကျ ဆုံးဖြတ်နိုင်စွမ်း အားနည်းသလို အဆုံးထိရောက်အောင် ဇွဲရှိရှိ ဆက်လုပ်ဖို့လည်း လိုပါသေးတယ်။ တကယ်တော့ ဘယ်အလုပ်မဆို သင်ကိုယ်တိုင် ဦးဆောင်ပြီး တစိုက်မတ်မတ် လုပ်ကိုင်မှသာ အောင်မြင်နိုင်တာပါ။ သင့်အတွက်တော့ သင့်ထက် ကောင်းတဲ့ အကြံပေးဆိုတာ မရှိသလောက်ပါပဲ၊ သင်ကိုယ်တိုင်ကသာ အကောင်းဆုံး အကြံပေးတစ်ယောက် ဖြစ်နိုင်တာပါ။ ဒါကြောင့် ကိုယ့်ရဲ့ ကိုယ်ရေးကိုယ်တာ ကိစ္စတွေမှာ အချိန်မဖြုန်းဘဲ အချိန်မီ ဆုံးဖြတ်ချက်ချပြီး လက်တွေ့လုပ်ဆောင်ဖို့ အလွန်အရေးကြီးပါတယ်။

နောက်ထပ် ချွတ်ယွင်းချက်တစ်ခုကတော့ အလုပ်တစ်ခု စတင်လုပ်ကိုင်တဲ့အခါ ပေါ့ပေါ့တန်တန် သဘောထားတတ်ပြီး ရလဒ်ကောင်းကိုတော့ အလျင်စလို မြန်မြန်သိချင်၊ မြင်ချင်နေတတ်တဲ့ အချက်ပါပဲ။ ဥပမာ မျိုးစေ့တစ်စေ့ကို စိုက်ပြီးတဲ့အခါ အပင်ကြီးထွားလာအောင် ရေလောင်းတာ၊ ပြုစုပျိုးထောင်တာမျိုးတော့ သေချာလုပ်ပါရဲ့။ ဒါပေမဲ့ မစောင့်နိုင်ဘဲ အမြစ်တွေ ဘယ်လောက်တောင် ကြီးထွားလာပြီလဲဆိုတာ သိချင်လွန်းလို့ မြေကြီးကို ပြန်တူးဆွကြည့်တတ်တဲ့ လူစားမျိုး ဖြစ်နေတတ်ပါတယ်။ အရာရာဟာ အချိန်တစ်ခု စောင့်ရတယ်ဆိုတာကို နားလည်ထားဖို့ လိုပါတယ်။

သင်ဟာ ဦးနှောက်ကောင်းပြီး အသိဉာဏ်ရှိသူပီပီ အလုပ်တစ်ခုကို ပုံသေလုပ်ရိုးလုပ်စဉ်အတိုင်း မသွားဘဲ ပိုမြန်ဆန်မယ့် ဖြတ်လမ်းနည်းတွေကို ရှာဖွေတီထွင် လုပ်ကိုင်တတ်ပါတယ်။ အလုပ်ရဲ့ နည်းစနစ်တွေကို ပိုကောင်းအောင် ပြုပြင်ပြီး အချိန်တိုအတွင်း မြန်မြန်ပြီးမြောက်အောင် လုပ်နိုင်တာကတော့ သင့်ရဲ့ အားသာချက် အစစ်ပါပဲ။ ဒါပေမဲ့ အလုပ်ထဲမှာပဲ မျောနေပြီး အနားယူဖို့ ပျက်ကွက်တာ၊ ကိုယ်လက်လှုပ်ရှား လေ့ကျင့်ခန်း မလုပ်တာတွေကြောင့် ကျန်းမာရေး ထိခိုက်ယိုယွင်းလာတတ်တာကိုတော့ အထူးသတိထားရပါမယ်။

ဒါကြောင့် စိတ်တိုလွယ်တာ၊ စိတ်မရှည် သည်းမခံနိုင်တာတွေကို ပြင်ဆင်ပြီး အရာရာကို ပြတ်သားခိုင်မာတဲ့ ဆုံးဖြတ်ချက် မြန်မြန်ချတတ်အောင် လေ့ကျင့်ပါ။ သူတစ်ပါးရဲ့ အကြံဉာဏ်တွေကိုလည်း စိတ်ရှည်ရှည်ထားပြီး နားထောင်ပေးပါ။ ဒီအချက်တွေကို သေချာပြင်ဆင်နိုင်မယ်ဆိုရင်တော့ သင်ဟာ အရေးပါတဲ့ စီမံကိန်းကြီးတွေကို အောင်မြင်အောင် လမ်းပြပေးနိုင်မယ့် ထိပ်တန်း အကြံပေးပညာရှင်တစ်ယောက် အမှန်တကယ် ဖြစ်လာပါလိမ့်မယ်။`,`သင်ဟာ သင့်အပေါ် လေးလေးစားစား ဆက်ဆံတဲ့သူတွေ ဆုံးရှုံးသွားရတဲ့အကြောင်းကို စိတ်ထဲမှာ ထပ်တလဲလဲ ပြန်တွေးနေတတ်ပြီး စိတ်ထိခိုက်လွယ်သူ ဖြစ်ပါတယ်။ သူတစ်ပါးအတွက် ဆုံးရှုံးရတာတွေကို သိပ်ပြီး စိတ်ထဲမထားဘဲ လျစ်လျူရှုထားတတ်ဖို့ လိုပါတယ်။ အလုပ်တစ်ခုခုကို လက်တွေ့ မလုပ်ကိုင်ခင်မှာ ထပ်ခါတလဲလဲ တွေဝေစဉ်းစားနေတတ်တာကြောင့် မေထုန်လဂ်ဖွားတွေလိုပဲ ကိုယ့်အခွင့်အရေးတွေ လက်လွတ်ဆုံးရှုံးသွားရတတ်ပါတယ်။ ဘယ်ထီလက်မှတ်ကို ဝယ်ရင် ကောင်းမလဲဆိုတာ မဆုံးဖြတ်နိုင်ခင်မှာပဲ ထီဖွင့်သွားတာမျိုး၊ မိုးကာအင်္ကျီတစ်ထည် ဝယ်ဖို့ အပြန်ပြန်အလှန်လှန် စဉ်းစားနေတုန်း မိုးရာသီ ကုန်သွားတာမျိုးတွေ ဖြစ်တတ်ပါတယ်။ ဒါကြောင့် အချိန်ဆွဲ တုံ့ဆိုင်းနေတာဟာ သင့်အတွက် ဘာမှ အကျိုးမရှိပါဘူး။ ကိုယ်တိုင် လုပ်သင့်လုပ်ထိုက်တဲ့ အလုပ်ကို အချိန်မီ မလုပ်လိုက်နိုင်ဘဲ အချိန်ကုန် ကြန့်ကြာသွားရတာကို နောင်တရတတ်ပါတယ်။ စိတ်လှုပ်ရှားမှု လွန်ကဲတာနဲ့ အတွေးနယ်ချဲ့လွန်းတဲ့ ဒဏ်တွေကြောင့် သင့်ဘဝဟာ စိတ်ကူးတည့်ရာ လျှောက်သွားနေရသလို ဖြစ်ပြီး အတည်တကျမရှိဘဲ ရောင်ခြည်ခြောက်ဆယ် ဖြစ်နေရတတ်ပါတယ်။

အနာဂတ်အတွက် အမြဲတစေ စိတ်ပူတွေးတောနေပြီး ငွေရေးကြေးရေး ကိစ္စတွေနဲ့ ရင်လေးနေတတ်သူလည်း ဖြစ်ပါတယ်။ ငယ်ငယ်ရွယ်ရွယ်နဲ့ ဒီလို စိတ်သောကတွေ များလွန်းခဲ့တာကြောင့် အသက်အရွယ်နဲ့ မလိုက်အောင် ရုပ်ရည်ဟာ အိုမင်းရင့်ရော်နေတတ်ပါတယ်။ ဒါကြောင့် မလိုလားအပ်တဲ့ စိတ်သောကတွေကို ရှောင်ကြဉ်ပြီး အသက်အာမခံထားတာ၊ ဘဏ်မှာ စာအုပ်ဖွင့်ပြီး စနစ်တကျ ငွေစုဆောင်းတာမျိုးတွေ လုပ်ထားသင့်ပါတယ်။ အစွဲအလမ်းကြီးတာ၊ စိတ်လှုပ်ရှားလွယ်တာနဲ့ စိတ်မတည်မငြိမ် ဖြစ်တတ်တာတွေကြောင့် သင့်ကို သနားစရာကောင်းတဲ့သူတစ်ယောက်လို မြင်သွားစေနိုင်ပါတယ်။ စိတ်သက်သာရာရစေဖို့ မိတ်ဆွေတွေ၊ ဆွေမျိုးတွေနဲ့ ရက်အတော်ကြာ အဆက်အသွယ်ဖြတ်ပြီး တစ်ယောက်တည်း အေးအေးဆေးဆေး ရှောင်နေကြည့်ပါ၊ ပြီးမှ ပုံမှန်အတိုင်း ပြန်လည်ဆက်ဆံတာမျိုး ပြုလုပ်သင့်ပါတယ်။

သင်ဟာ မှတ်ဉာဏ် အလွန်ကောင်းသူတစ်ယောက် ဖြစ်ပြီး အတိတ်က ဖြစ်ရပ်မှန်သမျှကို ဘယ်တော့မှ မမေ့တတ်ပါဘူး။ ငယ်စဉ်က ဆင်းဆင်းရဲရဲ နေထိုင်ခဲ့ရတာတွေ၊ ခက်ခက်ခဲခဲ ငွေကြေးစုဆောင်းခဲ့ရတဲ့ အခြေအနေတွေကို အသေးစိတ် ပြန်ပြောပြနိုင်သူပါ။ ဒါပေမဲ့ တစ်ဖက်မှာလည်း တစ်စုံတစ်ယောက်က ကိုယ့်ကို အန္တရာယ်ပြု ဒုက္ခပေးခဲ့တာမျိုးဆိုရင် ဘယ်တော့မှ မမေ့နိုင်သလို ခွင့်လွှတ်တတ်တဲ့ စိတ်ထားမျိုးလည်း သင့်မှာ အလွန်နည်းပါးနေတတ်ပါတယ်။ အဲဒီလို အာဃာတတွေကို ဆုပ်ကိုင်မထားဘဲ ခွင့်လွှတ်တတ်အောင် မွေးမြူနိုင်မှသာ သင့်စိတ်ရော ဘဝပါ ပိုမိုအေးချမ်း ပေါ့ပါးလာပါလိမ့်မယ်။`,`သင့်မှာ ဘုန်းရှင်ကံရှင် ဖြစ်ချင်တဲ့ စိတ်ဆန္ဒတွေ အမြဲကိန်းအောင်းနေတတ်ပါတယ်။ ကိုယ့်ရဲ့ လက်ရှိ အရည်အချင်းနဲ့ အဆင့်အတန်းထက် အများကြီး ပိုမြင့်မားတဲ့ အခွင့်အာဏာနဲ့ ရာထူးဌာန္တရတွေကို လိုချင်တောင့်တလွန်းနေတတ်တာမျိုးပါ။ ဒါဟာ တကယ်တော့ လူတိုင်းက မင်းသမီးတစ်ပါးကို လက်ထပ်ဖို့ မျှော်လင့်နေသလိုမျိုး မဖြစ်နိုင်တဲ့ ရယ်ဖွယ်ရာ အတွေးတစ်ခုလို ဖြစ်နေတတ်ပါတယ်။

ရန်သူတွေနဲ့ ရင်ဆိုင်ရတဲ့အခါ ရန်သူ အကာအကွယ်မဲ့ပြီး သတိလက်လွတ်ဖြစ်နေတဲ့ အချိန်ကျမှ နောက်ကွယ်ကနေ ဝင်ရောက်တိုက်ခိုက်တတ်တဲ့ အလေ့အထ ရှိပါတယ်။ ဒီလို နည်းဗျူဟာမျိုးဟာ စစ်မြေပြင်က စစ်ဗိုလ်ချုပ်တစ်ယောက်အတွက်တော့ ကောင်းပေမဲ့ သာမန်အရပ်သားတစ်ယောက် အနေနဲ့ကတော့ မသင့်တော်ပါဘူး။ သင့်ကိုယ်သင် ခြင်္သေ့တစ်ကောင်လို သဘောထားပြီး သူတစ်ပါးကို အနိုင်ကျင့်တိုက်ခိုက်တာမျိုး မလုပ်သင့်ပါဘူး။ ဣန္ဒြေသိက္ခာရှိရှိနဲ့ ယဉ်ကျေးသိမ်မွေ့စွာ နေထိုင်တတ်ဖို့ လိုပါတယ်။ စာရေးဆရာတချို့က ခြင်္သေ့တစ်ကောင်လို လူစားမျိုးလို့ တင်စားကြသလို တစ်ခါတလေကျရင်လည်း လူအများအပေါ် မျက်နှာလိုက်တတ်တာမျိုး တွေ့ရတတ်ပါတယ်။ သူတစ်ပါးဆီက တရားဝင် ရပိုင်ခွင့်တောင်းဆိုလာတာတွေကို လျစ်လျူရှုငြင်းပယ်တတ်တာဟာ မလိုလားအပ်တဲ့အပြင် ခွင့်မလွှတ်နိုင်စရာ အမှားတစ်ခု ဖြစ်သွားတတ်ပါတယ်။

သင်ဟာ ကိုယ်လုပ်ချင်တာကိုပဲ ဇွတ်လုပ်တတ်တဲ့ ဝါသနာရှိပါတယ်။ အတားအဆီးတွေနဲ့ ကြုံလာရတိုင်း လွယ်လွယ်နဲ့ အလျှော့မပေးဘဲ ဆန့်ကျင်တွန်းလှန်တတ်သူပါ။ နေမင်းကြီးဟာ အနောက်ကို ဘယ်တော့မှ ပြန်မလှည့်ဘဲ ရှေ့ကိုပဲ အမြဲသွားနေသလိုမျိုး သင်ဟာလည်း နောက်ပြန်မလှည့်ဘဲ ရှေ့ကိုပဲ ဇွတ်တိုးတတ်ပါတယ်။ ဒါပေမဲ့ ကိုယ်က ကူညီဖေးမခဲ့ဖူးတဲ့သူတွေက ကိုယ့်အပေါ် ချက်ချင်း ပြန်ပြီးကျေးဇူးမဆပ်နိုင်တဲ့အခါ သူတို့ကို ကျေးဇူးကန်းသူတွေအဖြစ် လွဲမှားစွာ သတ်မှတ် စွပ်စွဲတတ်တာမျိုးတော့ သတိထားရပါမယ်။ လိုအပ်တာထက် ပိုပြီး လွတ်လွတ်လပ်လပ် နေတတ်လွန်းတာကြောင့် စည်းကမ်းမဲ့သလို ဖြစ်သွားတတ်လို့ ကိုယ့်ရဲ့ အတိုင်းအတာဘောင်အတွင်းမှာ နေထိုင်တတ်ဖို့ အရေးကြီးပါတယ်။ အသေးအဖွဲ ကိစ္စတွေကို ဖျက်ဆီးပစ်တတ်ပြီး လူအများကိုလည်း ကိုယ့်ခြေရာအတိုင်း လိုက်နင်းစေချင်တတ်ပါတယ်။ တိရစ္ဆာန်တွေထဲမှာ ခြင်္သေ့ဟာ ထင်းခနဲ ထင်ရှားနေသလိုမျိုး လူအများကြားထဲမှာ အမြဲတမ်း ထင်ပေါ်ကျော်ကြားချင်နေတတ်တဲ့ စရိုက်မျိုးလည်း ဖြစ်ပါတယ်။

တစ်စုံတစ်ယောက်ရဲ့ လှည့်စားလိမ်လည်တာကို ခံရတဲ့အခါ ဒေါသတကြီး ဖြစ်တတ်သလို သူတစ်ပါးအပေါ် မယုံသင်္ကာစိတ်တွေ များလာပြီး မလိုအပ်ဘဲ စိတ်ဆိုးမာန်ဆိုး တုံ့ပြန်တတ်ပါတယ်။ ဒါ့အပြင် မာနကြီးလွန်းပြီး ကိုယ်လုပ်တဲ့အလုပ်မှ အကောင်းဆုံးလို့ ထင်တတ်တာကြောင့် တဖြည်းဖြည်းနဲ့ ကိုယ့်ကိုယ်ကိုယ် အထင်ကြီးလာတတ်ပါတယ်။ အဲဒီအခါ အကြောင်းအကျိုးနဲ့ ဆင်ခြင်တုံတရားရှိတဲ့ ပညာရှိတွေရဲ့ အမြင်ကိုတောင် မထီမဲ့မြင် ပြုလာတတ်ပါတယ်။ လိုချင်တပ်မက်မှု စိတ်ဆန္ဒတွေ ပြင်းပြလွန်းလာပြီး သူတစ်ပါး အထင်သေးမှာကို အလွန်အမင်း ကြောက်ရွံ့တတ်တာကြောင့် ကိုယ်လိုချင်တာကို အတင်းအဓမ္မ ရအောင်ယူတတ်တဲ့ အကျင့်ဆိုးမျိုး ဖြစ်လာတတ်ပါတယ်။ ဒါကြောင့် လူတိုင်းအပေါ် မေတ္တာထားနိုင်တဲ့ စိတ်ထားမျိုး မွေးမြူပြီး အရာရာကို မျှမျှတတ ဆုံးဖြတ်တတ်ဖို့ အထူးလိုအပ်ပါတယ်။

ကိုယ့်စိတ်အလိုကိုပဲ ရှေ့တန်းတင်ပြီး ဇွတ်တရွတ် ကောက်ချက်ချ ဆုံးဖြတ်တာမျိုးကို ရှောင်ကြဉ်ပါ။ ကိုယ့်မှာရှိတဲ့ ပစ္စည်းဥစ္စာတွေကို အလဟဿ ဖြုန်းတီးမပစ်ဘဲ ဘဏ်ထဲမှာ စနစ်တကျ စုဆောင်းထားတဲ့ ငွေကြေးတွေကိုလည်း သေချာ ထိန်းသိမ်းစောင့်ရှောက်ပါ။ ကိုယ့်ရဲ့ နေအိမ်ဝန်းကျင်ကို လူအများ ကြည်နူးနှစ်သက်ပြီး ဆွဲဆောင်မှုရှိအောင် ဖန်တီးတည်ဆောက်ပါ။ ဒီလို စိတ်ထားနဲ့ အလေ့အကျင့်ကောင်းတွေကို မွေးမြူနိုင်မယ်ဆိုရင် သင်ဟာ သရဖူမဆောင်းရပေမဲ့ လူအများရဲ့ လေးစားချစ်ခင်မှုကို ခံယူရတဲ့ ဘုရင်တစ်ဆူလို ခန့်ညားထည်ဝါစွာ အောင်မြင်လာပါလိမ့်မယ်။`,`သင်ဟာ သဘာဝအရ စကားကြွယ်ပြီး အရာရာကို အရင်းအမြစ်ကအစ အသေးစိတ် သုတေသနပြု ရှာဖွေလေ့လာတတ်သူ ဖြစ်ပါတယ်။ ဒါပေမဲ့ စကားပြောတဲ့အခါ မလိုအပ်တဲ့ အသေးစိတ် အချက်အလက်တွေကိုပါ အကျယ်တဝံ့ ထည့်သွင်းပြောဆိုတတ်တာကြောင့် တစ်ဖက်သားကို ငြီးငွေ့စေတတ်ပါတယ်။ သူတစ်ပါးရဲ့ အပြစ်အနာအဆာတွေကို အလွန်စိတ်ဝင်တစား လေ့လာပြီး အပြစ်ရှာ ဝေဖန်ရတာကို သဘောကျတတ်သလို၊ သူတစ်ပါးကို မဝေဖန်ရရင်လည်း နေမထိထိုင်မသာ ဖြစ်နေတတ်ပါတယ်။ ဒီလို အကျင့်စရိုက်တွေကြောင့် ကိုယ့်မိသားစုကတောင် သင့်အပေါ် စိတ်ကျေနပ်မှု ရှိမှာ မဟုတ်ပါဘူး။ ဒါကြောင့် စိတ်ကို မတည်မငြိမ် မဖြစ်စေဘဲ ကိုယ့်ကိုယ်ကိုယ် သံသယမဝင်ဘဲ ယုံကြည်မှု အပြည့်ထားဖို့ လိုပါတယ်။

ဉာဏ်ပညာ ထက်မြက်ပြီး အမြင်ကျယ်တဲ့သူ ဖြစ်ပေမဲ့ ကိုယ်လိုချင်တဲ့ ပန်းတိုင်နောက်ကို လိုက်တဲ့အခါ တည်ငြိမ်မှု ရှိဖို့ အထူးလိုအပ်ပါတယ်။ သတိထားရမယ့် အချက်ကတော့ မကြာခဏဆိုသလို စိတ်ကူးပေါက်ရာ နည်းဗျူဟာတွေ လျှောက်ပြောင်းနေတာမျိုးကို ရှောင်ကြဉ်ရပါမယ်။ အလုပ်တစ်ခု ပြီးပြတ်အောင်မြင်မှသာ နောက်အလုပ်တစ်ခုကို ကူးပြောင်းလုပ်ကိုင်ပါ။ လူတကာကို လျှောက်ပြီး အကြံတောင်းတတ်တဲ့ အကျင့်ဆိုးနဲ့ ကိုယ့်ကိုယ်ကိုယ် ရှုပ်ထွေးအောင် (နဝေတိမ်တောင် ဖြစ်အောင်) လုပ်နေတာတွေကို စွန့်လွှတ်သင့်ပါတယ်။ အဲဒီလို လျှောက်လုပ်နေရင် အားလုံး ရောထွေးရှုပ်ယှက်ခတ်သွားတတ်တာမို့ ဆရာဝန်ဆိုရင်လည်း တစ်ယောက်တည်း၊ ဗေဒင်ဆရာဆိုရင်လည်း တစ်ယောက်တည်း၊ အခြား ကိစ္စရပ်တွေမှာလည်း ယုံကြည်စိတ်ချရတဲ့ တစ်ဦးတည်းဆီမှာသာ သေချာ ပြသတိုင်ပင်ပါ။ ခိုင်မာတဲ့ ရည်ရွယ်ချက်ကို မွေးမြူပြီး သူတစ်ပါးရဲ့ ချွတ်ယွင်းချက်တွေကိုလည်း မေ့ပစ်ကာ ခွင့်လွှတ်ပေးလိုက်ပါ။

အိမ်ထောင်သည်ဘဝမှာတော့ သင့်ရဲ့ အားနည်းချက်တွေကို သတိထားပြီး မပြင်ဆင်ဘူးဆိုရင် အိမ်ထောင်ရေး ပျက်စီးသွားနိုင်တဲ့ အန္တရာယ် အမြဲရှိနေပါတယ်။ သင်ဟာ ငွေကြေးနောက်ကို အလွန်လိုက်ပြီး စီးပွားရေးလုပ်ငန်းတွေထဲမှာပဲ နစ်မြုပ်နေတတ်ပါတယ်။ အလုပ်တစ်ခုတည်းကိုပဲ စိတ်ထဲ အမြဲစွဲလမ်းနေပြီး အလုပ်ကို အပြင်းအထန် လုပ်တတ်သူပါ။ မနက်မိုးလင်းတာနဲ့ အလုပ်ထဲ စောစောစီးစီး ရောက်သွားပြီး ညမိုးချုပ်မှ အိမ်ပြန်လာလေ့ရှိတာကြောင့် ဇနီးသည်အပေါ် လျစ်လျူရှု ပစ်ပယ်ထားသလို ဖြစ်သွားတတ်ပါတယ်။ ဒီအခါ ဇနီးဖြစ်သူဟာ ပြင်ပကနေ ကိုယ်ချင်းစာ နားလည်မှုတွေ ရှာဖွေရင်း ပြင်ပလူတွေနဲ့ ပေါင်းသင်းဆက်ဆံမှုတွေ ဖြစ်လာနိုင်ပါတယ်။ ဒီအတိုင်းသာ ဆက်သွားနေမယ်ဆိုရင် သင်ဟာ တစ်ကိုယ်ကောင်းဆန်သူ ဖြစ်သွားမယ့်အပြင် အိမ်ထောင်ရေးပါ ပြိုကွဲပျက်စီးသွားရပါလိမ့်မယ်။

အသေးအဖွဲ ကိစ္စလေးတွေကို အာရုံစိုက် လိုက်လုပ်နေမိတာကြောင့် ကြီးကျယ်တဲ့ ကိစ္စရပ်ကြီးတွေနဲ့ အခွင့်အရေးကောင်းတွေကို လက်လွတ် ဆုံးရှုံးသွားတတ်တာကိုလည်း သတိပြုပါ။ ကျန်းမာရေးကို ပစ်ပယ်မထားပါနဲ့။ အနားယူဖို့ အလွန်လိုအပ်တာမို့ လမ်းလျှောက်တာ ဒါမှမဟုတ် ရေကူးတာလိုမျိုး လေ့ကျင့်ခန်းတွေ ပိုလုပ်ပေးသင့်ပါတယ်။ အဲဒါတွေ မလုပ်နိုင်ဘူးဆိုရင်တောင် ကိုယ်နှစ်သက်တဲ့ စာအုပ်စာပေတွေကို ဖတ်ရှုလေ့လာပါ။ ကိုယ့်ရဲ့ စွမ်းအင်တွေကို အလဟဿ မဖြုန်းတီးပစ်ဘဲ ငွေကြေးဝင်ရောက်လာအောင်လည်း ကြိုးစားအားထုတ်ပါ။ လောကမှာ ဘယ်သူမှ ခြောက်ပြစ်ကင်း သဲလဲစင် မဟုတ်ပါဘူး။ ဒါကြောင့် သင့်မှာရှိတဲ့ အရည်အချင်းကောင်းတွေကို တန်ဖိုးထား မြှင့်တင်ပါ၊ တစ်ဖက်မှာလည်း အားနည်းချက်တွေကို သတိပြု ပြုပြင်ဆင်ခြင်သွားမယ်ဆိုရင် သင့်ရဲ့ ကံကြမ္မာဟာ မလွဲမသွေ တိုးတက်ကြီးပွား အောင်မြင်လာပါလိမ့်မယ်။`,`သင်ဟာ ကိုယ့်ရဲ့ စိတ်လှုပ်ရှားမှုတွေကို သေချာ ထိန်းသိမ်းရပါမယ်။ မလုပ်သင့်တဲ့ ကိစ္စတွေကို စိတ်ပါလက်ပါ မလုပ်မိစေဖို့ ကိုယ့်ကိုယ်ကိုယ် သတိနဲ့ စောင့်ရှောက်ထိန်းသိမ်းဖို့ လိုပါတယ်။ အမျိုးသမီးတွေကို ကိုယ်ရေးအရာရှိ (အတွင်းရေးမှူး) အဖြစ် မခန့်အပ်သင့်ပါဘူး။ မဟုတ်ရင် သင့်အချိန်တွေ အများကြီး ဖြုန်းတီးပစ်သလို ဖြစ်သွားတတ်ပါတယ်။ အလုပ်နဲ့ အပျော်အပါးကို ရောနှောလုပ်ကိုင်တတ်တဲ့ အလေ့အထ ရှိတာကြောင့် ရေရှည်မှာ အန္တရာယ်ဖြစ်စေနိုင်ပါတယ်။ ဉာဏ်ရည်ထက်မြက်ပြီး ဦးနှောက်ကောင်းသူတစ်ယောက် ဖြစ်တဲ့အတွက် အကြံဉာဏ်ကောင်းတွေ အများကြီး ပေါ်လာတတ်သလို အဲဒီအကြံအစည်တွေဟာ တစ်ခုပြီးတစ်ခု အဆက်မပြတ် လျင်လျင်မြန်မြန် ထွက်ပေါ်လာတတ်ပါတယ်။ ဒါကြောင့် အကောင်းဆုံး စဉ်းစားချက်တွေကို အမြန်ဆုံး ဆုံးဖြတ်ချက်ချပြီး လက်တွေ့ အကောင်အထည်ဖော် လုပ်ကိုင်နိုင်ဖို့ ကြိုးစားသင့်ပါတယ်။ သူတစ်ပါး ဘယ်လို ဝတ်စားဆင်ယင်သလဲဆိုတာကို အကဲခတ်လေ့လာတတ်သလို၊ တမင်လုပ်ယူထားတဲ့ ဟန်ပန်တွေကိုလည်း အတုခိုးတတ်ပါတယ်။ အဲဒီလို အလေ့အကျင့်ဆိုးတွေနောက် လိုက်ရင်းနဲ့ ငွေကြေးတွေ ဖြုန်းတီးတတ်တာကြောင့် ကိုယ့်အရည်အချင်းကို ကိုယ်တိုင်သိရှိပြီး ထိန်းထိန်းသိမ်းသိမ်း စောင့်စည်းဖို့ သတိပြုရပါမယ်။

စိတ်သဘောထား နူးညံ့သိမ်မွေ့ပြီး ရိုးသားဖြောင့်မတ်သူတစ်ယောက် ဖြစ်တာကြောင့် လောကမှာရှိတဲ့ လူလည်တွေက သင့်ရဲ့ အပြစ်ကင်းစင်မှုကို အခွင့်ကောင်းယူကာ အရူးလုပ် လှည့်စားသွားတတ်ကြပါတယ်။ ဒါကြောင့် လူပေါင်းဆံ့တဲ့အခါ အထူးသတိထားပြီး သေချာစဉ်းစား ရွေးချယ်ပေါင်းသင်းပါ။ သူတစ်ပါးနဲ့ ပေါင်းသင်းဆက်ဆံတဲ့အခါ သတိလက်လွတ် မဖြစ်ပါစေနဲ့။ အမြင်ကျယ်သူပီပီ တစ်ဖက်သားရဲ့ အမှားတွေကို တွေ့မြင်ရရင်တောင် အလွယ်တကူ ခွင့်လွှတ်ပေးတတ်ပြီး အပြစ်တွေကို မေ့ဖျောက်ပေးတတ်သူ ဖြစ်ပါတယ်။ သူတို့က သင့်ဆန္ဒနဲ့ ဆန့်ကျင်ပြီး လုပ်ဆောင်ခဲ့ရင်တောင် အဲဒီအကြောင်းကို သိလျက်နဲ့ ခွင့်လွှတ်ပေးတတ်ပါသေးတယ်။ ဒါပေမဲ့ တစ်ဖက်က လုပ်ဆောင်ခဲ့တဲ့ အပြုအမူတွေကိုတော့ လုံးဝမေ့မပစ်လိုက်ပါနဲ့။ လူတစ်ယောက်ဟာ ဘယ်လို အန္တရာယ်မျိုး ပေးတတ်တယ်၊ ဘယ်လို ပြုမူတတ်တယ်ဆိုတာကို နားလည်သဘောပေါက်ထားရပါမယ်။ ဘယ်သူ့အပေါ်မှာမှ အကြွင်းမဲ့ ပုံအောပြီး မှီခိုမနေသင့်ဘူးဆိုတာကိုလည်း သဘောပေါက်ထားဖို့ လိုပါတယ်။

ပွဲလမ်းသဘင် အသစ်အဆန်းတွေ တွေ့တိုင်း အဝတ်အစားသစ်တွေ လိုအပ်တယ်လို့ ထင်တတ်ပြီး ကိုယ်တတ်နိုင်တဲ့ အတိုင်းအတာထက် ပိုကာ ရေမွှေး၊ ပေါင်ဒါနဲ့ အလှကုန်ပစ္စည်းတွေအတွက် ငွေကြေးအမြောက်အမြား အကုန်အကျခံ သုံးစွဲတတ်ပါတယ်။ ဘုရားသခင်က သင့်ကို လုံလောက်တဲ့ သဘာဝရုပ်ရည် အလှအပ ပေးသနားထားပြီးသားဆိုတာကို သတိရပါ။ မိတ်ကပ် အနည်းငယ် လိမ်းခြယ်တာဟာ သင့်အတွက် သင့်တော်ကောင်းမွန်ပေမဲ့ အလွန်အကျွံ သုံးစွဲနေစရာတော့ မလိုပါဘူး။ ဒီလို အလှကုန်တွေအတွက် ငွေတွေကို အလဟဿ မဖြုန်းတီးသင့်ပါဘူး။ ဆန့်ကျင်ဘက်လိင်နဲ့ ဆက်ဆံတဲ့အခါ နူးညံ့ယဉ်ကျေးစွာ ပြောဆိုဆက်ဆံတတ်တဲ့ အားနည်းချက် ရှိတာကြောင့် ပေါင်းသင်းဆက်ဆံရေးမှာ အထူးသတိထားဖို့ လိုပါလိမ့်မယ်။

အိမ်ထောင်မပြုဘဲ အချိန်ကြာမြင့်စွာ တစ်ကိုယ်တည်း နေထိုင်မယ်ဆိုရင် ဖြစ်စေ၊ ကျောင်းဆောင် ဒါမှမဟုတ် အိမ်နဲ့ ဝေးကွာတဲ့ အဆောင်တစ်ခုခုမှာ အချိန်အကြာကြီး နေထိုင်မယ်ဆိုရင် ဖြစ်စေ၊ စည်းကမ်းမရှိဘဲ ကိုယ့်ကို အလိုလိုက်အလိုရှိနေတဲ့ ဆန့်ကျင်ဘက်လိင်ရဲ့ နောက်ကို ပါသွားတတ်ပါတယ်။ အမျိုးသမီးတွေအတွက်ဆိုရင်တော့ ဒါဟာ သိုက်တူးသမားတွေရဲ့ အန္တရာယ်မျိုးနဲ့ ရင်ဆိုင်ရတာပါပဲ။ ဒါကြောင့် မသင့်တော်တဲ့ ဆန့်ကျင်ဘက်လိင်တွေနဲ့ ရင်းနှီးကျွမ်းဝင် ပေါင်းသင်းတာမျိုးကို ရှောင်ကြဉ်ပါ။ ကျန်းမာရေးအနေနဲ့ အာရုံကြောရောင်ရမ်းတာ၊ အမျိုးသမီးဖြစ်ရင် သားအိမ်ရောဂါ ဖြစ်တတ်တာနဲ့ ကျောက်ကပ်ရောဂါတွေ ဖြစ်ပွားတတ်ပါတယ်။ ကျန်းမာရေး ကောင်းမွန်စေဖို့ အနားယူဖို့ အလွန်လိုအပ်ပြီး ဒီလို ရောဂါဝေဒနာတွေ ဖြစ်လာခဲ့ရင် လုပ်ငန်းခွင်ကနေ အနားယူသင့်ပါတယ်။ အစားအသောက်ကို မျှတအောင် စားသောက်ပါ၊ စိတ်ကို ပျော်ပျော်ရွှင်ရွှင်ထားပြီး မြူးမြူးကြွကြွ တီးခတ်ထားတဲ့ တေးဂီတသံစဉ်တွေကို နားဆင်ကာ ဘဝကို အေးချမ်းစွာ ဖြတ်သန်းပါ။`,`သင်ဟာ သင့်ကိုယ်သင် လိုအပ်တာထက် ပိုပြီး အထင်ကြီး အကဲဖြတ်တတ်သူ ဖြစ်ပါတယ်။ ဒီလို ကိုယ့်ကိုယ်ကိုယ် အထင်ကြီးလွန်းတဲ့ စိတ်ဟာ မလိုလားအပ်တဲ့ ဘေးအန္တရာယ်တွေကို ဖိတ်ခေါ်သလို ဖြစ်သွားတတ်ပါတယ်။ သူတစ်ပါးရဲ့ သဘောထား အမြင်တွေကိုလည်း ဂရုမစိုက်သလို၊ ကိုယ်က ဝေဖန်လိုက်တဲ့အခါ တစ်ဖက်လူ ဘယ်လို ခံစားသွားရမလဲဆိုတာကိုလည်း ထည့်မတွေးတတ်ပါဘူး။ ဒါကြောင့် ဒီအချက်ကို သေချာ ထိန်းသိမ်းဖို့ လိုပါတယ်။ သူတစ်ပါးကို ခနဲ့တဲ့တဲ့ ရွဲ့စောင်းတဲ့ မှတ်ချက်မျိုးတွေ မပေးပါနဲ့။ လူတိုင်းဟာ ကိုယ့်လိုပဲ အသိဉာဏ်ရှိပြီးသားပါလို့ မှားယွင်းစွာ တွေးထင်ထားတတ်တာကြောင့် ကိုယ်ထင်သလို ဖြစ်မလာတဲ့အခါ အားမလိုအားမရ ဖြစ်ပြီး ဒေါသထွက်ရတတ်ပါတယ်။ သင့်လက်အောက်ငယ်သားတွေ အားလုံးကိုလည်း ကိုယ့်လိုပဲ ကြိုးစားလုပ်ကိုင်ပြီး ကျွမ်းကျင်လိမ္မာကြလိမ့်မယ်လို့ မှားယွင်းစွာ မမျှော်လင့်ထားပါနဲ့။ မလိုအပ်ဘဲ လွန်လွန်ကဲကဲ မဝေဖန်ပါနဲ့၊ သူတို့ စိတ်ဓာတ်ကျ အားလျော့သွားပါလိမ့်မယ်။ ဒေါသကို မြိုသိပ်ထိန်းချုပ်နိုင်အောင် အထူးကြိုးစားပါ။

အမျိုးသမီးတွေနဲ့ ဆက်ဆံသွားလာတဲ့အခါ သတိထားပါ။ ဆန့်ကျင်ဘက်လိင်ရဲ့ လျှို့ဝှက် မသမာတဲ့ နည်းလမ်းတွေနဲ့ ရန်စလှုံ့ဆော်မှုတွေကို ရှောင်ကြဉ်ဖို့ ကြိုးစားပါ။ ဥပဒေနဲ့ မကင်းတဲ့ အလုပ်တွေကို လုံးဝမလုပ်ပါနဲ့။ ငွေကုန်ကြေးကျ များမယ်ဆိုရင်တောင် ဥပဒေဘောင်နဲ့ ဆန့်ကျင်နေမယ်ဆိုရင် အရှုံးခံလိုက်တာက ပိုကောင်းပါတယ်။ အချိန်ကို စောင့်ဆိုင်းနိုင်မယ်ဆိုရင် ဆုံးရှုံးသွားတဲ့ ငွေကြေးတွေကို နည်းလမ်းမှန်နဲ့ ပြန်လည်ရရှိနိုင်ပါတယ်။ မတရားတဲ့ ဖြတ်လမ်းနည်းတွေကို ဘယ်တော့မှ မသုံးပါနဲ့။ အရက်သေစာ သောက်စားတဲ့ အလေ့အထကိုလည်း ရှောင်ကြဉ်ပါ။ သင်ဟာ ဘယ်အရာကိုမဆို လုပ်ရင် စွမ်းအားအပြည့်နဲ့ စိုက်ထုတ်လုပ်တတ်တာကြောင့် လူဆိုးဖြစ်မယ်ဆိုရင်လည်း အလွန်အမင်း ဆိုးသွမ်းသူ ဖြစ်သွားတတ်ပါတယ်။ သင်ဟာ ဘယ်တော့မှ သတ္တိမလျော့တတ်သလို စိတ်ဓာတ် အမြဲခိုင်မာပြီး သည်းခံနိုင်စွမ်းကလည်း သူတစ်ပါးထက် အဆပေါင်းများစွာ ပိုသာလွန်ပါတယ်။ ဒါကြောင့် အသောက်အစား လွန်ကျူးတာနဲ့ အရှက်အကြောက် ကင်းမဲ့တဲ့ အပြုအမူတွေနဲ့ ကိုယ့်ဘဝကိုယ် မဖျက်ဆီးပါစေနဲ့။

အကယ်၍ သင်ဟာ ဆရာဝန်တစ်ဦး ဖြစ်ခဲ့မယ်ဆိုရင် လူနာရဲ့ နှလုံးကို ထိခိုက်စေနိုင်တဲ့ ပြင်းထန်တဲ့ ဆေးတွေကို ပေးမိတတ်ပါတယ်။ ဒီဆေးတွေဟာ လူနာကို အားနည်းသွားစေပြီး အဆစ်အမြစ်ရောင်တာနဲ့ အစာအိမ်ရောဂါတွေကို ဖြစ်စေတတ်တာမို့ လူနာတွေကို အနည်းဆုံး ဆေးအချိုးအစားနဲ့သာ ကုသပေးသင့်ပါတယ်။ ကိုယ်တိုင် ကျန်းမာရေး မကောင်းတဲ့အခါမှာလည်း ဆရာဝန် ညွှန်ကြားချက်အတိုင်း တိတိကျကျ လိုက်နာပါ။ ဝမ်းကိုက်တာ၊ ဗိုက်နာတာတွေ ခံစားရတဲ့အခါ ငရုတ်သီး အများကြီးပါတဲ့ စပ်လွန်း၊ ပူလွန်းတဲ့ အစားအစာတွေနဲ့ သရက်သီးသနပ်လို အစားအစာတွေကို စားလေ့ရှိတတ်တာမို့ အဲဒါတွေကို ရှောင်ကြဉ်ရပါမယ်။

သင့်ရုံးမှာ သပိတ်မှောက်ဖို့ ထောက်ခံလှုံ့ဆော်သူတွေနဲ့ ရောနှောမနေပါနဲ့။ ဒီလို ကိစ္စမျိုးတွေမှာ သွားပါဝင်မိရင် သင်ဟာ သူတို့ကို ရှေ့ကနေ ခေါင်းဆောင်ပေးသလို ဖြစ်သွားပါလိမ့်မယ်။ သဘာဝအရ သင်ဟာ ပေါင်းသင်းဆက်ဆံရေးမှာ ပြဿနာရှာ ရန်တိုက်ပေးသူ ဖြစ်လာနိုင်သလို၊ လူမှုအဖွဲ့အစည်းရဲ့ အမြင်မှာလည်း အန္တရာယ်ရှိတဲ့သူတစ်ယောက်အဖြစ် အထင်ခံရတတ်ပါတယ်။ နှင်းဆီပင်က ဆူးခက်တွေကို ဖယ်ထုတ်လိုက်ရင် လှပမွှေးကြိုင်တဲ့ နှင်းဆီပန်းတွေပဲ ကျန်ရစ်သလိုပါပဲ။ သင့်မှာရှိတဲ့ ကြမ်းတမ်းတဲ့ အကျင့်တွေကို ဖယ်ရှားပြီး သတိတရား လက်ကိုင်ထားကာ ယဉ်ကျေးသိမ်မွေ့စွာ နေထိုင်သွားမယ်ဆိုရင် ဒီလောကကြီးထဲမှာ ဘဝရဲ့ ကောင်းကျိုးချမ်းသာ အားလုံးကို အပြည့်အဝ ခံစားရရှိနိုင်ပါလိမ့်မယ်။`,`သင်ဟာ ယေဘုယျအားဖြင့် မွေးရာပါ တစ်ကိုယ်ကောင်းဆန်တတ်ပြီး ကိုယ်ချင်းစာတရားနဲ့ သစ္စာတရား နည်းပါးတတ်သူ ဖြစ်ပါတယ်။ အတိတ်က သူတစ်ပါး ကိုယ့်အပေါ် ကောင်းခဲ့ဖူးတဲ့ ကျေးဇူးတွေကိုလည်း အလွယ်တကူ မေ့ပစ်တတ်ပါတယ်။ ကိုယ့်စိတ်ကျေနပ်မှုတစ်ခုတည်းအတွက် ဂုဏ်သိက္ခာကိုတောင် မငဲ့ဘဲ မလိုအပ်တဲ့ အလုပ်တွေကို လုပ်တတ်တဲ့ လူစားမျိုးပါ။ ဒါပေမဲ့ သင့်ရဲ့ စရိုက်ဟာ လူဆိုးကြီးတစ်ယောက်လို မဟုတ်ဘဲ အားအင်ချည့်နဲ့ပြီး စိတ်မခိုင်လို့ ဖြစ်ရတာမို့ ပတ်ဝန်းကျင်က အလွယ်တကူပဲ ခွင့်လွှတ်ပေးတတ်ကြပါတယ်။

တစ်ဖက်မှာလည်း သင်ဟာ အရာရာကို အလွယ်တကူ မေ့ပျောက်ထားတတ်သူ မဟုတ်ပါဘူး။ မနာလိုဝန်တိုစိတ်နဲ့ အာဃာတကြီးတတ်တဲ့ အားနည်းချက် ရှိပါတယ်။ ဒါပေမဲ့ ရှေ့စကားနဲ့ နောက်စကား ညီအောင် လိမ္မာပါးနပ်စွာ မလိမ်ညာတတ်တာကြောင့် ကိုယ့်ရဲ့ မရိုးသားမှုတွေ ပေါ်သွားတဲ့အခါ သူတစ်ပါးကို ပြန်ပြီး ရင်မဆိုင်ရဲတော့ပါဘူး။ ရည်ရွယ်ချက် ကင်းမဲ့တာ၊ လေးနက်မှုမရှိတာနဲ့ စုစည်းမှု အားနည်းတာတွေဟာ သင့်ရဲ့ အဓိက အားနည်းချက်တွေ ဖြစ်ပါတယ်။

စွမ်းအင်တွေ၊ ငွေကြေးတွေနဲ့ ပစ္စည်းဥစ္စာတွေကို အလွန်အကျွံ ဖြုန်းတီးတတ်တဲ့ အလေ့အထ ရှိပြီး ဒီလို ဖြုန်းတီးတာဟာ ဘယ်လောက်တောင် မကောင်းတဲ့ ဆိုးကျိုးဖြစ်စေသလဲဆိုတာကို သဘောမပေါက်တတ်ပါဘူး။ တိကျတဲ့ ရည်ရွယ်ချက် မရှိဘဲနဲ့လည်း လျှောက်သွားနေတတ်ပါတယ်။ သတ္တိရှိရှိ လုပ်ကိုင်တတ်ပေမဲ့ ကိုယ်ကြွားဝါပြောဆိုထားတဲ့အတိုင်း အကျိုးဖြစ်ထွန်းလာရင် သဘောကျနေတတ်ပြီး ကိုယ်ပြောသလို ဖြစ်မလာဘဲ အတိုက်အခံတွေ ကြုံလာရတဲ့အခါ ဒေါသထွက်လေ့ ရှိပါတယ်။ အရှုံးကို လွယ်လွယ်နဲ့ လက်မခံချင်တတ်သလို ဒီလိုဖြစ်ရတာဟာ ကိုယ့်ရဲ့ အလောတကြီး လုပ်ဆောင်မှုတွေကြောင့်ဆိုတာကိုလည်း သတိမထားမိတတ်ပါဘူး။

အိမ်ထောင်ရေးဘဝမှာလည်း အိမ်ထောင်ဖက်အပေါ် သင့်တော်သလို ဂရုစိုက်မှု မရှိဘဲ လျစ်လျူရှုထားတတ်သလို တာဝန်ယူရမှာတွေကို မေ့လျော့နေတတ်ပါတယ်။ အိမ်ထောင်ပြုတဲ့အခါ အလောတကြီး လက်ထပ်ခဲ့တာကြောင့် နောက်ပိုင်း အားလပ်ချိန်တွေမှာ တစ်ကိုယ်တည်း နေရင်း နောင်တရနေတတ်ပါတယ်။ အိမ်သူသက်ထားကို သေချာ တိုင်ပင်ညှိနှိုင်းပြီး စိတ်ကြိုက် ဖြည်းဖြည်းအေးအေး ရွေးချယ်နိုင်ပါလျက်နဲ့ အချိန်မယူဘဲ မစဉ်းစားဘဲ ဆုံးဖြတ်ခဲ့မိလို့ ဖြစ်ပါတယ်။ "ကြိုးပေးခံရတာနဲ့ မယားယူရတာဟာ ကံကြမ္မာရဲ့ ဖန်တီးမှုပဲ" လို့ ဆင်ခြေပေးချင် ပေးပါလိမ့်မယ်။ ဘာပဲဖြစ်ဖြစ် အနာဂတ်မှာ ဒုက္ခမရောက်ရအောင် ရိုးရိုးသားသား ကြိုးစားအားထုတ်ဖို့နဲ့ တိုးတက်ကောင်းမွန်အောင် ပြုပြင်ဖို့ လိုအပ်ပါတယ်။

ကျန်းမာရေးနဲ့ ပတ်သက်ရင်တော့ အဆုတ်နဲ့ လည်ချောင်းပိုင်းဆိုင်ရာ ရောဂါတွေကို အထူးဂရုစိုက်ရပါမယ်။ လည်ချောင်းရောင်တာဟာ သင့်အတွက် မကြာခဏ ဖြစ်တတ်တဲ့ ဝေဒနာပါ။ အအေးလွန်ကဲတာကို ရှောင်ပါ၊ ကိုယ်ရောစိတ်ပါ အလုပ်တွေ အရမ်းဖိစီးခံရတဲ့ ဒဏ်ကိုလည်း မခံပါနဲ့။ လေ့ကျင့်ခန်း လုပ်ရင်တောင် အတိုင်းအတာတစ်ခုအထိ အကန့်အသတ်နဲ့သာ လုပ်သင့်ပါတယ်။ ဒီအချက်တွေကို သေချာ သတိပြုဆင်ခြင်ပြီး ကိုယ့်ကိုယ်ကိုယ် သင့်တော်သလို ပြုပြင်သွားပါ။ ဘာကိစ္စမဆို မဆင်မခြင် မလုပ်မိပါစေနဲ့။ ဒီလိုသာ ထိန်းသိမ်းနေထိုင်သွားမယ်ဆိုရင် နောင်အခါ စိတ်သောကတွေ ထပ်မဖြစ်ရတော့ဘဲ အမြဲတမ်း ပျော်ပျော်ရွှင်ရွှင်နဲ့ အေးချမ်းစွာ နေထိုင်သွားနိုင်ပါလိမ့်မယ်။`,`သင်ဟာ ငွေကြေးနဲ့ အာဏာရရှိရေးအတွက် လုပ်ဆောင်တဲ့အခါ လိုအပ်တာထက် ပိုပြီး ကြီးပွားတိုးတက်လိုစိတ် အလွန်ပြင်းထန်သူ ဖြစ်ပါတယ်။ အလုပ်လုပ်တဲ့အခါမှာလည်း ကိုယ့်အကျိုးစီးပွားတစ်ခုတည်းကိုသာ အမြဲကြည့်ရှုတတ်ပြီး ကိုယ့်ကိုယ်ကိုယ်သာ တန်ဖိုးထားတတ်သူပါ။ အာဏာရဖို့အတွက်ဆိုရင် အလွန်တစ်ကိုယ်ကောင်းဆန်တတ်ပါတယ်။ လေးလေးနက်နက် တွေးခေါ်ပြီး စိတ်ကူးယဉ်တတ်သလို မျှော်လင့်ချက် ကြီးကြီးမားမား ထားတတ်သူ ဖြစ်ပေမဲ့ အများအားဖြင့်တော့ အကောင်းမြင်ဝါဒီတစ်ယောက် ဖြစ်ပါတယ်။

ဒါပေမဲ့ အရှုံးနဲ့ ရင်ဆိုင်ရတဲ့အခါ ဒါမှမဟုတ် ကိုယ်ဖြစ်ချင်တဲ့အတိုင်း ဖြစ်မလာတဲ့အခါမှာတော့ မျှော်လင့်ချက်တွေ အကုန်ပျက်ပြားသွားပြီး "ဖြစ်ချင်ရာဖြစ်တော့" ဆိုပြီး စိတ်လျှော့ချကာ စိတ်နှလုံး ကြေကွဲသွားတတ်ပါတယ်။ အဲဒီလိုအခါမျိုးမှာ ကိုယ့်ကျန်းမာရေးက အလုပ်ဒဏ်ကို မခံနိုင်တော့တဲ့အထိ လိုအပ်တာထက် ပိုပြီး အလုပ်တွေကို အလွန်အကျွံ ဖိလုပ်တတ်ပါတယ်။ ဒါ့အပြင် အမြဲတစေ စိတ်ကူးတွေးတော ကြံဆနေတတ်ပြီး စိတ်ပိုင်းဆိုင်ရာ ပြင်းထန်စွာ ဖိစီးတွေးတောမှုတွေကြောင့် အလွန်ပင်ပန်း နွမ်းနယ်နေရတတ်ပါတယ်။ ကိုယ့်ရဲ့ ဂုဏ်သိက္ခာကို မြှင့်တင်ပြီး သံတမန်ဆန်တဲ့ နည်းပရိယာယ်တွေကို မွေးမြူသင့်သလို စိုးရိမ်ကြောက်လန့်တတ်တာနဲ့ မရောင့်ရဲနိုင်တဲ့ စိတ်တွေကိုလည်း လုံးဝဖျောက်ဖျက် ရှောင်ကြဉ်ရပါမယ်။

သူတစ်ပါးကို လွှမ်းမိုးချုပ်ကိုင်ဖို့၊ စီမံခန့်ခွဲဖို့နဲ့ ဆွဲဆောင်သိမ်းသွင်းဖို့ စိတ်ဆန္ဒ အလွန်ပြင်းပြသူလည်း ဖြစ်ပါတယ်။ တစ်နည်းမဟုတ် တစ်နည်းနဲ့ သူတစ်ပါးကိစ္စတွေထဲ ဝင်ရောက်စွက်ဖက်တတ်တာကြောင့် မိတ်ဆွေတွေရော ဆွေမျိုးသားချင်းတွေပါ သင့်အပေါ် စိတ်ဆိုး အမြင်မကြည် ဖြစ်တတ်ကြပါတယ်။ ဒါကြောင့် ကိုယ်ချင်းစာ နားလည်မှုရှိပြီး မိမိကိုယ်ကို စောင့်ထိန်းနိုင်တဲ့ "အတ္တသမ္မာပဏိဓိ" တရားကို လက်ကိုင်ထားရပါလိမ့်မယ်။

ကာမဂုဏ်နဲ့ လိင်ကိစ္စတွေနဲ့ ပတ်သက်လာရင်တော့ ပဲ့ပြင်ဆုံးမရ အလွန်ခက်ခဲတဲ့ လူစားမျိုး ဖြစ်ပါတယ်။ သင့်အတွက် အသက် ၅၆ နှစ်ကနေ ၇၀ ကြား အချိန်ကာလဟာ အကောင်းဆုံး အချိန်အခါ ဖြစ်လာမယ်ဆိုတာကို သတိပြုသင့်ပါတယ်။ ဒါကြောင့် ငယ်ရွယ်စဉ်မှာတော့ အကျိုးရလဒ်တွေကို အရမ်းကြီး မျှော်လင့်မထားဘဲ အလုပ်ကိုသာ အာရုံစိုက် လုပ်ဆောင်သွားရပါမယ်။ နောက်ဆုံးကျမှသာ သင့်ရဲ့ သည်းခံကြိုးစားမှုကြောင့် အကျိုးရလဒ်တွေကို အများအပြား ခံစားရမှာပါ။ ငယ်စဉ်အခါမှာ ကောင်းကျိုးချမ်းသာတွေကို ကောင်းကောင်း မခံစားရသေးတာကြောင့် ပျင်းရိတာနဲ့ တုံ့ဆိုင်းနှောင့်နှေးတာတွေ ဖြစ်လာတတ်ပါတယ်။ ဘယ်တော့မှ စိတ်ပျက်အားငယ်မသွားဘဲ အလုပ်ကို ကြိုးစားလုပ်ဆောင်ပါ။ မဟုတ်ရင် စိတ်ဖိစီးမှုကြောင့် အစာမကြေတာနဲ့ အစာအိမ် လေထိုးလေအောင့် ဝေဒနာတွေ ဖြစ်လာနိုင်ပါတယ်။

ကျန်းမာရေးအပိုင်းမှာလည်း ချည့်နဲ့လာတတ်ပြီး အဆုတ်နဲ့ ပတ်သက်တဲ့ ရောဂါဝေဒနာတွေ အလွယ်တကူ ဝင်ရောက်လာတတ်ပါတယ်။ စိတ်သောကများပြီး အတွေးလွန်တဲ့ အလုပ်သမားတွေဟာ နောက်ဆုံးမှာ နှလုံးရောဂါ ဖြစ်တတ်ကြတာ မဆန်းပါဘူး။ စိတ်သောက ရောက်နေရုံနဲ့ ဘယ်အောင်မြင်မှုမျိုးကိုမှ မရနိုင်ပါဘူး။ အလုပ်ကို အမြဲတမ်း သွက်သွက်လက်လက် လုပ်ကိုင်ပါ၊ တစ်ကိုယ်ကောင်းမဆန်ပါနဲ့။ ဒါဆိုရင် သင့်ဘဝနဲ့ သင့်တော်တဲ့ အကောင်းဆုံး အောင်မြင်မှုတွေကို မလွဲမသွေ ရရှိပိုင်ဆိုင်နိုင်ပါလိမ့်မယ်။`,`သင်ဟာ အမြဲတမ်း တစ်ကိုယ်တည်း ဧကစာရီ ကျင့်ပြီး နေထိုင်လိုသူ ဖြစ်ပါတယ်။ လူအုပ်ကြီးတွေကြားထဲမှာ မနေချင်သလို အရမ်းဆူညံလှတဲ့ လုပ်ငန်းခွင် အသိုင်းအဝိုင်းမျိုးတွေမှာလည်း အလုပ်မလုပ်ချင်တတ်ပါဘူး။ တစ်ယောက်တည်း သီးသန့်နေဖို့ အမြဲကြိုးစားလေ့ရှိပေမဲ့ တစ်ယောက်တည်း နေရတဲ့အခါ လေးလံထိုင်းမှိုင်းလာပြီး ပျင်းရိသွားတတ်တာကိုတော့ သတိပြုသင့်ပါတယ်။ အရာရာကို သွက်သွက်လက်လက်နဲ့ နှောင့်နှေးကြန့်ကြာမှု မရှိအောင် လုပ်ကိုင်ရပါမယ်။ အထူးသဖြင့် ကိုယ်မျှော်မှန်းထားသလို ဖြစ်မလာတဲ့ ကိစ္စတွေ ကြုံရတဲ့အခါမျိုးမှာ စိတ်ဓာတ်မကျဘဲ ပိုပြီး အာရုံစိုက်ကာ မြန်မြန်ဆန်ဆန် ပြီးပြတ်အောင် လုပ်ဆောင်သင့်ပါတယ်။ စိတ်သောကရောက်ပြီး စိတ်ဓာတ်ကျဆင်းနေတာဟာ ဘာကောင်းကျိုးမှ မရှိပါဘူး။ အဆိုးမြင်ဝါဒီတစ်ယောက်လို ဘေးထိုင်ပြီး အပြစ်မြင် တွေးတောမနေပါနဲ့။ ဒါပေမဲ့ ကံကောင်းထောက်မစွာ အောင်မြင်မှုတစ်ခုခု ရပြီဆိုရင်တော့ စိတ်အားထက်သန်စွာနဲ့ အဲဒီလုပ်ငန်းအကြောင်းကိုပဲ ထပ်ခါတလဲလဲ ပြောဆိုတတ်သူ ဖြစ်ပါတယ်။ ဘယ်တော့မှ ထိုင်းထိုင်းမှိုင်းမှိုင်း မနေပါနဲ့၊ သတ္တိကြောင်တာမျိုးလည်း မဖြစ်သင့်ပါဘူး။

အမြဲတမ်း နိုးနိုးကြားကြားနဲ့ ဝီရိယရှိရှိ နေထိုင်ပါ။ ကိုယ့်ကိုယ်ကိုယ် ယုံကြည်မှုအပြည့်ထားပြီး ပျော်ပျော်ရွှင်ရွှင် အလုပ်လုပ်ပါ။ သင်ဟာ ရှေးရိုးဓလေ့တွေကို အရမ်းကြီး ဖက်တွယ်လိုက်နာလေ့ မရှိသူပါ။ ဥပဒေနဲ့အညီ လုပ်ကိုင်ဆောင်ရွက်တတ်သလို ထူးခြားဆန်းသစ်တဲ့ နည်းလမ်းတွေနဲ့ စွန့်စားလုပ်ကိုင်ရတာကိုလည်း လက်မတွန့်တတ်ပါဘူး။ ဝတ်စားဆင်ယင်မှုအပိုင်းမှာတောင် သူများနဲ့မတူဘဲ ထူးခြားဆန်းပြားစွာ ဝတ်ဆင်တတ်သလို ကိုယ်ပိုင်ဟန် (Own Style) အပြည့်ရှိသူ ဖြစ်ပါတယ်။

ကျွန်ုပ်တို့အားလုံးဟာ လူ့အဖွဲ့အစည်းရဲ့ အစိတ်အပိုင်းတစ်ခုအနေနဲ့ အဆင့်အတန်းအလိုက် ယှဉ်တွဲနေထိုင်ကြရတယ်ဆိုတာကို နားလည်ထားဖို့ လိုပါတယ်။ ကိစ္စရပ်တချို့မှာ တွေဝေချီတုံချတုံ ဖြစ်တတ်တာကြောင့် ကိုယ်တာဝန်ယူရမယ့် လုပ်ငန်းတစ်ခုရဲ့ အကျိုးနဲ့ အပြစ်ကို စေ့စေ့စပ်စပ် ဝေဖန်ပိုင်းခြား ဆုံးဖြတ်ချက် မချနိုင်ဘဲ အချိန်တွေ အများကြီး ဖြုန်းတီးပစ်တတ်တာကို ဆင်ခြင်ရပါမယ်။

ကျန်းမာရေးပိုင်းမှာတော့ သွေးလည်ပတ်မှု အားနည်းပြီး လေးလံထိုင်းမှိုင်းကာ ခြေဖျားလက်ဖျားတွေ အေးစက်နေတတ်ပါတယ်။ ဒါကို သက်သာပျောက်ကင်းစေမယ့် အကောင်းဆုံးနည်းလမ်းကတော့ လေကောင်းလေသန့် ရရှိအောင် နေထိုင်တာနဲ့ မိတ်ကောင်းဆွေကောင်းတွေနဲ့ ထိတွေ့ဆက်ဆံတာပါပဲ။ စိတ်ပျော်ရွှင်စရာ ကောင်းတဲ့ အသိုင်းအဝိုင်းနဲ့အတူ လှပတဲ့ သဘာဝရှုခင်းတွေကြား လမ်းလျှောက် အပန်းဖြေတာမျိုး လုပ်ပေးသင့်ပါတယ်။ စိတ်ကူးတွေ ထပ်ခါတလဲလဲ ယဉ်ပြီး အကောင်အထည်မဖော်နိုင်တဲ့ စီမံကိန်းတွေ အတောမသတ် ချမနေပါနဲ့။ ကိုယ်ရောစိတ်ပါ အနားယူပေးပါ။ ဒီလို မျှမျှတတ နေထိုင်သွားမယ်ဆိုရင် သင့်ဘဝဟာ ပိုပြီး ပျော်ရွှင်အေးချမ်းလာပါလိမ့်မယ်။`,`သင်ဟာ အရေးကြီးတဲ့ ကိစ္စတွေမှာ ကိုယ်မျှော်လင့်ထားသလို ဖြစ်မလာတဲ့အခါ စိတ်ပျက်လက်ပျက်ဖြစ်ပြီး အဲဒီကိစ္စတွေကို ဆက်မလုပ်တော့ဘဲ တန့်နွှဲနွှဲ လုပ်နေတတ်တဲ့ မကောင်းတဲ့ စိတ်ထားမျိုး ရှိတတ်ပါတယ်။ လူတိုင်းဟာ ကိုယ်မျှော်လင့်သလိုချည်း ဖြစ်မလာတတ်ကြပါဘူး။ သင် ကူညီဖေးမခဲ့ဖူးတဲ့သူတွေက ကိုယ် အကူအညီလိုအပ်တဲ့အချိန်မှာ သင့်တော်သလို ပြန်မကူညီကြဘူးဆိုပြီး အထင်လွဲ မှားယွင်းစွာ ယူဆတတ်တာမျိုးလည်း ရှိပါတယ်။ ဒါကြောင့် လူတွေကို ကူညီတဲ့အခါ တစ်ဖက်သားဆီက ဘာကျေးဇူးတုံ့ပြန်မှုကိုမှ မမျှော်လင့်ဘဲနဲ့သာ စေတနာသန့်သန့်နဲ့ ဆောင်ရွက်ပေးပါ။ စိတ်ထိခိုက်လွယ်တာ၊ အကြောက်လွန်တာနဲ့ ဘေးအန္တရာယ်တစ်ခုခုကို အမြဲ ကြောက်လန့်နေတတ်တဲ့ အားနည်းချက်တွေလည်း ရှိနေပါတယ်။ အကြံဉာဏ်ရဖို့အတွက် မိတ်ဆွေတွေကို တစ်ယောက်ပြီးတစ်ယောက် ချဉ်းကပ်မေးမြန်းတတ်ပေမဲ့ နောက်ဆုံးမှာတော့ သူတို့ပေးတဲ့ အကြံတွေကို နားမထောင်၊ အသုံးမပြုဘဲ ပစ်ပယ်ထားတတ်တာဟာ တကယ်ကို မကောင်းတဲ့ အလေ့အကျင့်ပါပဲ။

ကိုယ့်မှာ ဒုက္ခရောက်နေတဲ့ အကြောင်းတွေကို လူတကာကို လိုက်လံပြောပြပြီး အခြားသူတွေဆီက ကိုယ်ချင်းစာ သနားမှုကို ခံယူဖို့ မကြိုးစားပါနဲ့။ ဒီလိုလုပ်တာဟာ နောက်ဆုံးမှာ ကိုယ့်ရဲ့ အဆင့်အတန်းနဲ့ ဂုဏ်သိက္ခာကို နိမ့်ကျသွားစေတတ်ပါတယ်။ စိတ်ပြောင်းလဲလွယ်တာနဲ့ စိတ်အားငယ်တတ်တာကို ကိုယ်တိုင်လည်း သိနေတာပဲ မဟုတ်လား။ ဒီလို စိတ်သောကရောက်နေရုံနဲ့ ဘာမှ အသုံးမဝင်တာမို့ ပုံမှန်စိတ်အခြေအနေ ရောက်အောင် အမြဲကြိုးစားပါ။

လူကိုယ်တိုင်ပဲဖြစ်ဖြစ်၊ အလုပ်လုပ်တဲ့အခါမှာပဲဖြစ်ဖြစ် ဘယ်တော့မှ နွေးနွေးကွေးကွေး အေးတိအေးစက် မနေပါနဲ့။ သတ္တိကို မွေးပါ၊ ကိုယ့်ကိုယ်ကိုယ် ယုံကြည်မှု အပြည့်ထားပြီး ဖျတ်ဖျတ်လတ်လတ်၊ သွက်သွက်လက်လက်နဲ့ ရဲရဲဝံ့ဝံ့ လုပ်ကိုင်ဆောင်ရွက်ပါ။ ရက်ရက်ရောရော ကူညီလုပ်ကိုင်ပေးပါ။ ပရမ်းပတာ လွတ်လပ်လွန်းတဲ့ ဘဝမျိုးကို ရှောင်ပြီး စည်းစနစ်တကျ နေထိုင်ဖို့ လိုအပ်ပါတယ်။ သူတစ်ပါး ပေးတဲ့ ကတိတွေထဲမှာ တချို့က တကယ်ဖြစ်လာတတ်ပေမဲ့ ကတိတွေအပေါ်မှာ အရမ်းကြီး ပုံအောပြီး မျှော်လင့်ချက် မထားပါနဲ့၊ လေထဲမှာ တိုက်အိမ်ဆောက်သလို မဖြစ်ပါစေနဲ့။

သင့်အိမ်ထောင်ဖက်က သင့်စိတ်ကို နားလည်သဘောပေါက်ဖို့ ခက်ခဲသလို သင့်ဘက်ကလည်း အိမ်ထောင်ဖက်နဲ့ အဆင်ပြေအောင် ပေါင်းသင်းဆက်ဆံဖို့ ခက်ခဲတတ်တာကို သတိပြုသင့်ပါတယ်။ အိမ်ထောင်ရေးနဲ့ အချစ်ရေးကို သေချာ ထိန်းသိမ်းစောင့်ရှောက်ပါ။ မဟုတ်ရင်တော့ တက်မ မပါတဲ့ လှေတစ်စင်းလို ကာမဂုဏ် အာရုံခံစားမှု သမုဒ္ဒရာကြီးထဲမှာ မျောပါသွားတတ်ပြီး အရှုပ်အထွေး အတွေ့အကြုံတွေ များလာကာ နောက်ဆုံးမှာ သင့်ဘဝ ပိုမိုပျက်စီးသွားရပါလိမ့်မယ်။

အရက်သောက်မိရင် အလွန်အမင်း သွေးဆိုးတတ်ပြီး အရက်ရဲ့ ကျေးကျွန်ဘဝကို ရောက်သွားနိုင်သူ ဖြစ်ပါတယ်။ ကျန်းမာရေး အားနည်းလာပြီး ကြွက်သားတွေ ချည့်နဲ့လာတတ်တာမို့ တစ်ကိုယ်ရေ သန့်ရှင်းရေးကို အထူးဂရုစိုက်ပါ။ ကိုယ်နေထိုင်တဲ့ အိမ်နဲ့ ဝန်းကျင်၊ အဝတ်အစားတွေကို သန့်ရှင်းသပ်ရပ်အောင် ထားပြီး လတ်ဆတ်တဲ့ လေကောင်းလေသန့်နဲ့ နေရောင်ခြည်ကို ရရှိအောင် ကြိုးစားပါ။ ဒါဆိုရင် စိတ်ပိုင်းဆိုင်ရာ တိုးတက်ကောင်းမွန်လာပါလိမ့်မယ်။ အစားအသောက်မှာ အသီးအရွက်၊ ကောက်ပဲသီးနှံနဲ့ သစ်သီးဝလံတွေ ပါဝင်တဲ့ ဓာတ်စာတွေကို အဓိက စားသုံးဖို့ အကြံပြုလိုပါတယ်။ အဲဒီအခါ စိတ်ဓာတ်ခွန်အားတွေ တိုးတက်လာပြီး မိတ်ကောင်းဆွေကောင်းတွေနဲ့အတူ ကျန်းကျန်းမာမာ၊ ပျော်ပျော်ရွှင်ရွှင်နဲ့ ဘဝရဲ့ အရသာအစစ်အမှန်ကို ပြည့်ပြည့်ဝဝ ခံစားရရှိနိုင်ပါလိမ့်မယ်။`],ga=(e,t)=>e[t?0:1],wu=(e,t,a,n)=>e==="strong"?t:e==="weak"?n:a;function Cc(e,t,a){const n=i=>Math.floor(C(i)/30),r=i=>i===2?[4,7,8]:i===4?[5,7,9]:i===6?[3,7,10]:[7],o=(i,c)=>e.planets.flatMap(l=>{if(![0,1,2,4,6,7,8].includes(l.index)||l.index===c)return[];const d=(n(i)-n(l.longitude)+12)%12+1;return d===1?[{planet:l,aspect:0}]:r(l.index).includes(d)?[{planet:l,aspect:d}]:[]}),s=new Set;return[...o(t.longitude),...o(a.longitude,a.index)].filter(({planet:i})=>s.has(i.index)?!1:(s.add(i.index),!0))}function ku(e,t){const a=e.cusps[0],n=e.planets.find(s=>s.name===a?.lords.subLord),r=e.planets.find(s=>s.name===n?.lords.starLord);if(!a||!n||!r)return t?"The Ascendant stellar chain is incomplete.":"လဂ်နက္ခတ်ဆက်ကြောင်းအချက်အလက် မပြည့်စုံသေးပါ။";const o=Math.floor(C(r.longitude)/30);return t?`The Ascendant cusp Sub Lord is ${te(a.lords.subLord,!0)}. It occupies the star of ${te(n.lords.starLord,!0)}, whose lord is placed in zodiac sign ${o+1}. The guidance is selected from that stellar-lord sign.`:`လဂ်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်ဟာ ${a.lords.subLord} ဖြစ်ပြီး ${n.lords.starLord}နက္ခတ်ကို စီးထားပါတယ်။ ${n.lords.starLord}ဟာ ${ne[o]}ရာသီမှာ ရပ်တည်နေတာကြောင့် ဒီရာသီအတွက် သတ်မှတ်ထားတဲ့ ဘဝအောင်မြင်ရေးလမ်းညွှန်ကို ဟောဆိုထားပါတယ်။`}function Su(e,t){const a=e.cusps[0],n=e.planets.find(h=>h.name===a?.lords.subLord);if(!a||!n)return t?"Recalculate the chart with complete birth data.":"မွေးဖွားမှုအချက်အလက်ပြည့်စုံစွာဖြင့် ဇာတာကို ပြန်တွက်ပါ။";const r=h=>Math.floor(C(h)/30),o=Cc(e,a,n).map(h=>h.planet),s=h=>n.index===h||e.planets.some(g=>g.index===h&&(r(n.longitude)-r(g.longitude)+12)%12+1===7),i=s(7),c=s(8),l=r(n.longitude),d=[2,4,8,10].includes(l)?0:[0,5,6,7].includes(l)?1:2,u=bu[(t?0:12)+d*4+(i&&c?0:c?1:i?2:3)],p={0:t?"Sun supports a muscular, strong body and thicker body hair.":"တနင်္ဂနွေရဲ့ အမြင်အယှဉ်ကြောင့် ကြွက်သားစနစ်ကောင်းမွန်ပြီး ကြံ့ခိုင်တဲ့ ကိုယ်ခန္ဓာရှိနိုင်ပါတယ်။ ဆံပင်နဲ့ ကိုယ်ခန္ဓာအမွှေးအမျှင်တွေ ထူထဲတဲ့ဘက်လည်း ပါဝင်နိုင်ပါတယ်။",1:t?"Moon can give a rounder or fuller body, a pale appearance, a longer nose and sharp eyes.":"တနင်္လာရဲ့ အမြင်အယှဉ်ကြောင့် ကိုယ်ခန္ဓာလုံးဝန်းပြည့်ဖြိုးနိုင်ပြီး အသားအရေအနည်းငယ်ဖျော့တော့တတ်ပါတယ်။ နှာတံရှည်တာနဲ့ မျက်လုံးစူးရှထက်မြက်တာမျိုးလည်း ပါလာနိုင်ပါတယ်။",2:t?"Mars supports a muscular and physically strong build.":"အင်္ဂါရဲ့အမြင်အယှဉ်ကြောင့် ကြွက်သားကောင်းမွန်ပြီး ကြံ့ခိုင်သန်မာတဲ့ ကိုယ်ခန္ဓာပုံစံရှိနိုင်ပါတယ်။",4:t?"Jupiter tends to make the body broader and larger.":"ကြာသပတေးရဲ့ အမြင်အယှဉ်ကြောင့် ကိုယ်ခန္ဓာထွားကြိုင်းပြီး ခန့်ညားထည်ဝါတဲ့ဘက်ကို ပိုအားသာနိုင်ပါတယ်။",6:t?"Saturn tends to produce a lean body and thicker body hair.":"စနေဂြိုဟ်ရဲ့ အမြင်အယှဉ်ကြောင့် ကိုယ်ခန္ဓာကြုံလှီသွယ်လျနိုင်ပြီး ဆံပင်နဲ့ အမွှေးအမျှင်တွေထူထဲတတ်ပါတယ်။"},f=o.filter(h=>![7,8].includes(h.index)).map(h=>p[h.index]).filter(Boolean).join(" ");return f?`${u} ${f}`:u}function _u(e,t){const a=e.cusps[0],n=e.planets.find(c=>c.name===a?.lords.subLord);if(!a||!n)return t?"Ascendant data is incomplete.":"လဂ်ဘာဝသန္ဓိအချက်အလက် မပြည့်စုံသေးပါ။";const r=c=>Math.floor(C(c)/30),o=c=>String(c).replace(/\d/g,l=>"၀၁၂၃၄၅၆၇၈၉"[Number(l)]),s=Cc(e,a,n),i=s.length?s.map(({planet:c,aspect:l})=>{const d=te(c.name,t);return l===0?t?`${d} is conjunct`:`${d} ပူးယှဉ်`:l===7?t?`${d} opposition`:`${d} သမသတ်မြင်`:t?`${d} special ${l}th-house aspect`:`${d} ${o(l)} တန့်အထူးမြင်`}).join(t?", ":"၊ "):t?"none":"မတွေ့ပါ";return t?`The first-cusp sub lord is ${te(a.lords.subLord,!0)}, placed in zodiac sign ${r(n.longitude)+1}. Its star lord is ${te(n.lords.starLord,!0)}. Eastern influences to the sub lord: ${i}.`:`လဂ်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်ဟာ ${a.lords.subLord} ဖြစ်ပြီး ${ne[r(n.longitude)]}ရာသီမှာ ရပ်တည်နေပါတယ်။ ၎င်းရဲ့နက္ခတ်သခင်မှာ ${n.lords.starLord} ဖြစ်ပါတယ်။ ဘုတ္တိနက္ခတ်သခင်အပေါ် အမြင်အယှဉ်များမှာ ${i} ဖြစ်ပါတယ်။`}function Co(e,t,a,n,r,o){const s=or;switch(e){case"appearance":return Su(r,a);case"lifeSuccess":{const i=r.planets.find(d=>d.name===r.cusps[0].lords.subLord),c=r.planets.find(d=>d.name===i?.lords.starLord),l=Math.floor(((c?.longitude??0)%360+360)%360/30);return(a?$u:vu)[l]}case"longevity":return s.longevity[t==="strong"?a?6:9:t==="weak"?a?8:11:a?7:10];case"health":return s.health[t==="strong"?a?11:12:t==="weak"?a?13:14:a?15:16];case"wealth":return s.wealth[t==="strong"?a?2:10:t==="weak"?a?6:14:a?4:12];case"career":case"careerChange":return s.topics[t==="strong"?a?0:3:t==="weak"?a?2:5:a?1:4];case"property":return s.property[t==="strong"?a?2:3:t==="weak"?a?8:9:a?4:5];case"vehicle":return s.vehicle[t==="strong"?a?0:1:t==="weak"?a?6:7:a?4:5];case"education":return s.education[t==="strong"?a?68:69:t==="weak"?a?72:73:a?70:71];case"marriage":return s.marriage[t==="strong"?a?1:17:t==="weak"?a?3:19:a?2:18];case"children":return s.topics[t==="strong"?a?6:7:t==="weak"?a?10:11:a?8:9];case"foreignTravel":return s.foreign[t==="strong"?a?0:1:t==="weak"?a?6:7:a?4:5];case"lumpSum":return s.lump[t==="weak"?a?25:29:a?26:30];case"healthPeriods":return s.health[a?56:57];case"propertySale":return ga(t==="strong"?["The 4th-cusp chain favours selling or changing residence more than straightforward acquisition. Check title documents, price and the practical moving plan.","အိမ်အသစ်ဝယ်ယူမှုထက် လက်ရှိအိမ်ရောင်းချခြင်း ဒါမှမဟုတ် နေရာပြောင်းခြင်းဘက် ပိုအားသာနိုင်ပါတယ်ခင်ဗျာ။ အရောင်းအဝယ်ဈေးနှုန်း၊ ပိုင်ဆိုင်မှုစာရွက်စာတမ်းနဲ့ ပြောင်းရွှေ့မယ့်အစီအစဉ်ကို သေချာစစ်ပါ။"]:["The 4th-cusp chain supports establishing or retaining a home. A sale or relocation should still be considered against the price and practical circumstances.","နေအိမ်ကို ဆက်လက်ပိုင်ဆိုင်ပြီး တည်ငြိမ်စွာနေထိုင်နိုင်မယ့်ဘက် ပိုအားသာပါတယ်ခင်ဗျာ။ ရောင်းချမလား၊ နေရာပြောင်းမလားဆိုတာကိုတော့ ရရှိမယ့်ဈေးနှုန်းနဲ့ လက်တွေ့အခြေအနေပေါ်မူတည်ပြီး ဆုံးဖြတ်ပါ။"],a);case"accident":return ga(wu(t,["The chart does not strongly repeat an accident warning. Use ordinary care when travelling, driving or handling sharp tools. Surgery cannot be predicted from this reading alone.","မတော်တဆထိခိုက်မှုကို ထူးထူးခြားခြား သတိပေးနေတဲ့အခြေအနေ မတွေ့ရပါဘူးခင်ဗျာ။ ခရီးသွားတာ၊ ကားမောင်းတာနဲ့ ချွန်ထက်တဲ့ပစ္စည်းတွေ ကိုင်တွယ်တာမှာ ပုံမှန်အတိုင်း သတိထားပါ။ ဒီအဟောတစ်ခုတည်းနဲ့ ခွဲစိတ်ကုသရမယ်လို့ မဆုံးဖြတ်နိုင်ပါဘူး။"],["Some periods call for extra care with travel, driving, sharp tools, heat and strenuous work. An injury or operation is possible, but this reading does not establish that either will happen. If treatment is needed, follow medical advice.","တချို့အချိန်တွေမှာ ခရီးသွားတာ၊ ကားမောင်းတာ၊ ချွန်ထက်တဲ့ပစ္စည်းတွေ ကိုင်တွယ်တာနဲ့ ကိုယ်အားသုံးအလုပ်တွေမှာ ပိုသတိထားသင့်ပါတယ်ခင်ဗျာ။ ထိခိုက်ဒဏ်ရာရခြင်း ဒါမှမဟုတ် ခွဲစိတ်ကုသမှုလိုလာခြင်း ဖြစ်နိုင်ပေမယ့် မဖြစ်မနေကြုံမယ်လို့ ဆိုလိုတာမဟုတ်ပါဘူး။ ကျန်းမာရေးပြဿနာရှိရင် ဆရာဝန်ရဲ့အကြံပြုချက်ကို လိုက်နာပါ။"],["Be more careful with travel, driving, sharp tools, heat and strenuous work, especially when tired or rushed. This is a caution about possible injury, not a prediction that an accident or operation must occur. A doctor should decide whether surgery is needed.","အထူးသဖြင့် ပင်ပန်းနေချိန်၊ အလျင်လိုနေချိန်မှာ ခရီးသွားတာ၊ ကားမောင်းတာ၊ ချွန်ထက်တဲ့ပစ္စည်းနဲ့ မီးအပူကို ကိုင်တွယ်တာ၊ ကိုယ်အားသုံးအလုပ်လုပ်တာတွေမှာ ပိုသတိထားသင့်ပါတယ်ခင်ဗျာ။ ဒါဟာ ထိခိုက်ဒဏ်ရာကို ကြိုတင်ကာကွယ်ဖို့ သတိပေးချက်ဖြစ်ပြီး မတော်တဆမှု သို့မဟုတ် ခွဲစိတ်ကုသမှု မဖြစ်မနေကြုံမယ်လို့ မဆိုလိုပါဘူး။ ခွဲစိတ်ကုသဖို့ လိုမလိုကိုတော့ ဆရာဝန်က ဆုံးဖြတ်ပေးရပါမယ်။"]),a);case"birthRectification":return ga(["Open the birth-time rectification form and enter dated events to calculate a ranked shortlist. No exact time can be inferred from the natal chart alone.","မွေးချိန်မှန်ရှာခြင်းဖောင်တွင် ဖြစ်ရပ်ရက်စွဲများထည့်ပြီး ကိုက်ညီသောအချိန်များကို အဆင့်လိုက်တွက်စစ်ပါ။ မူလဇာတာတစ်ခုတည်းမှ မွေးချိန်အတိအကျ မသတ်မှတ်နိုင်ပါ။"],a);case"gemstone":{const i=a?n.match(/selection is ([^.]+)\./)?.[1]:n.match(/ဇာတာရှင်အတွက် ([^ ]+) ကို/)?.[1];return i?ga([`For this chart, choose ${i} as the best available comparative gemstone. This fallback is an AstroK chart-comparison choice, not a strict KP cusp qualification.`,`ဒီဇာတာအတွက် ရွေးချယ်နိုင်တဲ့ ကျောက်တွေကို နှိုင်းယှဉ်ကြည့်ရာ ${i}က အသင့်တော်ဆုံးဖြစ်လို့ ရွေးပေးပါတယ်ခင်ဗျာ။ ကျောက်ဝတ်ရုံနဲ့ ကံကြမ္မာပြောင်းလဲမယ်လို့တော့ အာမခံမထားပါဘူး။`],a):n}case"natalLottery":{if(!(a?n.startsWith("The chart supports"):n.startsWith("ထီဆုလို ကံစမ်းငွေရနိုင်")))return s.lottery[a?40:43];const c=o.periods?.length?s.lottery[a?42:45].replace("\\(tierText)",s.lottery[a?33:34]):s.lottery[a?41:44],l=a?n.match(/First-choice digit: (\d); Myanmar letter: ([^.]+)\./):n.match(/ဦးစားပေးနံပါတ် ([၀-၉])၊ အက္ခရာ ([^ ]+)/);if(!l)return c;const d=l[1],u=l[2];return c+s.lottery[a?38:39].replace("\\(primaryDigit)",d).replace("\\(primaryLetter)",u).replace("\\(digits)",d).replace("\\(letters)",u)}case"debt":{const i=p=>{const f=new Date(p+Number(r.profile.tz)*36e5);return`${String(f.getUTCDate()).padStart(2,"0")}.${String(f.getUTCMonth()+1).padStart(2,"0")}.${f.getUTCFullYear()}`},c=p=>p.map(f=>`${i(f.start)}${a?" to ":" မှ "}${i(f.end)}${a?"":" အထိ"}`).join(a?", ":"၊ "),l=o.periods.filter(p=>p.kind==="risk"),d=o.periods.filter(p=>p.kind==="repay");if(!l.length)return"";let u=ga([`Periods to watch for debt: ${c(l)}. Expenses or borrowing can rise during these periods. Whatever the reason, avoiding debt where possible is usually the more peaceful choice.`,`အကြွေးတင်နိုင်လို့ သတိထားသင့်တဲ့ကာလတွေက ${c(l)} တို့ဖြစ်ပါတယ်ခင်ဗျာ။ ဒီကာလတွေမှာ အသုံးစရိတ်ကြောင့် အကြွေးတင်တာမျိုးဖြစ်တတ်လို့ ပိုသတိထားပေးပါ။ ဘယ်အကြောင်းကိစ္စကြောင့်ပဲဖြစ်ဖြစ် အကြွေးမထားနိုင်တာက စိတ်ချမ်းသာရာ ပိုရပါတယ်ခင်ဗျာ။`],a);return d.length?u+=ga([`

However, income and gains indicate an ability to repay debt. A more supportive repayment period follows: ${c(d)}. With actual income and a manageable repayment plan, the debt can be reduced during these periods; there is no need for undue worry.`,`

သို့သော် ဇာတာရှင်အနေနဲ့ ဝင်ငွေနဲ့ အကျိုးအမြတ်ပေါ်မူတည်ပြီး အကြွေးကို ပြန်လည်ဆပ်နိုင်စွမ်းရှိပါတယ်ခင်ဗျာ။ အကြွေးဖိအားကာလနောက်ပိုင်း ပြန်လည်ဆပ်နိုင်ဖို့ အားကောင်းတဲ့ကာလတွေက ${c(d)} တို့ဖြစ်ပါတယ်ခင်ဗျာ။ ဒီကာလတွေမှာ ဝင်ငွေနဲ့ကိုက်ညီတဲ့အစီအစဉ်နဲ့ အကြွေးကို ပြန်လည်ဆပ်နိုင်တဲ့အခြေအနေရှိလို့ အလွန်အကျွံစိတ်ပူနေစရာ မလိုပါဘူးခင်ဗျာ။`],a):u+=ga([`

A reliable ability to clear a new debt is not clear enough here. Check actual income and repayments before borrowing.`,`

လက်ရှိဇာတာအရ အကြွေးသစ်ကို ပြန်ဆပ်နိုင်စွမ်း သိသိသာသာမပြတ်သားသေးပါဘူးခင်ဗျာ။ အကြွေးမယူခင် လက်တွေ့ဝင်ငွေနဲ့ လစဉ်ပြန်ဆပ်ရမယ့်ငွေကို သေချာချိန်ဆပေးပါ။`],a),u}default:return n}}const Tu=e=>String(e).replace(/\d/g,t=>"၀၁၂၃၄၅၆၇၈၉"[Number(t)]),Wa=(e,t)=>e?[...new Set(e.levels.flat())].sort((a,n)=>a-n).map(a=>t?String(a):Tu(a)).join(t?", ":"၊ ")||(t?"none":"မတွေ့ပါ"):"-",ot=(e,t)=>{const a=e?.levels.findIndex(n=>n.includes(t))??-1;return a<0?0:Math.max(1,4-a)},ca=(e,t,a)=>t.find(n=>n.planet.name===e.cusps.find(r=>r.number===a)?.lords.subLord),en=(e,t)=>e.replace(/\\\(houses\(profile, isEnglish: (?:true|false)\)\)/g,t.profile??"-").replace(/\\\((\w+)\)/g,(a,n)=>t[n]??"");function xu(e,t,a){const n=or.longevity,r=ca(e,t,1),o=ca(e,t,8);if(!r||!o)return{prediction:n[a?2:3],analysis:n[a?0:1],periods:[]};const s=(T,_)=>_.reduce((b,x)=>b+ot(T,x),0),i=Math.floor((e.cusps[0].longitude%360+360)%360/30),c=[0,3,6,9].includes(i)?11:[1,4,7,10].includes(i)?9:7,l=[...new Set([2,7,c])],d=s(r,[1,3,8]),u=s(r,l);let p=s(r,[6,12]);ot(r,8)>0&&p>0&&(p+=ot(r,8));const f=s(r,[5,9,11]),h=s(o,[1,3,8]),g=s(o,l);let v=d>=6&&u===0&&p<=2?2:d<=1&&(u>=2||p>=4)?0:1;h>=6&&g===0?v===0?v=1:v===1&&f>0&&(v=2):g>=4&&h<=1&&(v===2?v=1:v===1&&f===0&&(v=0)),[r,o].some(T=>[[5,11],[9,11]].some(_=>_.every(b=>ot(T,b)>0)))&&v===0&&(v=1);const y=a?`Ascendant cusp Sub Lord ${te(r.planet.name,!0)} signifies houses ${Wa(r,!0)}.
Eighth-cusp Sub Lord ${te(o.planet.name,!0)} signifies houses ${Wa(o,!0)}.`:`လဂ်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ် ${r.planet.name} က ${Wa(r,!1)} တန့်ဘာဝတွေကို အကျိုးဆောင်ထားပါတယ်။
၈ တန့်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ် ${o.planet.name} က ${Wa(o,!1)} တန့်ဘာဝတွေကို အကျိုးဆောင်ထားပါတယ်။`;return{prediction:n[a?6+(2-v):9+(2-v)],analysis:y,periods:[]}}function Mu(e,t,a){const n=or.health,r=ca(e,t,1),o=ca(e,t,6),s=ca(e,t,8),i=b=>Math.floor((b.longitude%360+360)%360/30),c=i(e.cusps.find(b=>b.number===6)),l=o?.planet.lords.starLord??"-",d=i(e.planets.find(b=>b.name===l)??e.cusps.find(b=>b.number===6)),u=b=>{const x=b===1?r:b===6?o:s;return en(n[a?4:5],{house:b,lord:x?.planet.name??"-",profile:Wa(x,a)})},p=en(n[a?9:10],{lines:[1,6,8].map(u).join(`
`),subLord:o?.planet.name??"-",starLord:l,cuspTheme:n[(a?106:118)+c],starTheme:n[(a?106:118)+d]}),f=[1,5,11].filter(b=>ot(r,b)>0).length,h=[6,8,12].filter(b=>ot(r,b)>0).length,g=n[f>h?a?11:12:h>f?a?13:14:a?15:16],v=o?.planet.index??0;let $=n[(a?78:66)+d];[6,2,4,5].includes(v)&&($+=n[{6:90,2:92,4:94,5:96}[v]+(a?0:1)]);let y="";for(const[b,x]of[[ot(o,6)>0,18],[ot(o,8)>0||ot(s,8)>0,20],[ot(o,12)>0||ot(s,12)>0,22],[ot(o,11)>0||ot(r,11)>0,24]])b&&(y+=n[x+(a?0:1)]);const T=[5,8].includes(d)?0:[6,7,11].includes(d)?1:[9,10].includes(d)?2:3;return{prediction:en(n[a?26:27],{vitality:g,primary:n[(a?106:118)+d],secondary:n[(a?106:118)+c],planet:n[(a?130:139)+v],condition:$,details:y,care:n[(a?98:102)+T]}),analysis:p,periods:[]}}function Du(e,t,a){const n=or.health;ca(e,t,1);const r=ca(e,t,6);ca(e,t,8);const o=e.cusps.find(R=>R.number===6),s=r?.planet.lords.starLord??"-",i=R=>Math.floor((R.longitude%360+360)%360/30),c=i(o),l=i(e.planets.find(R=>R.name===s)??o),d=en(n[a?4:5],{house:6,lord:r?.planet.name??"-",profile:Wa(r,a)}),u=en(n[a?9:10],{lines:d,subLord:r?.planet.name??"-",starLord:s,cuspTheme:n[(a?106:118)+c],starTheme:n[(a?106:118)+l]}),p=Date.now(),f=new Date().setFullYear(new Date().getFullYear()+1),h=Ze(e.planets[1].longitude,e.utc),g=h.find(R=>Date.parse(R.start)<=p&&p<Date.parse(R.end)),v=g?.children.find(R=>Date.parse(R.start)<=p&&p<Date.parse(R.end)),$=v?.children.find(R=>Date.parse(R.start)<=p&&p<Date.parse(R.end));if(!g||!v||!$)return{analysis:u,prediction:n[a?28:29],periods:[]};const y=new Set([g,v,$].flatMap(R=>t.find(I=>I.planet.name===R.lord)?.levels.flat()??[]));let T=en(n[a?30:31],{primary:n[(a?106:118)+l]});for(const[R,I]of[[6,32],[8,34],[12,36],[11,38]])y.has(R)&&(T+=n[I+(a?0:1)]);[6,8,12].some(R=>y.has(R))||(T+=n[a?40:41]);const _=[],b=[],x=(R,I)=>Math.max(0,...I.map(q=>ot(R,q)));for(const R of h)if(!(Date.parse(R.end)<=p||Date.parse(R.start)>=f))for(const I of R.children){if(Date.parse(I.end)<=p||Date.parse(I.start)>=f)continue;const q=t.find(J=>J.planet.name===R.lord),z=t.find(J=>J.planet.name===I.lord);if(!q||!z)continue;const B=[6,8,12],O=[1,5,9,11],U=x(q,B)+x(z,B),V=x(q,O)+x(z,O);for(const J of I.children){const ie=Math.max(p,Date.parse(J.start)),G=Math.min(f,Date.parse(J.end));if(ie>=G)continue;const ce=t.find(H=>H.planet.name===J.lord);ce&&(U>=4&&x(q,B)>0&&x(z,B)>0&&_.push({start:ie,end:G,score:U+x(ce,B),kind:"risk"}),V>=4&&x(q,O)>0&&x(z,O)>0&&b.push({start:ie,end:G,score:V+x(ce,O),kind:"recovery"}))}}const E=R=>R.sort((I,q)=>q.score-I.score||I.start-q.start).slice(0,3).sort((I,q)=>I.start-q.start),S=E(_),M=E(b),w=R=>new Intl.DateTimeFormat("en-GB",{timeZone:"UTC",day:"2-digit",month:"2-digit",year:"numeric"}).format(new Date(R)),D=R=>R.map(I=>`${w(I.start)} – ${w(I.end)}`).join(`
`),N=[];S.length&&N.push(`${n[a?51:52]}
${D(S)}
${n[a?56:57]}`),M.length&&N.push(`${n[a?58:59]}
${D(M)}
${n[a?63:64]}`);const j=N.length?`${T}

${n[a?49:50]}

${N.join(`

`)}`:T;return{analysis:u,prediction:j,periods:[...S,...M].sort((R,I)=>R.start-I.start)}}const _t=e=>String(e).replace(/\d/g,t=>"၀၁၂၃၄၅၆၇၈၉"[Number(t)]),ge=(e,t)=>{const a=e?.levels.findIndex(n=>n.includes(t))??-1;return a<0?0:Math.max(1,4-a)},na=(e,t)=>Math.max(0,...t.map(a=>ge(e,a))),ho=(e,t)=>t.filter(a=>ge(e,a)>0).length,Fe=(e,t,a)=>t.find(n=>n.planet.name===e.cusps.find(r=>r.number===a)?.lords.subLord),Rr=(e,t)=>e&&[...new Set(e.levels.flat())].sort((a,n)=>a-n).map(a=>t?String(a):_t(a)).join(", ")||(t?"none":"မတွေ့ပါ"),zt=(e,t)=>t?te(e,!0):e,Eu=(e,t)=>e.replace(/\\\((\w+)\)/g,(a,n)=>t[n]??"");function Rc(e){return[["career",[2,6,10,11]],["business",[2,7,10,11]],["investment",[2,5,11]],["property",[2,4,11]],["shared_money",[2,8,11]],["fortune_foreign",[2,9,11]],["online_export",[2,12,11]]].filter(([,a])=>e.some(n=>a.every(r=>ge(n,r)>0))).map(([a])=>a)}const Au={career:["ဝန်ထမ်းအလုပ်နဲ့ အသက်မွေးဝမ်းကျောင်း","employment and profession"],business:["စီးပွားရေးနဲ့ မိတ်ဖက်လုပ်ငန်း","business and partnership"],investment:["ရင်းနှီးမြှုပ်နှံမှု","investment and speculation"],property:["အိမ်ခြံမြေ","property and real estate"],shared_money:["အမွေ၊ အာမခံနဲ့ အခြားသူရဲ့ငွေကြေး","inheritance, insurance or shared money"],fortune_foreign:["ကံကောင်းမှုနဲ့ နိုင်ငံခြားအခွင့်အလမ်း","fortune and foreign opportunity"],online_export:["နိုင်ငံခြား၊ Online စနစ်နဲ့ ပို့ကုန်ဝင်ငွေ","foreign, online or export income"]};function Lu(e,t,a){const n=Fe(e,t,10),r=Fe(e,t,2),o=Fe(e,t,6),s=Fe(e,t,11),i=a?"The natal chart is incomplete. Please calculate it again.":"မူလဇာတာအချက်အလက် မပြည့်စုံသေးပါ။ ဇာတာကို ပြန်တွက်ပေးပါ။";if(!n||!r||!o||!s)return{prediction:i,analysis:i};const c=Array.from({length:13},(y,T)=>ge(n,T)*3+Math.max(ge(r,T),ge(o,T),ge(s,T))),l=[["အုပ်ချုပ်ရေး၊ ရုံးလုပ်ငန်းနဲ့ စီမံခန့်ခွဲရေး","administration and management",[6,10],[0,6]],["ကုန်သွယ်ရေး၊ အရောင်းနဲ့ စျေးကွက်ရှာဖွေရေး","trade, sales and marketing",[3,7],[3,5]],["ဘဏ္ဍာရေး၊ စာရင်းကိုင်နဲ့ ငွေကြေးစီမံခန့်ခွဲရေး","finance and accounting",[2,5],[3,4]],["ပညာရေး၊ သင်ကြားရေးနဲ့ အကြံပေးလုပ်ငန်း","education and consulting",[5,9],[4,3]],["နည်းပညာ၊ ဆက်သွယ်ရေးနဲ့ စက်ပိုင်းဆိုင်ရာလုပ်ငန်း","technology, communications and engineering",[3,8],[2,3,7]],["အိမ်ခြံမြေ၊ ဆောက်လုပ်ရေးနဲ့ အဆောက်အအုံဆိုင်ရာလုပ်ငန်း","property and construction",[4,8],[2,6]],["ကျန်းမာရေး၊ ကုသရေးနဲ့ ဝန်ဆောင်မှုလုပ်ငန်း","healthcare and care services",[6,8],[1,2]],["နိုင်ငံခြားဆက်သွယ်ရေး၊ ခရီးသွားနဲ့ သယ်ယူပို့ဆောင်ရေး","international work, travel and logistics",[9,12],[3,7]]].map(([y,T,_,b],x)=>({mmName:y,enName:T,hs:_,ps:b,order:x,score:c[2]+c[10]+c[11]+_.reduce((E,S)=>E+c[S]*2,0)+b.reduce((E,S)=>E+(n.planet.index===S?8:r.planet.index===S?2:0),0)})).sort((y,T)=>T.score-y.score||y.order-T.order),d=l[0],u=l[1],p=c[6]>=c[7],f=a?p?"A salaried or structured role is the stronger route.":"Independent business or client-based work is the stronger route.":p?"ဝန်ထမ်းအဖြစ် ဒါမှမဟုတ် စနစ်တကျဖွဲ့စည်းထားတဲ့ လုပ်ငန်းမှာလုပ်တာက ပိုအကျိုးပေးပါမယ်ခင်ဗျာ။":"ကိုယ်ပိုင်လုပ်ငန်း ဒါမှမဟုတ် ဖောက်သည်နဲ့တိုက်ရိုက်လုပ်ရတဲ့ပုံစံက ပိုအကျိုးပေးပါမယ်ခင်ဗျာ။",h=a?`The strongest occupation group in this natal chart is ${d.enName}. The next suitable path is ${u.enName}. ${f}`:`ဇာတာရှင်အတွက် အဓိကအကျိုးပေးမယ့် အလုပ်အကိုင်က ${d.mmName} ဖြစ်ပါတယ်ခင်ဗျာ။ ဒုတိယဦးစားပေးလုပ်နိုင်တာက ${u.mmName} ဖြစ်ပါတယ်။ ${f}`,g=a?`The 10th-cusp sub lord ${zt(n.planet.name,!0)} is the main occupational indicator. The 2nd, 6th and 11th cusp sub lords are checked for income, service and gain. The leading field is assessed against houses ${d.hs[0]} and ${d.hs[1]}; its chart support score is ${d.score} versus ${u.score} for the next field. House 6 versus house 7 is used to distinguish employment from independent work.`:`၁၀ တန့် ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင် ${n.planet.name} ကို အလုပ်အကိုင်အတွက် အဓိကယူပြီး ၂၊ ၆၊ ၁၁ တန့် ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်တွေကို ဝင်ငွေ၊ အလုပ်နဲ့ အကျိုးအမြတ်အတွက် တိုက်စစ်ထားပါတယ်။ ပထမဦးစားပေးလုပ်ငန်းအတွက် ${d.hs[0]}၊ ${d.hs[1]} တန့်ဘာဝကို တိုက်စစ်ရာ အင်အား ${d.score} ရပြီး ဒုတိယလုပ်ငန်းက ${u.score} ရပါတယ်။ ၆ တန့်နဲ့ ၇ တန့်ကို နှိုင်းယှဉ်ပြီး အလုပ်လုပ်ပုံကို ခွဲထားပါတယ်။`,v=Rc(t).map(y=>Au[y][a?1:0]);return{prediction:`${v.length?a?`The stronger income routes are ${v.join(", ")}. Among occupations, the following fields deserve priority.`:`ဇာတာရှင်အတွက် ဝင်ငွေရနိုင်တဲ့လမ်းကြောင်းတွေထဲမှာ ${v.join("၊ ")} တို့က ပိုအားသာပါတယ်ခင်ဗျာ။ အလုပ်အကိုင်အဖြစ် ရွေးချယ်ရာမှာတော့ အောက်ပါလုပ်ငန်းတွေကို ဦးစားပေးစဉ်းစားနိုင်ပါတယ်။`:a?"No single income route stands out strongly. Consider the suitable occupations below as practical starting points.":"ဝင်ငွေရနိုင်တဲ့လမ်းကြောင်းတစ်ခုတည်း သိသိသာသာမထင်ရှားသေးပါဘူးခင်ဗျာ။ အောက်ပါအကျိုးပေးအလုပ်အကိုင်တွေကို လက်တွေ့အခြေအနေနဲ့ ကိုက်ညီအောင် ရွေးချယ်နိုင်ပါတယ်။"}

${h}`,analysis:g}}function Nu(e,t,a){const n=Object.fromEntries([2,4,5,6,7,9,10,11].map(O=>[O,Fe(e,t,O)])),r=(O,U,V,J)=>{if(!O)return 0;const ie=ge(O,U),G=na(O,V),ce=na(O,J),H=na(O,[8,12]),ae=ie+G+ce;return ie>=3&&G>=2&&ce>0&&ae>H+3?ie===4&&G>=3?10:9:ie>0&&G>0&&ae>H?ie+G>=6?8:7:ie>0&&H>0?ae>=H+2?6:5:ie>0||G>0?H>=3?3:4:H>0?H>=3?0:1:2},o=(O,U,V)=>{if(!O)return 0;const J=ge(O,U),ie=ho(O,V),G=na(O,[8,12]);return J>0&&ie>=2&&G<3?4:J>0&&ie>=1&&G<4?3:J>0&&G<3?2:J>0||ie>0?1:0},s=Rc(t),i=s.includes("property")||s.includes("shared_money"),c=s.length>=3?i?8:6:s.length===2?4:s.length===1?2:0,l=r(n[2],2,[11],[6,10])+r(n[6],6,[10,11],[2])+r(n[10],10,[11,2],[6])+r(n[11],11,[2,10],[6]),d=o(n[4],4,[2,11])+o(n[5],5,[2,11])+o(n[7],7,[2,10,11])+o(n[9],9,[2,11]),u=O=>Math.max(0,...t.map(U=>ge(U,O))),p=u(2)+u(11)+u(4),f=u(8)+u(12),h=p>=9&&f<=3?8:p>=7&&p>=f+3?7:p>=6&&p>f?6:p>=5&&p>=f?5:p>=4&&f<=p+2?4:p>0&&f>p?3:p>0?2:f>0?0:1,g=t.map(O=>ho(O,[2,6,10,11])),v=g.filter(O=>O>=3).length,$=g.filter(O=>O===2).length,y=v>=2?8:v===1&&$>=1?6:v===1?5:$>=2?4:$===1?2:0,T=Math.min(80,Math.max(0,l+d+c+h+y)),_=Date.now(),b=Ze(e.planets[1].longitude,e.utc),x=b.find(O=>Date.parse(O.start)<=_&&_<Date.parse(O.end)),E=x?.children.find(O=>Date.parse(O.start)<=_&&_<Date.parse(O.end)),S=E?.children.find(O=>Date.parse(O.start)<=_&&_<Date.parse(O.end)),M=[x,E,S].filter(Boolean).map(O=>O.lord),w=M.map(O=>t.find(U=>U.planet.name===O)),D=(O,U)=>{if(!O)return 0;const V=ho(O,[2,6,10,11]),J=na(O,[8,12]),ie=na(O,[2,6,10,11]),G=V>=3?J>=3?.75:ie>=3?1:.88:V===2?J>=3?.5:.72:V===1?J>=3?.2:.42:J>0?0:.12;return Math.min(U,Math.max(0,Math.round(U*G)))},N=D(w[0],8)+D(w[1],6)+D(w[2],3),j=Pu(e,t),R=Math.min(20,N+j),I=T>=72?0:T>=64?1:T>=56?2:T>=48?3:T>=40?4:T>=32?5:T>=24?6:7,q=or.wealth,z=Cu({main:l,expansion:d,natal:T,period:R,transit:j,dashaNames:M,c:n},a);return{prediction:Eu(q[a?30:31],{natalEn:q[I],natalMm:q[8+I],retention:q[h>=7?a?16:17:h>=4?a?18:19:a?20:21],activation:q[R>=17?a?22:23:R>=13?a?24:25:R>=9?a?26:27:a?28:29]}),analysis:z}}function Pu(e,t){const a=e.wealthTransitLongitudes;if(!a)return 0;let n=0;for(const r of[4,6,7]){const o=a[r];if(!Number.isFinite(o))continue;const s=bt(o),i=t.find(f=>f.planet.name===s.starLord),c=t.find(f=>f.planet.name===s.subLord),l=na(i,[2,6,10,11]),d=na(c,[2,6,10,11]);if(l<=0||d<=0||l+d<4)continue;const u=Math.floor(o/30),p=r===4?[5,7,9]:r===6?[3,7,10]:[7];[2,6,10,11].some(f=>{const h=Math.floor(e.cusps[f-1].longitude/30);return u===h||p.includes((h-u+12)%12+1)})&&n++}return Math.min(3,n)}function Cu(e,t){const a=s=>s.map(i=>{const c=e.c[i];return c?t?`- Cusp ${i}: Sub Lord ${zt(c.planet.name,!0)}; signifies ${Rr(c,!0)}.`:`- ${_t(i)} တန့် - ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ် ${c.planet.name}၊ အကျိုးဆောင်ဘာဝ ${Rr(c,!1)} တန့်။`:null}).filter(Boolean).join(`
`),n=t?e.main>=32?"The core income, work and gain houses form a strong financial chain.":e.main>=22?"The core financial houses provide moderate support, so steady progress is more likely than sudden wealth.":"The core financial chain is weak or mixed, so income may require more planning and persistence.":e.main>=32?"ဝင်ငွေ၊ အလုပ်နဲ့ အမြတ်ကိုပြတဲ့ အဓိကအကျိုးဆောင််ဘာဝတွေ အားကောင်းကောင်းနဲ့ ချိတ်ဆက်ထားပါတယ်။":e.main>=22?"အဓိကငွေကြေးဓနဥစ္စာဆိုင်ရာ အကျိုးဆောင်ဘာဝတွေက အသင့်အတင့်အားပေးထားလို့ ရုတ်တရက်ချမ်းသာတာမျိုးထက် တဖြည်းဖြည်းနဲ့ ခြေတစ်လှမ်းချင်း၊ လှေကားတစ်ထစ်ချင်း ကြိုးစားရင်း တိုးတက်ကြီးပွားမယ့်ပုံစံဘက်ကို ပိုပြီးအားသာပါတယ်။":"စီးပွားရေးနဲ့ ငွေကြေးကံဇာတာပိုင်းမှာ အဆိုးအကောင်းဒွန်တွဲနေတာကြောင့် ဝင်ငွေမှန်မှန်နဲ့ တည်တည်ငြိမ်ငြိမ်ရရှိဖို့ဆိုရင်စနစ်တကျ စီမံကိန်းချလုပ်ဆောင်တာနဲ့ စိတ်ရှည်သည်းခံမှု ရေရှည်ထားဖိို့ လိုအပ်ပါလိမ့်မယ်။",r=t?e.expansion>=12?" Property, investment and business expansion also receive strong support.":e.expansion>=7?" Property and expansion opportunities are present, but they should be developed gradually.":" Large expansion is less supported, so protecting capital is important.":e.expansion>=12?" အိမ်ခြံမြေ၊ ရင်းနှီးမြှုပ်နှံမှုနဲ့ လုပ်ငန်းတိုးချဲ့ဖို့အတွက် ကံဇာတာ အတော်လေး အားကောင်းနေပါတယ်။":e.expansion>=7?" အိမ်ခြံမြေနဲ့ လုပ်ငန်းတိုးချဲ့ဖို့ အခွင့်အလမ်းရှိပေမယ့် အလျင်မလိုဘဲ တဖြည်းဖြည်းချင်း သွားတာ ပိုစိတ်ချရပါလိမ့်မယ်။":" လုပ်ငန်းကို အကြီးအကျယ် တိုးချဲ့ဖို့ မသင့်သေးပါဘူး၊ ရင်းနှီးထားတဲ့ အရင်းအနှီး မနစ်နာအောင် ထိန်းပြီးတည်ငြိမ်အောင်လုပ်ဖို့က ပိုအရေးကြီးပါတယ်။";let o=t?`Core financial indicators
${a([2,6,10,11])}

Property and growth support
${a([4,5,7,9])}

Overall KP assessment
${n}${r} Natal wealth score: ${e.natal}/80.`:`အဓိကငွေကြေးဘာဝများ
${a([2,6,10,11])}

ပိုင်ဆိုင်မှုနဲ့ တိုးချဲ့နိုင်မှုအထောက်အပံ့
${a([4,5,7,9])}

KP အင်အားသုံးသပ်ချက်
${n}${r} မူလငွေကြေးကံအင်အားက ${_t(e.natal)}/${_t(80)} ဖြစ်ပါတယ်။`;if(e.dashaNames.length===3){const s=t?e.period>=17?"strongly activates":e.period>=13?"clearly supports":e.period>=9?"moderately supports":"does not yet fully activate":e.period>=17?"အားကောင်းစွာ ဖွင့်ပေးနေတယ်":e.period>=13?"သိသိသာသာ အားပေးနေတယ်":e.period>=9?"အသင့်အတင့် အားပေးနေတယ်":"အပြည့်အဝ မဖွင့်ပေးသေးဘူး";o+=t?`

Current Dasa and transit
${zt(e.dashaNames[0],!0)} Maha Dasa, ${zt(e.dashaNames[1],!0)} Bhukti Dasa, ${zt(e.dashaNames[2],!0)} Antara Dasa. This period ${s} the natal wealth promise (${e.period}/20), with ${e.transit}/3 transit confirmations.`:`

လက်ရှိဒသာနဲ့ ကောဇာ
${e.dashaNames[0]} ထူလဒသာ၊ ${e.dashaNames[1]} ဘုတ္တိဒသာ၊ ${e.dashaNames[2]} အန္တရဒသာ။ ဒီကာလက မူလငွေကြေးကံကို ${s}။ လက်ရှိဒသာကာလအင်အား ${_t(e.period)}/${_t(20)} ရှိပြီး ကောဇာအရ ငွေကြေးကံအတည်ပြုချက် ${_t(e.transit)}/${_t(3)} ရှိပါတယ်။`}return o}function Ru(e,t,a){const n=Fe(e,t,6),r=Fe(e,t,2),o=Fe(e,t,11);if(!n||!r||!o)return null;const s=(b,x)=>x.reduce((E,S)=>E+ge(b,S),0),i=s(n,[6,8,12]);if(i<=0)return null;const c=Date.now(),l=new Date().setFullYear(new Date().getFullYear()+5),d=Ze(e.planets[1].longitude,e.utc),u=[],p=[];for(const b of d)if(!(Date.parse(b.end)<=c||Date.parse(b.start)>=l)){for(const x of b.children)if(!(Date.parse(x.end)<=c||Date.parse(x.start)>=l))for(const E of x.children){if(Date.parse(E.end)<=c||Date.parse(E.start)>=l)continue;const S=[b,x,E].map(D=>t.find(N=>N.planet.name===D.lord));if(S.some(D=>!D))continue;const M=S.map(D=>s(D,[6,8,12])),w=S.map(D=>s(D,[2,11]));p.push({start:Date.parse(E.start),end:Date.parse(E.end),danger:M,gain:w}),M.filter((D,N)=>D>w[N]).length>=2&&M.reduce((D,N)=>D+N,0)>w.reduce((D,N)=>D+N,0)&&u.push(p.at(-1))}}if(!u.length)return null;const f=Number(e.profile.tz)||0,h=b=>{const x=new Date(b+f*36e5);return`${String(x.getUTCDate()).padStart(2,"0")}.${String(x.getUTCMonth()+1).padStart(2,"0")}.${x.getUTCFullYear()}`},g=(b,x)=>`${h(Math.max(b.start,x))}${a?" to ":" မှ "}${h(Math.min(b.end,l)-1e3)}${a?"":" အထိ"}`,v=u.slice(0,2).map(b=>g(b,c)).join(a?", ":"၊ ");let $=a?`Periods to watch for debt: ${v}. Expenses or borrowing can rise during these periods. Whatever the reason, avoiding debt where possible is usually the more peaceful choice.`:`အကြွေးတင်နိုင်လို့ သတိထားသင့်တဲ့ကာလတွေက ${v} တို့ဖြစ်ပါတယ်ခင်ဗျာ။ ဒီကာလတွေမှာ အသုံးစရိတ်ကြောင့် အကြွေးတင်တာမျိုးဖြစ်တတ်လို့ ပိုသတိထားပေးပါ။ ဘယ်အကြောင်းကိစ္စကြောင့်ပဲဖြစ်ဖြစ် အကြွေးမထားနိုင်တာက စိတ်ချမ်းသာရာ ပိုရပါတယ်ခင်ဗျာ။`;const y=s(r,[2,11]),T=s(o,[2,11]);if(!(y>0&&T>0&&y+T>i))$+=a?`

A reliable ability to clear a new debt is not clear enough here. Check actual income and repayments before borrowing.`:`

လက်ရှိဇာတာအရ အကြွေးသစ်ကို ပြန်ဆပ်နိုင်စွမ်း သိသိသာသာမပြတ်သားသေးပါဘူးခင်ဗျာ။ အကြွေးမယူခင် လက်တွေ့ဝင်ငွေနဲ့ လစဉ်ပြန်ဆပ်ရမယ့်ငွေကို သေချာချိန်ဆပေးပါ။`;else{$+=a?`

However, income and gains indicate an ability to repay debt.`:`

သို့သော် ဇာတာရှင်အနေနဲ့ ဝင်ငွေနဲ့ အကျိုးအမြတ်ပေါ်မူတည်ပြီး အကြွေးကို ပြန်လည်ဆပ်နိုင်စွမ်းရှိပါတယ်ခင်ဗျာ။`;const b=u[0].end,x=p.filter(E=>E.end>b&&E.gain.filter((S,M)=>S>E.danger[M]).length>=2&&E.gain.reduce((S,M)=>S+M,0)>E.danger.reduce((S,M)=>S+M,0)).slice(0,2);if(x.length){const E=x.map(S=>g(S,b)).join(a?", ":"၊ ");$+=a?` A more supportive repayment period follows: ${E}. With actual income and a manageable repayment plan, the debt can be reduced during these periods; there is no need for undue worry.`:` အကြွေးဖိအားကာလနောက်ပိုင်း ပြန်လည်ဆပ်နိုင်ဖို့ အားကောင်းတဲ့ကာလတွေက ${E} တို့ဖြစ်ပါတယ်ခင်ဗျာ။ ဒီကာလတွေမှာ ဝင်ငွေနဲ့ကိုက်ညီတဲ့အစီအစဉ်နဲ့ အကြွေးကို ပြန်လည်ဆပ်နိုင်တဲ့အခြေအနေရှိလို့ အလွန်အကျွံစိတ်ပူနေစရာ မလိုပါဘူးခင်ဗျာ။`}else $+=a?" A distinct repayment date after the debt-pressure period is not clear in the next five years; set the repayment plan by actual income.":" အကြွေးဖိအားကာလနောက်ပိုင်း ပြန်ဆပ်နိုင်မယ့်ရက်ကို လာမယ့် ၅ နှစ်အတွင်း သီးသန့်မတွေ့ရသေးလို့ လက်တွေ့ဝင်ငွေပေါ်မူတည်ပြီး ပြန်ဆပ်မယ့်အစီအစဉ်ကို ချမှတ်ပေးပါ။"}return{prediction:$,analysis:""}}function ju(e,t,a){const n=Fe(e,t,2),r=Fe(e,t,5),o=Fe(e,t,8),s=Fe(e,t,11),i=a?"The natal chart is incomplete. Please calculate it again.":"မူလဇာတာအချက်အလက် မပြည့်စုံသေးပါ။ ဇာတာကို ပြန်တွက်ပေးပါ။";if(!n||!r||!o||!s)return{prediction:i,analysis:i};const c=(B,O)=>O.reduce((U,V)=>U+ge(B,V),0),l=B=>c(B,[2,5,8,11]),d=B=>ge(B,6)+ge(B,12)*2,u=c(o,[2,8,11])*3+c(n,[8,11])+c(s,[2,8]),p=c(r,[2,5,8,11])*3+c(s,[5,8])+c(n,[5,11]),f=c(s,[2,7,8,11])*2+c(n,[7,8,11])+c(o,[2,11]),h=c(o,[2,8,11])*2+c(s,[2,8,11])*2,v=[["inheritance",u],["lottery",p],["benefit",f],["unexpected",h]].reduce((B,O)=>O[1]>=B[1]?O:B)[0],$=l(n)*2+l(o)*3+l(s)*3+l(r),y=d(n)+d(r)+d(o)*2+d(s)*2,T=(ge(o,8)>0||ge(r,5)>0)&&ge(s,11)>0&&(ge(n,2)>0||ge(s,2)>0),_=$-y,b=!T||_<=0?0:ge(o,8)>=2&&ge(s,11)>=2&&_>=32?3:_>=20?2:1,x=B=>{const O=t.find(V=>V.planet.name===B);if(!O)return-100;let U=ge(O,2)*3+ge(O,8)*3+ge(O,11)*4;return v==="lottery"&&(U+=ge(O,5)*3),v==="benefit"&&(U+=ge(O,7)*2),U-d(O)*2},E=Date.now(),S=new Date().setFullYear(new Date().getFullYear()+10);let M=null;if(b>0)for(const B of Ze(e.planets[1].longitude,e.utc)){if(Date.parse(B.end)<=E||Date.parse(B.start)>=S)continue;const O=x(B.lord);if(!(O<=0))for(const U of B.children){if(Date.parse(U.end)<=E||Date.parse(U.start)>=S)continue;const V=x(U.lord);if(!(V<=0))for(const J of U.children){if(Date.parse(J.end)<=E||Date.parse(J.start)>=S)continue;const ie=x(J.lord);if(ie<=0)continue;const G=O*4+V*3+ie*2,ce=Math.max(E,Date.parse(J.start)),H=Math.min(S,Date.parse(J.end));(!M||G>M.score||G===M.score&&ce<M.start)&&(M={start:ce,end:H,score:G,lords:[B.lord,U.lord,J.lord]})}}}const w={inheritance:["အမွေ သို့မဟုတ် မိသားစုပိုင်ဆိုင်မှုမှ ငွေအဖြစ်ရရှိခြင်း","inheritance or family property converted into money"],lottery:["ထီဆု သို့မဟုတ် ကံစမ်းဆုငွေ","lottery or a prize-based windfall"],benefit:["အကျိုးခံစားခွင့်၊ လက်ဆောင်၊ လျော်ကြေး သို့မဟုတ် အိမ်ထောင်ဖက်/မိတ်ဖက်မှ ရရှိငွေ","a benefit, gift, settlement or partner-supported gain"],unexpected:["မမျှော်လင့်ထားသောငွေဝင်မှု သို့မဟုတ် တစ်ကြိမ်တည်းရရှိငွေ","an unexpected gain or one-time payment"]},D=[["ငွေအစုလိုက်အပြုံလိုက်ရမယ့်ကံ မထင်ရှားသေးခြင်း","no clear lump-sum promise"],["တစ်ကြိမ်တည်း ငွေအနည်းငယ်မှ အလတ်စားရမယ့်အဆင့်","modest one-time gain"],["ငွေပမာဏအသင့်အတင့်များတဲ့အဆင့်","substantial lump sum"],["ငွေပမာဏကြီးမားတဲ့အဆင့်","major lump sum"]],N=Number(e.profile.tz)||0,j=B=>{const O=new Date(B+N*36e5);return`${O.getUTCDate()}.${O.getUTCMonth()+1}.${O.getUTCFullYear()}`},R=M?a?`The strongest upcoming period is ${j(M.start)} to ${j(M.end)} (${M.lords.map(B=>zt(B,!0)).join("–")}).`:`ငွေအစုလိုက်ရနိုင်ခြေ ပိုအားကောင်းတဲ့ကာလက ${j(M.start)} မှ ${j(M.end)} အတွင်း ဖြစ်ပါတယ်ခင်ဗျာ။`:a?"No clearly supportive Dasha–Bhukti–Antara interval appears within the next ten years.":"လာမယ့် ၁၀ နှစ်အတွင်း ငွေအစုလိုက်အပြုံလိုက်ရနိုင်မယ့် ထင်ရှားတဲ့ကာလ မတွေ့ရသေးပါဘူးခင်ဗျာ။",I=a?b===0?"The natal chart does not show a clear promise of receiving a large lump sum.":M?`The natal chart supports a lump-sum gain. The strongest route is ${w[v][1]}, and its likely scale is a ${D[b][1]}.`:"The chart has lump-sum indicators, but without a qualifying period this is not a confirmed yes.":b===0?"မူလဇာတာအရ ငွေအစုလိုက်အပြုံလိုက်ရမယ့်ကံ ထင်ရှားမနေသေးပါဘူးခင်ဗျာ။":M?`ဇာတာရှင်မှာ ငွေအစုလိုက်အပြုံလိုက်ရရှိနိုင်တဲ့ကံ ရှိပါတယ်ခင်ဗျာ။ အားအကောင်းဆုံးရရှိနိုင်တဲ့လမ်းကြောင်းက ${w[v][0]} ဖြစ်ပြီး ရရှိနိုင်တဲ့ပမာဏက ${D[b][0]} ဖြစ်ပါတယ်ခင်ဗျာ။`:"ဇာတာရှင်မှာ ငွေအစုလိုက်ရနိုင်တဲ့ အလားအလာရှိပေမယ့် ဘယ်အချိန်ရမယ်ဆိုတာ မထင်ရှားသေးပါဘူးခင်ဗျာ။",q=a?`${I}

Strongest period
${R}

Even when a gain is promised, houses 6 and 12 can redirect part of it toward debt, disputes or expenses.`:`${I}

အင်အားအကောင်းဆုံးကာလ
${R}${b>0?`

ငွေရလာတဲ့အခါ အကြွေးဆပ်ရတာ၊ အငြင်းပွားမှုဖြေရှင်းရတာနဲ့ အခြားကုန်ကျစရိတ်တွေကြောင့် လက်ထဲကျန်မယ့်ပမာဏ လျော့နိုင်ပါတယ်ခင်ဗျာ။`:""}`,z=a?`The 2nd cusp is used for money held, the 8th for inheritance and unearned or unexpected assets, and the 11th for realised gain. The 5th distinguishes lottery and speculation. Their cusp sub-lords are compared against houses 6 and 12 for debt, dispute and loss pressure. Support ${$}, loss ${y}.`:`၂ တန့်ကို လက်ဝယ်ရရှိငွေနဲ့ စုဆောင်းပိုင်ဆိုင်မှုအတွက်၊ ၈ တန့်ကို အမွေ၊ သူတစ်ပါးပိုင်ငွေကြေးနဲ့ မမျှော်လင့်တဲ့ပိုင်ဆိုင်မှုအတွက်၊ ၁၁ တန့်ကို အကျိုးအမြတ်အမှန်တကယ်ရရှိမှုအတွက် စစ်ထားပါတယ်။ ၅ တန့်နဲ့ ထီ၊ ကံစမ်းမှုလမ်းကြောင်းကို ခွဲခြားပြီး ၆ တန့်၊ ၁၂ တန့်ရဲ့ အကြွေး၊ အငြင်းပွားမှုနဲ့ ဆုံးရှုံးမှုဖိအားကို နှိုင်းယှဉ်ရာ အားပေးချက် ${$}၊ ဆုံးရှုံးမှုဖိအား ${y} ရပါတယ်။`;return{prediction:q,analysis:z}}function Iu(e,t,a){const n=Fe(e,t,10),r=Fe(e,t,6),o=Fe(e,t,11),s=Fe(e,t,7);if(!n)return{prediction:a?"The natal chart is incomplete. Please calculate it again.":"မူလဇာတာအချက်အလက် မပြည့်စုံသေးပါ။ ဇာတာကို ပြန်တွက်ပေးပါ။",analysis:""};const i=[2,6,10,11],c=[3,9],l=[...new Set([5,8,12])],d=Array.from({length:13},(D,N)=>ge(n,N)*2+ge(r,N)+ge(o,N)),u=i.reduce((D,N)=>D+d[N],0),p=c.reduce((D,N)=>D+d[N],0),f=l.reduce((D,N)=>D+d[N],0),h=u*2+p,g=u===0?"weak":h>=f+3?"strong":f>=h+3?"weak":"mixed",v=a?g==="strong"?"Income, service, profession and fulfilment houses are well connected. The chart supports employment, responsibility and steady professional progress.":g==="mixed"?"Career growth is available, but changes of role, delays or uneven recognition may occur. Progress comes through specialization, persistence and well-timed decisions.":"The main career houses are weakly connected. Work is still possible, but the native may need to create opportunities, retrain or change direction before finding stability.":g==="strong"?"အလုပ်အကိုင်ရရှိပြီး တာဝန်ပိုယူရတဲ့နေရာအထိ တိုးတက်နိုင်မယ့် အခွင့်အလမ်းကောင်းရှိပါတယ်ခင်ဗျာ။ ကြိုးစားမှုကို ဆက်ထိန်းနိုင်ရင် ဝင်ငွေလည်း တဖြည်းဖြည်းတိုးနိုင်ပါတယ်။":g==="mixed"?"အလုပ်အကိုင်တိုးတက်နိုင်ပေမယ့် ရာထူးတာဝန်ပြောင်းတာ၊ အသိအမှတ်ပြုခံရဖို့ကြန့်ကြာတာ ဒါမှမဟုတ် တိုးတက်မှုမညီတာမျိုး ရှိနိုင်ပါတယ်။ အထူးပြုကျွမ်းကျင်မှုနဲ့ အချိန်ကိုက်ဆုံးဖြတ်မှုက အရေးကြီးပါတယ်။":"အလုပ်အကိုင်တည်ငြိမ်ဖို့ အချိန်ယူရနိုင်ပါတယ်ခင်ဗျာ။ ကျွမ်းကျင်မှုအသစ်သင်ခြင်း၊ အခွင့်အလမ်းအသစ်ရှာခြင်း ဒါမှမဟုတ် လုပ်ငန်းလမ်းကြောင်းပြောင်းခြင်းကနေ တိုးတက်နိုင်ပါတယ်။",$=i.reduce((D,N)=>D+ge(n,N),0),y=[5,8,12].reduce((D,N)=>D+ge(n,N),0),T=[7,10,11].reduce((D,N)=>D+ge(s,N),0);let _=a?$>y?"The employment and gain houses favour a constructive job change or promotion. Compare confirmed income and responsibilities before accepting.":y>$?"The change and loss houses are prominent. A role ending or forced change is possible in unfavourable Dasha periods; keep an alternative income plan ready.":"Career growth and change indicators are balanced. Confirm the next role before resigning from the present one.":$>y?"အလုပ်ပြောင်းခြင်း ဒါမှမဟုတ် ရာထူးတိုးခြင်းက ဝင်ငွေနဲ့ တိုးတက်မှုအတွက် အကျိုးရှိနိုင်ပါတယ်ခင်ဗျာ။ အလုပ်သစ်ရဲ့ ဝင်ငွေနဲ့ တာဝန်ကို အတည်ပြုပြီးမှ လက်ခံပါ။":y>$?"အလုပ်ရပ်နားရခြင်း ဒါမှမဟုတ် မိမိမရွေးချယ်ဘဲ အလုပ်ပြောင်းရခြင်းမျိုး ကြုံနိုင်ပါတယ်ခင်ဗျာ။ အဲဒီလိုအပြောင်းအလဲဖြစ်လာရင် အသုံးစရိတ်မထိခိုက်အောင် အစားထိုးဝင်ငွေလမ်းကြောင်းကို ကြိုပြင်ထားပါ။":"အလုပ်တိုးတက်မှုနဲ့ အပြောင်းအလဲဘက် အားချင်းနီးနေပါတယ်ခင်ဗျာ။ လက်ရှိအလုပ်က ထွက်မီ အလုပ်သစ်အတည်ပြုချက်ရအောင် စောင့်ပါ။";T>0&&(_+=a?" Partnership or self-employment also has support, subject to costs and contracts.":" မိတ်ဖက်လုပ်ငန်း ဒါမှမဟုတ် ကိုယ်ပိုင်လုပ်ငန်းဘက်မှာလည်း အထောက်အပံ့ရှိပေမယ့် ကုန်ကျစရိတ်နဲ့ စာချုပ်ကို စစ်ပြီးမှ စတင်ပါ။");const b=D=>D.filter(N=>d[N]>0).sort((N,j)=>d[j]-d[N]||N-j),x=[...b(i),...b(c)],E=b(l),S=a?{strong:"strongly promised",mixed:"promised with mixed support and delay factors",weak:"not strongly promised by the principal cusps"}[g]:{strong:"မူလကံဇာတာအားကောင်းပါတယ်",mixed:"အခွင့်အလမ်းရှိပေမယ့် အားပေးချက်နဲ့ နှောင့်နှေးစေတဲ့အချက်တွေ ရောနေပါတယ်",weak:"အဓိကဘာဝသန္ဓိတွေအရ မူလကံဇာတာအားနည်းနေပါတယ်"}[g],M=a?`Foundational natal promise
The 10th cusp Sub Lord is the primary judge. The Sub Lords of 6th cusp and 11th cusp provide confirmation. The chart shows that career progress is ${S}. Supporting houses: ${x.join(", ")||"none"}. Obstructing houses: ${E.join(", ")||"none"}.`:`မူလကံအခြေအနေ
၁၀ တန့်ရဲ့ ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်ကို အဓိကထားပြီး ၆ တန့်နဲ့ ၁၁ တန့်တို့ကို ထပ်မံအတည်ပြုထားပါတယ်။ အလုပ်အကိုင်တိုးတက်မှုဆိုင်ရာ ${S}။ အားပေးနေတဲ့ဘာဝတွေက ${x.map(_t).join(", ")||"မတွေ့ပါ"} ဖြစ်ပြီး၊ နှောင့်နှေးစေတဲ့ဘာဝတွေက ${E.map(_t).join(", ")||"မတွေ့ပါ"} ဖြစ်ပါတယ်။`,w=[10,6,11].map(D=>{const N=Fe(e,t,D);if(!N)return null;const j=[...new Set(N.representatives.map(I=>I.name))];return(a?`The ${D}th cusp Sub Lord is ${zt(N.planet.name,!0)}, it is placed in the Star of ${zt(N.planet.lords.starLord,!0)}, and it signifies houses ${Rr(N,!0)}.`:`${_t(D)} တန့်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်ဟာ ${N.planet.name} ဖြစ်ပြီး ${N.planet.lords.starLord}နက္ခတ်ကို စီးထားကာ ${Rr(N,!1)} တန့်ဘာဝတွေကို အကျိုးဆောင်ထားပါတယ်။`)+(j.length?a?` Under the Rahu/Ketu agency rule, houses delegated through ${j.map(I=>zt(I,!0)).join(", ")} are included as well.`:` ရာဟု/ကိတ်ကိုယ်စားလှယ်စည်းမျဉ်းအရ ${j.join("၊ ")} တို့ရဲ့ဘာဝတွေကိုလည်း ကိုယ်စားလှယ်ဘာဝအဖြစ် ထည့်တွက်ထားပါတယ်။`:"")}).filter(Boolean).join(`
`);return{prediction:`${v}

${_}`,analysis:`${M}

${w}`}}const Js=[0,2,3,4,5,6,7,8,9],Qs=["၀","၁","၂","၃","၄","၅","၆","၇","၈","၉"],mr=["က၊ ခ၊ ဂ","စ၊ ဆ၊ ဇ","ည၊ ဋ၊ ဌ","တ၊ ထ၊ ဒ","န၊ ပ၊ ဖ","ဗ၊ ဘ၊ မ","ယ၊ ရ၊ လ","ဝ၊ သ၊ ဟ"];function Ou(e,t,a){const n=U=>t.find(V=>V.planet.name===e.cusps.find(J=>J.number===U)?.lords.subLord),r=n(5),o=n(2),s=n(8),i=n(11);if(!r||!o||!s||!i){const U=a?"The natal chart is incomplete. Please calculate it again.":"မူလဇာတာအချက်အလက် မပြည့်စုံသေးပါ။ ဇာတာကို ပြန်တွက်ပေးပါ။";return{prediction:U,analysis:U}}const c=(U,V)=>{const J=U.levels.slice(0,4).findIndex(ie=>ie.includes(V));return J<0?0:4-J},l=U=>[2,5,6,8,11].reduce((V,J)=>V+c(U,J),0),d=l(r)*3+l(o)+l(s)+l(i)*2,u=c(r,12)*3+c(o,12)+c(s,12)+c(i,12),f=!(c(r,5)>0&&c(r,11)>0&&(c(r,2)>0||c(o,11)>0))||d<=u?0:c(r,8)>=2&&c(i,11)>=2&&d>=u+24?3:c(r,8)>0&&d>=u+16?2:1,h=U=>e.planets.find(V=>V.name===U||te(V.name,!0).toLowerCase()===String(U).toLowerCase())?.index,g=Array(10).fill(0),v=(U,V)=>{Number.isInteger(U)&&U>=0&&U<Js.length&&(g[Js[U]]+=V)};v(r.planet.index,8),v(h(r.planet.lords.starLord),5),v(o.planet.index,5),v(s.planet.index,4),v(i.planet.index,7),v(h(i.planet.lords.starLord),4);const $=g.map((U,V)=>({score:U,digit:V})).filter(U=>U.score>0).sort((U,V)=>V.score-U.score||U.digit-V.digit).map(U=>U.digit),y=Qs[$[0]],T=$.slice(0,3).map(U=>Qs[U]).join("၊ "),_=r.planet.index*7+i.planet.index*3+o.planet.index,b=mr[(_%mr.length+mr.length)%mr.length],x=b.split("၊")[0].trim(),E=Date.now(),S=new Date(E);S.setFullYear(S.getFullYear()+10);const M=S.getTime(),w=U=>{const V=t.find(J=>J.planet.name===U);return V?l(V)-c(V,12)*3:-100};let D;if(f>0)for(const U of Ze(e.planets[1].longitude,e.utc)){if(Date.parse(U.end)<=E||Date.parse(U.start)>=M)continue;const V=w(U.lord);if(!(V<=0))for(const J of U.children){if(Date.parse(J.end)<=E||Date.parse(J.start)>=M)continue;const ie=w(J.lord);if(!(ie<=0))for(const G of J.children){if(Date.parse(G.end)<=E||Date.parse(G.start)>=M)continue;const ce=w(G.lord);if(ce<=0)continue;const H=V*4+ie*3+ce*2,ae=Math.max(Date.parse(G.start),E),ue=Math.min(Date.parse(G.end),M);(!D||H>D.score||H===D.score&&ae<D.start)&&(D={start:ae,end:ue,score:H,lords:[U.lord,J.lord,G.lord]})}}}const N=Number(e.profile.tz)||0,j=U=>{const V=new Date(U+Math.round(N*36e5));return`${V.getUTCDate()}.${V.getUTCMonth()+1}.${V.getUTCFullYear()}`},R=D?a?`The strongest upcoming Dasha window is ${j(D.start)} to ${j(D.end)} (${D.lords.map(U=>te(U,!0)).join("–")}).`:`ထီကံပိုအားကောင်းနိုင်တဲ့ကာလက ${j(D.start)} မှ ${j(D.end)} အတွင်း ဖြစ်ပါတယ်ခင်ဗျာ။`:a?"No clearly supportive Dasha–Bhukti–Antara interval appears within the next ten years.":"လာမယ့် ၁၀ နှစ်အတွင်း ထီကံအတွက် အထူးအားကောင်းတဲ့ကာလ မတွေ့ရသေးပါဘူးခင်ဗျာ။",I=a?["no clear prize promise","small-prize indicators","medium-prize indicators","large-prize indicators"][f]:["ထီဆုရကံ ထင်ရှားမနေခြင်း","ဆုသေးရနိုင်ခြေ","ဆုလတ်ရနိုင်ခြေ","ဆုကြီးရနိုင်ခြေ"][f],q=f===0?"":a?`

Primary lottery number and letter
For this chart, the first-choice number is ${y} and the first-choice Myanmar letter is ${x}. Other chart-linked digits: ${T}; letter group: ${b}. These markers do not predict a random draw or guarantee a prize.`:`

ရွေးချယ်ထားသော ဂဏန်းနှင့် အက္ခရာ
ဇာတာရှင်အတွက် ဦးစားပေးရွေးထားတဲ့ နံပါတ်က ${y}၊ အက္ခရာက ${x} ဖြစ်ပါတယ်ခင်ဗျာ။ ဆက်စပ်နံပါတ်များက ${T} ဖြစ်ပြီး အက္ခရာအုပ်စုက ${b} ဖြစ်ပါတယ်။ ဒီနံပါတ်နဲ့အက္ခရာတွေက ကျပန်းထီရလဒ်ကို အာမခံတာမဟုတ်ပါဘူးခင်ဗျာ။`,B=(a?f===0?"The natal chart does not show a clear lottery-prize promise.":D?`The natal chart shows some lottery-gain indicators; the strongest tier is ${I}.`:"The chart has lottery-gain indicators, but without a qualifying period this is not a confirmed yes.":f===0?"မူလဇာတာအရ ထီဆုရကံ ထင်ရှားမနေပါဘူးခင်ဗျာ။":D?`ဇာတာရှင်မှာ ထီဆုရနိုင်တဲ့ အလားအလာရှိပြီး ${I} ပိုအားကောင်းပါတယ်ခင်ဗျာ။`:"ဇာတာရှင်မှာ ထီဆုရနိုင်တဲ့ အလားအလာရှိပေမယ့် အချိန်ကာလ မထင်ရှားသေးလို့ ထီဆုရမယ်လို့ မသတ်မှတ်နိုင်သေးပါဘူးခင်ဗျာ။")+(a?`

Timing
`:`

အချိန်ကာလ
`)+R+q,O=a?`The 5th-cusp sub lord ${te(r.planet.name,!0)} is tested for houses 2, 5, 6 and 11; the 8th cusp adds unexpected-gain evidence, while the 12th shows loss pressure. The 2nd, 8th and 11th cusp sub lords confirm the pattern. Support ${d}, loss ${u}. Prize tiers and number/letter tokens are interpretive chart labels, not probabilities.`:`၅ တန့် ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင် ${r.planet.name} ကို ၂၊ ၅၊ ၆၊ ၁၁ တန့်ဘာဝများနဲ့ စစ်ပြီး ၈ တန့်ရဲ့ မမျှော်လင့်တဲ့ငွေဝင်မှု၊ ၁၂ တန့်ရဲ့ ဆုံးရှုံးမှုဖိအားကို နှိုင်းယှဉ်ထားပါတယ်။ ၂၊ ၈၊ ၁၁ တန့် ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်များနဲ့ ထပ်မံတိုက်စစ်ရာ အားပေးချက် ${d}၊ ဆုံးရှုံးမှုဖိအား ${u} ရပါတယ်။ ဆုအရွယ်အစားနဲ့ ဂဏန်းအက္ခရာတွေက ဗေဒင်အရ အညွှန်းသာဖြစ်ပြီး ထီပေါက်နိုင်ခြေရာခိုင်နှုန်း မဟုတ်ပါဘူး။`;return{prediction:B,analysis:O}}function Zs(e,t,a,n="property"){const r=e.cusps.find(G=>G.number===4),o=G=>t.find(ce=>ce.planet.name===G),s=o(r?.lords.subLord),i=o(r?.lords.starLord),c=o(r?.lords.signLord);if(!r||!s||!i||!c)return{analysis:a?"The fourth-cusp data is incomplete.":"၄ တန့်ဘာဝသန္ဓိအချက်အလက် မပြည့်စုံသေးပါ။",prediction:a?"Recalculate the chart with complete birth data.":"မွေးဖွားမှုအချက်အလက်ပြည့်စုံစွာဖြင့် ဇာတာကို ပြန်တွက်ပါ။"};const l=(G,ce)=>{const H=G?.levels.findIndex(ae=>ae.includes(ce))??-1;return H<0?0:Math.max(1,4-H)},d=(G,ce)=>l(G,ce)>0,u=(G,ce)=>ce.every(H=>d(G,H)),p=G=>t.some(ce=>u(ce,G)),f=(G,ce)=>[2,4,11].reduce((H,ae,ue)=>H+(d(G,ae)?ce[ue]:0),0),h=f(s,[10,15,10]),g=f(i,[5,10,5]),v=f(c,[3,4,3]);let $=0;for(const G of t){const ce=d(G,2),H=d(G,4),ae=d(G,11);if($+=ce&&H&&ae?5:H&&(ce||ae)?3:H?1:0,$>=20){$=20;break}}const y=t.find(G=>G.planet.index===2),T=t.find(G=>G.planet.index===5),_=d(y,4)&&(d(y,2)||d(y,11)),b=d(T,4)&&d(T,11),x=t.filter(G=>d(G,4)&&(d(G,2)||d(G,11))).length,E=(_?5:0)+(b?5:0)+(x>=2?5:x===1?3:0),S=[3,8,12].filter(G=>Math.max(l(s,G),l(i,G),l(c,G))>=2),M=S.length*5,w=Math.min(100,Math.max(0,h+g+v+$+E-M)),D=p([2,4,11])||u(s,[2,4,11]),N=p([4,6,11])||u(s,[4,6,11]),j=p([4,8,11])||u(s,[4,8,11]),R=p([4,11,12])||u(s,[4,11,12]),I=G=>String(G).replace(/[0-9]/g,ce=>"၀၁၂၃၄၅၆၇၈၉"[Number(ce)]),q=(G,ce)=>{const H=[...new Set(G.levels.flat())].sort((ae,ue)=>ae-ue);return H.length?H.map(ae=>ce?String(ae):I(ae)).join(", "):ce?"none":"မတွေ့ပါ"},z=S.length?S.map(G=>a?String(G):I(G)).join(", "):a?"none":"မတွေ့ပါ";let B;a?(B=`Primary KP judgement
The 4th-cusp Sub Lord is ${te(r.lords.subLord,!0)} and signifies houses ${q(s,!0)}.`,B+=`
The 4th-cusp Star Lord is ${te(r.lords.starLord,!0)} and signifies houses ${q(i,!0)}.`,B+=`
The 4th-house Sign Lord is ${te(r.lords.signLord,!0)} and signifies houses ${q(c,!0)}.`,B+=`

100-point ownership assessment
- 4th-cusp Sub Lord - ${h}/35
- 4th-cusp Star Lord - ${g}/20
- 4th-house Sign Lord - ${v}/10
- 2-4-11 significator group - ${$}/20
- Supporting factors - ${E}/15
Pressure penalty: -${M}.
Final ownership score: ${w}/100.`,S.length&&(B+=`

Pressure houses
Strong 3/8/12 links appear through houses ${z}. They modify the route of ownership rather than automatically denying it.`),B+=`

Method note: this 100-point scale is an AstroK analytical training framework based on KP significators; it is not a fixed official score printed in the classical KP texts.`):(B=`အဓိက KP သုံးသပ်ချက်
၄ တန့်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်ဟာ ${r.lords.subLord} ဖြစ်ပြီး ${q(s,!1)} တန့်ဘာဝတွေကို အကျိုးဆောင်ထားပါတယ်။`,B+=`
၄ တန့်ဘာဝသန္ဓိကျရောက်ရာ နက္ခတ်သခင်ဂြိုဟ်ဟာ ${r.lords.starLord} ဖြစ်ပြီး ${q(i,!1)} တန့်ဘာဝတွေကို အကျိုးဆောင်ထားပါတယ်။`,B+=`
၄ တန့်ဘာဝသခင်ဂြိုဟ်ဟာ ${r.lords.signLord} ဖြစ်ပြီး ${q(c,!1)} တန့်ဘာဝတွေကို အကျိုးဆောင်ထားပါတယ်။`,B+=`

ပိုင်ဆိုင်မှုအမှတ် ၁၀၀ သုံးသပ်ချက်
- ၄ တန့် ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင် - ${I(h)}/${I(35)}
- ၄ တန့် နက္ခတ်သခင် - ${I(g)}/${I(20)}
- ၄ တန့် ဘာဝသခင် - ${I(v)}/${I(10)}
- ၂-၄-၁၁ အကျိုးဆောင်ဂြိုဟ်အစု - ${I($)}/${I(20)}
- သဘာဝကာရကနဲ့ ထပ်ဆင့်အထောက်အပံ့ - ${I(E)}/${I(15)}
၃-၈-၁၂ ဖိအားအမှတ်နုတ်ခြင်း -${I(M)} မှတ်။
နောက်ဆုံးပိုင်ဆိုင်မှုအင်အား - ${I(w)}/${I(100)}။`,S.length&&(B+=`

အတားအဆီးဘက်မှ သုံးသပ်ချက်
အဓိကဆုံးဖြတ်သူဂြိုဟ်တွေမှာ ${z} တန့်ဘာဝဖိအားတွေ ပါဝင်နေပါတယ်။ ဒီအချက်တွေက ပိုင်ဆိုင်မှုကို လုံးဝပယ်ဖျက်တာမဟုတ်ဘဲ ရရှိပုံ၊ နှောင့်နှေးမှုနဲ့ ကုန်ကျစရိတ်ကို ပြောင်းလဲစေနိုင်ပါတယ်။`),B+=`

နည်းစနစ်မှတ်ချက်။ ။ ဒီအမှတ် ၁၀၀ စနစ်ဟာ KP အကျိုးဆောင်ဘာဝစည်းမျဉ်းတွေကို အခြေခံပြီး လေ့လာသုံးသပ်ရလွယ်အောင် ဖွဲ့စည်းထားတဲ့ AstroK analytical framework ဖြစ်ပါတယ်။ ရိုးရာ KP ကျမ်းမှာ တရားဝင်သတ်မှတ်ထားတဲ့ ပုံသေအမှတ်စနစ်မဟုတ်ပါဘူး။`);const O=a?w>=85?"You have very strong potential to own a home or land. Over time, more than one property may also become possible.":w>=70?"You have good potential to own a home or land and can establish a stable personal residence.":w>=55?"Owning a home is possible, although it is more likely to develop gradually through savings, family assistance or financing.":w>=40?"Home ownership remains possible, but it may take longer and require more than one attempt before becoming established.":"Home ownership potential is limited and may remain dependent on family property, shared ownership or long-term savings.":w>=85?"ဇာတာရှင်ဟာ ကိုယ်ပိုင်နေအိမ် ဒါမှမဟုတ် မြေယာပိုင်ဆိုင်နိုင်မယ့် အလားအလာ အလွန်ကောင်းပါတယ်။ အခြေအနေတိုးတက်လာတာနဲ့အမျှ ပိုင်ဆိုင်မှုတစ်ခုထက်ပိုပြီး ရရှိလာနိုင်ပါတယ်။":w>=70?"ဇာတာရှင်ဟာ ကိုယ်ပိုင်နေအိမ် ဒါမှမဟုတ် မြေယာပိုင်ဆိုင်နိုင်ခြေကောင်းပြီး မိမိအတွက် တည်ငြိမ်တဲ့နေထိုင်ရာတစ်ခုကို တည်ဆောက်နိုင်ပါလိမ့်မယ်။":w>=55?"ကိုယ်ပိုင်နေအိမ်ပိုင်ဆိုင်နိုင်ခြေ ရှိပါတယ်။ ပိုင်ဆိုင်မှုက ရုတ်တရက်ရလာတာမျိုးထက် ကိုယ်ပိုင်စုဆောင်းငွေ၊ မိသားစုအကူအညီ ဒါမှမဟုတ် ငွေကြေးအထောက်အပံ့တစ်ခုခုနဲ့ တဖြည်းဖြည်း အကောင်အထည်ပေါ်လာနိုင်ပါတယ်။":w>=40?"ကိုယ်ပိုင်နေအိမ်ရရှိနိုင်ပေမယ့် အချိန်ပိုယူရနိုင်ပြီး တစ်ကြိမ်တည်းနဲ့ အဆင်ပြေတာမျိုးထက် အကြိမ်ကြိမ်ကြိုးစားပြီးမှ ပိုင်ဆိုင်မှုအဖြစ် တည်ငြိမ်လာနိုင်ပါတယ်။":"ကိုယ်ပိုင်နေအိမ်ရရှိနိုင်မှုက အားနည်းတဲ့ဘက်မှာရှိပြီး မိသားစုပိုင်ဆိုင်မှု၊ ပူးတွဲပိုင်ဆိုင်မှု ဒါမှမဟုတ် ရေရှည်စုဆောင်းမှုကနေ အကောင်အထည်ပေါ်လာနိုင်ပါတယ်။",U=a?w>=70&&b?"You have strong potential to own a personal vehicle and may later upgrade to a more comfortable or valuable vehicle.":w>=55?"You can own a personal vehicle. The first vehicle may be chosen mainly for practical use and affordability.":w>=40?"Vehicle ownership is possible, but it may come gradually through instalments, family assistance or a shared arrangement.":"Personal vehicle ownership potential is limited, so access to a family, work or shared vehicle may appear before sole ownership.":w>=70&&b?"ဇာတာရှင်ဟာ ကိုယ်ပိုင်ယာဉ်ကားပိုင်ဆိုင်နိုင်မယ့် အလားအလာကောင်းပါတယ်။ နောက်ပိုင်းမှာ ပိုမိုသက်တောင့်သက်သာရှိပြီး တန်ဖိုးပိုမြင့်တဲ့ယာဉ်ကားကို ပြောင်းလဲပိုင်ဆိုင်နိုင်ခြေလည်း ရှိပါတယ်။":w>=55?"ဇာတာရှင်ဟာ ကိုယ်ပိုင်ယာဉ်ကား ရရှိပိုင်ဆိုင်နိုင်ပါတယ်။ ပထမဆုံးပိုင်ဆိုင်ရမယ့်ယာဉ်က လက်တွေ့အသုံးလိုအပ်ချက်နဲ့ မိမိတတ်နိုင်တဲ့တန်ဖိုးအပေါ် အဓိကမူတည်နိုင်ပါတယ်။":w>=40?"ယာဉ်ကားပိုင်ဆိုင်နိုင်ခြေ ရှိပေမယ့် အရစ်ကျစနစ်၊ မိသားစုအကူအညီ ဒါမှမဟုတ် ပူးတွဲအသုံးပြုမှုကနေ တဖြည်းဖြည်း အကောင်အထည်ပေါ်လာနိုင်ပါတယ်။":"ကိုယ်ပိုင်ယာဉ်ကားပိုင်ဆိုင်နိုင်မှုက အားနည်းတဲ့ဘက်မှာရှိပြီး ကိုယ်တိုင်သီးသန့်ပိုင်ဆိုင်မှုမတိုင်ခင် မိသားစု၊ အလုပ် ဒါမှမဟုတ် ပူးတွဲယာဉ်ကို အသုံးပြုရတဲ့ပုံစံ အရင်ပေါ်လာနိုင်ပါတယ်။",V=D?a?"Personal savings or family capital is the clearest route to ownership.":"ကိုယ်ပိုင်စုဆောင်းငွေ ဒါမှမဟုတ် မိသားစုအရင်းအနှီးကနေ ပိုင်ဆိုင်မှုရရှိလာနိုင်ခြေ ပိုများပါတယ်။":N?a?"A loan or instalment arrangement is the clearest route to ownership.":"ချေးငွေ ဒါမှမဟုတ် အရစ်ကျစနစ်နဲ့ ပိုင်ဆိုင်မှုရရှိလာနိုင်ခြေ ပိုများပါတယ်။":j?a?"Inheritance, a spouse's resources or shared ownership is the clearest route.":"အမွေ၊ အိမ်ထောင်ဖက်ရဲ့အရင်းအနှီး ဒါမှမဟုတ် ပူးတွဲပိုင်ဆိုင်မှုကနေ ရရှိလာနိုင်ခြေ ပိုများပါတယ်။":R?a?"Ownership is more likely after a major expenditure or a change of residence.":"ငွေကြေးအများအပြားအသုံးပြုပြီးမှ ဒါမှမဟုတ် နေရာပြောင်းရွှေ့ပြီးမှ ပိုင်ဆိုင်မှုရရှိလာနိုင်ခြေ ပိုများပါတယ်။":a?"Ownership is more likely to develop gradually from a combination of savings and available support.":"ကိုယ်ပိုင်စုဆောင်းမှုနဲ့ ရရှိလာမယ့်အကူအညီတွေ ပေါင်းစပ်ပြီး တဖြည်းဖြည်း ပိုင်ဆိုင်လာနိုင်ပါတယ်။",J=n==="vehicle";return{prediction:(J?a?`Vehicle ownership outlook

`:`ယာဉ်ကားပိုင်ဆိုင်မှုအဟော

`:a?`Home ownership outlook

`:`နေအိမ်ပိုင်ဆိုင်မှုအဟော

`)+(J?U:O)+`

`+(a?`Likely route to ownership

`:`ပိုင်ဆိုင်မှုရရှိလာနိုင်မယ့်ပုံစံ

`)+V,analysis:B,score:w}}const Xs={computerEngineering:["computer engineering, electronics or embedded systems","Computer Engineering၊ Electronics ဒါမှမဟုတ် Embedded Systems"],it:["IT, software, data, AI or communication technology","IT၊ Software၊ Data၊ AI ဒါမှမဟုတ် Communication Technology"],engineering:["mechanical, civil or applied engineering","Mechanical၊ Civil ဒါမှမဟုတ် Applied Engineering"],medicine:["medicine, health science, pharmacy or clinical research","ဆေးပညာ၊ ကျန်းမာရေးသိပ္ပံ၊ ဆေးဝါး ဒါမှမဟုတ် Clinical Research"],law:["law, public policy or administration","ဥပဒေ၊ Public Policy ဒါမှမဟုတ် အုပ်ချုပ်ရေး"],accounting:["accounting, commerce or business analytics","Accounting၊ Commerce ဒါမှမဟုတ် Business Analytics"],communication:["languages, writing, communication or media","ဘာသာစကား၊ စာရေးခြင်း၊ Communication ဒါမှမဟုတ် Media"],mathematics:["mathematics, statistics or data","သင်္ချာ၊ စာရင်းအင်း ဒါမှမဟုတ် Data"],teaching:["teaching, education or higher study","သင်ကြားရေး၊ ပညာရေး ဒါမှမဟုတ် အဆင့်မြင့်ပညာ"],finance:["finance, banking or economics","Finance၊ Banking ဒါမှမဟုတ် Economics"],architecture:["architecture or structural design","Architecture ဒါမှမဟုတ် Structural Design"],creative:["graphic design, media or digital content","Graphic Design၊ Media ဒါမှမဟုတ် Digital Content"],research:["research, psychology or deep analytical study","သုတေသန၊ စိတ်ပညာ ဒါမှမဟုတ် နက်နဲတဲ့ခွဲခြမ်းစိတ်ဖြာပညာ"],applied:["an applied or specialized discipline matching demonstrated aptitude","လက်တွေ့ထူးချွန်မှုနဲ့ကိုက်ညီတဲ့ အသုံးချပညာ ဒါမှမဟုတ် အထူးပြုဘာသာ"]},ei={research:["The strongest attainable pattern reaches research, PhD or a deep postgraduate specialization when the matching Dasha and a real opportunity are present.","သက်ဆိုင်ရာဒသာကာလနဲ့ လက်တွေ့အခွင့်အလမ်းရလာရင် သုတေသန၊ PhD ဒါမှမဟုတ် နက်နဲတဲ့ဘွဲ့လွန်အထူးပြုပညာအထိ တက်လှမ်းနိုင်တဲ့အလားအလာရှိပါတယ်။"],postgraduate:["The chart most strongly supports postgraduate study, an advanced professional degree or a specialized diploma after university.","တက္ကသိုလ်ဘွဲ့ပြီးနောက် Master၊ ဘွဲ့လွန်သင်တန်း ဒါမှမဟုတ် အထူးပြု Diploma တစ်ခုအထိ ဆက်လက်တက်နိုင်မှုကို အားအကောင်းဆုံးပြထားပါတယ်။"],university:["University education and completion of a degree or equivalent professional qualification are most clearly supported.","တက္ကသိုလ်အဆင့်ပညာရေးနဲ့ ဘွဲ့ ဒါမှမဟုတ် အလားတူ Professional qualification တစ်ခု ပြီးမြောက်နိုင်မှုကို အထင်ရှားဆုံးပြထားပါတယ်။"],basic:["Completion of basic formal education is clearest; further progress depends on specialization, timing and sustained effort.","ပုံမှန်အခြေခံပညာရေးပြီးမြောက်နိုင်မှုက အထင်ရှားဆုံးဖြစ်ပြီး ပိုမိုဆက်တက်နိုင်မှုက ဘာသာရပ်ရွေးချယ်မှု၊ အချိန်ကာလနဲ့ ဆက်တိုက်ကြိုးစားမှုအပေါ် မူတည်ပါတယ်။"],applied:["Applied education, skills, short courses and staged professional certificates are the more realistic route.","လက်တွေ့အသုံးချပညာ၊ Skill training၊ ကာလတိုသင်တန်းနဲ့ အဆင့်လိုက်ယူနိုင်တဲ့ Professional certificate တွေက ပိုလက်တွေ့ကျတဲ့လမ်းကြောင်းဖြစ်ပါတယ်။"]},ti={research:["Research, a doctorate or an important postgraduate specialization is most likely during this period.","ဒီကာလမှာ သုတေသန၊ ပါရဂူဘွဲ့ ဒါမှမဟုတ် အရေးပါတဲ့ ဘွဲ့လွန်အထူးပြုပညာတစ်ခု ဆက်လုပ်နိုင်ခြေများပါတယ်ခင်ဗျာ။"],foreign:["Overseas study or an international program is most likely during this period.","ဒီကာလမှာ နိုင်ငံခြားပညာသင်ခြင်း ဒါမှမဟုတ် နိုင်ငံတကာသင်တန်းတက်ခြင်း ဖြစ်နိုင်ခြေများပါတယ်ခင်ဗျာ။"],scholarship:["A scholarship, merit selection or higher-study support is most likely during this period.","ဒီကာလမှာ ပညာသင်ဆု ဒါမှမဟုတ် အရည်အချင်းအလိုက် အထောက်အပံ့ရနိုင်ခြေများပါတယ်ခင်ဗျာ။"],exam:["An examination, entrance test or competitive selection is most likely to go well during this period.","ဒီကာလမှာ စာမေးပွဲ၊ ဝင်ခွင့် ဒါမှမဟုတ် ယှဉ်ပြိုင်ရွေးချယ်မှု အောင်မြင်နိုင်ခြေများပါတယ်ခင်ဗျာ။"],admission:["University admission, higher-education progress or graduation is most likely during this period.","ဒီကာလမှာ တက္ကသိုလ်ဝင်ခွင့်၊ အဆင့်မြင့်ပညာတိုးတက်မှု ဒါမှမဟုတ် ဘွဲ့ပြီးမြောက်မှု ဖြစ်နိုင်ခြေများပါတယ်ခင်ဗျာ။"],continuation:["Steady study, course completion or a return to education is most likely during this period.","ဒီကာလမှာ ပညာရေးဆက်လက်သွားနိုင်ခြင်း၊ သင်တန်းပြီးမြောက်ခြင်း ဒါမှမဟုတ် ပြန်လည်ဆက်သင်ခြင်း ဖြစ်နိုင်ခြေများပါတယ်ခင်ဗျာ။"],interruption:["A pause or change of school or subject is possible; it need not be a permanent end to study.","ဒီကာလမှာ ပညာရေးခေတ္တရပ်နားရခြင်း၊ ကျောင်း ဒါမှမဟုတ် ဘာသာရပ်ပြောင်းရခြင်း ဖြစ်နိုင်ပါတယ်ခင်ဗျာ။ ပညာရေးအပြီးတိုင်ဆုံးသွားခြင်းလို့ မဆိုလိုပါဘူး။"]},je=(e,t)=>e[t?0:1],ht=(e,t)=>{const a=e?.levels.findIndex(n=>n.includes(t))??-1;return a<0?0:Math.max(1,4-a)},jr=(e,t)=>t.reduce((a,n)=>a+ht(e,n),0),Lt=(e,t)=>t.filter(a=>ht(e,a)>0).length,fo=(e,t)=>!!e&&t.every(a=>ht(e,a)>0),kt=(e,t)=>t.every(a=>e.some(n=>ht(n,a)>0)),Bu=(e,t)=>{const a=r=>e.has(r),n=r=>r.every(o=>t.has(o));return a(2)&&a(3)&&a(7)&&n([5,9])?"computerEngineering":a(3)&&a(7)&&n([3,5,9])&&(t.has(10)||t.has(11))?"it":a(2)&&a(6)&&n([4,9])?"engineering":(a(2)||a(0)||a(4))&&n([4,5,6,9,10,11])&&(t.has(8)||t.has(12))?"medicine":a(4)&&(a(0)||a(6))&&n([6,9,10,11])?"law":a(3)&&n([2,6,10])?"accounting":a(3)&&n([3,5,9])?"communication":a(3)&&a(6)?"mathematics":a(4)&&n([2,5,9])?"teaching":a(4)&&n([2,11])?"finance":a(5)&&a(2)&&a(6)?"architecture":a(5)&&a(3)?"creative":(a(7)||a(8)||a(4))&&n([5,8,9])?"research":"applied"};function Hu(e,t){const a={};for(const w of[2,4,5,9,10,11])a[w]=t.find(D=>D.planet.name===e.cusps.find(N=>N.number===w)?.lords.subLord);const n=a[4],r=a[9],o=[2,4,5,9,10,11].map(w=>a[w]).filter(Boolean),s=[4,5,9,11,2].map(w=>a[w]).filter(Boolean),i=jr(n,[2,4,5,9,11]),c=jr(n,[3,8,12]),l=i>=c+5&&Lt(n,[4,9,11])>=2?"strong":i>0&&i+2>=c?"conditional":"restricted",d=Array.from({length:13},(w,D)=>ht(n,D)*2+[5,9,11,2].reduce((N,j)=>N+ht(a[j],D),0)),u=[2,4,5,9,11].reduce((w,D)=>w+d[D],0),p=[3,8,12].reduce((w,D)=>w+d[D],0),f=u===0||p>=u*2+3,h=fo(r,[5,8,9,11])||kt(s,[5,8,9,11])&&Lt(r,[5,8,9,11])>=3&&Lt(a[5],[5,8,9,11])>=2,g=fo(r,[5,9,11])&&Lt(n,[4,9,11])>0,v=kt(s,[4,5,9,11])&&Lt(n,[4,9,11])>0&&Lt(r,[9,11])>0,$=kt(s,[2,4,5,11])&&Lt(n,[2,4,5,11])>=2,y=h?"research":g?"postgraduate":v?"university":$?"basic":"applied",T=w=>ht(w,2)+ht(w,4)*4+ht(w,5)*3+ht(w,9)*4+ht(w,10)*2+ht(w,11)*3+[[4,7],[5,5],[9,7],[10,4]].reduce((D,[N,j])=>D+(a[N]?.planet.index===w.planet.index?j:0),0),_=t.slice().sort((w,D)=>T(D)-T(w)||w.planet.index-D.planet.index).map(w=>w.planet.index),b=new Set(_.slice(0,4)),x=new Set(Array.from({length:12},(w,D)=>D+1).filter(w=>kt(o,[w]))),E=Lt(a[10],[4,5,9])>0,S=a[10]?.planet.index,M=[4,5,9].some(w=>a[w]?.planet.index===S);return{cusps:a,planets:t,permission:l,promiseWeak:f,level:y,subject:Bu(b,x),support:i,obstruction:c,exam:kt(o,[4,6,11]),scholarship:kt(o,[6,9,11]),foreign:kt(o,[4,9,11,12])||kt(o,[3,9,11,12]),careerAligned:E||S!=null&&b.has(S)&&M,interrupted:fo(n,[3,8,12])&&Lt(n,[4,9,11])<=1,ranked:_}}function Ku(e,t){const a=je({strong:["The native has a strong capacity to continue education and complete a meaningful qualification.","ဇာတာရှင်ဟာ ပညာရေးကို ကောင်းကောင်းဆက်လက်သင်ယူနိုင်ပြီး အဓိပ္ပာယ်ရှိတဲ့ ပညာအရည်အချင်းတစ်ခုကို ပြီးမြောက်အောင် ရယူနိုင်မယ့်သူဖြစ်ပါတယ်ခင်ဗျာ။"],conditional:["The native can continue education and obtain a useful qualification, although a change of school, subject or study pattern may occur first.","ပညာရေးကို ဆက်လက်သင်ယူပြီး အသုံးဝင်တဲ့ အရည်အချင်းတစ်ခု ရယူနိုင်ပါတယ်ခင်ဗျာ။ မိမိနဲ့ကိုက်ညီတဲ့လမ်းကြောင်းမတွေ့မီ ကျောင်း၊ ဘာသာရပ် ဒါမှမဟုတ် သင်ယူပုံ ပြောင်းလဲရနိုင်ပါတယ်။"],restricted:["Formal education may not follow a long conventional route; practical training and skills learned in stages may be more productive.","ပုံမှန်ဘွဲ့အဆင့်ဆင့်ကို အရှည်ကြီးဆက်သွားမယ့်ပုံစံထက် လက်တွေ့အသုံးချပညာနဲ့ အဆင့်လိုက်သင်ယူရတဲ့ ကျွမ်းကျင်မှုတွေဘက်မှာ ပိုအကျိုးဖြစ်ထွန်းနိုင်ပါတယ်ခင်ဗျာ။"]}[e.permission],t),n=je(e.interrupted?["A pause or change of school or subject is possible. A more suitable route can allow study to resume.","ပညာသင်ကာလမှာ ခေတ္တရပ်နားရတာ၊ ကျောင်း ဒါမှမဟုတ် ဘာသာရပ်ပြောင်းရတာမျိုး ဖြစ်နိုင်ပါတယ်ခင်ဗျာ။ ပိုကိုက်ညီတဲ့လမ်းကြောင်းကနေ ပြန်လည်ဆက်သင်နိုင်ပါတယ်။"]:["The education path can continue steadily, with important stages likely to be completed despite occasional delay.","ပညာရေးလမ်းကြောင်းက ယေဘုယျအားဖြင့် တည်တည်ငြိမ်ငြိမ် ဆက်သွားနိုင်ပါတယ်ခင်ဗျာ။ နှေးကွေးမှုရှိရင်တောင် အရေးကြီးတဲ့အဆင့်ကို ပြီးမြောက်အောင် ဆက်လုပ်နိုင်ပါလိမ့်မယ်။"],t);let r=je(e.exam?["Examination and entrance selection have a better chance during a supportive period.","စာမေးပွဲနဲ့ ဝင်ခွင့်ရွေးချယ်မှုမှာ ရလဒ်ကောင်းရနိုင်တဲ့ အခွင့်အလမ်းရှိပါတယ်ခင်ဗျာ။ စနစ်တကျပြင်ဆင်ပါ။"]:["Examination results depend more on steady preparation and a suitable period.","စာမေးပွဲရလဒ်က ကြိုတင်ပြင်ဆင်မှုနဲ့ အချိန်ကိုက်ကြိုးစားနိုင်မှုအပေါ် ပိုမူတည်ပါတယ်ခင်ဗျာ။"],t);return e.scholarship&&(r+=je([" Scholarship or merit-based support is also possible."," ပညာသင်ဆု ဒါမှမဟုတ် အရည်အချင်းအလိုက် ပညာရေးအထောက်အပံ့ ရရှိနိုင်တဲ့အလားအလာလည်း ရှိပါတယ်။"],t)),e.foreign&&(r+=je([" International or overseas study is also indicated when admission, finance and documents align."," ဝင်ခွင့်၊ ငွေကြေးနဲ့ စာရွက်စာတမ်းကိုက်ညီချိန်မှာ နိုင်ငံခြား ဒါမှမဟုတ် နိုင်ငံတကာဆက်နွယ်ပညာရေးကို ဆက်သွားနိုင်ပါတယ်။"],t)),e.careerAligned&&(r+=je([" The qualification is likely to connect directly with the later career."," ရရှိလာမယ့်ပညာအရည်အချင်းက နောင်အလုပ်အကိုင်မှာ တိုက်ရိုက်အသုံးဝင်နိုင်ပါတယ်။"],t)),t?`Education outlook
${a}

Attainable level
${je(ei[e.level],!0)}

Continuity of education
${n}

Subject and career direction
The most suitable direction is ${je(Xs[e.subject],!0)}.

Examinations, scholarship and overseas study
${r}`:`ပညာရေးအခြေအနေ
${a}

ရနိုင်မယ့်ပညာရေးအဆင့်
${je(ei[e.level],!1)}

ပညာရေးဆက်လက်သွားမယ့်ပုံစံ
${n}

သင့်တော်တဲ့ဘာသာရပ်နဲ့ အသက်မွေးဝမ်းကျောင်း
ဇာတာရှင်နဲ့ အလိုက်ဖက်ဆုံး ပညာရပ်လမ်းကြောင်းက ${je(Xs[e.subject],!1)} ဘက်ဖြစ်ပါတယ်ခင်ဗျာ။

စာမေးပွဲ၊ ပညာသင်ဆုနဲ့ နိုင်ငံခြားပညာရေး
${r}`}function qu(e,t){const a=e.cusps[4],n=a?te(a.planet.name,t):"-",r=a?[...new Set(a.levels.flat())].sort((s,i)=>s-i).join(t?", ":"၊ "):"-",o=e.ranked.slice(0,3).map(s=>te(e.planets.find(i=>i.planet.index===s)?.planet.name||"",t)).join("၊ ");return t?`The fourth-cusp Sub Lord is ${n}. It signifies houses ${r}. Fourth-cusp education support: ${e.support}; obstruction: ${e.obstruction}. The 2nd, 5th, 9th and 11th cusps confirm the attainable level. Leading education planets: ${o}. Exam 4-6-11: ${e.exam?"yes":"no"}; scholarship 6-9-11: ${e.scholarship?"yes":"no"}; foreign education: ${e.foreign?"yes":"no"}.`:`၄ တန့်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်မှာ ${n} ဖြစ်ပါတယ်။ အကျိုးဆောင်ဘာဝများမှာ ${r} ဖြစ်ပါတယ်။ ပညာရေးအားပေးအမှတ် ${e.support}၊ နှောင့်ယှက်အမှတ် ${e.obstruction} ဖြစ်ပြီး ၂၊ ၅၊ ၉၊ ၁၁ တန့်ဘာဝသန္ဓိတွေနဲ့ အတည်ပြုထားပါတယ်။ ပညာရေးအတွက် အဓိကဂြိုဟ်တွေမှာ ${o} ဖြစ်ပါတယ်။ ၄၊ ၆၊ ၁၁ စာမေးပွဲ Formula ${e.exam?"ပြည့်":"မပြည့်"}၊ ၆၊ ၉၊ ၁၁ ပညာသင်ဆု Formula ${e.scholarship?"ပြည့်":"မပြည့်"}၊ နိုင်ငံခြားပညာရေး Formula ${e.foreign?"ပြည့်":"မပြည့်"}ပါတယ်။`}function Uu(e){const t=e.reduce((o,s,i)=>o+jr(s,[2,4,5,6,9,11])*[2,3,4][i],0),a=e.reduce((o,s,i)=>o+jr(s,[3,8,12])*[2,3,4][i],0);if(kt(e,[3,8,12])&&!kt(e,[4,9,11])&&a>t)return{event:"interruption",score:a-t+18};if(!e.every(o=>Lt(o,[2,4,5,6,8,9,11,12])>0))return null;const r=[["research",[5,8,9,11]],["foreign",[4,9,11,12]],["foreign",[3,9,11,12]],["scholarship",[6,9,11]],["exam",[4,6,11]],["admission",[4,9,11]],["continuation",[2,4,5,11]]].find(([,o])=>kt(e,o));return r?{event:r[0],score:t-Math.max(0,Math.trunc(a/2))+r[1].length*5}:null}function Fu(e,t,a){const n=a?"Education-related Periods":"ပညာရေးဆိုင်ရာ အချိန်ကာလများ";if(e.promiseWeak)return n+je([`
A strong date for long formal education is not clear. Practical study, short courses or skills training can still begin when an opportunity is available.`,`
ပုံမှန်ပညာရေးကို အရှည်ကြီးဆက်သွားဖို့ အထူးအားကောင်းတဲ့ကာလ မထင်ရှားသေးပါဘူးခင်ဗျာ။ လက်တွေ့အသုံးချပညာနဲ့ ကျွမ်းကျင်မှုသင်တန်းတွေကို အခွင့်အရေးရလာချိန်မှာ စတင်နိုင်ပါတယ်။`],a);let r;try{r=Ze(t.planets[1].longitude,t.utc)}catch{return n+je([`
The Dasha timeline could not be calculated.`,`
ဒသာအချိန်စဉ် တွက်ချက်၍မရပါ။`],a)}const o=new Map(e.planets.map(f=>[f.planet.name,f])),s=new Map,i=new Date(t.utc),c=(Number(t.profile.tz)||0)*36e5,l=f=>new Date(f+c);for(const f of r)for(const h of f.children)for(const g of h.children){const v=[f,h,g].map(D=>o.get(D.lord));if(v.some(D=>!D))continue;const $=Uu(v);if(!$)continue;const y=Date.parse(g.start),T=Date.parse(g.end),_=l(y+(T-y)/2),b=l(i.getTime());let x=_.getUTCFullYear()-b.getUTCFullYear();(_.getUTCMonth()<b.getUTCMonth()||_.getUTCMonth()===b.getUTCMonth()&&_.getUTCDate()<b.getUTCDate())&&x--;const E={research:21,foreign:16,scholarship:12}[$.event]||5;if(x<E||x>90)continue;const S=$.event==="research"?x>=24&&x<=55?8:2:["foreign","exam"].includes($.event)?x<=40?8:3:["scholarship","admission"].includes($.event)?x<=35?8:2:x<=50?8:3,M=$.score+S,w=s.get($.event);(!w||M>w.score)&&s.set($.event,{event:$.event,start:y,end:T,age:x,score:M})}const d=[...s.values()].sort((f,h)=>f.start-h.start);if(!d.length)return n+je([`
No single period is strong enough to name. Educational progress depends more on opportunities actively chosen at the time.`,`
တိတိကျကျသတ်မှတ်ပေးနိုင်လောက်အောင် ထင်ရှားတဲ့ကာလ မတွေ့ရသေးပါဘူးခင်ဗျာ။ ပညာရေးတိုးတက်မှုဟာ အဲဒီအချိန်မှာ ကိုယ်တိုင်ရွေးချယ်ဖန်တီးတဲ့ အခွင့်အရေးပေါ် ပိုမူတည်ပါတယ်။`],a);const u=f=>{const h=l(f),g=[h.getUTCDate(),h.getUTCMonth()+1,h.getUTCFullYear()].map((v,$)=>$===2?String(v):String(v).padStart(2,"0")).join(".");return a?g:g.replace(/[0-9]/g,v=>"၀၁၂၃၄၅၆၇၈၉"[Number(v)])},p=d.map(f=>{const h=f.age<18?je(["school-age study","အခြေခံကျောင်းပညာရေးအဆင့်"],a):f.age<=30?je(["higher or professional education","အဆင့်မြင့် ဒါမှမဟုတ် အသက်မွေးဝမ်းကျောင်းပညာအဆင့်"],a):f.age<=54?je(["advanced or continuing education","အထူးပြု ဒါမှမဟုတ် ဆက်လက်လေ့လာမှုအဆင့်"],a):je(["returning study or lifelong learning","ပညာပြန်လည်သင်ယူမှုအဆင့်"],a),g=f.end<Date.now();return a?`${u(f.start)} to ${u(Math.max(f.start,f.end-864e5))}. Around age ${f.age}: ${h}${g?" in the past":""}. ${je(ti[f.event],!0)}`:`${u(f.start)} မှ ${u(Math.max(f.start,f.end-864e5))} အတွင်း။ အသက် ${f.age} နှစ်ဝန်းကျင် ${h}${g?" (အတိတ်ကာလ)":""}။ ${je(ti[f.event],!1)}`});return n+`
`+je(["The clearest education periods across the native's life are:","ဇာတာရှင်ရဲ့ဘဝမှာ ပညာရေးနဲ့ပတ်သက်ပြီး အထင်ရှားဆုံးဖြစ်လာနိုင်တဲ့ကာလတွေကို ဖော်ပြပေးထားပါတယ်ခင်ဗျာ။"],a)+`

`+p.join(`

`)}function zu(e,t,a){const n=Hu(e,t);return{natal:{prediction:Ku(n,a),analysis:qu(n,a)},periods:{prediction:Fu(n,e,a),analysis:je(["Education periods are calculated from the complete natal timing sequence and age-appropriate event patterns.","ပညာရေးဆိုင်ရာအချိန်ကာလများကို မူလဇာတာ၏ အချိန်စဉ်တစ်ခုလုံးနှင့် အသက်အရွယ်အလိုက် ဖြစ်နိုင်သည့် ပညာရေးဖြစ်ရပ်များကို ပေါင်းစပ်တွက်ချက်ထားပါသည်။"],a)}}}const ai=[["a firm and balanced build with a dignified face and clear eyes","ကိုယ်ခန္ဓာကျစ်လျစ်ညီညာပြီး မျက်နှာမှာ ဂုဏ်သိက္ခာရှိကာ မျက်လုံးကြည်လင်တဲ့"],["a softer or fuller build, rounded face and gentle eyes","ကိုယ်ခန္ဓာပြည့်ပြည့်၊ မျက်နှာဝိုင်းဝိုင်းနဲ့ မျက်လုံးအေးတဲ့"],["an active, athletic build with firm features and an alert gaze","ကိုယ်ခန္ဓာသန်မာလှုပ်ရှားတက်ကြွပြီး မျက်နှာအနေအထားပြတ်သားတဲ့"],["a youthful, lean build, oval face and quick expression","နုပျိုသွယ်လျပြီး မျက်နှာဘဲဥပုံနဲ့ လျင်မြန်တဲ့အမူအရာရှိတဲ့"],["a well-proportioned to fuller build, open face and expressive eyes","ကိုယ်ခန္ဓာအချိုးကျ သို့မဟုတ် ပြည့်ပြည့်ရှိပြီး မျက်နှာပွင့်လင်းကာ မျက်လုံးအမူအရာကောင်းတဲ့"],["balanced features, an attractive appearance and a pleasant smile","မျက်နှာနဲ့ ကိုယ်ခန္ဓာအချိုးညီပြီး ဆွဲဆောင်မှုရှိကာ အပြုံးချိုတဲ့"],["a lean or bony build, longer face and deeper-set eyes","ကိုယ်ခန္ဓာသွယ်လျ သို့မဟုတ် အရိုးအဆစ်ပေါ်လွင်ပြီး မျက်နှာရှည်ကာ မျက်လုံးနက်တဲ့"],["a distinctive or unconventional appearance that is easily noticed","သာမန်လူတွေနဲ့ မတူဘဲ မြင်တာနဲ့ မှတ်မိလွယ်တဲ့ ထူးခြားသောရုပ်ရည်ရှိတဲ့"],["a compact, restrained appearance with a quiet and observant gaze","ကိုယ်ခန္ဓာသိပ်မထွားဘဲ သပ်ရပ်ငြိမ်သက်ပြီး အကဲခတ်တတ်တဲ့မျက်လုံးရှိတဲ့"]],ni=[["an energetic and decisive bearing","တက်ကြွပြီး ဆုံးဖြတ်ချက်ပြတ်သားတဲ့ ကိုယ်ဟန်ရှိတဲ့"],["a sturdy frame and pleasant broad features","ကိုယ်ထည်ခိုင်မာပြီး မျက်နှာအနည်းငယ်ကျယ်ကာ ကြည့်ကောင်းတဲ့"],["a taller or slender and agile outline","အရပ်အမောင်းမြင့်ဘက် သို့မဟုတ် သွယ်လျပြီး လျင်မြန်သွက်လက်တဲ့"],["soft and rounded features","မျက်နှာနူးညံ့ဝိုင်းဝိုင်းနဲ့ အမူအရာအေးတဲ့"],["a well-built body and broad, confident face","ကိုယ်ခန္ဓာတောင့်တင်းပြီး မျက်နှာကျယ်ကာ ကိုယ့်ကိုယ်ကို ယုံကြည်မှုရှိတဲ့"],["a neat, lean and refined outline","ကိုယ်ခန္ဓာသွယ်လျသပ်ရပ်ပြီး မျက်နှာဘဲဥပုံဘက်နီးတဲ့"],["an upright, symmetrical and pleasing presentation","ကိုယ်ဟန်တည့်မတ်၊ မျက်နှာအချိုးညီပြီး ကြည့်ကောင်းတဲ့"],["strong shoulders and an intense gaze","ပခုံးအနေအထားခိုင်မာပြီး မျက်လုံးအကြည့်အားကောင်းတဲ့"],["a taller, well-proportioned frame and longer face","အရပ်အမောင်းမြင့်ဘက်၊ ကိုယ်ခန္ဓာအချိုးကျပြီး မျက်နှာအနည်းငယ်ရှည်တဲ့"],["a lean, serious and restrained presentation","ကိုယ်ခန္ဓာသွယ်လျပြီး တည်ငြိမ်လေးနက်တဲ့ ရုပ်သွင်ရှိတဲ့"],["a moderate-to-tall frame with an original look","အရပ်အမောင်းအသင့်အတင့်ကနေ မြင့်ဘက်ရှိပြီး ထူးခြားတဲ့ရုပ်သွင်ရှိတဲ့"],["a softer, rounded and compassionate expression","မျက်နှာဝိုင်းဝိုင်းနူးညံ့ပြီး သနားကြင်နာတတ်တဲ့အမူအရာရှိတဲ့"]],Ha=[["leadership, self-respect and independent decisions","ဦးဆောင်လိုမှု၊ ကိုယ့်ဂုဏ်သိက္ခာကို အလေးထားမှုနဲ့ ကိုယ်ပိုင်ဆုံးဖြတ်ချက်ချလိုမှု"],["care, emotional closeness and attachment to family","ဂရုစိုက်တတ်မှု၊ စိတ်ခံစားချက်နီးကပ်လိုမှုနဲ့ မိသားစုကို ခင်တွယ်မှု"],["direct action, courage and quick reactions","ပြတ်သားစွာလုပ်ဆောင်မှု၊ ရဲရင့်မှုနဲ့ တုံ့ပြန်မှုမြန်ခြင်း"],["communication, intelligence and adaptability","ပြောဆိုညှိနှိုင်းတတ်မှု၊ ဉာဏ်မြန်မှုနဲ့ အခြေအနေလိုက်ပြောင်းလဲနိုင်မှု"],["learning, counsel, principle and responsibility","ပညာ၊ အကြံဉာဏ်၊ ကိုယ်ကျင့်တရားနဲ့ တာဝန်ယူလိုမှု"],["affection, sociability and appreciation of beauty","ချစ်ခင်ပြသတတ်မှု၊ လူမှုဆက်ဆံရေးနဲ့ အလှအပကို နှစ်သက်မှု"],["steadiness, patience and a strong sense of duty","တည်ငြိမ်မှု၊ သည်းခံမှုနဲ့ တာဝန်သိစိတ်အားကောင်းမှု"],["an unconventional outlook and willingness to cross familiar boundaries","သာမန်နဲ့မတူတဲ့အမြင်နဲ့ ရင်းနှီးပြီးသားနယ်ပယ်ကို ကျော်လွန်လိုမှု"],["privacy, research and deep reflection","သီးသန့်နေလိုမှု၊ သုတေသနဝါသနာနဲ့ နက်နက်ရှိုင်းရှိုင်းစဉ်းစားမှု"]],pr=[["government, administration or leadership","အစိုးရ၊ အုပ်ချုပ်ရေးနဲ့ ဦးဆောင်မှုဆိုင်ရာလုပ်ငန်း"],["care, hospitality, food or public-facing service","စောင့်ရှောက်ရေး၊ Hospitality၊ အစားအသောက်နဲ့ လူထုဝန်ဆောင်မှုလုပ်ငန်း"],["engineering, mechanics, security, sport or surgery","အင်ဂျင်နီယာ၊ စက်မှုပိုင်း၊ လုံခြုံရေး၊ အားကစားနဲ့ ခွဲစိတ်ဆေးပညာဆိုင်ရာလုပ်ငန်း"],["business, accounting, communication, data or technology","စီးပွားရေး၊ စာရင်းကိုင်၊ ဆက်သွယ်ရေး၊ Data နဲ့ နည်းပညာလုပ်ငန်း"],["education, law, finance or advisory work","ပညာရေး၊ ဥပဒေ၊ ဘဏ္ဍာရေးနဲ့ အကြံပေးလုပ်ငန်း"],["design, arts, beauty, media or hospitality","Design၊ အနုပညာ၊ အလှအပ၊ Media နဲ့ Hospitality လုပ်ငန်း"],["construction, industry, administration or long-term technical work","ဆောက်လုပ်ရေး၊ စက်မှု၊ အုပ်ချုပ်ရေးနဲ့ ရေရှည်နည်းပညာလုပ်ငန်း"],["foreign, online, aviation or emerging technology","နိုင်ငံခြား၊ Online၊ လေကြောင်းနဲ့ နည်းပညာသစ်လုပ်ငန်း"],["research, diagnostics, software, spiritual or specialist technical work","သုတေသန၊ စစ်ဆေးရှာဖွေရေး၊ Software၊ ဓမ္မရေးရာနဲ့ အထူးပြုနည်းပညာလုပ်ငန်း"]],hr={strong:["These qualities are more likely to be expressed constructively inside the marriage.","ဒီစရိုက်တွေကို အိမ်ထောင်ရေးအတွင်း အပြုသဘောနဲ့ အသုံးချနိုင်တဲ့ဘက်က ပိုအားကောင်းပါတယ်ခင်ဗျာ။"],strained:["Under pressure, the same qualities can become stubbornness, withdrawal or sharp disagreement.","ဖိအားများတဲ့အခါ ဒီစရိုက်တွေက ခေါင်းမာခြင်း၊ စိတ်ပိတ်ထားခြင်း ဒါမှမဟုတ် ပြင်းထန်စွာ သဘောထားကွဲလွဲခြင်းဘက်ကို ပြောင်းသွားနိုင်ပါတယ်ခင်ဗျာ။"],other:["The spouse can be warm and cooperative at ease, but becomes reserved or firm under pressure.","ပုံမှန်အချိန်မှာ နွေးထွေးပြီး ပူးပေါင်းဆောင်ရွက်တတ်ပေမယ့် ဖိအားများတဲ့အခါ စိတ်ပိတ်ထားခြင်း ဒါမှမဟုတ် ကိုယ့်ဆုံးဖြတ်ချက်ကို ခိုင်ခိုင်မာမာကိုင်ထားခြင်းမျိုး ရှိနိုင်ပါတယ်ခင်ဗျာ။"]},ri={strong:["The spouse can earn independently, build assets and enter marriage with a sound or steadily improving financial base.","အိမ်ထောင်ဖက်ဟာ သူတစ်ပါးကိုသာ မှီခိုနေရသူမဟုတ်ဘဲ ကိုယ်ပိုင်ဝင်ငွေနဲ့ ပိုင်ဆိုင်မှုကို တည်ဆောက်နိုင်ပြီး ငွေကြေးအခြေခံကောင်း သို့မဟုတ် တဖြည်းဖြည်းတိုးတက်လာမယ့်သူ ဖြစ်ပါတယ်ခင်ဗျာ။"],stable:["The partner's finances are more steady than lavish. Regular work and gradual accumulation are stronger than sudden wealth.","အိမ်ထောင်ဖက်ရဲ့ ငွေကြေးအခြေအနေဟာ အလွန်အကျွံချမ်းသာတဲ့ပုံစံထက် ပုံမှန်ဝင်ငွေရှိပြီး ဖြည်းဖြည်းချင်းစုဆောင်းတိုးတက်မယ့်ပုံစံ ပိုထင်ရှားပါတယ်ခင်ဗျာ။"],strained:["Financial obligations, debt or unstable income can weigh on the partner. Careful budgeting and clear ownership of shared liabilities are necessary.","အိမ်ထောင်ဖက်ဘက်မှာ အကြွေးတာဝန်၊ အသုံးစရိတ်ဖိအား ဒါမှမဟုတ် ဝင်ငွေမတည်ငြိမ်မှု ရှိနိုင်ပါတယ်ခင်ဗျာ။ လက်ထပ်မယ့်အခါ အကြွေးနဲ့ ငွေကြေးတာဝန်တွေကို ရှင်းရှင်းလင်းလင်း သိထားပြီး စနစ်တကျစီမံဖို့လိုပါတယ်။"],mixed:["The spouse can earn and build assets, although recurring obligations slow the pace of accumulation. Finances improve gradually with disciplined management.","အိမ်ထောင်ဖက်မှာ ဝင်ငွေရှာနိုင်မှုနဲ့ ပိုင်ဆိုင်မှုတည်ဆောက်နိုင်မှု ရှိပါတယ်ခင်ဗျာ။ တစ်ဖက်မှာလည်း အသုံးစရိတ်နဲ့ တာဝန်ယူရမှုရှိနေလို့ ငွေကြေးဟာ ဖြည်းဖြည်းချင်း စုဆောင်းတိုးတက်မယ့်ပုံစံဖြစ်ပါတယ်။"]},oi={strong:["Marriage improves joint assets, savings and material stability. Both partners can build a stronger financial position by managing money together.","လက်ထပ်ပြီးနောက် စုဆောင်းငွေ၊ ပိုင်ဆိုင်မှုနဲ့ လူနေမှုတည်ငြိမ်မှု တိုးတက်လာပါမယ်ခင်ဗျာ။ နှစ်ဦးပူးပေါင်းစီမံနိုင်ရင် အရင်ကထက် ပိုကောင်းတဲ့ ငွေကြေးအခြေအနေကို တည်ဆောက်နိုင်ပါတယ်။"],stable:["Marriage supports gradual financial improvement through combined effort rather than an immediate windfall.","လက်ထပ်လိုက်တာနဲ့ ငွေအစုလိုက်အပြုံလိုက်ရမယ့်ပုံစံမဟုတ်ပေမယ့် နှစ်ဦးပေါင်းဝင်ငွေနဲ့ ကြိုးစားမှုကြောင့် ငွေကြေးအခြေအနေ တဖြည်းဖြည်းကောင်းလာနိုင်ပါတယ်ခင်ဗျာ။"],strained:["Marriage can bring additional expenses or shared liabilities before financial improvement. Keep debt, ownership and recurring expenses explicit.","လက်ထပ်ပြီးနောက် ဝင်ငွေတိုးလာတာထက် အသုံးစရိတ်နဲ့ ပူးတွဲတာဝန်တွေ အရင်တိုးလာနိုင်ပါတယ်ခင်ဗျာ။ အကြွေး၊ ပိုင်ဆိုင်မှုနဲ့ လစဉ်အသုံးစရိတ်ကို နှစ်ဦးကြား ရှင်းလင်းစွာခွဲဝေထားဖို့လိုပါတယ်။"],mixed:["After marriage, income and expenses both increase. Joint planning allows savings and assets to grow steadily over time.","လက်ထပ်ပြီးနောက် ဝင်ငွေနဲ့ အသုံးစရိတ် နှစ်မျိုးစလုံးတိုးလာနိုင်ပါတယ်ခင်ဗျာ။ နှစ်ဦးပူးပေါင်းစီမံနိုင်ရင် စုဆောင်းငွေနဲ့ ပိုင်ဆိုင်မှုဟာ အချိန်ကြာလာတာနဲ့အမျှ တဖြည်းဖြည်းတိုးတက်လာပါမယ်။"]},si={strong:["The couple can cooperate, share responsibility and maintain a stable long-term marriage.","နှစ်ဦးသား နားလည်ညှိနှိုင်းပြီး တာဝန်မျှဝေနိုင်တာကြောင့် အိမ်ထောင်ရေးကို ရေရှည်တည်ငြိမ်အောင် ထိန်းသိမ်းနိုင်တဲ့ကံ အားကောင်းပါတယ်ခင်ဗျာ။"],stable:["The relationship is fundamentally sustainable. Ordinary disagreements can be settled when communication and financial responsibility remain clear.","အခြေခံအားဖြင့် အိမ်ထောင်ရေးကို ဆက်လက်ထိန်းသိမ်းနိုင်တဲ့ကံရှိပါတယ်ခင်ဗျာ။ ရံဖန်ရံခါ သဘောထားကွဲလွဲမှုရှိနိုင်ပေမယ့် စကားပြောညှိနှိုင်းမှုနဲ့ ငွေကြေးတာဝန်ကို ရှင်းလင်းစွာထားနိုင်ရင် ပြန်လည်အဆင်ပြေနိုင်ပါတယ်။"],strained:["Family pressure, mistrust, distance or recurring obligations can weaken the bond. Discuss problems directly during difficult periods.","မိသားစုဖိအား၊ ယုံကြည်မှုဆိုင်ရာပြဿနာ၊ အကွာအဝေး ဒါမှမဟုတ် ထပ်တလဲလဲပေါ်လာမယ့် တာဝန်တွေကြောင့် အိမ်ထောင်ရေးအားနည်းနိုင်ပါတယ်ခင်ဗျာ။ အခက်အခဲကြုံတဲ့အခါ ပြဿနာကို ရှောင်မနေဘဲ နှစ်ဦးသား တိုက်ရိုက်ညှိနှိုင်းဖို့လိုပါတယ်။"],mixed:["The marriage can continue, with alternating periods of harmony and disagreement. Clear communication keeps temporary tension from becoming a lasting division.","အိမ်ထောင်ရေးကို ဆက်လက်ထိန်းသိမ်းနိုင်ပေမယ့် နားလည်မှုကောင်းတဲ့အချိန်နဲ့ သဘောထားကွဲလွဲတဲ့အချိန် အလှည့်ကျရှိနိုင်ပါတယ်ခင်ဗျာ။ စကားပြောညှိနှိုင်းမှုကောင်းရင် ယာယီပြဿနာတွေက ရေရှည်အကွာအဝေးဖြစ်မသွားပါဘူး။"]},Re=(e,t)=>e[t?0:1],Yu=(e,t)=>{const a=e?.levels.findIndex(n=>n.includes(t))??-1;return a<0?0:Math.max(1,4-a)},xe=(e,t)=>t.reduce((a,n)=>a+Yu(e,n),0),go=(e,t)=>e>=t+6?"strong":e>t?"stable":t>e+3?"strained":"mixed";function Vu(e,t,a){const n=e.cusps.find(R=>R.number===7),r=R=>t.find(I=>I.planet.name===e.cusps.find(q=>q.number===R)?.lords.subLord),o=r(7);if(!n||!o)return"";const s=r(2),i=r(4),c=r(5),l=r(8),d=r(11),u=r(12),p=2*xe(l,[4,5,8,12])+xe(i,[4,5,8,12])+xe(c,[4,5,8,12])+xe(u,[4,5,8,12]),f=2*xe(l,[2,6,11])+xe(i,[2,6,11])+xe(c,[2,6,11])+xe(u,[2,6,11]),h=2*xe(d,[2,8,11])+xe(s,[2,8,11])+xe(l,[2,8,11]),g=2*xe(d,[5,9,12])+xe(s,[5,9,12])+xe(l,[5,9,12]),v=xe(s,[2,7,11])+xe(o,[2,7,11])+xe(d,[2,7,11]),$=xe(s,[6,8,12])+xe(o,[6,8,12])+xe(d,[6,8,12]),y=go(p,f),T=go(h,g),_=go(v,$),b=R=>t.find(I=>I.planet.name===R)?.planet.index,x=b(n.lords.subLord)??o.planet.index,E=b(o.planet.lords.starLord)??x,S=b(n.lords.signLord)??x,M=(x===7||x===8)&&o.representatives.length?b(o.representatives[0].name)??x:x,w=Math.floor((t.find(R=>R.planet.index===x)?.planet.longitude??0)/30)%12,D=Re(ai[M]||ai[0],a)+(a?"; ":"၊ ")+Re(ni[w]||ni[0],a),N=t.map(R=>({planet:R.planet.index,value:3*xe(R,[4])+2*xe(R,[8,12])+xe(R,[5])})).filter(R=>R.value>0).sort((R,I)=>I.value-R.value||R.planet-I.planet).slice(0,2).map(R=>R.planet),j=N.length?a?`The spouse is most suited to ${Re(pr[N[0]],!0)}${N[1]!=null?` together with ${Re(pr[N[1]],!0)}`:""} and can build a steady career in one of these fields.`:`အိမ်ထောင်ဖက်ဟာ ${Re(pr[N[0]],!1)}${N[1]!=null?`နဲ့ ${Re(pr[N[1]],!1)}`:""}ဘက်မှာ အကျိုးပေးပြီး ဒီနယ်ပယ်တွေထဲက သက်ဆိုင်ရာအလုပ်တစ်ခုနဲ့ အသက်မွေးဝမ်းကျောင်းပြုနိုင်ပါတယ်ခင်ဗျာ။`:Re(["The spouse is adaptable and can work across more than one occupational field.","အိမ်ထောင်ဖက်ဟာ လုပ်ငန်းနယ်ပယ်တစ်ခုတည်းမှာပဲ ကန့်သတ်မနေဘဲ အခြေအနေအလိုက် အလုပ်ပြောင်းလဲလုပ်ကိုင်နိုင်သူ ဖြစ်ပါတယ်ခင်ဗျာ။"],a);return a?`

Spouse's appearance
The spouse is likely to have ${D}, with a noticeable and well-presented overall appearance.

Spouse's temperament
The spouse shows ${Re(Ha[S],!0)} in social life, ${Re(Ha[E],!0)} in personal decisions, and ${Re(Ha[M],!0)} inside the relationship. ${Re(hr[_]||hr.other,!0)}

Spouse's education and work
${j}

Spouse's finances and assets
${Re(ri[y],!0)}

Financial progress after marriage
${Re(oi[T],!0)}

Understanding and family life
${Re(si[_],!0)}`:`

အိမ်ထောင်ဖက်၏ ပုံပန်းသဏ္ဌာန်
အိမ်ထောင်ဖက်ဟာ ${D} ရုပ်ရည်သွင်ပြင်ရှိပြီး လူအများကြားမှာ သတိထားမိလွယ်တဲ့ သပ်ရပ်ကြည့်ကောင်းသူ ဖြစ်ပါတယ်ခင်ဗျာ။

အိမ်ထောင်ဖက်၏ စိတ်နေစိတ်ထား
အိမ်ထောင်ဖက်ဟာ လူမှုဆက်ဆံရေးမှာ ${Re(Ha[S],!1)}၊ ကိုယ်ပိုင်ဆုံးဖြတ်ချက်ချရာမှာ ${Re(Ha[E],!1)}ရှိပြီး အိမ်ထောင်ရေးအတွင်းမှာတော့ ${Re(Ha[M],!1)} ပိုထင်ရှားတဲ့သူ ဖြစ်ပါတယ်ခင်ဗျာ။ ${Re(hr[_]||hr.other,!1)}

အိမ်ထောင်ဖက်၏ ပညာနှင့် အလုပ်အကိုင်
${j}

အိမ်ထောင်ဖက်၏ ငွေကြေးနှင့် ပိုင်ဆိုင်မှု
${Re(ri[y],!1)}

လက်ထပ်ပြီးနောက် ငွေကြေးတိုးတက်မှု
${Re(oi[T],!1)}

လင်မယားနားလည်မှုနှင့် မိသားစုအခြေအနေ
${Re(si[_],!1)}`}const La=(e,t)=>{const a=e?.levels.findIndex(n=>n.includes(t))??-1;return a<0?0:Math.max(1,4-a)},Xe=(e,t)=>t.reduce((a,n)=>a+La(e,n),0),De=(e,t,a)=>e?t:a,ii=e=>String(e).replace(/[0-9]/g,t=>"၀၁၂၃၄၅၆၇၈၉"[Number(t)]);function Gu(e,t,a){const n=_=>e.cusps.find(b=>b.number===_),r=_=>t.find(b=>b.planet.name===n(_)?.lords.subLord),o=r(7),s=[2,11].map(r).filter(Boolean),i=Array.from({length:13},(_,b)=>La(o,b)*2+s.reduce((x,E)=>x+La(E,b),0)),c=[2,7,11],l=[5,8],d=[1,6,10,12],u=_=>_.filter(b=>i[b]>0),p=_=>_.reduce((b,x)=>b+i[x],0),f=p(c),h=p(l),g=p(d),v=f*2+h,$=f===0?"weak":v>=g+3?"strong":g>=v+3?"weak":"mixed",y=_=>_.length?_.map(b=>a?String(b):ii(b)).join(", "):a?"none":"မတွေ့ပါ",T=[7,2,11].map(_=>{const b=n(_),x=r(_);if(!b)return null;const E=x?[...new Set(x.levels.flat())].sort((w,D)=>w-D):[],S=x?.representatives.map(w=>`${a?te(w.name,!0):w.name} (${a?{"ပူးယှဉ်":"conjunction","မြင်":"aspect","ရာသီသခင်":"sign lord"}[w.relationship]||w.relationship:{"မြင်":"အမြင်"}[w.relationship]||w.relationship})`).join(a?", ":"၊ "),M=S?a?`
Node agency included: ${S}.`:`
ရာဟု/ကိတ် ကိုယ်စားလှယ်သုံးသပ်ချက်မှာ ${S} ကိုပါ ထည့်သွင်းတွက်ချက်ထားပါတယ်။`:"";return a?`House ${_} CSL: ${te(b.lords.subLord,!0)}; its star lord is ${te(x?.planet.lords.starLord||b.lords.starLord,!0)}. Signified houses: ${y(E)}.${M}`:`${ii(_)} တန့် ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်မှာ ${b.lords.subLord} ဖြစ်ပြီး ၎င်းရဲ့နက္ခတ်သခင်မှာ ${x?.planet.lords.starLord||b.lords.starLord} ဖြစ်ပါတယ်။ အကျိုးဆောင်ဘာဝများမှာ ${y(E)} ဖြစ်ပါတယ်။${M}`}).filter(Boolean).join(`

`);return a?`KP natal promise is judged first from the House 7 cuspal sub lord; the remaining cusps provide confirming evidence.

${T}

Supporting houses found: ${y([...new Set([...u(c),...u(l)])])}. Obstructing houses found: ${y(u(d))}. Evidence totals — primary ${f}, supportive ${h}, obstructing ${g}. Conclusion: ${{strong:"strong",mixed:"mixed/conditional",weak:"weak"}[$]}.`:`KP မူလစည်းမျဉ်းအရ ၇ တန့် ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ကို အဓိကတရားသူကြီးအဖြစ်ယူပြီး ကျန်ဘာဝသန္ဓိများကို အတည်ပြုချက်အဖြစ် ပေါင်းစပ်ထားပါတယ်။

${T}

တွေ့ရှိတဲ့အထောက်အကူပြုဘာဝများက ${y([...new Set([...u(c),...u(l)])])} ဖြစ်ပြီး အနှောင့်အယှက်ဘာဝများက ${y(u(d))} ဖြစ်ပါတယ်။ အဓိကအင်အား ${f}၊ အထောက်အကူပြုအင်အား ${h}၊ အနှောင့်အယှက်အင်အား ${g} ရရှိပါတယ်။ ထို့ကြောင့် အဟောအခြေအနေမှာ ${{strong:"အားကောင်း",mixed:"အင်အားရောယှက်",weak:"အားနည်း"}[$]} ဖြစ်ပါတယ်။`}function Wu(e,t,a){const n=S=>t.find(M=>M.planet.name===e.cusps.find(w=>w.number===S)?.lords.subLord),r=n(2),o=n(5),s=n(7),i=n(11),c=[r,o,s,i].filter(Boolean),l=Xe(s,[2,7,11]),d=Xe(s,[1,6,10]),u=[2,7,11].filter(S=>La(s,S)>0).length,p=[2,7,11].every(S=>c.some(M=>La(M,S)>0)),f=l>0&&Xe(s,[5])>0&&Xe(o,[7])>0,h=l===0?"restricted":p&&u>=2&&l>d?"strong":"conditional",g=2*Xe(i,[2,5,7,11])+Xe(r,[2,7,11])+Xe(s,[2,7,11]),v=2*Xe(i,[6,8,12])+Xe(r,[6,8,12])+Xe(s,[6,8,12]),$=Xe(s,[6,8,12])+Xe(r,[6,8,12])+Xe(i,[6,8,12]),y=g>0&&g>=v+2?"supportive":v>g?"challenging":"mixed",T=h!=="restricted"&&d>0,_=h!=="restricted"&&g>0&&$>0,b={strong:["Marriage is clearly promised. When the supportive period begins, a serious relationship can proceed to marriage without a major obstruction.","မူလဇာတာအရ အိမ်ထောင်ကျနိုင်တဲ့ကံ ထင်ရှားပါတယ်ခင်ဗျာ။ အကျိုးပေးကာလရောက်လာတဲ့အခါ အလေးအနက်ထားရမယ့် အချစ်ရေးတစ်ခုကနေ အိမ်ထောင်ရေးအထိ အခက်အခဲကြီးမားစွာမရှိဘဲ ရောက်ရှိနိုင်ပါတယ်။"],conditional:["Marriage is promised, although the decision may take time because of work, family responsibilities or hesitation. The opportunity becomes more definite during a supportive period.","မူလဇာတာအရ အိမ်ထောင်ပြုကံရှိပါတယ်ခင်ဗျာ။ ဒါပေမယ့် အလုပ်တာဝန်၊ မိသားစုအခြေအနေ ဒါမှမဟုတ် ကိုယ်တိုင်ဆုံးဖြတ်ချက်ချဖို့ အချိန်ယူရတာကြောင့် အိမ်ထောင်ရေးအနည်းငယ်နောက်ကျနိုင်ပါတယ်။ အကျိုးပေးကာလရောက်လာချိန်မှာ အိမ်ထောင်ရေးအခွင့်အလမ်း ပိုမိုပြတ်သားလာပါမယ်။"],restricted:["The marriage promise is weak. Relationships may arise, but turning one into a stable marriage can be difficult and requires a careful choice of partner and timing.","မူလဇာတာမှာ အိမ်ထောင်ပြုကံအားနည်းပါတယ်ခင်ဗျာ။ အချစ်ရေးအခွင့်အလမ်းတွေ ရှိလာနိုင်ပေမယ့် တည်ငြိမ်တဲ့အိမ်ထောင်ရေးအဖြစ် ရောက်ရှိဖို့ အခက်အခဲများနိုင်တာကြောင့် လက်တွဲဖော်ရွေးချယ်မှုနဲ့ အချိန်ကာလကို သေချာဂရုစိုက်ရပါမယ်။"]},x={supportive:["Married life is supportive and sustainable. The couple can share responsibilities, solve disagreements and build a stable family together.","အိမ်ထောင်ပြုပြီးနောက် နှစ်ဦးသား တာဝန်မျှဝေပြီး ပြဿနာတွေကို အတူတကွဖြေရှင်းနိုင်ပါမယ်။ မိသားစုဘဝတည်ငြိမ်ပြီး ရေရှည်လက်တွဲနိုင်တဲ့ကံ အားကောင်းပါတယ်ခင်ဗျာ။"],challenging:["Married life can face recurring disagreement, distance, mistrust or financial and family pressure. Clear communication and firm boundaries are needed to keep the relationship stable.","အိမ်ထောင်ပြုပြီးနောက် သဘောထားကွဲလွဲမှု၊ အကွာအဝေး၊ ယုံကြည်မှုအားနည်းခြင်း ဒါမှမဟုတ် ငွေကြေးနဲ့ မိသားစုတာဝန်ဖိအားတွေ ထပ်တလဲလဲကြုံနိုင်ပါတယ်ခင်ဗျာ။ ပြဿနာကို မရှောင်ဘဲ တိုက်ရိုက်ညှိနှိုင်းမှသာ အိမ်ထောင်ရေးတည်ငြိမ်ပါမယ်။"],mixed:["Married life has both harmonious and difficult phases. The relationship remains stable when both partners discuss money, family duties and expectations openly.","အိမ်ထောင်ရေးမှာ နားလည်မှုကောင်းတဲ့ကာလနဲ့ သဘောထားကွဲလွဲတဲ့ကာလ အလှည့်ကျဖြစ်နိုင်ပါတယ်ခင်ဗျာ။ ငွေကြေး၊ မိသားစုတာဝန်နဲ့ နှစ်ဦးသားမျှော်လင့်ချက်တွေကို ကြိုတင်ညှိနှိုင်းထားနိုင်ရင် အိမ်ထောင်ရေးကို တည်ငြိမ်အောင် ထိန်းသိမ်းနိုင်ပါမယ်။"]};let E=De(a,`Marriage promise
`,`အိမ်ထောင်ရေးမူလကံ
`)+b[h][a?0:1];return h!=="restricted"&&(T&&(E+=De(a,`

Delay and obstacles
Marriage can be delayed by work, family duties, disagreement or uncertainty, but the delay does not remove the marriage promise.`,`

နှောင့်နှေးနိုင်တဲ့အချက်
အလုပ်တာဝန်၊ မိသားစုတာဝန်၊ သဘောထားမတိုက်ဆိုင်မှု ဒါမှမဟုတ် ဆုံးဖြတ်ချက်မပြတ်သားမှုကြောင့် အိမ်ထောင်ရေးနောက်ကျနိုင်ပါတယ်ခင်ဗျာ။ ဒါပေမယ့် အိမ်ထောင်ပြုကံပျက်သွားတာမျိုးတော့ မဟုတ်ပါဘူး။`)),E+=De(a,`

Love-marriage pattern
`,`

အချစ်အခြေပြု အိမ်ထောင်ရေး
`)+De(a,f?"A relationship that begins through mutual affection has a strong chance of developing into marriage.":"A match that includes family agreement or an introduction through the social circle is more suitable than relying only on a private romance.",f?"နှစ်ဦးသဘောတူချစ်ခင်ရာကနေ အိမ်ထောင်ရေးအထိ တိုးတက်သွားနိုင်တဲ့ကံ အားကောင်းပါတယ်ခင်ဗျာ။":"ကိုယ်တိုင်ချစ်ကြိုက်ပြီး လျှို့ဝှက်ဆုံးဖြတ်တာထက် မိသားစုသဘောတူညီမှုပါဝင်ပြီး အသိုင်းအဝိုင်းကတစ်ဆင့် ဆုံတွေ့ရတဲ့ပုံစံက ပိုအဆင်ပြေပါမယ်ခင်ဗျာ။"),E+=De(a,`

Continuing married life
`,`

အိမ်ထောင်ပြုပြီးနောက်အခြေအနေ
`)+x[y][a?0:1],E+=De(a,`

Separation and reconciliation
`,`

ခွဲခွာမှုနဲ့ ပြန်လည်ပေါင်းစည်းမှု
`)+De(a,_?"A serious disagreement or temporary separation can be followed by reconciliation. The relationship recovers when both partners communicate during the next supportive period.":"A repeated separation-and-reunion pattern is not prominent. Difficult periods are more likely to show temporary tension than a lasting separation.",_?"ပြင်းထန်တဲ့အငြင်းပွားမှု ဒါမှမဟုတ် ယာယီခွဲခွာမှုကြုံရနိုင်ပေမယ့် နောက်ပိုင်းမှာ ပြန်လည်ညှိနှိုင်းပေါင်းစည်းနိုင်တဲ့ကံလည်း ရှိပါတယ်ခင်ဗျာ။ အကျိုးပေးကာလရောက်လာချိန်မှာ နှစ်ဦးသား စကားပြောညှိနှိုင်းနိုင်ရင် ဆက်ဆံရေးပြန်ကောင်းလာပါမယ်။":"ခွဲခွာပြီး ပြန်ပေါင်းရတာမျိုး ထပ်တလဲလဲဖြစ်မယ့်ကံ မထင်ရှားပါဘူးခင်ဗျာ။ အခက်အခဲရှိတဲ့ကာလတွေမှာလည်း ရေရှည်ခွဲခွာခြင်းထက် ယာယီသဘောထားကွဲလွဲမှုမျိုးသာ ပိုဖြစ်နိုင်ပါတယ်။"),E+=Vu(e,t,a)),{prediction:E,analysis:Gu(e,t,a),restricted:h==="restricted",strain:$,delayed:T,reconciliation:_}}function Ju(e,t,a,n){const r=De(n,"Marriage-related Periods","အိမ်ထောင်ရေးဆိုင်ရာ အချိန်ကာလများ"),o=De(n,"Marriage periods are calculated from the complete natal timing sequence and filtered for realistic adult-life ages.","အိမ်ထောင်ရေးဆိုင်ရာအချိန်ကာလများကို မူလဇာတာ၏ အချိန်စဉ်တစ်ခုလုံးမှ တွက်ချက်ပြီး ဇာတာရှင်၏ အသက်အရွယ်အရ လက်တွေ့ဖြစ်နိုင်သည့်ကာလများကိုသာ ရွေးချယ်ထားပါသည်။");if(a.restricted)return{analysis:o,prediction:r+De(n,`
The marriage promise is weak, so there is no period strong enough to present as a definite marriage window.`,`
မူလဇာတာမှာ အိမ်ထောင်ပြုကံအားနည်းတာကြောင့် အိမ်ထောင်ကျမယ့်ကာလအဖြစ် တိတိကျကျရွေးချယ်ပေးနိုင်လောက်တဲ့ အားကောင်းသောအချိန် မတွေ့ရပါဘူးခင်ဗျာ။`)};let s;try{s=Ze(e.planets[1].longitude,e.utc)}catch{return{analysis:o,prediction:r+De(n,`
The timing could not be calculated.`,`
အိမ်ထောင်ရေးအချိန်ကာလကို မတွက်ချက်နိုင်သေးပါခင်ဗျာ။`)}}const i=Date.now(),c=Date.parse(e.utc),l=(Number(e.profile.tz)||0)*36e5,d=D=>new Date(D+l),u=D=>{const N=d(D),j=d(c);let R=N.getUTCFullYear()-j.getUTCFullYear();return(N.getUTCMonth()<j.getUTCMonth()||N.getUTCMonth()===j.getUTCMonth()&&N.getUTCDate()<j.getUTCDate())&&R--,R},p=u(i),f=new Map(t.map(D=>[D.planet.name,D])),h=[],g=[];for(const D of s)for(const N of D.children)for(const j of N.children){const R=[D,N,j].map(J=>f.get(J.lord));if(R.some(J=>!J))continue;const I=R.reduce((J,ie,G)=>J+Xe(ie,[2,7,11])*[2,3,4][G],0),q=R.reduce((J,ie,G)=>J+Xe(ie,[1,6,8,10,12])*[2,3,4][G],0),z=R.every(J=>[2,7,11].some(ie=>La(J,ie)>0)),B=J=>J.every(ie=>R.some(G=>La(G,ie)>0)),O=Date.parse(j.start),U=Date.parse(j.end),V=u(O+(U-O)/2);V<18||V>90||(z&&B([2,7,11])&&h.push({start:O,end:U,age:V,score:I-Math.trunc(q/3)+24+(V<=24?1:V<=39?8:V<=54?5:V<=70?-2:-8)}),(B([6,8,12])||B([1,6,10]))&&g.push({start:O,end:U,age:V,score:q-Math.trunc(I/3)+20}))}const v=D=>D.slice().sort((N,j)=>j.score-N.score||N.start-j.start)[0],$=h.filter(D=>D.end>=i),y=v($.length?$:h),T=y?Math.max(i,y.end):i,_=new Date(T);_.setFullYear(_.getFullYear()+20);const b=a.strain>0||a.delayed?v(g.filter(D=>D.end>T&&D.start<=_.getTime())):null,x=b?new Date(b.end):null;x&&x.setFullYear(x.getFullYear()+10);const E=b?h.filter(D=>D.start>=b.end&&D.start<=x.getTime()).sort((D,N)=>D.start-N.start)[0]:null,S=D=>{const N=d(D),j=[String(N.getUTCDate()).padStart(2,"0"),String(N.getUTCMonth()+1).padStart(2,"0"),String(N.getUTCFullYear())].join(".");return n?j:j.replace(/[0-9]/g,R=>"၀၁၂၃၄၅၆၇၈၉"[Number(R)])},M=D=>`${S(D.start)} – ${S(Math.max(D.start,D.end-864e5))}`;let w=r+De(n,`
The clearest period for commitment, marriage or an important step in partnership is shown below.`,`
ဇာတာရှင်ရဲ့ဘဝမှာ အိမ်ထောင်ရေးအတည်ပြုခြင်း၊ လက်ထပ်ခြင်း ဒါမှမဟုတ် လက်တွဲဖော်နဲ့ဆက်ဆံရေး အရေးပါတဲ့အဆင့်ကို ရောက်နိုင်မယ့် ထင်ရှားတဲ့ကာလကို ဖော်ပြထားပါတယ်ခင်ဗျာ။`);if(w+=n?`
Current age: ${p}.`:`
ဇာတာရှင်ရဲ့ လက်ရှိအသက် ${p} နှစ်ဖြစ်ပါတယ်။`,y){const D=y.end<i,N=p>=55||y.age>=55,j=D?De(n,"Strongest past marriage activation","အတိတ်က အိမ်ထောင်ရေးအင်အားအကောင်းဆုံးကာလ"):N?De(n,"Strongest later-life commitment period","နောက်ကျအိမ်ထောင် သို့မဟုတ် အဖော်ပြုဘဝအတွက် အားကောင်းသောကာလ"):De(n,"Strongest marriage period","အိမ်ထောင်ရေးအားအကောင်းဆုံးကာလ");w+=`

${j}
${M(y)}`+(n?`
Around age ${y.age}.`:`
အသက် ${y.age} နှစ်ဝန်းကျင်မှာ ကျရောက်ပါတယ်။`),w+=D?De(n," This was a past life-course period, not a new future prediction."," ဒါဟာ အတိတ်ကာလဖြစ်ပြီး အနာဂတ်မှာ အသစ်ဖြစ်မယ်လို့ဟောထားတာ မဟုတ်ပါဘူး။"):N?De(n," Read this as later marriage, remarriage or renewed commitment according to current relationship status."," လက်ရှိအိမ်ထောင်ရေးအခြေအနေပေါ်မူတည်ပြီး နောက်ကျအိမ်ထောင်၊ ပြန်လည်အိမ်ထောင်ပြုခြင်း ဒါမှမဟုတ် ကတိကဝတ်ပြန်လည်ခိုင်မာခြင်းအဖြစ် ဖတ်ရပါမယ်။"):De(n," A serious relationship, engagement or formal marriage may develop."," အရေးပါတဲ့လက်တွဲဖော်နဲ့ ဆုံတွေ့ခြင်း၊ စေ့စပ်ခြင်း ဒါမှမဟုတ် တရားဝင်လက်ထပ်ခြင်း ဖြစ်လာနိုင်ပါတယ်ခင်ဗျာ။")}else w+=De(n,`
No single adult-life period is clear enough to name confidently.`,`
အရွယ်ရောက်ဘဝအတွင်း တိတိကျကျသတ်မှတ်နိုင်လောက်အောင် ထင်ရှားတဲ့ကာလတစ်ခု မတွေ့ရသေးပါဘူးခင်ဗျာ။`);return b&&(w+=De(n,`

Relationship caution period
${M(b)}`,`

ဆက်ဆံရေးသတိထားသင့်တဲ့ကာလ
${M(b)}`),w+=De(n,`
Misunderstanding, distance or added responsibilities can create tension during this period, so important issues should be discussed directly.`,`
ဒီကာလမှာ နားလည်မှုလွဲခြင်း၊ အကွာအဝေး ဒါမှမဟုတ် တာဝန်ဖိအားကြောင့် အငြင်းပွားနိုင်ပါတယ်ခင်ဗျာ။ အရေးကြီးတဲ့ပြဿနာတွေကို မရှောင်ဘဲ တိုက်ရိုက်ဆွေးနွေးရပါမယ်။`)),a.reconciliation&&E&&(w+=De(n,`

Period of renewed stability
${M(E)}`,`

အိမ်ထောင်ရေးပြန်လည်တည်ငြိမ်နိုင်မယ့်ကာလ
${M(E)}`),w+=De(n,`
Mutual understanding returns during this period, allowing the relationship to become stable again.`,`
ဒီကာလမှာ နှစ်ဦးသား ပြန်လည်နားလည်လာပြီး ဆက်ဆံရေးကို တည်ငြိမ်တဲ့အခြေအနေဆီ ပြန်လည်တည်ဆောက်နိုင်ပါတယ်ခင်ဗျာ။`)),{prediction:w,analysis:o}}function Qu(e,t,a){const n=Wu(e,t,a);return{natal:n,periods:Ju(e,t,n,a)}}function Zu(e,t,a){const n=I=>e.cusps.find(q=>q.number===I),r=I=>t.find(q=>q.planet.name===n(I)?.lords.subLord),o=r(5),s=[11,9].map(r).filter(Boolean),i=(I,q)=>{const z=I?.levels.findIndex(B=>B.includes(q))??-1;return z<0?0:Math.max(1,4-z)},c=Array.from({length:13},(I,q)=>i(o,q)*2+s.reduce((z,B)=>z+i(B,q),0)),l=[5,11],d=[1,2,9],u=[6,8,12],p=I=>I.filter(q=>c[q]>0),f=I=>I.reduce((q,z)=>q+c[z],0),h=f(l),g=f(d),v=f(u),$=h*2+g,y=h===0?"weak":$>=v+3?"strong":v>=$+3?"weak":"mixed",_={strong:["The 5th and 11th houses give clear support for children and family happiness. The result still depends on health, circumstances and responsible planning.","သားသမီးရနိုင်ပြီး မိသားစုဘဝမှာ ဝမ်းမြောက်စရာတွေ ရှိလာနိုင်ပါတယ်ခင်ဗျာ။ လက်တွေ့အခြေအနေနဲ့ ကျန်းမာရေးကိုလည်း ဂရုစိုက်ပြီး စီစဉ်သင့်ပါတယ်။"],mixed:["Children are possible, but delay, worry or changing family circumstances may need patience and practical care.","သားသမီးရနိုင်တဲ့အခွင့်အလမ်းရှိပေမယ့် နှောင့်နှေးတာ၊ စိုးရိမ်ရတာ ဒါမှမဟုတ် မိသားစုအခြေအနေပြောင်းတာတွေကြောင့် စိတ်ရှည်ပြီး လက်တွေ့ကျကျ စီမံဖို့လိုပါတယ်။"],weak:["The children promise is weak or obstructed. This alone cannot deny children; health and real-life circumstances should also be considered.","သားသမီးအကျိုးဆိုင်ရာ မူလကံအင်အားနည်းနေပါတယ်။ ဒီအချက်တစ်ခုတည်းနဲ့ သားသမီးမရဘူးလို့ မဆုံးဖြတ်ဘဲ ကျန်းမာရေးနဲ့ လက်တွေ့အခြေအနေကိုပါ စစ်ဆေးသင့်ပါတယ်။"]}[y][a?0:1],b=I=>String(I).replace(/[0-9]/g,q=>"၀၁၂၃၄၅၆၇၈၉"[Number(q)]),x=I=>I.length?I.map(q=>a?String(q):b(q)).join(", "):a?"none":"မတွေ့ပါ",E=I=>I===1?"1st":I===2?"2nd":I===3?"3rd":`${I}th`,S=I=>a?`${E(I)} cusp`:`${b(I)} တန့်`,M=a?{strong:"strongly promised",mixed:"promised with mixed support and delay factors",weak:"not strongly promised by the principal cusps"}[y]:{strong:"မူလကံဇာတာအားကောင်းပါတယ်",mixed:"အခွင့်အလမ်းရှိပေမယ့် အားပေးချက်နဲ့ နှောင့်နှေးစေတဲ့အချက်တွေ ရောနေပါတယ်",weak:"အဓိကဘာဝသန္ဓိတွေအရ မူလကံဇာတာအားနည်းနေပါတယ်"}[y],w=p([...l,...d]),D=p(u),N=a?`The Sub Lords of ${S(11)} and ${S(9)} provide confirmation.`:`${S(11)}နဲ့ ${S(9)}တို့ကို ထပ်မံအတည်ပြုထားပါတယ်။`,j=a?`Foundational natal promise
The ${S(5)} Sub Lord is the primary judge. ${N} The chart shows that children and family happiness is ${M}. Supporting houses: ${x(w)}. Obstructing houses: ${x(D)}.`:`မူလကံအခြေအနေ
${S(5)}ရဲ့ ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်ကို အဓိကထားပြီး ${N} သားသမီးနဲ့ မိသားစုအကျိုးဆိုင်ရာ ${M}။ အားပေးနေတဲ့ဘာဝတွေက ${x(w)} ဖြစ်ပြီး၊ နှောင့်နှေးစေတဲ့ဘာဝတွေက ${x(D)} ဖြစ်ပါတယ်။`,R=[5,11,9].map(I=>{const q=n(I),z=r(I);if(!q||!z)return null;const B=[...new Set(z.levels.flat())].sort((V,J)=>V-J),O=[...new Set(z.representatives.map(V=>a?te(V.name,!0):V.name))];let U=a?`The ${S(I)} Sub Lord is ${te(q.lords.subLord,!0)}, it is placed in the Star of ${te(z.planet.lords.starLord,!0)}, and it signifies houses ${x(B)}.`:`${S(I)}ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်ဟာ ${q.lords.subLord} ဖြစ်ပြီး ${z.planet.lords.starLord}နက္ခတ်ကို စီးထားကာ ${x(B)} တန့်ဘာဝတွေကို အကျိုးဆောင်ထားပါတယ်။`;return O.length&&(U+=a?` Under the Rahu/Ketu agency rule, houses delegated through ${O.join(", ")} are included as well.`:` ရာဟု/ကိတ်ကိုယ်စားလှယ်စည်းမျဉ်းအရ ${O.join("၊ ")} တို့ရဲ့ဘာဝတွေကိုလည်း ကိုယ်စားလှယ်ဘာဝအဖြစ် ထည့်တွက်ထားပါတယ်။`),U}).filter(Boolean).join(`
`);return{prediction:_,analysis:`${j}

${R}`}}const Xu=[["work",[3,6,9,10,11,12],["work or employment","အလုပ်အကိုင်"]],["business",[2,3,7,9,10,11,12],["business or partnership","စီးပွားရေး ဒါမှမဟုတ် ပူးပေါင်းလုပ်ငန်း"]],["education",[4,5,9,11,12],["education","ပညာရေး"]],["family",[2,7,9,11,12],["spouse or family","အိမ်ထောင်ဖက် ဒါမှမဟုတ် မိသားစု"]],["leisure",[3,5,9,11,12],["travel or leisure","အပန်းဖြေခရီး"]],["medical",[6,8,9,12],["medical treatment","ဆေးကုသမှု"]],["religious",[5,9,12],["religious or spiritual purpose","ဘာသာရေး ဒါမှမဟုတ် ဝိညာဉ်ရေး"]],["settlement",[3,9,11,12],["relocation or settlement","နေရာပြောင်းရွှေ့နေထိုင်ခြင်း"]]],fr=(e,t)=>e[t?0:1],Ge=e=>String(e).replace(/[0-9]/g,t=>"၀၁၂၃၄၅၆၇၈၉"[Number(t)]),Nt=(e,t)=>{const a=e?.levels.findIndex(n=>n.includes(t))??-1;return a<0?0:Math.max(1,4-a)},em=(e,t)=>t.reduce((a,n)=>a+Nt(e,n),0),yo=(e,t)=>Math.max(0,...t.map(a=>Nt(e,a))),bo=e=>Math.sign(e)*Math.floor(Math.abs(e)+.5);function tm(e,t){let a;try{a=Ze(e.planets[1].longitude,e.utc)}catch{return!1}const n=new Map(t.map(i=>[i.planet.name,i])),r=new Date(e.utc),o=(Number(e.profile.tz)||0)*36e5,s=new Date(r.getTime()+o);for(const i of a)for(const c of i.children)for(const l of c.children){const d=new Date(Date.parse(l.start)+o);let u=d.getUTCFullYear()-s.getUTCFullYear();if((d.getUTCMonth()<s.getUTCMonth()||d.getUTCMonth()===s.getUTCMonth()&&d.getUTCDate()<s.getUTCDate())&&u--,u<16||u>85)continue;const p=yo(n.get(i.lord),[3,9,12]),f=yo(n.get(c.lord),[3,9,12]),h=yo(n.get(l.lord),[3,8,9,11,12]);if(p>0&&f>0&&h>0&&p+f>=5)return!0}return!1}function jc(e,t,a){const n=z=>t.find(B=>B.planet.name===e.cusps.find(O=>O.number===z)?.lords.subLord),r=n(12),o=n(9),s=n(3),i=n(1);if(!r)return{score:0,analysis:fr(["The twelfth-cusp data is incomplete.","၁၂ တန့်ဘာဝသန္ဓိအချက်အလက် မပြည့်စုံသေးပါ။"],a),prediction:fr(["Recalculate the chart with complete birth data.","မွေးဖွားမှုအချက်အလက်ပြည့်စုံစွာဖြင့် ဇာတာကို ပြန်တွက်ပါ။"],a)};const c=(z,B)=>z<=0?0:bo(B*Math.min(z,4)/4),l=(z,B)=>{if(!z)return 0;const O=[3,9,12].map(J=>Nt(z,J)),U=O.filter(J=>J>0).length;return bo(B*(U===3?1:U===2?.75:U===1?.4:0)*Math.max(...O)/4)},d=c(Nt(r,12),16)+c(Nt(r,9),14)+c(Nt(r,3),10),u=l(o,10)+l(s,6)+l(i,4),p=Nt(r,12),f=Nt(r,4),h=p===0?0:f===0||p>=f+2?15:p===f?8:p>f?12:f>=p+2?0:4,g=[r,o,s,i],v=new Set(g.filter(z=>z&&[3,9,12].some(B=>Nt(z,B)>0)).map(z=>z.planet.index)).size,$=v>=3?10:v===2?7:v===1?4:0;let y=0;g.forEach((z,B)=>{z&&[3,9,12].some(O=>Nt(z,O)>0)&&(z.planet.index===7||z.planet.index===8||z.representatives.length)&&(y+=B===0?5:2)}),y=Math.min(5,y);const T=tm(e,t)?10:0,_=Math.min(100,Math.max(0,d+u+h+$+y+T)),b=Xu.map(([z,B,O],U)=>({key:z,names:O,order:U,raw:g.reduce((V,J,ie)=>V+(J?em(J,B)*[2,1,1,1][ie]:0),0)+(z==="settlement"&&p>f?4:0)})),x=b.reduce((z,B)=>z+B.raw,0),E=b.map(z=>({...z,percent:x===0?0:bo(z.raw*100/x)})).sort((z,B)=>B.percent-z.percent||B.raw-z.raw||z.order-B.order),S=a?_>=85?"Very strong promise for foreign travel or settlement.":_>=70?"Strong promise; real conditions and Dasa activation can materialise it.":_>=55?"Foreign travel is possible, but documents, money and circumstances must cooperate.":_>=40?"The promise is weak; short travel or attempts are more likely than settlement.":"Foreign links may exist, but a definite departure is not strongly promised.":_>=85?"နိုင်ငံခြားခရီး ဒါမှမဟုတ် နိုင်ငံခြားမှာ နေရာချနေထိုင်နိုင်တဲ့ မူလကံ အလွန်အားကောင်းပါတယ်။":_>=70?"နိုင်ငံခြားထွက်နိုင်တဲ့ မူလကံအားကောင်းပြီး လက်တွေ့အခြေအနေနဲ့ ဒသာကိုက်ညီရင် အကောင်အထည်ပေါ်နိုင်ပါတယ်။":_>=55?"နိုင်ငံခြားထွက်နိုင်ခြေရှိပေမယ့် စာရွက်စာတမ်း၊ ငွေကြေးနဲ့ လက်တွေ့အခြေအနေတွေ ကိုက်ညီမှ ပိုသေချာပါမယ်။":_>=40?"မူလကံအင်အားနည်းတဲ့အတွက် နေရာချနေထိုင်ခြင်းထက် ခရီးတို ဒါမှမဟုတ် ကြိုးပမ်းမှုအဆင့် ပိုဖြစ်နိုင်ပါတယ်။":"နိုင်ငံခြားဆက်နွယ်မှုရှိနိုင်ပေမယ့် တကယ်ထွက်ခွာရမယ့် မူလကံကို အားကောင်းစွာ မညွှန်ပြသေးပါဘူး။",M=z=>{const B=[...new Set(z.levels.flat())].sort((O,U)=>O-U);return B.length?B.map(O=>a?String(O):Ge(O)).join(", "):fr(["none","မတွေ့ပါ"],a)},w=[[12,r],[9,o],[3,s],[1,i]].filter(([,z])=>z).map(([z,B])=>a?`House ${z} cusp Sub Lord is ${te(B.planet.name,!0)} and signifies houses ${M(B)}.`:`${Ge(z)} တန့်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ်ဟာ ${B.planet.name} ဖြစ်ပြီး ${M(B)} တန့်ဘာဝတွေကို အကျိုးဆောင်ထားပါတယ်။`).join(`
`),D=a?`Foreign-travel natal score: ${_}/100
${S}

${w}

100-point evidence breakdown
- 12th-cusp promise: ${d}/40
- 9th, 3rd and Ascendant confirmation: ${u}/20
- Foreign-versus-home balance: ${h}/15
- Repeated significators: ${$}/10
- Rahu/Ketu agency: ${y}/5
- Practical Dasa agreement: ${T}/10`:`နိုင်ငံခြားခရီး မူလကံအမှတ် - ${Ge(_)}/${Ge(100)}
${S}

${w}

၁၀၀ မှတ်စနစ် အထောက်အထားခွဲခြမ်းချက်
- ၁၂ တန့်အဓိကကတိ - ${Ge(d)}/${Ge(40)}
- ၉ တန့်၊ ၃ တန့်နဲ့ လဂ်အတည်ပြုချက် - ${Ge(u)}/${Ge(20)}
- နိုင်ငံခြားထွက်မှုနဲ့ မူလနေရာတည်မြဲမှု နှိုင်းယှဉ်ချက် - ${Ge(h)}/${Ge(15)}
- ထပ်တလဲလဲညွှန်ပြတဲ့ အကျိုးဆောင်ဂြိုဟ်များ - ${Ge($)}/${Ge(10)}
- ရာဟု/ကိတ် ကိုယ်စားလှယ်အင်အား - ${Ge(y)}/${Ge(5)}
- လက်တွေ့ဖြစ်နိုင်တဲ့ ဒသာညီညွတ်မှု - ${Ge(T)}/${Ge(10)}`,N=a?_>=85?`Foreign travel outlook
Foreign travel is one of the native's prominent life possibilities. More than one meaningful journey or a long connection with another country can become part of life.`:_>=70?`Foreign travel outlook
The native has a clear possibility of travelling abroad. A practical opportunity through work, education, business or family can turn this potential into an actual journey.`:_>=55?`Foreign travel outlook
Foreign travel is possible, although it is more likely to develop through a specific opportunity than to happen automatically. The first opening may begin with an application, invitation, course or job connection.`:`Foreign travel outlook
A permanent move abroad is not a dominant life pattern. Short journeys, foreign contacts, online international work or occasional travel are more likely than long-term settlement.`:_>=85?`နိုင်ငံခြားခရီးမူလကံ
ဇာတာရှင်ဟာ ဘဝမှာ နိုင်ငံခြားခရီးသွားရမယ့်အခွင့်အလမ်း ထင်ထင်ရှားရှားရှိသူဖြစ်ပါတယ်ခင်ဗျာ။ တစ်ကြိမ်တည်းသွားပြီး ပြန်လာရတာမျိုးထက် နိုင်ငံခြားနဲ့ အချိန်ကြာကြာဆက်နွယ်ရခြင်း၊ အကြိမ်ကြိမ်ခရီးသွားရခြင်း ဒါမှမဟုတ် အဝေးနိုင်ငံတစ်ခုမှာ ဘဝရဲ့အရေးပါတဲ့ကာလတစ်ပိုင်းကို ဖြတ်သန်းရခြင်းမျိုး ဖြစ်လာနိုင်ပါတယ်။`:_>=70?`နိုင်ငံခြားခရီးမူလကံ
ဇာတာရှင်မှာ နိုင်ငံခြားခရီးသွားနိုင်တဲ့မူလကံ ထင်ရှားပါတယ်ခင်ဗျာ။ အလုပ်အကိုင်၊ ပညာရေး၊ စီးပွားရေး ဒါမှမဟုတ် မိသားစုနဲ့ဆက်စပ်တဲ့ အခွင့်အရေးတစ်ခု ရလာတဲ့အခါ တကယ်နိုင်ငံခြားထွက်ခွာရနိုင်ပါတယ်။ ခရီးအတွက်လိုအပ်တဲ့အခြေအနေတွေ ပြည့်စုံလာတာနဲ့ မိမိနေရပ်နဲ့ဝေးတဲ့နေရာတစ်ခုဆီ သွားရောက်ရမယ့်အလားအလာ ကောင်းပါတယ်။`:_>=55?`နိုင်ငံခြားခရီးမူလကံ
ဇာတာရှင်မှာ နိုင်ငံခြားသွားနိုင်တဲ့အခွင့်အလမ်း ရှိပါတယ်ခင်ဗျာ။ ဒါပေမယ့် အလိုအလျောက်ဖြစ်လာတာထက် အလုပ်ခေါ်စာ၊ သင်တန်းအခွင့်အရေး၊ မိသားစုဖိတ်ခေါ်မှု ဒါမှမဟုတ် တိကျတဲ့ကိစ္စတစ်ခုကနေ စတင်ဖြစ်ပေါ်လာနိုင်ပါတယ်။ အစပိုင်းမှာ လျှောက်လွှာတင်ခြင်းနဲ့ အဝေးနိုင်ငံကလူတွေနဲ့ ဆက်သွယ်ရခြင်းမျိုး ဖြစ်လာပြီး နောက်ပိုင်းမှာ တကယ်ခရီးထွက်ရတဲ့အဆင့်ကို ရောက်ရှိနိုင်ပါတယ်။`:`နိုင်ငံခြားခရီးမူလကံ
ဇာတာရှင်ရဲ့ဘဝမှာ နိုင်ငံခြားကိုအပြီးတိုင်ပြောင်းရွှေ့နေထိုင်ရမယ့်ပုံစံက သိပ်မထင်ရှားပါဘူးခင်ဗျာ။ ဒါပေမယ့် နိုင်ငံခြားခရီးတိုသွားရခြင်း၊ အဝေးနိုင်ငံကလူတွေနဲ့ အလုပ်လုပ်ရခြင်း၊ အွန်လိုင်းကနေ နိုင်ငံတကာနဲ့ဆက်သွယ်ရခြင်း ဒါမှမဟုတ် လိုအပ်တဲ့ကိစ္စတစ်ခုအတွက် အခါအားလျော်စွာ ခရီးထွက်ရခြင်းမျိုးတော့ ဖြစ်လာနိုင်ပါတယ်။`,j=E.slice(0,3),R=z=>fr(z.names,a);let I=a?`Most likely reasons for travel
The clearest reason is ${R(j[0])}`:`နိုင်ငံခြားသွားရမယ့် အဓိကအကြောင်းရင်းများ
အထင်ရှားဆုံးအကြောင်းရင်းက ${R(j[0])}`;j.length>1&&(I+=a?`. Another meaningful possibility is ${R(j[1])}`:` ဖြစ်ပါတယ်ခင်ဗျာ။ ဒုတိယအနေနဲ့ ${R(j[1])}`),j.length>2&&(I+=a?`, while ${R(j[2])}`:` နဲ့ ${R(j[2])}`),I+=a?". These paths can overlap, so one journey may serve more than one purpose.":" တို့ကလည်း နိုင်ငံခြားသွားရမယ့်အကြောင်းရင်းအဖြစ် ပါဝင်လာနိုင်ပါတယ်။ တစ်ခါတလေ အလုပ်နဲ့ပညာရေး၊ မိသားစုနဲ့နေရာပြောင်းနေထိုင်မှုလို အကြောင်းရင်းနှစ်မျိုး သုံးမျိုး တစ်ပြိုင်နက်တည်း ဆက်စပ်ပြီး ခရီးထွက်ရတာမျိုးလည်း ဖြစ်လာနိုင်ပါတယ်ခင်ဗျာ။";const q=a?p>f?`Relocation outlook
A long stay or settlement abroad is more likely than a brief visit. The native may gradually establish work, study, family life or a new home away from the birthplace.`:f>p?`Relocation outlook
Foreign journeys may occur, but returning home or keeping the original home base is more likely than permanent settlement.`:`Relocation outlook
Both a long stay and a later return home are possible. The final result will depend on the purpose of travel and the life built after arrival.`:p>f?`နိုင်ငံခြားမှာ နေထိုင်နိုင်မယ့်အခြေအနေ
ဇာတာရှင်ဟာ နိုင်ငံခြားကို ခရီးတိုသွားပြီး ချက်ချင်းပြန်လာတာထက် ကာလရှည်နေထိုင်ရခြင်း ဒါမှမဟုတ် နေရာချနေထိုင်ရခြင်းမျိုး ပိုဖြစ်နိုင်ပါတယ်ခင်ဗျာ။ အဝေးနိုင်ငံမှာ အလုပ်အကိုင်၊ ပညာရေး၊ မိသားစုဘဝ ဒါမှမဟုတ် ကိုယ်ပိုင်နေထိုင်ရာတစ်ခုကို တဖြည်းဖြည်းတည်ဆောက်သွားနိုင်ပြီး နိုင်ငံခြားဘဝဟာ မိမိဘဝရဲ့အရေးပါတဲ့အပိုင်းတစ်ခု ဖြစ်လာနိုင်ပါတယ်။`:f>p?`နိုင်ငံခြားမှာ နေထိုင်နိုင်မယ့်အခြေအနေ
ဇာတာရှင်ဟာ နိုင်ငံခြားခရီးသွားရနိုင်ပေမယ့် အဲဒီနိုင်ငံမှာ အပြီးတိုင်နေရာချတာထက် အလုပ်၊ ပညာရေး ဒါမှမဟုတ် သတ်မှတ်ထားတဲ့တာဝန်တစ်ခု ပြီးမြောက်သွားတဲ့အခါ မူလနေရာကို ပြန်လာနိုင်ခြေ ပိုများပါတယ်ခင်ဗျာ။ နိုင်ငံခြားနဲ့ဆက်နွယ်မှုရှိနေရင်တောင် ကိုယ့်နိုင်ငံ၊ ကိုယ့်မိသားစုနဲ့ မူလအခြေစိုက်ရာကို ဆက်လက်ထိန်းထားတတ်မယ့်ပုံစံ ဖြစ်ပါတယ်။`:`နိုင်ငံခြားမှာ နေထိုင်နိုင်မယ့်အခြေအနေ
ဇာတာရှင်ဟာ နိုင်ငံခြားမှာ ကာလရှည်နေထိုင်သွားနိုင်သလို တာဝန်တစ်ခု ပြီးမြောက်သွားတဲ့နောက် မူလနေရာကို ပြန်လာတာမျိုးလည်း ဖြစ်နိုင်ပါတယ်ခင်ဗျာ။ နောက်ဆုံးမှာ အပြီးတိုင်နေမလား၊ ပြန်လာမလားဆိုတာ နိုင်ငံခြားသွားရတဲ့ရည်ရွယ်ချက်နဲ့ အဲဒီနေရာမှာ တည်ဆောက်နိုင်မယ့်အလုပ်အကိုင်၊ မိသားစုဘဝနဲ့ နေထိုင်မှုအခြေအနေပေါ် မူတည်ပါလိမ့်မယ်။`;return{score:_,analysis:D,prediction:`${N}

${I}

${q}`}}const Ic=(e,t)=>{const a=e?.levels.findIndex(n=>n.includes(t))??-1;return a<0?0:Math.max(1,4-a)},Sa=(e,t)=>Math.max(0,...t.map(a=>Ic(e,a))),ia=[3,9,12],am=[3,8,9,11,12],sn=(e,t)=>e[t?0:1],nm=["Foreign Travel-related Periods","နိုင်ငံခြားခရီးဆိုင်ရာ အချိန်ကာလများ"],rm=e=>sn(nm,e),om=e=>sn(["Travel periods are calculated from the complete natal timing sequence and practical departure indicators.","နိုင်ငံခြားခရီးဆိုင်ရာအချိန်ကာလများကို မူလဇာတာ၏ အချိန်စဉ်တစ်ခုလုံးနှင့် လက်တွေ့ထွက်ခွာမှု ဖြစ်နိုင်သည့်အခြေအနေများ ပေါင်းစပ်တွက်ချက်ထားပါသည်။"],e),cn=(e,t)=>({prediction:rm(e)+t,analysis:om(e)}),gr=e=>({en:cn(!0,e[0]),mm:cn(!1,e[1])}),sm=(e,t)=>{const a=new Date(e);return a.setUTCMonth(a.getUTCMonth()+t),a},im=(e,t)=>{const a=new Date(e);return a.setUTCFullYear(a.getUTCFullYear()+t),a},ci=e=>Math.floor(e/864e5);function $o(e,t,a,n){const r=bt(C(e)),o=n.get(r.starLord),s=n.get(r.subLord),i=Sa(o,ia),c=Sa(s,ia);if(i===0||c===0||i+c<4)return!1;const l=Math.floor(C(e)/30),d=t===2?[4,7,8]:t===4?[5,7,9]:t===6?[3,7,10]:[7];return a.some(u=>u===l||d.includes((u-l+12)%12+1))}function cm(e,t,a,n){const r=["တနင်္ဂနွေ","တနင်္လာ","အင်္ဂါ","ဗုဒ္ဓဟူး","ကြာသပတေး","သောကြာ","စနေ"],o=bt(t.planets[1].longitude),s=bt(t.cusps[0].longitude),i=new Set([r[e.getUTCDay()],o.signLord,o.starLord,o.subLord,s.signLord,s.starLord,s.subLord]),c=new Set([...i].filter(u=>Sa(a.get(u),ia)>=2));let l=0,d=0;return n.forEach((u,p)=>{c.has(u.planet.name)&&(l++,d+=[2,3,4][p]+Sa(u,ia))}),l>=2?d:0}function yr(e,t){const a=[String(e.getUTCDate()).padStart(2,"0"),String(e.getUTCMonth()+1).padStart(2,"0"),String(e.getUTCFullYear())].join(".");return t?a:a.replace(/[0-9]/g,n=>"၀၁၂၃၄၅၆၇၈၉"[Number(n)])}function li(e,t){if(!e.length)return cn(t,sn([`
No unusually strong departure period appears in the six-month lookback and one-year forecast interval.`,`
ယနေ့မတိုင်မီ ၆ လမှ နောက် ၁ နှစ်အတွင်း နိုင်ငံခြားခရီးထွက်ဖို့ အထူးအားကောင်းတဲ့ကာလ မတွေ့ရသေးပါဘူးခင်ဗျာ။`],t));let a=sn([`
The following are the clearest periods for departure, travel approval or an important overseas development.`,`
အောက်ပါကာလတွေမှာ နိုင်ငံခြားထွက်ခွာရခြင်း၊ ခရီးသွားခွင့်ရခြင်း၊ ဗီဇာနဲ့စာရွက်စာတမ်းကိစ္စ အောင်မြင်ခြင်း ဒါမှမဟုတ် နိုင်ငံခြားနဲ့ဆက်စပ်တဲ့ အရေးပါတဲ့တိုးတက်မှုတစ်ခု ဖြစ်လာနိုင်ပါတယ်ခင်ဗျာ။`],t);for(const n of e){const r=new Date(n.peak.getTime()-2592e5),o=new Date(n.peak.getTime()+3*864e5),s=`${yr(r,t)} ${t?"to":"မှ"} ${yr(o,t)}`;a+=t?`

${s} (strongest around ${yr(n.peak,!0)}).
This period can support a confirmed journey, travel permission, relocation arrangements or progress in an overseas matter.`:`

${s} ကာလအတွင်း (${yr(n.peak,!1)} ဝန်းကျင်မှာ အင်အားအကောင်းဆုံးဖြစ်ပါတယ်)။
ဒီကာလမှာ နိုင်ငံခြားခရီးအတည်ပြုခြင်း၊ ခရီးသွားခွင့်ရခြင်း၊ နေရာပြောင်းရွှေ့ဖို့ စီစဉ်ခြင်း ဒါမှမဟုတ် နိုင်ငံခြားနဲ့ဆက်စပ်တဲ့အလုပ်တစ်ခု တကယ်တိုးတက်လာခြင်းမျိုး ဖြစ်နိုင်ပါတယ်ခင်ဗျာ။`}return cn(t,a)}async function lm(e,t,a=Ot,n=Date.now()){const r=e.profile,o=Number(r.lat),s=Number(r.lon),i=Number(r.tz);let c;try{c=Ze(e.planets[1].longitude,e.utc)}catch{return gr([`
The chart or timeline is incomplete.`,`
နိုင်ငံခြားခရီးအချိန်ကို တွက်ရန် အချက်အလက် မပြည့်စုံသေးပါခင်ဗျာ။`])}if(!Number.isFinite(o)||!Number.isFinite(s)||!Number.isFinite(i))return gr([`
The chart or timeline is incomplete.`,`
နိုင်ငံခြားခရီးအချိန်ကို တွက်ရန် အချက်အလက် မပြည့်စုံသေးပါခင်ဗျာ။`]);const l=new Map(t.map(M=>[M.planet.name,M])),d=M=>l.get(e.cusps.find(w=>w.number===M)?.lords.subLord),u=[[d(12),2],[d(9),1],[d(3),1],[d(1),1]],p=M=>u.reduce((w,[D,N])=>w+(D?M.reduce((j,R)=>j+Ic(D,R)*N,0):0),0),f=p(ia),h=p([8,11]),g=p([4]);if(f===0||g>=f*2+h+3)return gr([`
A departure period strong enough to name confidently is not clear in the current forecast interval.`,`
လက်ရှိတွက်ချက်ထားတဲ့အချိန်အပိုင်းအခြားအတွင်း နိုင်ငံခြားထွက်ခွာမယ့်ကာလလို့ ယုံကြည်စိတ်ချစွာ သတ်မှတ်ပေးနိုင်လောက်အောင် ထင်ရှားတဲ့အချိန် မတွေ့ရသေးပါဘူးခင်ဗျာ။`]);const v=new Date(n+i*36e5),$=new Date(Date.UTC(v.getUTCFullYear(),v.getUTCMonth(),v.getUTCDate())),y=sm($,-6),T=im($,1),_=e.cusps.filter(M=>ia.includes(M.number)).map(M=>Math.floor(C(M.longitude)/30)),b=[];let x=0,E=0;for(let M=new Date(y);M<=T;M=new Date(M.getTime()+864e5)){const w=M.getTime()-i*36e5,D=c.find(ue=>Date.parse(ue.start)<=w&&w<Date.parse(ue.end)),N=D?.children.find(ue=>Date.parse(ue.start)<=w&&w<Date.parse(ue.end)),j=N?.children.find(ue=>Date.parse(ue.start)<=w&&w<Date.parse(ue.end));if(!j)continue;const R=l.get(D.lord),I=l.get(N.lord),q=l.get(j.lord);if(!R||!I||!q)continue;const z=Sa(R,ia),B=Sa(I,ia),O=Sa(q,am);if(z===0||B===0||z+B<4||O===0)continue;x++;let U;try{U=await a({...r,name:"ကောဇာ",year:M.getUTCFullYear(),month:M.getUTCMonth()+1,day:M.getUTCDate(),hour:12,min:0,sec:0,isHorary:!1,isTSPHorary:!1})}catch{continue}E++;const V=[4,7,6].filter(ue=>$o(U.planets[ue].longitude,ue,_,l)).length;if(!V)continue;const J=$o(U.planets[0].longitude,0,_,l),ie=$o(U.planets[1].longitude,1,_,l);if(!J&&!ie)continue;const G=cm(M,U,l,[R,I,q]);if(!G)continue;const ce=z*3+B*4+O*2+V*3+G+(J?1:0)+(ie?1:0),H=[D.lord,N.lord,j.lord],ae=b.at(-1);ae&&H.every((ue,we)=>ue===ae.dasha[we])&&ci(M-ae.end)<=7?(ae.end=new Date(M),ce>ae.score&&(ae.score=ce,ae.peak=new Date(M))):b.push({start:new Date(M),end:new Date(M),peak:new Date(M),score:ce,dasha:H})}if(x>0&&E===0)return gr([`
Transit positions could not be calculated for the eligible Dasha days. Please try again.`,`
နိုင်ငံခြားခရီးအချိန်ကို အခုမတွက်နိုင်သေးပါခင်ဗျာ။ ထပ်မံစမ်းကြည့်ပါ။`]);const S=[];for(const M of b.slice().sort((w,D)=>D.score-w.score))if(!S.some(w=>Math.abs(ci(w.peak-M.peak))<45)&&(S.push(M),S.length===3))break;return S.sort((M,w)=>M.peak-w.peak),{en:li(S,!0),mm:li(S,!1)}}function dm(e,t){return e<55?cn(t,sn([`
A definite departure period is not clear enough to name confidently. Short trips, applications or foreign contacts may still develop when practical opportunities arise.`,`
တကယ်နိုင်ငံခြားထွက်ခွာမယ့်အချိန်လို့ ယုံကြည်စိတ်ချစွာ သတ်မှတ်ပေးနိုင်လောက်အောင် ထင်ရှားတဲ့ကာလတစ်ခု မတွေ့ရသေးပါဘူးခင်ဗျာ။ ဒါပေမယ့် လက်တွေ့အခွင့်အရေးပေါ်လာတဲ့အချိန်မှာ ခရီးတိုသွားရခြင်း၊ နိုင်ငံခြားအတွက် လျှောက်လွှာတင်ခြင်း ဒါမှမဟုတ် အဝေးနိုင်ငံနဲ့ဆက်စပ်တဲ့ အလုပ်ကိစ္စတွေ ဖြစ်လာနိုင်ပါတယ်။`],t)):cn(t,sn([`
Calculating the Dasha, transits and ruling planets for travel periods…`,`
နိုင်ငံခြားခရီးအချိန်ကာလအတွက် ဒသာ၊ ကောဇာနှင့် စိုးမိုးဂြိုဟ်များကို တွက်ချက်နေပါသည်…`],t))}const Ja=[["appearance","ရုပ်ရည်သွင်ပြင်ခန့်မှန်းချက်များ","Appearance Predictions","◉"],["longevity","သက်တမ်းနှင့် ကျန်းမာရေး","Longevity and Health","✚"],["wealth","အလုပ်အကိုင်နှင့်ဓနဉစ္စာ","Career and Wealth","▣"],["natalLottery","ထီပေါက်ကံ","Natal Lottery Outlook","✦"],["property","နေအိမ်ပိုင်ဆိုင်မှုကံ","Home Ownership","⌂"],["vehicle","ယာဉ်ကားပိုင်ဆိုင်မှုကံ","Vehicle Ownership","◇"],["education","ပညာရေး","Education","▤"],["marriage","အိမ်ထောင်ရေး","Marriage","♡"],["children","သားသမီးနဲ့ မိသားစုအကျိုး","Children and Family Happiness","♧"],["foreignTravel","နိုင်ငံခြားခရီး","Foreign Travel","✈"],["birthRectification","မွေးချိန်မှန်ပြန်ရှာခြင်း","Birth Time Rectification","◷"],["gemstone","ဇာတာရှင်အတွက် ကံကောင်းစေမယ့် ကျောက်မျက်ရတနာ","Gemstone for the Native","◆"],["lifeSuccess","ဘဝအောင်မြင်ရေးလမ်းညွှန်","Life Success Guide","✧"]],ps={longevity:{cusp:1,confirm:[8],good:[1,3,8,5,9,11],bad:[2,6,7,12]},health:{cusp:6,confirm:[1,8],good:[1,11,3,5,9],bad:[6,8,12]},accident:{cusp:8,confirm:[1,6],good:[1,11,3,5,9],bad:[6,8,12]},wealth:{cusp:2,confirm:[11,10,6],good:[2,6,10,11,3,9],bad:[5,8,12]},career:{cusp:10,confirm:[6,11],good:[2,6,10,11,3,9],bad:[5,8,12]},debt:{cusp:2,confirm:[6,8,12],good:[6,8,12],bad:[2,10,11]},lumpSum:{cusp:8,confirm:[2,5,11],good:[2,5,8,11],bad:[6,12]},natalLottery:{cusp:5,confirm:[2,8,11],good:[2,5,8,11],bad:[6,12]},property:{cusp:4,confirm:[2,11],good:[4,11,2,9,10],bad:[6,8,12]},propertySale:{cusp:4,confirm:[2,8,12],good:[2,4,8,12],bad:[6,11]},vehicle:{cusp:4,confirm:[2,11],good:[4,11,2,9,10],bad:[6,8,12]},education:{cusp:4,confirm:[5,9,11,2],good:[2,4,5,9,11],bad:[3,8,12]},marriage:{cusp:7,confirm:[2,11],good:[2,7,11,5,8],bad:[1,6,10,12]},children:{cusp:5,confirm:[11,9],good:[5,11,1,2,9],bad:[6,8,12]},foreignTravel:{cusp:12,confirm:[9,3,1],good:[3,9,12,8,11],bad:[4]},gemstone:{cusp:1,confirm:[],good:[1,5,9,11],bad:[6,8,12]},lifeSuccess:{cusp:1,confirm:[2,10,11],good:[1,2,5,9,10,11],bad:[6,8,12]}},vo={appearance:["မိမိကိုယ်ရည်ကိုယ်သွေးကို ထင်ရှားစွာပြနိုင်သူ","Your personal presence is a noticeable strength."],longevity:["အားအင်နဲ့ ကျန်းမာရေးကို ကာလအလိုက် ထိန်းသိမ်းရမယ့် ဇာတာဖြစ်ပါတယ်။","Your vitality changes with the periods, so a steady routine matters."],health:["ကျန်းမာရေးအားနည်းသည့်ကာလတွင် အနားယူမှုနှင့် စောစီးစွာဂရုစိုက်မှုကို ဦးစားပေးပါ။","Pay closer attention to rest and early care during vulnerable periods."],accident:["ထိခိုက်မှု၊ ခွဲစိတ်ကုသရမှုနဲ့ ပတ်သက်တဲ့ သတိပြုရမယ့်ကာလ ရှိနိုင်ပါတယ်။","There may be periods when injury or surgery calls for extra care."],wealth:["ဝင်ငွေနဲ့ အလုပ်အကိုင်အတွက် အလားအလာကောင်းတွေ ရှိပါတယ်။","The chart supports income and professional progress."],career:["အလုပ်အကိုင်တိုးတက်ရေးကို အဓိကထားနိုင်ပါတယ်။","Professional development is a productive focus."],debt:["ငွေကြေးဖိအား သို့မဟုတ် အကြွေးတင်နိုင်သည့်ကာလကို သတိထားပါ။","Watch for periods of debt or financial pressure."],lumpSum:["ငွေအစုလိုက်အပြုံလိုက် ရနိုင်တဲ့အလားအလာရှိပါတယ်။","A one-time financial gain is indicated."],natalLottery:["ထီဆုလို ကံစမ်းငွေရနိုင်တဲ့ အလားအလာကို တွေ့ရပါတယ်။","The chart shows some potential for a prize-based gain."],property:["နေအိမ် သို့မဟုတ် မြေယာပိုင်ဆိုင်မှုအတွက် အခွင့်အလမ်း ရှိပါတယ်။","The chart supports an opportunity to own a home or land."],propertySale:["ပိုင်ဆိုင်မှုရောင်းချခြင်းနှင့် နေရာပြောင်းခြင်းကို စဉ်းစားနိုင်ပါတယ်။","A property sale or relocation may be possible."],vehicle:["ယာဉ်ကားပိုင်ဆိုင်နိုင်သည့် အခွင့်အလမ်းရှိပါတယ်။","The chart supports vehicle ownership."],education:["ပညာရေးမှာ တိုးတက်အောင်မြင်နိုင်တဲ့ အခြေခံကောင်းရှိပါတယ်။","The chart supports educational progress."],marriage:["အိမ်ထောင်ရေးအတွက် အခွင့်အလမ်းရှိပါတယ်။","The chart supports marriage prospects."],children:["သားသမီးနဲ့ မိသားစုအကျိုးအတွက် အလားအလာရှိပါတယ်။","The chart supports children and family life."],foreignTravel:["နိုင်ငံခြားခရီး သို့မဟုတ် နေရာပြောင်းမှုအတွက် အခွင့်အလမ်းရှိပါတယ်။","Foreign travel or relocation is supported."],gemstone:["သင့်တော်မယ့် ကျောက်မျက်ရတနာကို ဇာတာအလိုက် ရွေးနိုင်ပါတယ်။","A gemstone can be selected from the chart."],lifeSuccess:["မိမိအတွက် အားကောင်းတဲ့ကဏ္ဍကို ဦးစားပေးလုပ်ဆောင်ပါ။","Focus on the life areas with the clearest chart support."]},um={longevity:["ကျန်းမာရေးကို ပုံမှန်ဂရုစိုက်ရမယ့် အနေအထားတွေ့ရပါတယ်။","The chart calls for consistent attention to health."],wealth:["ဝင်ငွေတိုးတက်မှုမှာ နှောင့်နှေးမှုတွေ့ရနိုင်ပါတယ်။","Income and career progress may take longer."],property:["နေအိမ်ပိုင်ဆိုင်မှုမှာ အချိန်ယူရနိုင်ပါတယ်။","Home ownership may take time."],vehicle:["ယာဉ်ကားပိုင်ဆိုင်မှုမှာ အချိန်ယူရနိုင်ပါတယ်။","Vehicle ownership may take time."],education:["ပညာရေးမှာ ကြားဖြတ်အခက်အခဲ ရှိနိုင်ပါတယ်။","Education may face interruptions."],marriage:["အိမ်ထောင်ရေးကိစ္စ အချိန်ယူပြီးမှ တည်ငြိမ်နိုင်ပါတယ်။","A stable marriage may take time."],children:["သားသမီးကိစ္စမှာ အချိန်ယူရနိုင်ပါတယ်။","The timing for children may be delayed."],foreignTravel:["နိုင်ငံခြားခရီးမှာ နှောင့်နှေးမှုရှိနိုင်ပါတယ်။","Foreign travel may be delayed."]},mm={"တနင်္ဂနွေ":["ပတ္တမြား","Ruby"],"တနင်္လာ":["ပုလဲ","Pearl"],"အင်္ဂါ":["သန္တာ","Red coral"],ဗုဒ္ဓဟူး:["မြ","Emerald"],"ကြာသပတေး":["ဥဿဖရား","Yellow sapphire"],"သောကြာ":["စိန်","Diamond"],စနေ:["နီလာ","Blue sapphire"],ရာဟု:["ဂိုမက်","Hessonite"],"ကိတ်":["မျက်ကွင်းကျောက်","Cat’s eye"]},Ir=(e,t,a)=>e?a:t;function Ro(e,t){if(!e)return 0;const a=e.levels.findIndex(n=>n.includes(t));return a<0?0:4-a}function di(e,t,a){const n=e.cusps[a-1]?.lords.subLord;return t.find(r=>r.planet.name===n)}function Qa(e,t){return t.reduce((a,n)=>a+Ro(e,n),0)}function hs(e,t,a){const n=ps[a],r=di(e,t,n.cusp),o=n.confirm.map(p=>di(e,t,p)).filter(Boolean),s=Array.from({length:13},(p,f)=>Ro(r,f)*2+o.reduce((h,g)=>h+Ro(g,f),0)),i={longevity:[1,3,8],health:[1,11],accident:[1,11],wealth:[2,6,10,11],career:[2,6,10,11],debt:[6,8,12],lumpSum:[2,5,6,8,11],natalLottery:[2,5,6,8,11],property:[4,11],propertySale:[2,4,8,12],vehicle:[4,11],education:[2,4,5,9,11],marriage:[2,7,11],children:[5,11],foreignTravel:[3,9,12],gemstone:[1],lifeSuccess:[1]}[a]||n.good,c=i.reduce((p,f)=>p+s[f],0),l=n.good.filter(p=>!i.includes(p)).reduce((p,f)=>p+s[f],0),d=c*2+l,u=n.bad.reduce((p,f)=>p+s[f],0);return{rule:n,primary:r,confirm:o,strengths:s,support:d,obstruction:u,verdict:c===0?"weak":d>=u+3?"strong":u>=d+3?"weak":"mixed"}}function pm(e,t,a,n,r="support"){const o=t.find(s=>s.planet.name===a);return o?r==="risk"?Qa(o,n.bad)*2-Qa(o,n.good)*2:Qa(o,n.good)*2-Qa(o,n.bad)*2:-100}function Oc(e,t,a,{limit:n=2,horizon:r=10,mode:o="support"}={}){const s=ps[a],i=Date.now(),c=i+r*365.2425*864e5,l=[];for(const u of Ze(e.planets[1].longitude,e.utc))if(!(new Date(u.end)<i||new Date(u.start)>c)){for(const p of u.children)if(!(new Date(p.end)<i||new Date(p.start)>c))for(const f of p.children){const h=Math.max(i,Date.parse(f.start)),g=Math.min(c,Date.parse(f.end));if(h>=g)continue;const v=[u.lord,p.lord,f.lord],$=v.reduce((y,T,_)=>y+pm(e,t,T,s,o)*(3-_),0);$>0&&l.push({start:h,end:g,score:$,lords:v})}}l.sort((u,p)=>p.score-u.score||u.start-p.start);const d=[];for(const u of l)if(!d.some(p=>Math.abs(p.start-u.start)<30*864e5)&&(d.push(u),d.length>=n))break;return d.sort((u,p)=>u.start-p.start)}const ui=(e,t,a)=>new Intl.DateTimeFormat("en-GB",{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}).format(new Date(e+Number(t.tz)*36e5));function hm(e,t,a){return`${ui(e.start,t,a)} – ${ui(e.end,t,a)}`}function Bc(e,t,a){const{rule:n,primary:r,confirm:o,support:s,obstruction:i}=t,c=(u,p)=>{if(!p)return"";const f=[...new Set(p.levels.flat())].sort((h,g)=>h-g);return a?`- Cusp ${u}: Sub Lord ${te(p.planet.name,!0)}; signifies houses ${f.join(", ")||"—"}.`:`- ${u} တန့် - ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ် ${p.planet.name}၊ အကျိုးဆောင်ဘာဝ ${f.join("၊ ")||"—"} တန့်။`},l=[c(n.cusp,r),...o.map(u=>c(n.confirm[o.indexOf(u)],u))].filter(Boolean).join(`
`);if(a){const u=n.good.map(p=>Dc(p,!0)).join(", ");return`KP significators
${l}

Overall KP assessment
The primary cusp chain is tested against supporting houses ${u}. This chart has support score ${s} and obstruction score ${i}.`}const d=n.good.map(u=>`${u} တန့်`).join("၊ ");return`KP အကျိုးဆောင်ဂြိုဟ်များ
${l}

KP အင်အားသုံးသပ်ချက်
အဓိကဘာဝသန္ဓိဆက်ကြောင်းကို အားပေးဘာဝ ${d} နဲ့ တိုက်စစ်ထားပါတယ်။ အားပေးချက် ${s}၊ အဟန့်အတား ${i} ဖြစ်ပါတယ်။`}function _e(e,t,a,n,r="",o=[]){return{id:e,mm:t,en:a,prediction:n,analysis:r,periods:o}}function fm(e,t,a,n,r,o,{periods:s=!0,negativeKey:i=a}={}){const c=hs(e,t,a),l=c.verdict==="strong",d=c.verdict==="weak",u=l?vo[a]:d&&um[i]||vo[a],p=u[n?1:0],f=c.verdict==="mixed"?Ir(n,"သို့သော် အဆင်ပြေဖို့ ကြိုးစားမှုနဲ့ အချိန်ညှိမှုလိုပါမယ်။","Progress is possible, though timing and effort matter."):"",h=s&&c.verdict!=="weak"?Oc(e,t,a):[];return _e(a,r,o,`${p}${f?` ${f}`:""}`,Bc(e,c,n),h)}function gm(e,t,a){const r=t.filter(i=>i.planet.index<7).map(i=>({p:i,score:Qa(i,[1,5,9,11])*2-Qa(i,[6,8,12])*2+(i.planet.name===e.cusps[0].lords.subLord?4:0)})).sort((i,c)=>c.score-i.score||i.p.planet.index-c.p.planet.index)[0],o=mm[r.p.planet.name]?.[a?1:0]||"—",s=Ir(a,`ဇာတာရှင်အတွက် ${o} ကို ရွေးချယ်ပေးပါတယ်။ ဇာတာထဲမှာ အကျိုးပေးတဲ့ အခန်းကဏ္ဍနဲ့ ထိခိုက်မှုအခန်းကဏ္ဍကို နှိုင်းယှဉ်ပြီး ရွေးထားပါတယ်။`,`The chart-based gemstone selection is ${o}. The choice compares supportive and adverse house links.`);return _e("gemstone","ဇာတာရှင်အတွက် ကံကောင်းစေမယ့် ကျောက်မျက်ရတနာ","Gemstone for the Native",s,`${te(r.p.planet.name,a)}: ${r.score}`,[])}function ym(e,t,a){const n=Co("appearance","mixed",a,"",e);return _e("appearance","ရုပ်ရည်သွင်ပြင်ခန့်မှန်းချက်များ","Appearance Predictions",n,_u(e,a))}function bm(e,t,a){const n=hs(e,t,"accident"),r=Oc(e,t,"accident",{mode:"risk",limit:2}),o=r.length?Ir(a,"အောက်ပါကာလတွေမှာ သွားလာရေးနဲ့ အလုပ်လုပ်ရာမှာ ထိခိုက်မှုမဖြစ်အောင် ပိုသတိထားပါ။","Take extra care with travel and physical work in the following periods."):Ir(a,"လာမယ့်ကာလအတွင်း ထိခိုက်မှုသတိပြုရန် အချိန်ကာလထင်ရှားစွာ မတွေ့ရပါ။","No prominent accident-caution period appears in the upcoming range.");return _e("accident","ထိခိုက်မှုသတိပြုရန်","Injury and Accident Caution",o,Bc(e,n,a),r.map(s=>({...s,kind:"risk"})))}function $m(e,t){return _e("birthRectification","မွေးချိန်မှန်ပြန်ရှာခြင်း","Birth Time Rectification",t?"Open the birth-time rectification form and enter dated events to calculate a ranked shortlist. No exact time can be inferred from the natal chart alone.":"မွေးချိန်မှန်ရှာခြင်းဖောင်တွင် ဖြစ်ရပ်ရက်စွဲများထည့်ပြီး ကိုက်ညီသောအချိန်များကို အဆင့်လိုက်တွက်စစ်ပါ။ မူလဇာတာတစ်ခုတည်းမှ မွေးချိန်အတိအကျ မသတ်မှတ်နိုင်ပါ။",t?"Birth-time rectification requires at least two independently dated life events. Candidate charts must be recalculated and each event checked against its cusp sub-lord and Maha–Bhukti–Antara timing.":"မွေးချိန်မှန်ရှာရန် ရက်စွဲအတည်ပြုနိုင်သော သီးခြားဘဝဖြစ်ရပ် အနည်းဆုံး ၂ ခုလိုပါသည်။ စမ်းသပ်မွေးချိန်တစ်ခုချင်းစီအတွက် ဇာတာကို ပြန်တွက်ပြီး ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်နှင့် ဖြစ်ရပ်ရက် ဒသာတို့ကို တိုက်စစ်ရပါမည်။")}function fs(e,t,a=!1){if(e.profile.isHorary)throw new Error("Natal readings require a birth chart.");const n=Bt(e),r=[],o=s=>{s&&r.push(s)};switch(t){case"appearance":o(ym(e,n,a));break;case"longevity":{const s=xu(e,n,a),i=Mu(e,n,a),c=Du(e,n,a);o(_e("longevity","သက်တမ်းအဟော","Longevity",s.prediction,s.analysis)),o(_e("health","ကျန်းမာရေးနှင့် ရောဂါဝေဒနာအဟော","Health and Disease",i.prediction,i.analysis)),o(_e("healthPeriods","ကျန်းမာရေးဆိုင်ရာ အချိန်ကာလများ","Health-related Periods",c.prediction,c.analysis)),o(bm(e,n,a));break}case"wealth":{const s=Nu(e,n,a),i=Lu(e,n,a),c=Iu(e,n,a),l=Ru(e,n,a),d=ju(e,n,a);o(_e("wealth","ချမ်းသာကြွယ်ဝမှုအဆင့်အတန်း","Wealth and Financial Standing",s.prediction,s.analysis)),o(_e("beneficialCareer","ဝင်ငွေရနိုင်တဲ့လမ်းကြောင်းများနဲ့ အကျိုးပေးအလုပ်အကိုင်","Income Sources and Beneficial Occupations",i.prediction,i.analysis)),o(_e("careerChange","အလုပ်အကိုင်အပြောင်းအလဲနှင့် တိုးတက်မှု","Career Changes and Progress",c.prediction,c.analysis)),l&&o(_e("debt","အကြွေးနှင့် ငွေကြေးဖိအား","Debt and Financial Pressure",l.prediction,l.analysis)),o(_e("lumpSum","ငွေအစုလိုက်အပြုံလိုက်ရနိုင်မယ့်ကံ","Lump-sum Gains",d.prediction,d.analysis));const u=e.careerFocusedTiming?.[a?"en":"mm"];u&&o(_e("careerPeriods","အလုပ်အကိုင်ကာလများ","Career periods",u,""));break}case"natalLottery":{const s=Ou(e,n,a);o(_e("natalLottery","ထီပေါက်ကံ","Natal Lottery Outlook",s.prediction,s.analysis));break}case"property":{const s=Zs(e,n,a);o(_e("property","နေအိမ်ပိုင်ဆိုင်မှုကံ","Home Ownership",s.prediction,s.analysis)),o(fm(e,n,"propertySale",a,"ရောင်းချခြင်းနှင့် နေရာပြောင်းခြင်း","Sale and Relocation"));break}case"vehicle":{const s=Zs(e,n,a,"vehicle");o(_e("vehicle","ယာဉ်ကားပိုင်ဆိုင်မှုကံ","Vehicle Ownership",s.prediction,s.analysis));break}case"education":{const s=zu(e,n,a);o(_e("education","ပညာရေးအဟော","Education Reading",s.natal.prediction,s.natal.analysis)),o(_e("educationPeriods","ပညာရေးဆိုင်ရာ အချိန်ကာလများ","Education-related Periods",s.periods.prediction,s.periods.analysis));break}case"marriage":{const s=Qu(e,n,a);o(_e("marriage","အိမ်ထောင်ရေးကံအဟော","Marriage Reading",s.natal.prediction,s.natal.analysis)),o(_e("marriagePeriods","အိမ်ထောင်ရေးဆိုင်ရာ အချိန်ကာလများ","Marriage-related Periods",s.periods.prediction,s.periods.analysis));break}case"children":{const s=Zu(e,n,a);o(_e("children","သားသမီးနဲ့ မိသားစုအကျိုး","Children and Family Happiness",s.prediction,s.analysis));break}case"foreignTravel":{const s=jc(e,n,a),i=e.foreignTravelTiming?.[a?"en":"mm"]||dm(s.score,a);o(_e("foreignTravel","နိုင်ငံခြားခရီးအဟော","Foreign Travel Reading",s.prediction,s.analysis)),o(_e("foreignTravelPeriods","နိုင်ငံခြားခရီးဆိုင်ရာ အချိန်ကာလများ","Foreign Travel-related Periods",i.prediction,i.analysis));break}case"birthRectification":o($m(e,a));break;case"gemstone":o(gm(e,n,a));break;case"lifeSuccess":{o(_e("lifeSuccess","ဘဝအောင်မြင်ရေးလမ်းညွှန်","Life Success Guide",Co("lifeSuccess","mixed",a,"",e),ku(e,a)));break}default:throw new Error("Unknown natal reading category")}for(const s of r){if(t==="longevity"&&["longevity","health","healthPeriods"].includes(s.id)||t==="wealth"||t==="natalLottery"||t==="education"||t==="marriage"||t==="children"||s.id==="property"||s.id==="vehicle"||s.id==="foreignTravel")continue;const i=s.id==="healthPeriods"?"health":s.id,c=ps[i]?hs(e,n,i).verdict:"mixed";s.prediction=Co(s.id,c,a,s.prediction,e,s)}for(const s of r)s.analysisNarrative=yu(e,s,a);return{category:t,sections:r}}
  return { fs, gs: hm, Ja };
})();

const NATAL_TOPICS = ORIG_KP_ENGINE.Ja
  .filter(([id]) => id !== "birthRectification")
  .map(([id, mm, en]) => ({ id, mm, en }));

function computeNatalCategorySections(chart, catId, isEn) {
  try {
    const res = ORIG_KP_ENGINE.fs(chart, catId, isEn);
    const fmtPeriodLine = p => {
      if (isEn) return ORIG_KP_ENGINE.gs(p, chart.profile, true);
      const tz = Number(chart.profile.tz) || 0;
      const fmtD = ms => {
        const d = new Date(ms + tz * 36e5);
        return mmDigits(`${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`);
      };
      return `${fmtD(p.start)} – ${fmtD(p.end)}`;
    };
    return (res?.sections || []).filter(sec => sec && sec.prediction).map(sec => {
      const isCaution = sec.id === "accident" || sec.id === "debt";
      const periodsHeading = isCaution
        ? (isEn ? "Caution periods" : "သတိပြုသင့်သောအချိန်များ")
        : (isEn ? "Favourable periods" : "အကျိုးပေးနိုင်သောအချိန်များ");
      const periodsText = (sec.periods && sec.periods.length)
        ? "\n\n" + periodsHeading + "\n"
          + sec.periods.map(fmtPeriodLine).join("\n")
        : "";
      let pred = (sec.prediction || "") + periodsText;
      if (!isEn) {
        pred = pred.replace(/\b(\d{1,2})[/.](\d{1,2})[/.](\d{4})\b/g, (_, d, m, y) => mmDigits(`${d.padStart(2, "0")}.${m.padStart(2, "0")}.${y}`));
      }
      return {
        id: sec.id,
        mm: sec.mm || sec.titleMm || sec.title || "",
        en: sec.en || sec.titleEn || sec.title || "",
        prediction: pred
      };
    });
  } catch (err) {
    return [{
      id: catId,
      mm: catId,
      en: catId,
      prediction: String(err?.message || err)
    }];
  }
}

// ==================== 9. KP HORARY QUESTION EVALUATOR ====================
const CORE_HORARY_SPECS = {
  core_0:  { cusp: 6,  support: [2,6,10,11], obstacle: [5,8,12] },
  core_1:  { cusp: 3,  support: [3,11,9],    obstacle: [6,8,12] },
  core_2:  { cusp: 1,  support: [1,5,11],    obstacle: [6,8,12] },
  core_3:  { cusp: 6,  support: [6,8,12],    obstacle: [1,5,11] },
  core_4:  { cusp: 6,  support: [1,5,11],    obstacle: [6,8,12] },
  core_5:  { cusp: 6,  support: [1,5,11],    obstacle: [6,8,12] },
  core_6:  { cusp: 12, support: [6,8,12],    obstacle: [1,5,11] },
  core_7:  { cusp: 8,  support: [6,8,12],    obstacle: [1,5,11] },
  core_8:  { cusp: 8,  support: [1,5,11],    obstacle: [6,8,12] },
  core_9:  { cusp: 11, support: [1,5,11],    obstacle: [6,8,12] },
  core_10: { cusp: 11, support: [1,5,11],    obstacle: [6,8,12] },
  core_11: { cusp: 11, support: [1,5,11],    obstacle: [6,8,12] },
  core_12: { cusp: 6,  support: [6,8,12],    obstacle: [1,5,11] },
  core_13: { cusp: 6,  support: [1,5,9,11],  obstacle: [6,8,12] },
  core_14: { cusp: 6,  support: [3,9,11],    obstacle: [6,8,12] },
  core_15: { cusp: 6,  support: [6,8,12],    obstacle: [1,5,11] },
  core_16: { cusp: 1,  support: [1,5,11],    obstacle: [6,8,12] },
  core_17: { cusp: 6,  support: [1,5,11],    obstacle: [6,8,12] },
  core_18: { cusp: 7,  support: [2,7,11],    obstacle: [1,6,10,12] },
  core_19: { cusp: 5,  support: [5,7,11],    obstacle: [6,8,12] },
  core_20: { cusp: 7,  support: [2,7,11],    obstacle: [6,8,12] },
  core_21: { cusp: 1,  support: [1,5,9,11],  obstacle: [6,8,12] },
  core_22: { cusp: 1,  support: [1,5,9,11],  obstacle: [6,8,12] }
};

function evaluateHoraryQuestion(chart, questionObj, isEn) {
  const pSigs = getPlanetSignificators(chart);
  const q = questionObj || { titleMm: "ယေဘုယျ ဟူးရားမေးခွန်း", titleEn: "General Horary Question", cusp: 11, support: [2,6,10,11], obstacle: [5,8,12], kind: "result", key: "general" };
  const coreSpec = CORE_HORARY_SPECS[q.key];
  const cuspNum = (q.cusp && q.cusp > 0) ? q.cusp : (coreSpec?.cusp || 11);
  const supHs = (q.support && q.support.length) ? q.support : (coreSpec?.support || [2,6,10,11]);
  const obsHs = (q.obstacle && q.obstacle.length) ? q.obstacle : (coreSpec?.obstacle || [5,8,12]);

  const csl = cuspSubSig(chart, pSigs, cuspNum);
  const c11 = cuspSubSig(chart, pSigs, 11);
  const supScore = sumWeights(csl, supHs) * 2 + sumWeights(c11, supHs);
  const obsScore = sumWeights(csl, obsHs) * 2 + sumWeights(c11, obsHs);
  const rps = getRulingPlanets(chart).map(([, p]) => p);
  const rpMatch = rps.includes(csl?.planet.name) || rps.includes(csl?.planet.lords.starLord);

  const verdict = (supScore > 0 && supScore >= obsScore + 4) ? "yes"
    : (obsScore >= supScore + 4 || supScore === 0) ? "no" : "conditional";

  const now = Date.now(), end3 = new Date(now).setFullYear(new Date(now).getFullYear() + 3);
  const pMap = new Map(pSigs.map(s => [s.planet.name, s]));
  let bestWin = null;
  for (const m of chart.dashaTree) {
    if (Date.parse(m.end) <= now || Date.parse(m.start) >= end3) continue;
    const sm = pMap.get(m.lord); if (!sm) continue;
    for (const b of m.children) {
      if (Date.parse(b.end) <= now || Date.parse(b.start) >= end3) continue;
      const sb = pMap.get(b.lord); if (!sb) continue;
      for (const a of b.children) {
        if (Date.parse(a.end) <= now || Date.parse(a.start) >= end3) continue;
        const sa = pMap.get(a.lord); if (!sa) continue;
        const sc = sumWeights(sm, supHs)*2 + sumWeights(sb, supHs)*3 + sumWeights(sa, supHs)*4 - (sumWeights(sb, obsHs) + sumWeights(sa, obsHs))*2;
        if (sc > 0 && (!bestWin || sc > bestWin.sc)) {
          bestWin = { start: Math.max(now, Date.parse(a.start)), end: Math.min(end3, Date.parse(a.end)), sc, lords: [m.lord, b.lord, a.lord] };
        }
      }
    }
  }

  const tz = chart.profile.tz;
  const qTitle = isEn ? (q.titleEn || q.titleMm) : q.titleMm;
  const vHead = verdict === "yes"
    ? (isEn ? "Favourable / Promised (YES)" : "အောင်မြင်ဖြစ်မြောက်နိုင်ခြေ အားကောင်းပါသည် (ဖြစ်နိုင်သည်)")
    : verdict === "no"
      ? (isEn ? "Obstructed / Difficult (NO)" : "အတားအဆီးများပြီး လက်ရှိအခြေအနေအရ ဖြစ်မြောက်ရန် ခက်ခဲပါသည် (မသင့်သေးပါ)")
      : (isEn ? "Conditional / Delayed (WAIT & PREPARE)" : "အားပေးချက်နှင့် အတားအဆီး ရောယှက်နေပါသည် (အချိန်ယူညှိနှိုင်းရန် လိုအပ်သည်)");

  const vBody = verdict === "yes"
    ? (isEn ? `The ${cuspNum}th cusp Sub Lord ${pName(csl.planet.name, true)} strongly connects with supporting houses (${supHs.join(", ")}), backed by the 11th cusp fulfilment chain.` : `${mmDigits(cuspNum)} တန့်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ် ${csl.planet.name} သည် အားပေးဘာဝ (${mmDigits(supHs.join(", "))}) တို့နှင့် အားကောင်းစွာ ချိတ်ဆက်နေပြီး ၁၁ တန့်အောင်မြင်မှုဘာဝကလည်း ထောက်ခံပေးထားပါတယ်ခင်ဗျာ။`)
    : verdict === "no"
      ? (isEn ? `The ${cuspNum}th cusp Sub Lord ${pName(csl.planet.name, true)} connects more strongly with obstructing houses (${obsHs.join(", ")}). Avoid rushing into risk right now.` : `${mmDigits(cuspNum)} တန့်ဘာဝသန္ဓိဘုတ္တိနက္ခတ်သခင်ဂြိုဟ် ${csl.planet.name} သည် အတားအဆီးဘာဝ (${mmDigits(obsHs.join(", "))}) ဘက်သို့ ပိုအားသာနေပါတယ်ခင်ဗျာ။ အလျင်စလို မဆုံးဖြတ်ဘဲ အခြေအနေကို သေချာပြန်သုံးသပ်သင့်ပါတယ်။`)
      : (isEn ? `Both supporting (${supHs.join(", ")}) and obstructing (${obsHs.join(", ")}) houses appear. Progress is possible after resolving delays or practical conditions.` : `အားပေးဘာဝ (${mmDigits(supHs.join(", "))}) နှင့် အတားအဆီးဘာဝ (${mmDigits(obsHs.join(", "))}) နှစ်မျိုးလုံး ပါဝင်နေပါတယ်ခင်ဗျာ။ နှောင့်နှေးမှုနဲ့ လိုအပ်ချက်တွေကို စနစ်တကျ ညှိနှိုင်းဖြေရှင်းနိုင်ရင် တိုးတက်အဆင်ပြေနိုင်ပါတယ်။`);

  const winText = bestWin
    ? (isEn ? `Strongest supportive timing window: ${fmtDateDMY(bestWin.start, tz, true)} to ${fmtDateDMY(bestWin.end, tz, true)} (${bestWin.lords.map(l => pName(l, true)).join(" – ")}).` : `အကျိုးပေးအားကောင်းနိုင်မည့် အချိန်ကာလ: ${fmtDateDMY(bestWin.start, tz, false)} မှ ${fmtDateDMY(bestWin.end, tz, false)} အတွင်း (${bestWin.lords.join(" – ")} ဒသာ)။`)
    : (isEn ? "No sharp timing peak stands out within the next 3 years." : "လာမယ့် ၃ နှစ်အတွင်း သီးခြားထင်ရှားသော ဒသာကာလ မတွေ့ရသေးပါ။");

  const rpNote = isEn
    ? `Ruling Planets confirmation: ${rpMatch ? "Confirmed by active Ruling Planets." : "Moderate Ruling Planet alignment."}`
    : `စိုးမိုးဂြိုဟ် (RP) အတည်ပြုချက်: ${rpMatch ? "စိုးမိုးဂြိုဟ်များနှင့် တိုက်ရိုက်တိုက်ဆိုင် အတည်ပြုထားပါသည်။" : "စိုးမိုးဂြိုဟ်များနှင့် သာမန်အဆင့် ချိတ်ဆက်မှုရှိပါသည်။"}`;

  const prediction = `${isEn ? "Horary Question" : "ဟူးရားမေးခွန်း"}\n${qTitle}\n\n${isEn ? "KP Horary Verdict" : "KP ဟူးရား အဆုံးအဖြတ်"}\n${vHead}\n\n${vBody}\n\n${isEn ? "Timing & Confirmation" : "အချိန်ကာလနှင့် အတည်ပြုချက်"}\n${winText}\n${rpNote}`;

  return {
    topic: { id: "horary", mm: q.titleMm, en: q.titleEn || q.titleMm },
    prediction,
    sections: []
  };
}

// ==================== 9B. 27 NAKSHATRAS & SHORT DISPLAY HELPERS ====================
const NAKSHATRAS_MM = [
  "အဿဝဏီ","ဘရဏီ","ကြတ္တိကာ","ရောဟဏီ","မိဂသီ","အဒြ","ပုဏ္ဏဖုသျှ","ဖုသျှ","အဿလိသ",
  "မာဃ","ပြုဗ္ဗဖလဂုနီ","ဥတ္တရဖလဂုနီ","ဟသတ္တ","စိတြ","သွာတိ","ဝိသာခါ","အနုရာဓ","ဇေဋ္ဌ",
  "မူလ","ပြုဗ္ဗာသဠ်","ဥတ္တရာသဠ်","သရဝဏ်","ဓနသိဒ္ဓ","သတ္တဘိဿ","ပြုဗ္ဗဘဒြပိုဒ်","ဥတ္တရာဘဒြပိုဒ်","ရေဝတီ"
];
const NAKSHATRAS_EN = [
  "Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha",
  "Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha",
  "Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"
];
const PLANET_SHORT_MM = {
  "တနင်္ဂနွေ": "၁ နေ", "တနင်္လာ": "၂ လ", "အင်္ဂါ": "၃ ဂါ", "ဗုဒ္ဓဟူး": "၄ ဟူး",
  "ကြာသပတေး": "၅ ပူး", "သောကြာ": "၆ ကြာ", "စနေ": "၀ နေ", "ရာဟု": "၈ ရာဟု", "ကိတ်": "၉ ကိတ်"
};
const PLANET_SHORT_EN = {
  "တနင်္ဂနွေ": "Sun", "တနင်္လာ": "Moo", "အင်္ဂါ": "Mar", "ဗုဒ္ဓဟူး": "Mer",
  "ကြာသပတေး": "Jup", "သောကြာ": "Ven", "စနေ": "Sat", "ရာဟု": "Rah", "ကိတ်": "Ket"
};

function pShort(mm, isEn, isRetro = false) {
  const base = isEn ? (PLANET_SHORT_EN[mm] || mm) : (PLANET_SHORT_MM[mm] || mm);
  return isRetro ? (isEn ? `${base} (R)` : `${base} (ဝ)`) : base;
}

function formatDegMinOnly(lon, isEn) {
  const rem = normDeg(lon) % 30;
  const deg = Math.floor(rem);
  const min = Math.floor((rem - deg) * 60);
  const s = `${deg}° ${String(min).padStart(2, "0")}′`;
  return isEn ? s : mmDigits(s);
}

function formatDateSlash(ms, tz = 6.5) {
  const d = new Date(ms + Number(tz || 0) * 36e5);
  return `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}/${d.getUTCFullYear()}`;
}

function formatYearsYM(years, isEn) {
  const a = Math.max(0, Math.round(years * 12));
  const yrs = Math.floor(a / 12);
  const mos = a % 12;
  if (isEn) return `${yrs} years${mos ? ` ${mos} months` : ""}`;
  if (yrs === 0) return `${mos} လ`;
  if (mos === 0) return `${yrs} နှစ်`;
  return `${yrs} နှစ် ${mos} လ`;
}
function formatDurationYM(startMs, endMs, isEn) {
  const years = Math.max(0, (endMs - startMs) / (365.2425 * DAY_MS));
  return formatYearsYM(years, isEn);
}

function getWesternAspectList(chart, isCusp, isEn) {
  return chart.planets.map(pl => {
    const targets = isCusp ? chart.cusps : chart.planets.filter(o => o.index !== pl.index);
    const items = targets.flatMap(t => {
      const d = angDist(pl.longitude, t.longitude);
      const hit = [
        [0, "ပူးယှဉ်", "Conjunction", "wb-conj"],
        [60, "Sextile", "Sextile", "wb-sextile"],
        [90, "Square", "Square", "wb-square"],
        [120, "Trine", "Trine", "wb-trine"],
        [180, "Opposition", "Opposition", "wb-opp"]
      ].find(([deg]) => Math.abs(d - deg) <= 6);
      if (!hit) return [];
      const lbl = isCusp ? (isEn ? `House ${t.number}` : `${t.number} တန့်`) : pName(t.name, isEn);
      return [{ text: `${lbl} (${isEn ? hit[2] : hit[1]})`, cls: hit[3] }];
    });
    return { planet: pl.name, items };
  });
}

// ==================== 10. BOOK-GRADE NATIVE MYANMAR HARFBUZZ PDF ENGINE ====================
const PDF_EMBED_CSS = `
* { box-sizing: border-box; letter-spacing: 0 !important; word-break: normal !important; overflow-wrap: normal !important; font-variant-ligatures: normal !important; }
:root { --kp-font: "MHKPdfFont", "Noto Sans Myanmar", "Myanmar Text", sans-serif; }
body, div, table, thead, tbody, tr, th, td, h1, h2, h3, p, span, strong, b, small, i { font-family: "MHKPdfFont", "Noto Sans Myanmar", "Myanmar Text", sans-serif; }
/* ---------- BOOK-GRADE SMART-FLOW PDF STYLES (MYANMAR LIGATURE SAFE) ---------- */
.pdf-render-stage, .pdf-render-stage * {
  letter-spacing: 0 !important;
  word-break: normal !important;
  overflow-wrap: normal !important;
  font-variant-ligatures: normal !important;
  -webkit-font-smoothing: antialiased;
}

.pdf-a4-page {
  width: 794px;
  height: 1122px;
  padding: 26px 34px 28px;
  background: #ffffff;
  color: #141a2e;
  font-family: "MHKPdfFont", "Noto Sans Myanmar", "Myanmar Text", sans-serif;
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

.pdf-page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid var(--pdf-accent, #303f9f);
  padding-bottom: 7px;
  margin-bottom: 12px;
  flex: none;
  line-height: 1.6;
}
.pdf-page-header strong { font-size: 13.5px; color: var(--pdf-accent, #303f9f); font-weight: 700; }
.pdf-page-header span { font-size: 11px; color: #5c637a; font-weight: 600; }

.pdf-page-content {
  flex: 1;
  min-height: 0;
}

.pdf-flow-inner {
  width: 726px;
  height: auto;
  display: block;
}

.pdf-page-footer {
  margin-top: 10px;
  padding-top: 7px;
  border-top: 1px solid #d9dce8;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  font-size: 10.5px;
  color: #5c637a;
  font-weight: 600;
  flex: none;
  line-height: 1.5;
}
.pdf-page-footer .pf-left { text-align: left; }
.pdf-page-footer .pf-mid { text-align: center; color: #3a4258; }
.pdf-page-footer .pf-right { text-align: right; }

/* ---- FRONT & BACK BOOK COVERS ---- */
.pdf-book-cover {
  width: 794px;
  height: 1122px;
  padding: 28px;
  background: #fdfcf7;
  color: #141a2e;
  font-family: "MHKPdfFont", "Noto Sans Myanmar", "Myanmar Text", sans-serif;
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}
.pdf-cover-frame-outer {
  flex: 1;
  border: 2.5px solid #a98e4f;
  padding: 8px;
  display: flex;
  flex-direction: column;
}
.pdf-cover-frame-inner {
  flex: 1;
  border: 1px solid #d8c69b;
  padding: 48px 46px 34px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  background: #fdfcf7;
}
.pdf-cover-top-title {
  font-size: 28px;
  font-weight: 700;
  color: #10203a;
  text-align: center;
  line-height: 1.7;
  margin: 44px 0 0;
}
.pdf-cover-divider {
  width: 82%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin: 26px 0;
}
.pdf-cover-divider i {
  flex: 1;
  height: 1px;
  background: #d0bf96;
  display: block;
}
.pdf-cover-divider b {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #a98e4f;
  display: block;
}
.pdf-cover-hero {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  margin: 10px 0 14px;
  width: 100%;
}
.pdf-cover-emblem {
  width: 96px;
  height: 96px;
  flex: none;
}
.pdf-cover-hero-text {
  text-align: left;
  max-width: 440px;
}
.pdf-cover-brand {
  font-size: 16px;
  font-weight: 700;
  color: #7c6740;
  line-height: 1.6;
  margin-bottom: 6px;
}
.pdf-cover-main-title {
  font-size: 27px;
  font-weight: 700;
  color: var(--pdf-accent, #6b1a23);
  line-height: 1.65;
  margin: 0;
}
.pdf-cover-sub {
  font-size: 15.5px;
  color: #464e5e;
  text-align: center;
  line-height: 1.75;
  margin: 14px 0 26px;
}
.pdf-cover-native-box {
  width: 86%;
  background: #ffffff;
  border: 1.2px solid #ded5c1;
  border-radius: 14px;
  padding: 24px 28px;
  text-align: center;
  box-shadow: 0 4px 16px rgba(24, 32, 56, 0.04);
}
.pdf-cover-native-box small {
  display: block;
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 10px;
  line-height: 1.6;
}
.pdf-cover-native-box strong {
  display: block;
  font-size: 22px;
  font-weight: 700;
  color: #10203a;
  margin-bottom: 12px;
  line-height: 1.65;
}
.pdf-cover-native-box p {
  margin: 4px 0;
  font-size: 13px;
  color: #4e5668;
  line-height: 1.7;
}
.pdf-cover-footer {
  width: 100%;
  margin-top: 12px;
  padding: 6px 4px 0;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  font-size: 11px;
  color: #6c7382;
  font-weight: 600;
}
.pdf-cover-footer .pf-left { text-align: left; }
.pdf-cover-footer .pf-mid { text-align: center; color: #7c6740; }
.pdf-cover-footer .pf-right { text-align: right; }

.pdf-back-blessing {
  width: 84%;
  background: #ffffff;
  border: 1.2px solid #ded5c1;
  border-radius: 14px;
  padding: 28px 30px;
  text-align: center;
}
.pdf-back-blessing h2 {
  margin: 0 0 12px;
  font-size: 20px;
  color: var(--pdf-accent, #6b1a23);
  line-height: 1.7;
}
.pdf-back-blessing p {
  margin: 8px 0;
  font-size: 13.5px;
  color: #2b3449;
  line-height: 1.85;
}
.pdf-back-meta {
  font-size: 12px;
  color: #6f7688;
  text-align: center;
  line-height: 1.8;
}

/* ---- CONTENT PAGE BLOCKS ---- */
.pdf-block { margin-bottom: 12px; }
.pdf-two-col {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 14px;
  align-items: start;
}
.pdf-chart-img { width: 300px; height: 300px; display: block; border: 1px solid #d4d7e6; border-radius: 8px; }
.pdf-section-title {
  margin: 0 0 6px;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.65;
  color: var(--pdf-accent, #303f9f);
  border-left: 3.5px solid var(--pdf-accent, #303f9f);
  padding: 2px 0 2px 8px;
}
.pdf-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 10.6px;
  line-height: 1.65;
  margin-bottom: 2px;
}
.pdf-table th, .pdf-table td {
  border: 1px solid #cfd4e4;
  padding: 5px 5px;
  text-align: center;
  vertical-align: middle;
  color: #141a2e;
}
.pdf-table thead th { background: var(--pdf-accent, #303f9f); color: #ffffff; font-weight: 700; }
.pdf-table tbody tr:nth-child(even) td { background: #f8f9ff; }
.pdf-table-compact { font-size: 9.2px; line-height: 1.55; }
.pdf-table-compact th, .pdf-table-compact td { padding: 4px 2px; }

.pdf-badge {
  display: inline-block;
  padding: 2px 6px;
  margin: 2px 2px;
  border-radius: 4px;
  font-size: 9.5px;
  line-height: 1.55;
  font-weight: 600;
  color: #141a2e;
}

.pdf-reading-card {
  border: 1px solid #d5daf0;
  border-left: 3.5px solid var(--pdf-accent, #303f9f);
  border-radius: 8px;
  padding: 10px 14px;
  background: #fafbff;
  margin-bottom: 10px;
}
.pdf-reading-card h3 {
  margin: 0 0 5px;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.65;
  color: var(--pdf-accent, #303f9f);
}
.pdf-reading-text {
  font-size: 11.4px;
  line-height: 1.82;
  color: #1c2338;
  white-space: pre-line;
}
.pdf-analysis-note {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px dashed #cfd5e6;
  font-size: 10.2px;
  line-height: 1.72;
  color: #49526b;
  white-space: pre-line;
}

`;

const pdfFontBase64Cache = new Map();
async function getActiveFontBase64() {
  const fontKey = FONTS[state.fontIdx] || "font4";
  if (pdfFontBase64Cache.has(fontKey)) return pdfFontBase64Cache.get(fontKey);
  try {
    const res = await fetch(`./${fontKey}.ttf`);
    if (!res.ok) return "";
    const buf = await res.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let bin = "";
    const CHUNK = 8192;
    for (let i = 0; i < bytes.length; i += CHUNK) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
    }
    const b64 = btoa(bin);
    pdfFontBase64Cache.set(fontKey, b64);
    return b64;
  } catch {
    return "";
  }
}

async function loadScriptOnce(url) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = url;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Script load failed: " + url));
    document.head.appendChild(s);
  });
}

async function ensurePdfLibraries(needHtml2Canvas = false) {
  if (!window.jspdf?.jsPDF) {
    await loadScriptOnce("https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js");
  }
  if (needHtml2Canvas && typeof window.html2canvas !== "function") {
    await loadScriptOnce("https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js");
  }
}

async function renderPageViaSvgForeignObject(pageNode, bgColor, fontB64) {
  const fontFaceCss = fontB64
    ? `@font-face { font-family: "MHKPdfFont"; src: url("data:font/ttf;base64,${fontB64}") format("truetype"); font-weight: 100 900; font-style: normal; }`
    : "";
  const fullCss = `${fontFaceCss}\n${PDF_EMBED_CSS}`;
  const xhtml = new XMLSerializer().serializeToString(pageNode);
  const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" width="1588" height="2244" viewBox="0 0 794 1122"><defs><style type="text/css"><![CDATA[${fullCss}]]></style></defs><rect x="0" y="0" width="794" height="1122" fill="${bgColor}"/><foreignObject x="0" y="0" width="794" height="1122">${xhtml}</foreignObject></svg>`;

  const img = new Image();
  await new Promise((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = e => reject(new Error("SVG foreignObject image load failed"));
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr);
  });
  if (typeof img.decode === "function") {
    try { await img.decode(); } catch {}
  }
  await new Promise(r => setTimeout(r, 18));

  const canvas = document.createElement("canvas");
  canvas.width = 1588;
  canvas.height = 2244;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 1588, 2244);
  ctx.drawImage(img, 0, 0, 1588, 2244);

  const data = ctx.getImageData(0, 0, 1588, 2244).data;
  const bgR = bgColor === "#fdfcf7" ? 253 : 255;
  const bgG = bgColor === "#fdfcf7" ? 252 : 255;
  const bgB = bgColor === "#fdfcf7" ? 247 : 255;
  let nonBg = 0;
  for (let k = 0; k < data.length; k += 4 * 97) {
    if (Math.abs(data[k] - bgR) > 10 || Math.abs(data[k + 1] - bgG) > 10 || Math.abs(data[k + 2] - bgB) > 10) {
      if (++nonBg > 20) break;
    }
  }
  if (nonBg <= 20) throw new Error("SVG foreignObject blank output");
  return canvas.toDataURL("image/jpeg", 0.92);
}

async function renderPdfPageToJpeg(pageNode, bgColor, fontB64) {
  try {
    return await renderPageViaSvgForeignObject(pageNode, bgColor, fontB64);
  } catch {
    await ensurePdfLibraries(true);
    const canvas = await window.html2canvas(pageNode, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: bgColor,
      width: 794,
      height: 1122,
      windowWidth: 794
    });
    return canvas.toDataURL("image/jpeg", 0.92);
  }
}

async function svgStringToPng(svgHtml, size = 660, fontB64 = "") {
  const wrap = document.createElement("div");
  wrap.innerHTML = svgHtml.trim();
  const svg = wrap.querySelector("svg");
  if (!svg) return "";
  const styleAttr = svg.getAttribute("style") || "";
  const getVar = (name, fb) => {
    const m = styleAttr.match(new RegExp(name + "\\s*:\\s*([^;]+)"));
    return m ? m[1].trim() : fb;
  };
  const bg = getVar("--chart-bg", "#fffbf4");
  const ink = getVar("--chart-ink", "#141a2e");
  const line = getVar("--chart-line", "#57452e");
  const accent = getVar("--chart-accent", "#ab3829");
  const planet = getVar("--chart-planet", "#141a2e");
  const fontFaceCss = fontB64
    ? `@font-face { font-family: "MHKPdfFont"; src: url("data:font/ttf;base64,${fontB64}") format("truetype"); font-weight: 100 900; font-style: normal; }`
    : "";
  const fontFam = fontB64
    ? `"MHKPdfFont", "Noto Sans Myanmar", sans-serif`
    : (getComputedStyle(document.documentElement).getPropertyValue("--kp-font").trim() || "sans-serif");

  const styleEl = document.createElementNS("http://www.w3.org/2000/svg", "style");
  styleEl.textContent = `
    ${fontFaceCss}
    text { font-family: ${fontFam}; text-anchor: middle; dominant-baseline: middle; }
    .chart-background { fill: ${bg}; }
    .chart-grid { fill: none; stroke: ${line}; stroke-width: 1.35; stroke-linecap: round; stroke-linejoin: round; }
    .chart-token { fill: ${ink}; }
    .chart-token.planet { fill: ${planet}; font-weight: 600; }
    .chart-token.retro { fill: #d52a31; font-weight: 700; }
    .chart-token.house { font-family: Georgia, serif; font-weight: 700; fill: ${ink}; }
    .chart-token.asc, .chart-center { fill: ${accent}; font-weight: 700; }
    .chart-token.fortuna { fill: #1f54d1; font-weight: 700; }
    .chart-token.sign { fill: ${accent}; font-weight: 700; }
    .chart-token.transit.planet { fill: #058466; font-weight: 700; }
    .chart-token.transit.retro { fill: #d52a31; font-weight: 700; }
    .chart-center { font-size: 20px; }
    .chart-caption { font-size: 10px; fill: ${ink}; }
    .chart-wheel-background { fill: #ffffff; }
    .chart-wheel-ring, .chart-wheel-signs path { fill: none; stroke: #5c636b; stroke-width: 0.8; }
    .chart-wheel-tick { fill: none; stroke: #aeb3b8; stroke-width: 0.45; }
    .chart-wheel-cusp { fill: none; stroke: #5c636b; stroke-width: 0.75; }
    .chart-wheel-cusp.asc { stroke: #d32727; stroke-width: 1.3; }
    .chart-wheel-aspect { fill: none; stroke-width: 0.9; opacity: 0.85; }
    .chart-wheel-aspect.hard { stroke: #cf4249; }
    .chart-wheel-aspect.soft { stroke: #405bc2; }
    .chart-wheel-guide { fill: none; stroke: #999; stroke-width: 0.55; }
    .chart-zodiac-glyph { font-size: 16px; font-weight: 700; }
    .chart-zodiac-name { font-size: 7.5px; font-weight: 700; fill: #5c636b; }
    .chart-wheel-house { font-size: 9px; font-weight: 700; fill: #5c636b; }
    .chart-wheel-planet { font-size: 12px; font-weight: 700; fill: #303438; }
    .chart-wheel-planet.retro { fill: #d32727; }
  `;
  svg.insertBefore(styleEl, svg.firstChild);
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));

  const serialized = new XMLSerializer().serializeToString(svg);
  const img = new Image();
  await new Promise((res, rej) => {
    img.onload = () => res();
    img.onerror = rej;
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(serialized);
  });
  if (typeof img.decode === "function") {
    try { await img.decode(); } catch {}
  }
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(img, 0, 0, size, size);
  return canvas.toDataURL("image/png");
}

function buildBookEmblemSvg(accent) {
  const c1 = accent || "#6b1a23";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="pdf-cover-emblem">
    <rect x="4" y="4" width="92" height="92" rx="18" fill="#fdf6ee" stroke="#c8ad73" stroke-width="2.5"/>
    <rect x="14" y="14" width="34" height="34" rx="4" fill="${c1}"/>
    <rect x="52" y="14" width="34" height="34" rx="4" fill="#ecd9c7"/>
    <rect x="14" y="52" width="34" height="34" rx="4" fill="#d9b4a0"/>
    <rect x="52" y="52" width="34" height="34" rx="4" fill="${c1}"/>
    <polygon points="50,24 76,50 50,76 24,50" fill="none" stroke="#a98e4f" stroke-width="2.2"/>
    <circle cx="50" cy="50" r="11" fill="#fdfcf7" stroke="#a98e4f" stroke-width="2"/>
    <text x="50" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="${c1}" font-family="Georgia,serif">KP</text>
  </svg>`;
}

function buildFrontCoverHtml(chart, { author, accent, isEn, pageNum, totalPages }) {
  const p = chart.profile;
  const pad2 = v => String(v ?? 0).padStart(2, "0");
  const nativeName = p.name?.trim() || (isEn ? "KP Native" : "ဇာတာရှင်");
  const dtRaw = `${pad2(p.day)}/${pad2(p.month)}/${p.year} · ${pad2(p.hour)}:${pad2(p.min)}:${pad2(p.sec)}`;
  const dtDisp = isEn ? dtRaw : mmDigits(dtRaw);
  const locStr = `${p.cityName || `${p.lat}, ${p.lon}`} · UTC${Number(p.tz) >= 0 ? "+" : ""}${p.tz}`;
  const isHor = !!p.isHorary;
  const topTitle = isEn ? "KP Astrology Horoscope Book" : "KP နက္ခတ်ဗေဒင်ဟောစာတမ်း";
  const heroTitle = isHor
    ? (isEn ? "KP Horary Chart & Detailed Reading" : "KP ဟူးရားဇာတာနှင့် အသေးစိတ်ဟောစာတမ်း")
    : (isEn ? "KP Natal Chart & Detailed Reading" : "KP ဇာတာနှင့် အသေးစိတ် ဟောစာတမ်း");
  const subTitle = isHor
    ? (isEn ? `KP Horary Number #${p.horaryNumber} (System 1–${p.horaryNumberSystem})` : `KP ဟူးရားနံပါတ် ${mmDigits(p.horaryNumber)} (စနစ် ၁–${mmDigits(p.horaryNumberSystem)})`)
    : (isEn ? "Krishnamurti Paddhati • Complete Natal Charts, Tables & Predictions" : "KP မူလဇာတာ၊ ဇယားအပြည့်အစုံနှင့် အသေးစိတ်ဟောစာတမ်း");

  return `
    <div class="pdf-book-cover" style="--pdf-accent:${escHtml(accent)}">
      <div class="pdf-cover-frame-outer">
        <div class="pdf-cover-frame-inner">
          <div style="width:100%;display:flex;flex-direction:column;align-items:center;">
            <div class="pdf-cover-top-title">${escHtml(topTitle)}</div>
            <div class="pdf-cover-divider"><i></i><b></b><i></i></div>
            <div class="pdf-cover-hero">
              ${buildBookEmblemSvg(accent)}
              <div class="pdf-cover-hero-text">
                <div class="pdf-cover-brand">${escHtml(author)}</div>
                <h1 class="pdf-cover-main-title">${escHtml(heroTitle)}</h1>
              </div>
            </div>
            <div class="pdf-cover-sub">${escHtml(subTitle)}</div>
          </div>

          <div class="pdf-cover-native-box">
            <small>${escHtml(isEn ? "Native" : "ဇာတာရှင်")}</small>
            <strong>${escHtml(nativeName)}</strong>
            <p>${escHtml(dtDisp)} · ${escHtml(locStr)}</p>
            <p>${escHtml(isEn ? "Ascendant:" : "လဂ်:")} ${escHtml(formatSignDeg(chart.cusps[0].longitude, isEn))} &nbsp;·&nbsp; ${escHtml(isEn ? "Moon:" : "စန်း:")} ${escHtml(formatSignDeg(chart.planets[1].longitude, isEn))}</p>
            <p>${escHtml(isEn ? "Ayanamsa:" : "အယနံသ:")} ${chart.ayanamsa.toFixed(4)}°</p>
          </div>

          <div style="height:28px;"></div>
        </div>
      </div>
      <div class="pdf-cover-footer">
        <span class="pf-left">${escHtml(nativeName)}</span>
        <span class="pf-mid">${escHtml(author)}</span>
        <span class="pf-right">${pageNum} / ${totalPages}</span>
      </div>
    </div>`;
}

function buildBackCoverHtml(chart, { author, accent, isEn, pageNum, totalPages }) {
  const p = chart.profile;
  const nativeName = p.name?.trim() || (isEn ? "KP Native" : "ဇာတာရှင်");
  const endHeading = isEn ? "End of KP Astrology Report" : "KP နက္ခတ်ဗေဒင်ဟောစာတမ်း ပြီးဆုံးပါပြီ";
  const blessing = isEn
    ? "May this Krishnamurti Paddhati horoscope report bring clarity, wisdom, good health, and lasting prosperity to the native."
    : "ဤ KP နက္ခတ်ဗေဒင် ဟောစာတမ်းသည် ဇာတာရှင်အတွက် အကျိုးရှိသော လမ်းညွှန်မှုဖြစ်ပါစေ။ ကိုယ်စိတ်နှစ်ဖြာ ကျန်းမာချမ်းသာ၍ လိုအင်ဆန္ဒများ ပြည့်ဝအောင်မြင်ပါစေကြောင်း ဆုမွန်ကောင်း တောင်းအပ်ပါသည်။";
  const techStd = isEn
    ? "Computed via Swiss Ephemeris • Placidus House System • Krishnamurti Paddhati"
    : "Swiss Ephemeris • Placidus ဘာဝသန္ဓိစနစ် • Krishnamurti Paddhati (KP) တွက်ချက်မှု";

  return `
    <div class="pdf-book-cover" style="--pdf-accent:${escHtml(accent)}">
      <div class="pdf-cover-frame-outer">
        <div class="pdf-cover-frame-inner" style="justify-content:center;gap:22px;">
          ${buildBookEmblemSvg(accent)}
          <div class="pdf-cover-brand" style="font-size:19px;">${escHtml(author)}</div>
          <div class="pdf-cover-divider" style="margin:6px 0;"><i></i><b></b><i></i></div>
          <div class="pdf-back-blessing">
            <h2>${escHtml(endHeading)}</h2>
            <p>${escHtml(blessing)}</p>
          </div>
          <div class="pdf-back-meta">
            <div>${escHtml(techStd)}</div>
            <div style="margin-top:6px;color:#7c6740;font-weight:700;">${escHtml(author)}</div>
          </div>
        </div>
      </div>
      <div class="pdf-cover-footer">
        <span class="pf-left">${escHtml(nativeName)}</span>
        <span class="pf-mid">${escHtml(author)}</span>
        <span class="pf-right">${pageNum} / ${totalPages}</span>
      </div>
    </div>`;
}

function buildPdfPageShell(headerTitle, pageNum, totalPages, bodyHtml, author, accent, nativeName) {
  return `
    <div class="pdf-a4-page" style="--pdf-accent:${escHtml(accent)}">
      <div class="pdf-page-header">
        <strong>${escHtml(headerTitle)}</strong>
        <span>${escHtml(author)}</span>
      </div>
      <div class="pdf-page-content"><div class="pdf-flow-inner">${bodyHtml}</div></div>
      <div class="pdf-page-footer">
        <span class="pf-left">${escHtml(nativeName)}</span>
        <span class="pf-mid">${escHtml(author)}</span>
        <span class="pf-right">${pageNum} / ${totalPages}</span>
      </div>
    </div>`;
}

function buildReadingPdfBlocks(heading, predictionText, analysisNote, maxChars = 1050) {
  const paras = String(predictionText || "").split(/\n\n+/).map(s => s.trim()).filter(Boolean);
  const chunks = [];
  let cur = "";
  for (const para of paras) {
    if ((cur + "\n\n" + para).length > maxChars && cur) {
      chunks.push(cur);
      cur = para;
    } else {
      cur = cur ? (cur + "\n\n" + para) : para;
    }
  }
  if (cur) chunks.push(cur);
  if (!chunks.length) chunks.push("");

  return chunks.map((ch, idx) => {
    const isLast = idx === chunks.length - 1;
    const titleStr = chunks.length > 1 ? `${heading} (${idx + 1}/${chunks.length})` : heading;
    const noteHtml = (isLast && analysisNote) ? `<div class="pdf-analysis-note">${escHtml(analysisNote)}</div>` : "";
    return {
      sectionTitle: heading,
      html: `<div class="pdf-block pdf-reading-card"><h3>${escHtml(titleStr)}</h3><div class="pdf-reading-text">${escHtml(ch)}</div>${noteHtml}</div>`
    };
  });
}

function packBlocksIntoA4Pages(stage, blocks, author, accent) {
  const MAX_FLOW_H = 955;
  const pages = [];
  let curBlocks = [];
  let curTitle = blocks[0]?.sectionTitle || "KP Report";

  stage.innerHTML = `<div style="width:794px;padding:26px 34px 28px;background:#fff;font-family:var(--kp-font);--pdf-accent:${escHtml(accent)};"><div id="__pdf-measurer" class="pdf-flow-inner"></div></div>`;
  const flowBox = document.getElementById("__pdf-measurer");

  for (const blk of blocks) {
    if (blk.forceNewPage && curBlocks.length > 0) {
      pages.push({ title: curTitle, html: curBlocks.join("") });
      curBlocks = [];
      flowBox.innerHTML = "";
      curTitle = blk.sectionTitle;
    }

    const tmp = document.createElement("div");
    tmp.innerHTML = blk.html;
    const el = tmp.firstElementChild;
    flowBox.appendChild(el);

    const measuredH = Math.ceil(flowBox.getBoundingClientRect().height);
    if (measuredH > MAX_FLOW_H && curBlocks.length > 0) {
      flowBox.removeChild(el);
      pages.push({ title: curTitle, html: curBlocks.join("") });
      curBlocks = [blk.html];
      curTitle = blk.sectionTitle;
      flowBox.innerHTML = blk.html;
    } else {
      if (curBlocks.length === 0) curTitle = blk.sectionTitle;
      curBlocks.push(blk.html);
    }
  }
  if (curBlocks.length > 0) {
    pages.push({ title: curTitle, html: curBlocks.join("") });
  }
  stage.innerHTML = "";
  return pages;
}

async function exportKPReportPdf(chart, opts) {
  const { scope, author, accent, isEn, chartStyle, chartTheme, rotHouse, sigMethod, selectedTopic, selectedHoraryQ, liveTransitChart, onProgress } = opts;
  onProgress(4, isEn ? "Loading Myanmar font & PDF engine..." : "မြန်မာဖောင့်နှင့် PDF စနစ် ပြင်ဆင်နေပါသည်…");
  await ensurePdfLibraries(false);
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  const fontB64 = await getActiveFontBase64();

  const p = chart.profile;
  const pad2 = v => String(v ?? 0).padStart(2, "0");
  const nameStr = p.name?.trim() || (isEn ? "KP Native" : "ဇာတာရှင်");

  onProgress(9, isEn ? "Rendering KP charts..." : "KP ဇာတာပုံများ ပြင်ဆင်နေပါသည်…");
  const mainChartSvg = renderKPChart(chart, chartStyle, chartTheme, rotHouse, isEn, { centerLabel: "" });
  const mainChartPng = await svgStringToPng(mainChartSvg, 640, fontB64);

  let transitChartPng = "";
  if (!p.isHorary && liveTransitChart) {
    const trSvg = renderKPChart(liveTransitChart, chartStyle, chartTheme, rotHouse, isEn, { centerLabel: "" });
    transitChartPng = await svgStringToPng(trSvg, 640, fontB64);
  }

  const rps = getRulingPlanets(chart);
  const fortuna = getFortuna(chart);
  const pSigs = getPlanetSignificators(chart);
  const hSigs = getHouseSignificators(chart);
  const fmtH = arr => arr.length ? (isEn ? arr.join(", ") : mmDigits(arr.join(", "))) : "-";
  const fmtP = arr => arr.length ? arr.map(x => pName(x, isEn)).join(", ") : "-";
  const blocks = [];

  const rpRows = rps.map(([lbl, pl]) => `<tr><td style="text-align:left;padding-left:6px;">${escHtml(isEn ? (RP_MM_TO_EN[lbl] || lbl) : lbl)}</td><td><b>${escHtml(pName(pl, isEn))}</b></td></tr>`).join("");
  blocks.push({
    sectionTitle: isEn ? "KP Chart & Ruling Planets" : "ဇာတာ ၁ နှင့် စိုးမိုးဂြိုဟ်များ",
    html: `<div class="pdf-block">
      <div class="pdf-section-title">${p.isHorary ? (isEn ? "KP Horary Chart & Ruling Planets" : "KP ဟူးရားဇာတာနှင့် စိုးမိုးဂြိုဟ်များ") : (isEn ? "KP Natal Chart & Ruling Planets" : "KP မူလဇာတာနှင့် စိုးမိုးဂြိုဟ်များ")}</div>
      <div class="pdf-two-col">
        <img class="pdf-chart-img" src="${mainChartPng}" alt="KP Chart" />
        <div>
          <table class="pdf-table">
            <thead><tr><th>${isEn ? "Ruling Planet Factor" : "စိုးမိုးဂြိုဟ်အချက်"}</th><th>${isEn ? "Planet" : "ဂြိုဟ်"}</th></tr></thead>
            <tbody>${rpRows}</tbody>
          </table>
          <div class="pdf-section-title" style="margin-top:8px;">${isEn ? "Part of Fortune (Fortuna)" : "ကံလဂ် (Fortuna)"}</div>
          <table class="pdf-table">
            <tbody>
              <tr><td>${isEn ? "Position" : "တည်နေရာ"}</td><td><b>${escHtml(formatSignDeg(fortuna.longitude, isEn))}</b></td></tr>
              <tr><td>${isEn ? "Sign / Star" : "ရာသီ / နက္ခတ်"}</td><td><b>${escHtml(pName(fortuna.lords.signLord, isEn))} / ${escHtml(pName(fortuna.lords.starLord, isEn))}</b></td></tr>
              <tr><td>${isEn ? "Sub / Sub-Sub" : "ဘုတ္တိ / ဝိဘုတ္တိ"}</td><td><b>${escHtml(pName(fortuna.lords.subLord, isEn))} / ${escHtml(pName(fortuna.lords.subSubLord, isEn))}</b></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>`
  });

  const c2PlHeads = chart.planets.map(pl => {
    const nakName = isEn ? NAKSHATRAS_EN[pl.lords.star - 1] : NAKSHATRAS_MM[pl.lords.star - 1];
    return `<th style="${pl.speed < 0 ? "color:#ffe2e2;" : ""}">${escHtml(pName(pl.name, isEn))}<br>(${escHtml(nakName)})</th>`;
  }).join("");
  const c2PlSign = chart.planets.map(pl => `<td>${escHtml(isEn ? SIGNS_EN[signOf(pl.longitude)] : SIGNS_MM[signOf(pl.longitude)])}</td>`).join("");
  const c2PlStar = chart.planets.map(pl => `<td>${escHtml(pName(pl.lords.starLord, isEn))}</td>`).join("");
  const c2PlSub = chart.planets.map(pl => `<td>${escHtml(pName(pl.lords.subLord, isEn))}</td>`).join("");

  const c2CHeads = chart.cusps.map(c => `<th>${ROMAN_HOUSES[c.number - 1]}</th>`).join("");
  const c2CSign = chart.cusps.map(c => `<td>${escHtml(isEn ? SIGNS_EN[signOf(c.longitude)] : SIGNS_MM[signOf(c.longitude)])}</td>`).join("");
  const c2CStar = chart.cusps.map(c => `<td>${escHtml(pName(c.lords.starLord, isEn))}</td>`).join("");
  const c2CSub = chart.cusps.map(c => `<td>${escHtml(pName(c.lords.subLord, isEn))}</td>`).join("");

  blocks.push({
    sectionTitle: isEn ? "Chart 2 Summary Tables" : "ဇာတာ ၂ (ဂြိုဟ်နှင့် ဘာဝဇယား)",
    html: `<div class="pdf-block">
      <div class="pdf-section-title">${isEn ? "Planets Summary Table (27 Nakshatras)" : "ဂြိုဟ်ဇယား (နက္ခတ် ၂၇ လုံးပါ)"}</div>
      <table class="pdf-table pdf-table-compact">
        <thead><tr><th>${isEn ? "Planet" : "ဂြိုဟ်"}</th>${c2PlHeads}</tr></thead>
        <tbody>
          <tr><th>${isEn ? "Sign" : "ရာသီ"}</th>${c2PlSign}</tr>
          <tr><th>${isEn ? "Star" : "နက္ခတ်"}</th>${c2PlStar}</tr>
          <tr><th>${isEn ? "Sub" : "ဘုတ္တိ"}</th>${c2PlSub}</tr>
        </tbody>
      </table>
      <div class="pdf-section-title" style="margin-top:8px;">${isEn ? "Houses Summary Table (I–XII)" : "ဘာဝဇယား (I – XII)"}</div>
      <table class="pdf-table pdf-table-compact">
        <thead><tr><th>${isEn ? "House" : "ဘာဝ"}</th>${c2CHeads}</tr></thead>
        <tbody>
          <tr><th>${isEn ? "Sign" : "ရာသီ"}</th>${c2CSign}</tr>
          <tr><th>${isEn ? "Star" : "နက္ခတ်"}</th>${c2CStar}</tr>
          <tr><th>${isEn ? "Sub" : "ဘုတ္တိ"}</th>${c2CSub}</tr>
        </tbody>
      </table>
    </div>`
  });

  if (transitChartPng && liveTransitChart) {
    const trRps = getRulingPlanets(liveTransitChart);
    const trP = liveTransitChart.profile;
    const trMeta = `${pad2(trP.day)}/${pad2(trP.month)}/${trP.year} ${pad2(trP.hour)}:${pad2(trP.min)} · ${trP.cityName}`;
    blocks.push({
      sectionTitle: isEn ? "Transit Chart & Ruling Planets" : "ကောဇာဇာတာနှင့် ကောဇာစိုးမိုးဂြိုဟ်",
      html: `<div class="pdf-block">
        <div class="pdf-section-title">${isEn ? `Transit Chart & Ruling Planets (${trMeta})` : `ကောဇာဇာတာနှင့် စိုးမိုးဂြိုဟ်များ (${trMeta})`}</div>
        <div class="pdf-two-col">
          <img class="pdf-chart-img" src="${transitChartPng}" alt="Transit Chart" />
          <table class="pdf-table">
            <thead><tr><th>${isEn ? "Factor" : "အချက်"}</th><th>${isEn ? "Planet" : "ဂြိုဟ်"}</th></tr></thead>
            <tbody>${trRps.map(([lbl, pl]) => `<tr><td style="text-align:left;padding-left:6px;">${escHtml(isEn ? (RP_MM_TO_EN[lbl] || lbl) : lbl)}</td><td><b>${escHtml(pName(pl, isEn))}</b></td></tr>`).join("")}</tbody>
          </table>
        </div>
      </div>`
    });
  }

  const plRows = chart.planets.map(pl => `
    <tr>
      <td style="font-weight:700;${pl.speed < 0 ? "color:#d52a31;" : ""}">${escHtml(pShort(pl.name, isEn, pl.speed < 0))}</td>
      <td>${escHtml(formatDegMinOnly(pl.longitude, isEn))}</td>
      <td>${escHtml(pShort(pl.lords.signLord, isEn))}</td>
      <td>${escHtml(pShort(pl.lords.starLord, isEn))}</td>
      <td><b>${escHtml(pShort(pl.lords.subLord, isEn))}</b></td>
      <td>${escHtml(pShort(pl.lords.subSubLord, isEn))}</td>
    </tr>`).join("");
  blocks.push({
    sectionTitle: isEn ? "KP Planets & Cusps" : "ဂြိုဟ်ဇယားနှင့် ဘာဝဇယား",
    html: `<div class="pdf-block">
      <div class="pdf-section-title">${isEn ? "KP Planets (9 Bodies)" : "ဂြိုဟ်ဇယား (၉ လုံး)"}</div>
      <table class="pdf-table">
        <thead><tr><th>${isEn ? "Planet" : "ဂြိုဟ်"}</th><th>${isEn ? "Deg/Min" : "အံသာ/မိနစ်"}</th><th>${isEn ? "Sign" : "ရာသီ"}</th><th>${isEn ? "Star" : "နက္ခတ်"}</th><th>${isEn ? "Sub" : "ဘုတ္တိ"}</th><th>${isEn ? "Sub-Sub" : "ဝိဘုတ္တိ"}</th></tr></thead>
        <tbody>${plRows}</tbody>
      </table>
    </div>`
  });

  const cuspRows = chart.cusps.map(c => `
    <tr>
      <td><b>${isEn ? `House ${c.number}` : `${mmDigits(c.number)} တန့်`}</b></td>
      <td>${escHtml(formatDegMinOnly(c.longitude, isEn))}</td>
      <td>${escHtml(pShort(c.lords.signLord, isEn))}</td>
      <td>${escHtml(pShort(c.lords.starLord, isEn))}</td>
      <td><b>${escHtml(pShort(c.lords.subLord, isEn))}</b></td>
      <td>${escHtml(pShort(c.lords.subSubLord, isEn))}</td>
    </tr>`).join("");
  blocks.push({
    sectionTitle: isEn ? "KP House Cusps" : "ဘာဝသန္ဓိ ၁၂ ခု",
    html: `<div class="pdf-block">
      <div class="pdf-section-title">${isEn ? "KP House Cusps (1–12 Placidus)" : "ဘာဝဇယား (၁–၁၂ Placidus)"}</div>
      <table class="pdf-table">
        <thead><tr><th>${isEn ? "Cusp" : "ဘာဝ"}</th><th>${isEn ? "Deg/Min" : "အံသာ/မိနစ်"}</th><th>${isEn ? "Sign" : "ရာသီ"}</th><th>${isEn ? "Star" : "နက္ခတ်"}</th><th>${isEn ? "Sub" : "ဘုတ္တိ"}</th><th>${isEn ? "Sub-Sub" : "ဝိဘုတ္တိ"}</th></tr></thead>
        <tbody>${cuspRows}</tbody>
      </table>
    </div>`
  });

  if (scope === "full" || scope === "charts") {
    const now = Date.now();
    const moon = chart.planets[1];
    const moonLon = normDeg(moon.longitude);
    const nakIdx = Math.floor(moonLon / NAK_SPAN);
    const balYrs = VIM_YEARS[nakIdx % 9] * (NAK_SPAN - (moonLon % NAK_SPAN)) / NAK_SPAN;
    const curM = chart.dashaTree.find(x => Date.parse(x.start) <= now && now < Date.parse(x.end));
    const curB = curM?.children.find(x => Date.parse(x.start) <= now && now < Date.parse(x.end));
    const curA = curB?.children.find(x => Date.parse(x.start) <= now && now < Date.parse(x.end));
    const curS = curA?.children.find(x => Date.parse(x.start) <= now && now < Date.parse(x.end));

    const mahaRows = chart.dashaTree.map((m, idx) => `
      <tr>
        <td><b>${escHtml(pName(m.lord, isEn))}${idx === 0 ? (isEn ? " (Bal)" : " (လက်ကျန်)") : ""}</b></td>
        <td>${formatDateSlash(Date.parse(m.start), p.tz)}</td>
        <td>${formatDateSlash(Date.parse(m.end), p.tz)}</td>
        <td>${escHtml(formatDurationYM(Date.parse(m.start), Date.parse(m.end), isEn))}</td>
      </tr>`).join("");
    blocks.push({
      sectionTitle: isEn ? "Vimshottari Dasha" : "ဝိံသောတ္တရီ ဒသာစဉ်",
      html: `<div class="pdf-block">
        <div class="pdf-section-title">${isEn ? "Birth Dasha Basis & Active Dasha" : "မွေးစဉ် ဒသာအခြေခံနှင့် လက်ရှိအသက်ဝင်ဒသာ"}</div>
        <table class="pdf-table">
          <tbody>
            <tr><td>${isEn ? "Birth Nakshatra" : "မွေးစဉ် နက္ခတ်"}</td><td><b>${isEn ? `Star ${nakIdx + 1} · ${pName(moon.lords.starLord, true)}` : `နက္ခတ် ${mmDigits(nakIdx + 1)} · ${moon.lords.starLord}`}</b></td><td>${isEn ? "Dasha Balance" : "ဒသာနှစ်ကြွင်း"}</td><td><b>${escHtml(formatYearsYM(balYrs, isEn))}</b></td></tr>
            ${curM ? `<tr><td>${isEn ? "Maha" : "မဟာ"}: <b>${escHtml(pName(curM.lord, isEn))}</b></td><td>${curB ? `${isEn ? "Bhukti" : "ဘုတ္တိ"}: <b>${escHtml(pName(curB.lord, isEn))}</b>` : "-"}</td><td>${curA ? `${isEn ? "Antara" : "အန္တရ"}: <b>${escHtml(pName(curA.lord, isEn))}</b>` : "-"}</td><td>${curS ? `${isEn ? "Sookshma" : "သုခုမ"}: <b>${escHtml(pName(curS.lord, isEn))}</b>` : "-"}</td></tr>` : ""}
          </tbody>
        </table>
        <div class="pdf-section-title" style="margin-top:8px;">${isEn ? "Vimshottari Maha Dasha (9 Periods)" : "ဝိံသောတ္တရီ မဟာဒသာစဉ် (၉ ပါး)"}</div>
        <table class="pdf-table">
          <thead><tr><th>${isEn ? "Dasha Lord" : "ဒသာသခင်"}</th><th>${isEn ? "Start" : "စတင်"}</th><th>${isEn ? "End" : "ပြီးဆုံး"}</th><th>${isEn ? "Duration" : "ကာလ"}</th></tr></thead>
          <tbody>${mahaRows}</tbody>
        </table>
      </div>`
    });

    if (curM && curM.children.length) {
      const bhRows = curM.children.map(b => `
        <tr>
          <td><b>${escHtml(pName(curM.lord, isEn))} – ${escHtml(pName(b.lord, isEn))}</b></td>
          <td>${formatDateSlash(Date.parse(b.start), p.tz)}</td>
          <td>${formatDateSlash(Date.parse(b.end), p.tz)}</td>
        </tr>`).join("");
      blocks.push({
        sectionTitle: isEn ? "Active Maha Bhukti" : "လက်ရှိမဟာဒသာ ဘုတ္တိဒသာစဉ်",
        html: `<div class="pdf-block">
          <div class="pdf-section-title">${isEn ? `Bhukti Periods in ${pName(curM.lord, true)} Maha Dasha` : `${curM.lord} မဟာဒသာအတွင်း ဘုတ္တိဒသာစဉ်`}</div>
          <table class="pdf-table">
            <thead><tr><th>${isEn ? "Maha – Bhukti" : "မဟာ – ဘုတ္တိ"}</th><th>${isEn ? "Start" : "စတင်"}</th><th>${isEn ? "End" : "ပြီးဆုံး"}</th></tr></thead>
            <tbody>${bhRows}</tbody>
          </table>
        </div>`
      });
    }

    const pSigRows = pSigs.map(s => `
      <tr>
        <td><b>${escHtml(pName(s.planet.name, isEn))}</b></td>
        <td>${fmtH(s.levels[0])}</td>
        <td>${fmtH(s.levels[1])}</td>
        <td>${fmtH(s.levels[2])}</td>
        <td>${fmtH(s.levels[3])}</td>
        <td style="text-align:left;">${escHtml(s.representatives.length ? s.representatives.map(r => `${pName(r.name, isEn)} (${isEn ? (REL_MM_TO_EN[r.relationship] || r.relationship) : r.relationship})`).join(", ") : "-")}</td>
      </tr>`).join("");
    blocks.push({
      sectionTitle: isEn ? "Planet & House Significators" : "ဂြိုဟ်အကျိုးဆောင်နှင့် ဘာဝအကျိုးဆောင်",
      html: `<div class="pdf-block">
        <div class="pdf-section-title">${isEn ? "Planet Significators (L1–L4 + Agency)" : "ဂြိုဟ်အကျိုးဆောင်ဘာဝများ (L1–L4 + ကိုယ်စားလှယ်)"}</div>
        <table class="pdf-table">
          <thead><tr><th>${isEn ? "Planet" : "ဂြိုဟ်"}</th><th>L1</th><th>L2</th><th>L3</th><th>L4</th><th>${isEn ? "Agency" : "ကိုယ်စားလှယ်"}</th></tr></thead>
          <tbody>${pSigRows}</tbody>
        </table>
      </div>`
    });

    const hSigRows = hSigs.map(h => `
      <tr>
        <td><b>${isEn ? h.house : mmDigits(h.house)}</b></td>
        <td>${escHtml(fmtP(h.levels[0]))}</td>
        <td>${escHtml(fmtP(h.levels[1]))}</td>
        <td>${escHtml(fmtP(h.levels[2]))}</td>
        <td>${escHtml(fmtP(h.levels[3]))}</td>
      </tr>`).join("");
    blocks.push({
      sectionTitle: isEn ? "House Significators" : "ဘာဝအကျိုးဆောင်ဂြိုဟ်များ",
      html: `<div class="pdf-block">
        <div class="pdf-section-title">${isEn ? "House Significators (1–12)" : "ဘာဝအကျိုးဆောင်ဂြိုဟ်များ (၁–၁၂)"}</div>
        <table class="pdf-table">
          <thead><tr><th>${isEn ? "House" : "ဘာဝ"}</th><th>L1</th><th>L2</th><th>L3</th><th>L4</th></tr></thead>
          <tbody>${hSigRows}</tbody>
        </table>
      </div>`
    });

    const allMethods = METHOD_LIST.map(([id]) => getMethodSignificators(chart, id));
    const curMethod = METHOD_LIST.find(([id]) => id === sigMethod) || METHOD_LIST[0];
    const mSigs = getMethodSignificators(chart, curMethod[0]);
    const consensusRows = mSigs.map(row => {
      const counts = new Map();
      for (const mList of allMethods) {
        const hit = mList.find(x => x.planet.index === row.planet.index);
        for (const h of new Set(hit?.levels.flat() || [])) counts.set(h, (counts.get(h) || 0) + 1);
      }
      const agreed = [...counts.entries()].filter(([, cnt]) => cnt >= 4).map(([h]) => h).sort((a, b) => a - b);
      return `<tr><td><b>${escHtml(pName(row.planet.name, isEn))}</b></td><td>${fmtH(agreed)}</td></tr>`;
    }).join("");
    const supportRows = Array.from({ length: 12 }, (_, idx) => {
      const h = idx + 1;
      const sm = allMethods.filter(mList => mList.some(r => r.levels.some(lv => lv.includes(h))));
      const pls = mSigs.filter(r => sm.some(mList => mList.some(x => x.planet.index === r.planet.index && x.levels.some(lv => lv.includes(h))))).map(r => pName(r.planet.name, isEn));
      return `<tr><td><b>${isEn ? h : mmDigits(h)}</b></td><td>${sm.length}/${METHOD_LIST.length}</td><td style="text-align:left;">${escHtml(pls.join(isEn ? ", " : "၊ ") || "-")}</td></tr>`;
    }).join("");
    blocks.push({
      sectionTitle: isEn ? "Seven-Method Consensus" : "နည်းစနစ် ၇ မျိုး သဘောတူညီချက်",
      html: `<div class="pdf-block">
        <div class="pdf-section-title">${isEn ? "Seven-Method Consensus (Planets)" : "နည်းစနစ် ၇ မျိုး သဘောတူညီသော အကျိုးဆောင်ဘာဝများ"}</div>
        <table class="pdf-table">
          <thead><tr><th>${isEn ? "Planet" : "ဂြိုဟ်"}</th><th>${isEn ? "Repeated Houses (≥4/7)" : "ထပ်တူကျသောဘာဝများ (≥၄/၇)"}</th></tr></thead>
          <tbody>${consensusRows}</tbody>
        </table>
      </div>`
    });
    blocks.push({
      sectionTitle: isEn ? "House Support Across 7 Methods" : "နည်းစနစ် ၇ မျိုးအလိုက် ဘာဝထောက်ခံမှု",
      html: `<div class="pdf-block">
        <div class="pdf-section-title">${isEn ? "House Support Across 7 Methods" : "နည်းစနစ် ၇ မျိုးအလိုက် ဘာဝထောက်ခံမှု"}</div>
        <table class="pdf-table">
          <thead><tr><th>${isEn ? "House" : "ဘာဝ"}</th><th>${isEn ? "Methods" : "နည်းစနစ်"}</th><th>${isEn ? "Significator Planets" : "အကျိုးဆောင်ဂြိုဟ်"}</th></tr></thead>
          <tbody>${supportRows}</tbody>
        </table>
      </div>`
    });

    const eastPl = getAspects(chart, true, false, isEn);
    const eastHs = getAspects(chart, true, true, isEn);
    blocks.push({
      sectionTitle: isEn ? "Eastern (Vedic) Aspects" : "ဂြိုဟ်မြင် (အရှေ့)",
      html: `<div class="pdf-block">
        <div class="pdf-section-title">${isEn ? "Eastern Aspects — Planet to Planet & Planet to House" : "ဂြိုဟ်မြင် (အရှေ့) — ဂြိုဟ်အချင်းချင်းနှင့် ဂြိုဟ်မှအိမ်သို့"}</div>
        <table class="pdf-table">
          <thead><tr><th>${isEn ? "Planet" : "ဂြိုဟ်"}</th><th>${isEn ? "Aspected Planets" : "မြင်ရသော ဂြိုဟ်များ"}</th><th>${isEn ? "Aspected Houses" : "မြင်ရသော အိမ်နံပါတ်များ"}</th></tr></thead>
          <tbody>${eastPl.map((r, i) => `<tr><td><b>${escHtml(pName(r.planet, isEn))}</b></td><td style="text-align:left;">${escHtml(r.targets.join(", ") || "-")}</td><td style="text-align:left;">${escHtml(eastHs[i].targets.join(", ") || "-")}</td></tr>`).join("")}</tbody>
        </table>
      </div>`
    });

    const westPl = getWesternAspectList(chart, false, isEn);
    const westHs = getWesternAspectList(chart, true, isEn);
    const wbBg = cls => ({ "wb-conj":"#e8d5f5", "wb-trine":"#cde8ff", "wb-sextile":"#cff0d5", "wb-square":"#ffdcc8", "wb-opp":"#ffd2d8" }[cls] || "#eef0f5");
    const renderPdfBadges = items => items.length ? items.map(it => `<span class="pdf-badge" style="background:${wbBg(it.cls)}">${escHtml(it.text)}</span>`).join("") : "-";
    blocks.push({
      sectionTitle: isEn ? "Western Aspects (±6° Orb)" : "ဂြိုဟ်မြင် (အနောက် ±၆° Orb)",
      html: `<div class="pdf-block">
        <div class="pdf-section-title">${isEn ? "Western Aspects — Planet to Planet" : "ဂြိုဟ်မြင် (အနောက်) — ဂြိုဟ်အချင်းချင်း"}</div>
        <table class="pdf-table">
          <thead><tr><th style="width:92px;">${isEn ? "Planet" : "ဂြိုဟ်"}</th><th>${isEn ? "Aspected Planets" : "မြင်ရသော ဂြိုဟ်များ"}</th></tr></thead>
          <tbody>${westPl.map(r => `<tr><td><b>${escHtml(pName(r.planet, isEn))}</b></td><td style="text-align:left;">${renderPdfBadges(r.items)}</td></tr>`).join("")}</tbody>
        </table>
      </div>`
    });
    blocks.push({
      sectionTitle: isEn ? "Western Aspects — Planet to House" : "ဂြိုဟ်မြင် (အနောက်) — ဂြိုဟ်မှအိမ်သို့",
      html: `<div class="pdf-block">
        <div class="pdf-section-title">${isEn ? "Western Aspects — Planet to House" : "ဂြိုဟ်မြင် (အနောက်) — ဂြိုဟ်မှ အိမ်များသို့"}</div>
        <table class="pdf-table">
          <thead><tr><th style="width:92px;">${isEn ? "Planet" : "ဂြိုဟ်"}</th><th>${isEn ? "Aspected Houses" : "မြင်ရသော အိမ်နံပါတ်များ"}</th></tr></thead>
          <tbody>${westHs.map(r => `<tr><td><b>${escHtml(pName(r.planet, isEn))}</b></td><td style="text-align:left;">${renderPdfBadges(r.items)}</td></tr>`).join("")}</tbody>
        </table>
      </div>`
    });
  }

  // BLOCKS 14+: ALL 21 NATAL READINGS (OR HORARY) — Clean reading text only (no technical calculation details)
  if (scope === "full" || scope === "current_reading") {
    if (p.isHorary) {
      const hr = evaluateHoraryQuestion(chart, selectedHoraryQ, isEn);
      const rBlocks = buildReadingPdfBlocks(isEn ? hr.topic.en : hr.topic.mm, hr.prediction, "", 1050);
      if (rBlocks.length) rBlocks[0].forceNewPage = true;
      blocks.push(...rBlocks);
    } else {
      const topicIds = (scope === "current_reading" && selectedTopic !== "all") ? [selectedTopic] : NATAL_TOPICS.map(t => t.id);
      let firstReading = true;
      for (const tid of topicIds) {
        const secs = computeNatalCategorySections(chart, tid, isEn);
        for (const sec of secs) {
          const heading = isEn ? sec.en : sec.mm;
          const rBlocks = buildReadingPdfBlocks(heading, sec.prediction, "", 1050);
          if (firstReading && rBlocks.length) {
            rBlocks[0].forceNewPage = true;
            firstReading = false;
          }
          blocks.push(...rBlocks);
        }
      }
    }
  }

  const stage = document.getElementById("pdf-render-stage");
  onProgress(14, isEn ? "Arranging A4 book pages cleanly..." : "A4 စာအုပ်စာမျက်နှာများ စနစ်တကျ စီစဉ်နေပါသည်…");
  const contentPages = packBlocksIntoA4Pages(stage, blocks, author, accent);

  const totalPages = contentPages.length + 2;
  const fullRenderList = [
    { kind: "frontCover" },
    ...contentPages.map(cp => ({ kind: "content", ...cp })),
    { kind: "backCover" }
  ];

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });

  for (let i = 0; i < totalPages; i++) {
    const pageNum = i + 1;
    const pct = Math.round(16 + (pageNum / totalPages) * 80);
    onProgress(pct, isEn ? `Rendering page ${pageNum}/${totalPages}...` : `စာမျက်နှာ ${mmDigits(pageNum)} / ${mmDigits(totalPages)} ဖန်တီးနေပါသည်…`);

    const item = fullRenderList[i];
    if (item.kind === "frontCover") {
      stage.innerHTML = buildFrontCoverHtml(chart, { author, accent, isEn, pageNum, totalPages });
    } else if (item.kind === "backCover") {
      stage.innerHTML = buildBackCoverHtml(chart, { author, accent, isEn, pageNum, totalPages });
    } else {
      stage.innerHTML = buildPdfPageShell(item.title, pageNum, totalPages, item.html, author, accent, nameStr);
    }

    const pageNode = stage.firstElementChild;
    await new Promise(r => requestAnimationFrame(() => setTimeout(r, 15)));
    const bgColor = item.kind === "content" ? "#ffffff" : "#fdfcf7";
    const imgData = await renderPdfPageToJpeg(pageNode, bgColor, fontB64);
    if (i > 0) pdf.addPage();
    pdf.addImage(imgData, "JPEG", 0, 0, 210, 297, undefined, "FAST");
  }
  stage.innerHTML = "";

  onProgress(98, isEn ? "Saving PDF file..." : "PDF ဖိုင် သိမ်းဆည်းနေပါသည်…");
  const safeName = (p.name?.trim() || "kp_chart").replace(/[^\w\u1000-\u109F-]+/g, "_").slice(0, 32);
  const fileName = `mhk_kp_${safeName}.pdf`;

  const base64Uri = pdf.output("datauristring");
  const base64Only = base64Uri.split(",")[1] || "";
  let savedPath = fileName;
  if (window.AstroKAndroid && typeof window.AstroKAndroid.savePdfBase64 === "function") {
    const res = window.AstroKAndroid.savePdfBase64(fileName, base64Only);
    if (typeof res === "string" && res.startsWith("Error:")) throw new Error(res);
    if (res) savedPath = res;
  } else if (window.Android && typeof window.Android.savePdfBase64 === "function") {
    const res = window.Android.savePdfBase64(fileName, base64Only);
    if (res) savedPath = res;
  } else if (window.AndroidInterface && typeof window.AndroidInterface.savePdf === "function") {
    window.AndroidInterface.savePdf(base64Only, fileName);
  } else if (window.Sketchware && typeof window.Sketchware.savePdf === "function") {
    window.Sketchware.savePdf(base64Only, fileName);
  } else {
    pdf.save(fileName);
  }
  onProgress(100, isEn ? "PDF Export Completed!" : "PDF ဖိုင် ထုတ်ယူပြီးပါပြီ။");
  return savedPath;
}

// ==================== 11. UI STATE & APPLICATION CONTROLLER ====================
const STORAGE_SAVED = "mhk_kp_saved_charts_v1";
const STORAGE_PREFS = "mhk_kp_prefs_v1";
const FONTS = ["font1", "font2", "font3", "font4", "font5", "font6"];

const state = {
  isEn: false,
  theme: "light",
  fontIdx: 3, // default font4.ttf
  fontScale: 1,
  mode: "natal",
  screen: "entry", // entry | loading | result | readings
  dateTimeManual: false,
  selectedCity: DEFAULT_CITIES[0],
  selectedHoraryQuestion: null,
  currentChart: null,
  liveTransitChart: null,
  transitDate: "",
  transitTime: "",
  timingBody: "လဂ်",
  timingLords: { signLord: "အင်္ဂါ", starLord: "ကိတ်", subLord: "ကိတ်" },
  timingResult: null,
  timingError: "",
  timingSearching: false,
  activeTab: "chart1",
  chartStyle: "East Indian",
  chartTheme: "Classic",
  chartLayer: "natal", // "natal" | "overlay"
  rotHouse: 1,
  sigMethod: "fourStep",
  selectedTopic: "wealth",
  pendingDeleteId: null
};

const $ = id => document.getElementById(id);

function loadPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_PREFS) || "{}");
    if (typeof raw.isEn === "boolean") state.isEn = raw.isEn;
    if (raw.theme === "dark" || raw.theme === "light") state.theme = raw.theme;
    if (Number.isInteger(raw.fontIdx) && raw.fontIdx >= 0 && raw.fontIdx < FONTS.length) state.fontIdx = raw.fontIdx;
    if (typeof raw.fontScale === "number") state.fontScale = Math.min(1.3, Math.max(0.8, raw.fontScale));
  } catch {}
}
function savePrefs() {
  try {
    localStorage.setItem(STORAGE_PREFS, JSON.stringify({
      isEn: state.isEn, theme: state.theme, fontIdx: state.fontIdx, fontScale: state.fontScale
    }));
  } catch {}
}
function getSavedCharts() {
  try { return JSON.parse(localStorage.getItem(STORAGE_SAVED) || "[]"); } catch { return []; }
}
function setSavedCharts(list) {
  try { localStorage.setItem(STORAGE_SAVED, JSON.stringify(list)); } catch {}
}

let toastTimer = null;
function showToast(msg) {
  const el = $("kp-toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

function applyAppearance() {
  const root = document.documentElement;
  root.setAttribute("data-theme", state.theme);
  root.setAttribute("data-font", FONTS[state.fontIdx]);
  root.style.setProperty("--kp-scale", String(state.fontScale));
  $("btn-font-cycle").textContent = `F${state.fontIdx + 1}`;
  $("btn-theme-toggle").textContent = state.theme === "dark" ? "☀" : "☾";
  $("btn-lang-toggle").textContent = state.isEn ? "MM" : "EN";
  $("lang-switch-label").textContent = state.isEn ? "EN" : "MM";
  $("chk-lang").checked = state.isEn;
  applyStaticLabels();
}

function applyStaticLabels() {
  const en = state.isEn;
  $("header-title").textContent = en ? "KP Astrology" : "KP နက္ခတ်ဗေဒင်";
  $("header-subtitle").textContent = state.screen === "result" ? "Chart Results"
    : state.screen === "readings" ? (en ? "KP Readings" : "KP ဟောစာတမ်းများ")
    : "Krishnamurti Paddhati • Moe Htet Kyaw";
  $("lbl-today-badge").textContent = en ? "Today" : "ယနေ့ရက်စွဲ";
  $("mode-natal").textContent = en ? "Natal Chart" : "မူလဇာတာ";
  $("mode-horary").textContent = en ? "Horary Chart" : "ဟူးရားဇာတာ";
  $("lbl-name").textContent = en ? "Name" : "အမည်";
  $("inp-name").placeholder = en ? "Enter name" : "အမည်ထည့်ပါ";
  $("lbl-day").textContent = en ? "Day" : "ရက်";
  $("lbl-month").textContent = en ? "Month" : "လ";
  $("lbl-year").textContent = en ? "Year" : "နှစ်";
  $("lbl-time").textContent = en ? "Time" : "အချိန်";
  $("btn-set-now").textContent = en ? "Now" : "ယခုအချိန်";
  $("lbl-horary-sys").textContent = en ? "Horary System" : "ဟူးရားစနစ်";
  $("lbl-horary-num").textContent = en ? "Horary No." : "ဟူးရားနံပါတ်";
  $("btn-calculate").textContent = en ? "Calculate KP Chart" : "ဇာတာတွက်မည်";
  $("btn-save-profile").textContent = en ? "Save Profile" : "ဇာတာမှတ်တမ်း သိမ်းမည်";

  const isHor = state.currentChart?.profile?.isHorary;
  $("lbl-float-readings").textContent = isHor
    ? (en ? "View Horary Reading" : "ဟူးရားအဟောကြည့်ရန်")
    : (en ? "View Natal Readings" : "မူလဇာတာအဟောများကြည့်ရန်");
  $("lbl-back-to-chart").textContent = en ? "Back to Chart Results" : "ဇာတာရလဒ်သို့ ပြန်သွားရန်";

  if (!state.selectedHoraryQuestion) {
    $("selected-question-text").textContent = en ? "Choose Horary Question (247)" : "ဟူးရားမေးခွန်း ရွေးချယ်ပါ";
  } else {
    $("selected-question-text").textContent = en ? (state.selectedHoraryQuestion.titleEn || state.selectedHoraryQuestion.titleMm) : state.selectedHoraryQuestion.titleMm;
  }

  const tabLabels = {
    chart1: en ? "Chart 1" : "ဇာတာ ၁",
    chart2: en ? "Chart 2" : "ဇာတာ ၂",
    planets: en ? "Planets" : "ဂြိုဟ်",
    cusps: en ? "Cusps" : "ဘာဝ",
    dasha: en ? "Dasha" : "ဒသာ",
    ruling: en ? "Ruling" : "စိုးမိုးဂြိုဟ်",
    planetSig: en ? "Planet Sig." : "ဂြိုဟ်အကျိုးဆောင်",
    houseSig: en ? "House Sig." : "ဘာဝအကျိုးဆောင်",
    methods: en ? "Methods" : "နည်းစနစ်များ",
    aspectEast: en ? "Aspects (E)" : "ဂြိုဟ်မြင် (အရှေ့)",
    aspectWest: en ? "Aspects (W)" : "ဂြိုဟ်မြင် (အနောက်)",
    fortuna: en ? "Fortuna" : "ကံလဂ်"
  };
  document.querySelectorAll("#result-tabs button").forEach(btn => {
    btn.textContent = tabLabels[btn.dataset.tab] || btn.dataset.tab;
  });

  if (state.currentChart && state.screen === "result") renderResultTab();
  if (state.currentChart && state.screen === "readings") renderReadingsScreen();
}

function updateLiveClock() {
  const now = new Date();
  const h = now.getHours(), m = now.getMinutes();
  const ampm = h >= 12 ? "PM" : "AM";
  $("today-clock").textContent = `${h % 12 || 12}:${String(m).padStart(2, "0")} ${ampm}`;
  const monthsMm = ["ဇန်နဝါရီ","ဖေဖော်ဝါရီ","မတ်","ဧပြီ","မေ","ဇွန်","ဇူလိုင်","ဩဂုတ်","စက်တင်ဘာ","အောက်တိုဘာ","နိုဝင်ဘာ","ဒီဇင်ဘာ"];
  const daysMm = ["တနင်္ဂနွေနေ့","တနင်္လာနေ့","အင်္ဂါနေ့","ဗုဒ္ဓဟူးနေ့","ကြာသပတေးနေ့","သောကြာနေ့","စနေနေ့"];
  $("today-date-text").textContent = state.isEn
    ? now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : `ခရစ်နှစ် ${mmDigits(now.getFullYear())} ခုနှစ်၊ ${monthsMm[now.getMonth()]}လ ${mmDigits(now.getDate())} ရက် (${daysMm[now.getDay()]})`;

  if (!state.dateTimeManual && state.screen === "entry") {
    setFormToNow(false);
  }
}

function setFormToNow(resetManual = true) {
  const now = new Date();
  $("inp-day").value = String(now.getDate()).padStart(2, "0");
  $("inp-month").value = String(now.getMonth() + 1).padStart(2, "0");
  $("inp-year").value = String(now.getFullYear());
  $("inp-hour").value = String(now.getHours()).padStart(2, "0");
  $("inp-min").value = String(now.getMinutes()).padStart(2, "0");
  $("inp-sec").value = "00";
  if (resetManual) state.dateTimeManual = false;
}

function readFormProfile() {
  const latRaw = Math.abs(Number($("inp-lat").value));
  const lonRaw = Math.abs(Number($("inp-lon").value));
  const lat = $("btn-lat-hemi").textContent === "S" ? -latRaw : latRaw;
  const lon = $("btn-lon-hemi").textContent === "W" ? -lonRaw : lonRaw;
  return {
    name: $("inp-name").value.trim(),
    isHorary: state.mode === "horary",
    horaryNumberSystem: Number($("sel-horary-system").value),
    horaryNumber: Number($("inp-horary-num").value),
    horaryQuestionKey: state.selectedHoraryQuestion?.key || "",
    day: Number($("inp-day").value),
    month: Number($("inp-month").value),
    year: Number($("inp-year").value),
    hour: Number($("inp-hour").value),
    min: Number($("inp-min").value),
    sec: Number($("inp-sec").value || 0),
    ayanamsaIndex: Number($("sel-ayanamsa").value),
    cityName: $("selected-city-text").textContent,
    lat, lon,
    tz: Number($("inp-tz").value)
  };
}

function fillFormProfile(p) {
  state.dateTimeManual = true;
  $("inp-name").value = p.name || "";
  setMode(p.isHorary ? "horary" : "natal");
  if (p.horaryNumberSystem) $("sel-horary-system").value = String(p.horaryNumberSystem);
  if (p.horaryNumber) $("inp-horary-num").value = p.horaryNumber;
  $("inp-day").value = String(p.day).padStart(2, "0");
  $("inp-month").value = String(p.month).padStart(2, "0");
  $("inp-year").value = String(p.year);
  $("inp-hour").value = String(p.hour).padStart(2, "0");
  $("inp-min").value = String(p.min).padStart(2, "0");
  $("inp-sec").value = String(p.sec ?? 0).padStart(2, "0");
  $("sel-ayanamsa").value = String(p.ayanamsaIndex ?? 5);
  $("selected-city-text").textContent = p.cityName || "Yangon, Myanmar";
  $("inp-lat").value = Math.abs(Number(p.lat)).toFixed(4);
  $("btn-lat-hemi").textContent = Number(p.lat) < 0 ? "S" : "N";
  $("inp-lon").value = Math.abs(Number(p.lon)).toFixed(4);
  $("btn-lon-hemi").textContent = Number(p.lon) < 0 ? "W" : "E";
  $("inp-tz").value = p.tz;
}

function setMode(mode) {
  state.mode = mode;
  $("mode-natal").classList.toggle("selected", mode === "natal");
  $("mode-horary").classList.toggle("selected", mode === "horary");
  $("horary-settings").hidden = mode !== "horary";
}

function showScreen(name) {
  state.screen = name;
  $("screen-entry").hidden = name !== "entry";
  $("screen-loading").hidden = name !== "loading";
  $("screen-result").hidden = name !== "result";
  $("screen-readings").hidden = name !== "readings";
  const inSub = name === "result" || name === "readings";
  $("btn-back").hidden = !inSub;
  $("btn-open-saved-top").hidden = inSub;
  $("btn-pdf-quick").hidden = !inSub;
  $("header-brand-right").hidden = inSub;
  applyStaticLabels();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function getTransitStartUtcDate() {
  const p = state.currentChart?.profile;
  if (!p) return new Date();
  const [y, mo, d] = (state.transitDate || "").split("-").map(Number);
  const [h, mi] = (state.transitTime || "").split(":").map(Number);
  if (![y, mo, d].every(Number.isFinite)) return new Date();
  return new Date(Date.UTC(y, mo - 1, d, Number.isFinite(h) ? h : 0, Number.isFinite(mi) ? mi : 0, 0) - Number(p.tz) * 36e5);
}

function initTransitDateTimeNow(tz) {
  const localNow = new Date(Date.now() + Number(tz || 6.5) * 36e5);
  state.transitDate = localNow.toISOString().slice(0, 10);
  state.transitTime = localNow.toISOString().slice(11, 16);
}

async function computeTransitAtStateTime() {
  const chart = state.currentChart;
  if (!chart) return;
  const p = chart.profile;
  const [y, mo, d] = (state.transitDate || "").split("-").map(Number);
  const [h, mi] = (state.transitTime || "").split(":").map(Number);
  if (![y, mo, d].every(Number.isFinite)) return;
  try {
    state.liveTransitChart = await calculateKPChart({
      ...p,
      name: "ကောဇာ",
      isHorary: false,
      year: y, month: mo, day: d,
      hour: Number.isFinite(h) ? h : 0,
      min: Number.isFinite(mi) ? mi : 0,
      sec: 0
    });
    if (state.screen === "result" && ["chart1", "ruling"].includes(state.activeTab)) {
      renderResultTab();
    }
  } catch {}
}

async function syncTimingLordsFromCurrentStart() {
  const chart = state.currentChart;
  if (!chart || chart.profile.isHorary) return;
  try {
    const lon = await getBodyLongitudeAt(getTransitStartUtcDate(), chart.profile, state.timingBody);
    const kl = getKPLords(lon);
    state.timingLords = { signLord: kl.signLord, starLord: kl.starLord, subLord: kl.subLord };
    state.timingError = "";
    if (state.screen === "result" && state.activeTab === "chart1") {
      renderResultTab();
    }
  } catch (err) {
    state.timingError = err?.message || String(err);
  }
}

async function runTimingSearch() {
  const chart = state.currentChart;
  if (!chart) return;
  state.timingSearching = true;
  state.timingResult = null;
  state.timingError = "";
  renderResultTab();
  try {
    const { signLord, starLord, subLord } = state.timingLords;
    state.timingResult = await findTransitEntry({
      body: state.timingBody,
      signLord,
      starLord,
      subLord,
      from: getTransitStartUtcDate().toISOString(),
      profile: chart.profile
    });
  } catch (err) {
    state.timingError = err?.message || String(err);
  } finally {
    state.timingSearching = false;
    if (state.screen === "result" && state.activeTab === "chart1") {
      renderResultTab();
    }
  }
}

// ==================== 12. ALL 12 RESULT TABS RENDERER ====================
function renderResultTab() {
  const chart = state.currentChart;
  if (!chart) return;
  const body = $("result-body");
  const isEn = state.isEn;
  const p = chart.profile;
  const pad2 = v => String(v ?? 0).padStart(2, "0");

  document.querySelectorAll("#result-tabs button").forEach(btn => {
    const sel = btn.dataset.tab === state.activeTab;
    btn.classList.toggle("selected", sel);
    if (sel) btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  });

  if (state.activeTab === "chart1") {
    const nameStr = p.name?.trim() || (isEn ? "KP Chart" : "ဇာတာရှင်");
    const isOverlay = !p.isHorary && state.chartLayer === "overlay";
    const tr = state.liveTransitChart;
    const natalSvg = renderKPChart(chart, state.chartStyle, state.chartTheme, state.rotHouse, isEn, { centerLabel: "" });
    const transitSvg = tr ? renderKPChart(tr, state.chartStyle, state.chartTheme, state.rotHouse, isEn, { centerLabel: "" }) : "";
    const overlaySvg = tr ? renderOverlayChart(chart, tr, state.chartTheme, state.rotHouse, isEn) : "";

    const tl = state.timingLords || { signLord: "အင်္ဂါ", starLord: "ကိတ်", subLord: "ကိတ်" };
    const signLordOpts = ["အင်္ဂါ","သောကြာ","ဗုဒ္ဓဟူး","တနင်္လာ","တနင်္ဂနွေ","ကြာသပတေး","စနေ"];
    const validStars = getValidStarLordsForSign(tl.signLord);
    const activeStar = validStars.includes(tl.starLord) ? tl.starLord : validStars[0];
    const validSubs = getValidSubLordsForSignStar(tl.signLord, activeStar);
    const activeSub = validSubs.includes(tl.subLord) ? tl.subLord : validSubs[0];
    state.timingLords = { signLord: tl.signLord, starLord: activeStar, subLord: activeSub };

    const fmtArrival = dt => {
      const d = new Date(dt.getTime() + Number(p.tz) * 36e5);
      return `${d.toISOString().slice(0, 10)} ${d.toISOString().slice(11, 19)}`;
    };

    body.innerHTML = `
      <section class="kp-card">
        <div class="c1-summary-head">
          <div class="c1-avatar">${escHtml(nameStr.slice(0, 1).toUpperCase())}</div>
          <div>
            <h2>${escHtml(nameStr)}</h2>
            <p>${pad2(p.day)}/${pad2(p.month)}/${p.year} ${pad2(p.hour)}:${pad2(p.min)}:${pad2(p.sec)}</p>
          </div>
        </div>
        <div class="c1-summary-details">
          <p><span>♧</span> ${escHtml(p.cityName)} · UTC${Number(p.tz) >= 0 ? "+" : ""}${p.tz}</p>
          <p><span>↗</span> ${isEn ? "Ascendant" : "လဂ်"} ${escHtml(formatSignDeg(chart.cusps[0].longitude, isEn))}</p>
          <p><span>◎</span> ${isEn ? "Ayanamsa" : "အယနံသ"} ${chart.ayanamsa.toFixed(4)}°${p.isHorary ? ` · ${isEn ? `Horary #${p.horaryNumber}` : `ဟူးရား ${mmDigits(p.horaryNumber)}`}` : ""}</p>
        </div>
      </section>

      <section class="chart-selectors">
        <div class="chart-controls">
          <select id="ctrl-style" aria-label="Chart style">${CHART_STYLES.map(s => `<option value="${s}" ${s === state.chartStyle ? "selected" : ""}>${s}</option>`).join("")}</select>
          <select id="ctrl-theme" aria-label="Chart theme">${CHART_THEMES.map(t => `<option value="${t}" ${t === state.chartTheme ? "selected" : ""}>${t}</option>`).join("")}</select>
        </div>
        <select id="ctrl-layer" aria-label="Chart layer" ${p.isHorary ? "disabled" : ""}>
          <option value="natal" ${state.chartLayer === "natal" ? "selected" : ""}>${isEn ? "Natal and transit" : "ပုံမှန်အနေအထား (မူလ + ကောဇာသီးခြား)"}</option>
          <option value="overlay" ${state.chartLayer === "overlay" ? "selected" : ""}>${isEn ? "Natal + Transit (Overlay)" : "မူလ + ကောဇာ (ပူးတွဲဇာတာ)"}</option>
        </select>
        <select id="ctrl-house" aria-label="Display house">
          ${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}" ${state.rotHouse === i + 1 ? "selected" : ""}>${isEn ? `House ${i + 1}` : `${mmDigits(i + 1)} တန့်ဘာဝ`}</option>`).join("")}
        </select>
      </section>

      <div id="chart-visuals">
        ${isOverlay ? `
          <div class="c1-chart-heading">${isEn ? "Natal + Transit" : "မူလဇာတာ + ကောဇာ"}</div>
          <p class="overlay-legend"><span>● ${isEn ? "Natal" : "မူလ"}</span><span>● ${isEn ? "Transit" : "ကောဇာ"}</span></p>
          <div class="kp-card" style="padding:10px;">
            ${tr ? overlaySvg : `<div class="chart-pending">${isEn ? "Calculating transit..." : "ကောဇာတွက်နေပါသည်…"}</div>`}
          </div>
        ` : `
          <div class="c1-chart-heading">${p.isHorary ? (isEn ? "Horary Chart" : "ဟူးရားဇာတာ") : (isEn ? "Natal Chart" : "မူလဇာတာ")}</div>
          <div class="kp-card" style="padding:10px;">
            ${natalSvg}
            <div class="kp-legend">
              <span>● ${isEn ? "L · Ascendant" : "လ · လဂ်"}</span>
              <span class="leg-retro">↶ ${isEn ? "R · Retrograde" : "R · နောက်ပြန်"}</span>
              <span class="leg-fortuna">F · ${isEn ? "Fortuna" : "ကံလဂ်"}</span>
            </div>
          </div>
          ${!p.isHorary ? `
            <div class="ios-transit-chart">
              <hr />
              <div class="c1-chart-heading">${isEn ? "Transit Chart" : "ကောဇာဇာတာ"} (${escHtml(state.transitDate)} ${escHtml(state.transitTime)})</div>
              <div class="kp-card" style="padding:10px;">
                ${tr ? transitSvg : `<div class="chart-pending">${isEn ? "Calculating transit..." : "ကောဇာတွက်နေပါသည်…"}</div>`}
              </div>
            </div>
          ` : ""}
        `}
      </div>

      ${!p.isHorary ? `
        <section class="transit-timing-card">
          <h2>◷ ${isEn ? "Transit Sign / Star / Sub Timing" : "ကောဇာ ရာသီ/နက္ခတ်/ဘုတ္တိ အချိန်ရှာရန်"}</h2>
          <p>${isEn ? "Find the next exact time a body enters the selected sign, star and sub division." : "ရွေးထားသည့်ဂြိုဟ်က ရာသီ၊ နက္ခတ်နှင့် ဘုတ္တိအပိုင်းထဲ နောက်တစ်ကြိမ်ဝင်မည့်အချိန်ကို ရှာပါ။"}</p>

          <label class="timing-body-wrap">
            <span>${isEn ? "Body" : "ဂြိုဟ်"}</span>
            <select id="timing-body">${TRANSIT_BODIES.map(b => `<option value="${b}" ${state.timingBody === b ? "selected" : ""}>${escHtml(pName(b, isEn))}</option>`).join("")}</select>
          </label>

          <div class="transit-time-inputs">
            <label><span>${isEn ? "Start date" : "စတင်ရက်စွဲ"}</span><input id="transit-date" type="date" value="${escHtml(state.transitDate)}" /></label>
            <label><span>${isEn ? "Start time" : "စတင်အချိန်"}</span><input id="transit-time" type="time" value="${escHtml(state.transitTime)}" /></label>
          </div>

          <div class="timing-lords">
            <label><span>${isEn ? "Sign lord" : "ရာသီသခင်"}</span>
              <select id="timing-sign">${signLordOpts.map(s => `<option value="${s}" ${state.timingLords.signLord === s ? "selected" : ""}>${escHtml(pName(s, isEn))}</option>`).join("")}</select>
            </label>
            <label><span>${isEn ? "Star lord" : "နက္ခတ်သခင်"}</span>
              <select id="timing-star">${validStars.map(s => `<option value="${s}" ${state.timingLords.starLord === s ? "selected" : ""}>${escHtml(pName(s, isEn))}</option>`).join("")}</select>
            </label>
            <label><span>${isEn ? "Sub lord" : "ဘုတ္တိသခင်"}</span>
              <select id="timing-sub">${validSubs.map(s => `<option value="${s}" ${state.timingLords.subLord === s ? "selected" : ""}>${escHtml(pName(s, isEn))}</option>`).join("")}</select>
            </label>
          </div>

          <div class="timing-btn-row">
            <button id="transit-calculate" type="button" class="timing-search-btn" ${state.timingSearching ? "disabled" : ""}>
              ◷ ${state.timingSearching ? (isEn ? "Searching..." : "အချိန်ရှာနေပါသည်…") : (isEn ? "Find exact time" : "အချိန်ရှာမည်")}
            </button>
            <button id="transit-now-btn" type="button" class="timing-now-btn">${isEn ? "Now" : "ယခုအချိန်"}</button>
          </div>

          ${state.timingError ? `<p class="kp-form-error" style="margin-top:10px;">${escHtml(state.timingError)}</p>` : ""}

          ${state.timingResult ? `
            <div class="timing-answer">
              <b>${isEn ? "Next exact entry" : "အနီးဆုံးတွေ့ရှိသည့်အချိန်"}</b>
              <strong>${escHtml(fmtArrival(state.timingResult.arrivalDate))} ${Number(p.tz) >= 0 ? "+" : ""}${p.tz} TZ</strong>
              <span>${escHtml(pName(state.timingResult.body, isEn))} · ${escHtml(formatSignDeg(state.timingResult.targetLongitude, isEn))}</span>
              <span>${escHtml(pName(state.timingResult.signLord, isEn))} / ${escHtml(pName(state.timingResult.starLord, isEn))} / ${escHtml(pName(state.timingResult.subLord, isEn))}</span>
            </div>
          ` : ""}

          ${tr ? `
            <div class="transit-result">
              <strong>${isEn ? "Moon at start time" : "စတင်ချိန် စန်းတည်နေရာ"}</strong>
              <span>${escHtml(formatSignDeg(tr.planets[1].longitude, isEn))}</span>
            </div>
          ` : ""}
        </section>
      ` : ""}
    `;

    $("ctrl-style").onchange = e => { state.chartStyle = e.target.value; renderResultTab(); };
    $("ctrl-theme").onchange = e => { state.chartTheme = e.target.value; renderResultTab(); };
    $("ctrl-layer").onchange = e => { state.chartLayer = e.target.value; renderResultTab(); };
    $("ctrl-house").onchange = e => { state.rotHouse = Number(e.target.value); renderResultTab(); };

    if (!p.isHorary) {
      $("timing-body").onchange = e => {
        state.timingBody = e.target.value;
        state.timingResult = null;
        state.timingError = "";
        syncTimingLordsFromCurrentStart();
      };
      $("timing-sign").onchange = e => {
        const sLord = e.target.value;
        const vStars = getValidStarLordsForSign(sLord);
        const st = vStars.includes(state.timingLords.starLord) ? state.timingLords.starLord : vStars[0];
        const vSubs = getValidSubLordsForSignStar(sLord, st);
        const sb = vSubs.includes(state.timingLords.subLord) ? state.timingLords.subLord : vSubs[0];
        state.timingLords = { signLord: sLord, starLord: st, subLord: sb };
        state.timingResult = null;
        state.timingError = "";
        renderResultTab();
      };
      $("timing-star").onchange = e => {
        const st = e.target.value;
        const vSubs = getValidSubLordsForSignStar(state.timingLords.signLord, st);
        const sb = vSubs.includes(state.timingLords.subLord) ? state.timingLords.subLord : vSubs[0];
        state.timingLords = { ...state.timingLords, starLord: st, subLord: sb };
        state.timingResult = null;
        state.timingError = "";
        renderResultTab();
      };
      $("timing-sub").onchange = e => {
        state.timingLords = { ...state.timingLords, subLord: e.target.value };
        state.timingResult = null;
        state.timingError = "";
      };
      const onTransitDtChange = () => {
        state.transitDate = $("transit-date").value || state.transitDate;
        state.transitTime = $("transit-time").value || state.transitTime;
        state.timingResult = null;
        state.timingError = "";
        computeTransitAtStateTime();
        syncTimingLordsFromCurrentStart();
      };
      $("transit-date").onchange = onTransitDtChange;
      $("transit-time").onchange = onTransitDtChange;
      $("transit-now-btn").onclick = () => {
        initTransitDateTimeNow(p.tz);
        state.timingResult = null;
        state.timingError = "";
        computeTransitAtStateTime();
        syncTimingLordsFromCurrentStart();
      };
      $("transit-calculate").onclick = () => {
        state.transitDate = $("transit-date").value || state.transitDate;
        state.transitTime = $("transit-time").value || state.transitTime;
        state.timingLords = {
          signLord: $("timing-sign").value,
          starLord: $("timing-star").value,
          subLord: $("timing-sub").value
        };
        runTimingSearch();
      };
    }
    return;
  }

  if (state.activeTab === "chart2") {
    const miniSvg = renderKPChart(chart, state.chartStyle, "Classic", state.rotHouse, isEn, { centerLabel: "", showsFortuna: false });
    const rps = getRulingPlanets(chart);
    const isRetro = nm => {
      const pl = chart.planets.find(x => x.name === nm);
      return pl && pl.speed < 0;
    };
    const plHeaders = chart.planets.map(pl => {
      const nakName = isEn ? NAKSHATRAS_EN[pl.lords.star - 1] : NAKSHATRAS_MM[pl.lords.star - 1];
      const cls = (pl.speed < 0 || pl.index >= 7) ? "retro" : "";
      return `<th class="${cls}">${escHtml(pName(pl.name, isEn))}<br>(${escHtml(nakName)})</th>`;
    }).join("");
    const plSignRow = chart.planets.map(pl => `<td>${escHtml(isEn ? SIGNS_EN[signOf(pl.longitude)] : SIGNS_MM[signOf(pl.longitude)])}</td>`).join("");
    const plStarRow = chart.planets.map(pl => `<td>${escHtml(pName(pl.lords.starLord, isEn))}</td>`).join("");
    const plSubRow = chart.planets.map(pl => `<td>${escHtml(pName(pl.lords.subLord, isEn))}</td>`).join("");

    const cHeaders = chart.cusps.map(c => `<th>${ROMAN_HOUSES[c.number - 1]}</th>`).join("");
    const cSignRow = chart.cusps.map(c => `<td>${escHtml(isEn ? SIGNS_EN[signOf(c.longitude)] : SIGNS_MM[signOf(c.longitude)])}</td>`).join("");
    const cStarRow = chart.cusps.map(c => `<td>${escHtml(pName(c.lords.starLord, isEn))}</td>`).join("");
    const cSubRow = chart.cusps.map(c => `<td>${escHtml(pName(c.lords.subLord, isEn))}</td>`).join("");

    body.innerHTML = `
      <section class="c2-sheet">
        <div class="c2-title">${isEn ? "Chart Data Sheet" : "ဇာတာအချက်အလက်များ"}</div>
        <div class="c2-top-split">
          <div class="c2-mini-chart">${miniSvg}</div>
          <div class="c2-rp-box">
            <h3>${isEn ? "Ruling Planets" : "စိုးမိုးဂြိုဟ်များ"}</h3>
            ${rps.map(([lbl, pl]) => `
              <div class="c2-rp-row">
                <span>${escHtml(isEn ? (RP_MM_TO_EN[lbl] || lbl) : lbl)}</span>
                <strong class="${isRetro(pl) ? "retro" : ""}">${escHtml(pName(pl, isEn))}</strong>
              </div>`).join("")}
          </div>
        </div>

        <div class="c2-subhead">${isEn ? "Planets Table:" : "ဂြိုဟ်ဇယား:"}</div>
        <div class="c2-trans-wrap">
          <table class="c2-trans-table">
            <thead><tr><th>${isEn ? "Planet" : "ဂြိုဟ်"}</th>${plHeaders}</tr></thead>
            <tbody>
              <tr><th>${isEn ? "Sign" : "ရာသီ"}</th>${plSignRow}</tr>
              <tr><th>${isEn ? "Star" : "နက္ခတ်"}</th>${plStarRow}</tr>
              <tr><th>${isEn ? "Sub" : "ဘုတ္တိ"}</th>${plSubRow}</tr>
            </tbody>
          </table>
        </div>

        <div class="c2-subhead">${isEn ? "Houses Table:" : "ဘာဝဇယား:"}</div>
        <div class="c2-trans-wrap">
          <table class="c2-trans-table">
            <thead><tr><th>${isEn ? "House" : "ဘာဝ"}</th>${cHeaders}</tr></thead>
            <tbody>
              <tr><th>${isEn ? "Sign" : "ရာသီ"}</th>${cSignRow}</tr>
              <tr><th>${isEn ? "Star" : "နက္ခတ်"}</th>${cStarRow}</tr>
              <tr><th>${isEn ? "Sub" : "ဘုတ္တိ"}</th>${cSubRow}</tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
    return;
  }

  if (state.activeTab === "planets") {
    body.innerHTML = `
      <div class="ios-table-card">
        <table class="kp-ios-table">
          <thead><tr>
            <th>${isEn ? "Planet" : "ဂြိုဟ်"}</th>
            <th>${isEn ? "Deg/Min" : "အံသာ/မိနစ်"}</th>
            <th>${isEn ? "Sign" : "ရာသီ"}</th>
            <th>${isEn ? "Star" : "နက္ခတ်"}</th>
            <th>${isEn ? "Sub" : "ဘုတ္တိ"}</th>
            <th>${isEn ? "Sub-Sub" : "ဝိဘုတ္တိ"}</th>
          </tr></thead>
          <tbody>
            ${chart.planets.map(pl => {
              const retro = pl.speed < 0;
              return `<tr>
                <th class="${retro ? "retro" : ""}">${escHtml(pShort(pl.name, isEn, retro))}</th>
                <td>${escHtml(formatDegMinOnly(pl.longitude, isEn))}</td>
                <td>${escHtml(pShort(pl.lords.signLord, isEn))}</td>
                <td>${escHtml(pShort(pl.lords.starLord, isEn))}</td>
                <td>${escHtml(pShort(pl.lords.subLord, isEn))}</td>
                <td>${escHtml(pShort(pl.lords.subSubLord, isEn))}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
    return;
  }

  if (state.activeTab === "cusps") {
    body.innerHTML = `
      <div class="ios-table-card">
        <table class="kp-ios-table">
          <thead><tr>
            <th>${isEn ? "Cusp" : "ဘာဝ"}</th>
            <th>${isEn ? "Deg/Min" : "အံသာ/မိနစ်"}</th>
            <th>${isEn ? "Sign" : "ရာသီ"}</th>
            <th>${isEn ? "Star" : "နက္ခတ်"}</th>
            <th>${isEn ? "Sub" : "ဘုတ္တိ"}</th>
            <th>${isEn ? "Sub-Sub" : "ဝိဘုတ္တိ"}</th>
          </tr></thead>
          <tbody>
            ${chart.cusps.map(c => `<tr>
              <th>${isEn ? `House ${c.number}` : `${mmDigits(c.number)} တန့်`}</th>
              <td>${escHtml(formatDegMinOnly(c.longitude, isEn))}</td>
              <td>${escHtml(pShort(c.lords.signLord, isEn))}</td>
              <td>${escHtml(pShort(c.lords.starLord, isEn))}</td>
              <td>${escHtml(pShort(c.lords.subLord, isEn))}</td>
              <td>${escHtml(pShort(c.lords.subSubLord, isEn))}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
    return;
  }

  if (state.activeTab === "dasha") {
    const now = Date.now(), tz = p.tz;
    const moon = chart.planets[1];
    const moonLon = normDeg(moon.longitude);
    const nakIdx = Math.floor(moonLon / NAK_SPAN);
    const nakNum = nakIdx + 1;
    const startLordIdx = nakIdx % 9;
    const balanceYears = VIM_YEARS[startLordIdx] * (NAK_SPAN - (moonLon % NAK_SPAN)) / NAK_SPAN;
    const birthBalStr = formatYearsYM(balanceYears, isEn);
    const moonDegRaw = moonLon % 30;
    const moonDegInt = Math.floor(moonDegRaw);
    const moonMinInt = Math.round((moonDegRaw - moonDegInt) * 60);
    const moonPosStr = `${isEn ? SIGNS_EN[Math.floor(moonLon / 30)] : SIGNS_MM[Math.floor(moonLon / 30)]} ${moonDegInt + (moonMinInt === 60 ? 1 : 0)}° ${String(moonMinInt % 60).padStart(2, "0")}′`;

    const curM = chart.dashaTree.find(x => Date.parse(x.start) <= now && now < Date.parse(x.end));
    const curB = curM?.children.find(x => Date.parse(x.start) <= now && now < Date.parse(x.end));
    const curA = curB?.children.find(x => Date.parse(x.start) <= now && now < Date.parse(x.end));
    const curS = curA?.children.find(x => Date.parse(x.start) <= now && now < Date.parse(x.end));

    const fmtRange = node => `${formatDateSlash(Date.parse(node.start), tz)} – ${formatDateSlash(Date.parse(node.end), tz)}`;
    const renderSub = (node, lv, parentName) => {
      const s = Date.parse(node.start), e = Date.parse(node.end);
      const act = s <= now && now < e;
      const lvlLbl = isEn ? ["Maha Dasha", "Bhukti Dasha", "Antara Dasha", "Sookshma Dasha"][lv] : ["မဟာဒသာ", "ဘုတ္တိဒသာ", "အန္တရဒသာ", "သုခုမဒသာ"][lv];
      const pairName = `${pName(parentName, isEn)} – ${pName(node.lord, isEn)}`;
      if (!node.children || !node.children.length) {
        return `<div class="dasha-leaf${act ? " current" : ""}">
          <span class="dasha-dot"></span>
          <div class="dasha-lvl-text"><small>${lvlLbl}</small><strong>${escHtml(pairName)}</strong></div>
          <span class="dasha-right-meta">${fmtRange(node)}</span>
        </div>`;
      }
      return `<details class="dasha-sub${act ? " current" : ""}" ${act && lv < 2 ? "open" : ""}>
        <summary>
          <span class="dasha-dot"></span>
          <div class="dasha-lvl-text"><small>${lvlLbl}</small><strong>${escHtml(pairName)}</strong></div>
          <span class="dasha-right-meta">${fmtRange(node)}</span>
          <span class="dasha-chev">⌄</span>
        </summary>
        <div class="dasha-children">${node.children.map(ch => renderSub(ch, lv + 1, node.lord)).join("")}</div>
      </details>`;
    };

    body.innerHTML = `
      <section class="kp-card">
        <h2><span>⏳</span> ${isEn ? "Birth Dasha Balance" : "မွေးစဉ် ဒသာအခြေခံ"}</h2>
        <div class="dasha-pair">
          <span>${isEn ? "Birth Nakshatra" : "မွေးစဉ် နက္ခတ်"}</span>
          <strong>${isEn ? `Star ${nakNum} · ${pName(moon.lords.starLord, true)}` : `နက္ခတ် ${mmDigits(nakNum)} · ${moon.lords.starLord}`}</strong>
        </div>
        <div class="dasha-pair">
          <span>${isEn ? "Dasha Balance at Birth" : "မွေးစဉ် ဒသာနှစ်ကြွင်း"}</span>
          <strong>${escHtml(birthBalStr)}</strong>
        </div>
        <div class="dasha-pair">
          <span>${isEn ? "Moon Position" : "တနင်္လာ တည်နေရာ"}</span>
          <strong>${escHtml(moonPosStr)}</strong>
        </div>
      </section>

      ${curM ? `<section class="kp-card dasha-active-card">
        <h2><span>◔</span> ${isEn ? "Currently Active Dasha" : "လက်ရှိ အသက်ဝင်နေသော ဒသာ"}</h2>
        <div class="dasha-active-row"><span>${isEn ? "Maha" : "မဟာဒသာ"}</span><b>${escHtml(pName(curM.lord, isEn))}</b><small>${fmtRange(curM)}</small></div>
        ${curB ? `<div class="dasha-active-row"><span>${isEn ? "Bhukti" : "ဘုတ္တိဒသာ"}</span><b>${escHtml(pName(curB.lord, isEn))}</b><small>${fmtRange(curB)}</small></div>` : ""}
        ${curA ? `<div class="dasha-active-row"><span>${isEn ? "Antara" : "အန္တရဒသာ"}</span><b>${escHtml(pName(curA.lord, isEn))}</b><small>${fmtRange(curA)}</small></div>` : ""}
        ${curS ? `<div class="dasha-active-row"><span>${isEn ? "Sookshma" : "သုခုမဒသာ"}</span><b>${escHtml(pName(curS.lord, isEn))}</b><small>${fmtRange(curS)}</small></div>` : ""}
      </section>` : ""}

      <div class="dasha-tree">
        ${chart.dashaTree.map((m, idx) => {
          const s = Date.parse(m.start), e = Date.parse(m.end);
          const act = s <= now && now < e;
          const dur = formatDurationYM(s, e, isEn);
          return `<details class="dasha-maha${act ? " current" : ""}" ${act ? "open" : ""}>
            <summary>
              <strong>${escHtml(pName(m.lord, isEn))}</strong>
              ${idx === 0 ? `<span class="dasha-bal-pill">${isEn ? "Birth Balance" : "မွေးစဉ်လက်ကျန်"}</span>` : ""}
              <span class="dasha-right-meta">${fmtRange(m)}<small>${escHtml(dur)}</small></span>
              <span class="dasha-chev">⌄</span>
            </summary>
            <div class="dasha-children">${m.children.map(b => renderSub(b, 1, m.lord)).join("")}</div>
          </details>`;
        }).join("")}
      </div>
    `;
    return;
  }

  if (state.activeTab === "ruling") {
    const natalRps = getRulingPlanets(chart);
    const natalMeta = `${pad2(p.day)}/${pad2(p.month)}/${p.year} ${pad2(p.hour)}:${pad2(p.min)} · ${p.cityName}`;
    const tr = state.liveTransitChart;
    const trP = tr?.profile;
    const trRps = tr ? getRulingPlanets(tr) : null;
    const trMeta = trP ? `${pad2(trP.day)}/${pad2(trP.month)}/${trP.year} ${pad2(trP.hour)}:${pad2(trP.min)} · ${trP.cityName}` : "";

    body.innerHTML = `
      <section class="kp-card">
        <h2><span>♛</span> ${p.isHorary ? (isEn ? "Horary Ruling Planets" : "ဟူးရားဇာတာ စိုးမိုးဂြိုဟ်") : (isEn ? "Natal Ruling Planets" : "မူလဇာတာ စိုးမိုးဂြိုဟ်")}</h2>
        <p class="rp-subtitle">${escHtml(natalMeta)}</p>
        ${natalRps.map(([lbl, pl]) => `<div class="dasha-pair"><span>${escHtml(isEn ? (RP_MM_TO_EN[lbl] || lbl) : lbl)}</span><strong>${escHtml(pName(pl, isEn))}</strong></div>`).join("")}
      </section>

      ${!p.isHorary ? `
        <section class="kp-card">
          <h2><span>◷</span> ${isEn ? "Transit Ruling Planets (Live)" : "ကောဇာဇာတာ စိုးမိုးဂြိုဟ်"}</h2>
          <p class="rp-subtitle">${escHtml(trMeta || (isEn ? "Calculating live transit..." : "ကောဇာစိုးမိုးဂြိုဟ် တွက်ချက်နေပါသည်…"))}</p>
          ${trRps ? trRps.map(([lbl, pl]) => `<div class="dasha-pair"><span>${escHtml(isEn ? (RP_MM_TO_EN[lbl] || lbl) : lbl)}</span><strong>${escHtml(pName(pl, isEn))}</strong></div>`).join("") : ""}
        </section>
      ` : ""}
    `;
    if (!p.isHorary && !tr) {
      computeTransitAtStateTime();
    }
    return;
  }

  if (state.activeTab === "planetSig") {
    const pSigs = getPlanetSignificators(chart);
    const fmtH = arr => arr.length ? (isEn ? arr.join(",") : mmDigits(arr.join(","))) : "-";
    body.innerHTML = `
      <h2 class="sig-heading"><span>☷</span> ${isEn ? "Planet Significators" : "ဂြိုဟ်အကျိုးဆောင်ဘာဝများ"}</h2>
      <div class="sig-scroll">
        <table class="sig-table">
          <thead><tr>
            <th>${isEn ? "Planet" : "ဂြိုဟ်"}</th>
            <th>${isEn ? "L1 (Strongest)" : "L1(အကြီးဆုံး)"}</th>
            <th>${isEn ? "L2 (Second)" : "L2(ဒုတိယ)"}</th>
            <th>${isEn ? "L3 (Third)" : "L3(တတိယ)"}</th>
            <th>${isEn ? "L4 (Fourth)" : "L4(စတုတ္ထ)"}</th>
            <th>${isEn ? "Agency" : "ကိုယ်စားလှယ်"}</th>
          </tr></thead>
          <tbody>
            ${pSigs.map(s => `<tr>
              <th>${escHtml(pName(s.planet.name, isEn))}</th>
              <td>${fmtH(s.levels[0])}</td>
              <td>${fmtH(s.levels[1])}</td>
              <td>${fmtH(s.levels[2])}</td>
              <td>${fmtH(s.levels[3])}</td>
              <td>${s.representatives.length ? s.representatives.map(r => `${pName(r.name, isEn)} (${isEn ? (REL_MM_TO_EN[r.relationship] || r.relationship) : r.relationship})`).join(", ") : "-"}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
    return;
  }

  if (state.activeTab === "houseSig") {
    const hSigs = getHouseSignificators(chart);
    const fmtP = arr => arr.length ? arr.map(x => pName(x, isEn)).join(",") : "-";
    body.innerHTML = `
      <h2 class="sig-heading"><span>▦</span> ${isEn ? "House Significators" : "ဘာဝအကျိုးဆောင်ဂြိုဟ်များ"}</h2>
      <div class="sig-scroll">
        <table class="sig-table">
          <thead><tr>
            <th>${isEn ? "House" : "ဘာဝ"}</th>
            <th>${isEn ? "L1 (Strongest)" : "L1(အကြီးဆုံး)"}</th>
            <th>${isEn ? "L2 (Second)" : "L2(ဒုတိယ)"}</th>
            <th>${isEn ? "L3 (Third)" : "L3(တတိယ)"}</th>
            <th>${isEn ? "L4 (Fourth)" : "L4(စတုတ္ထ)"}</th>
          </tr></thead>
          <tbody>
            ${hSigs.map(h => `<tr>
              <th>${isEn ? h.house : mmDigits(h.house)}</th>
              <td>${escHtml(fmtP(h.levels[0]))}</td>
              <td>${escHtml(fmtP(h.levels[1]))}</td>
              <td>${escHtml(fmtP(h.levels[2]))}</td>
              <td>${escHtml(fmtP(h.levels[3]))}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
    return;
  }

  if (state.activeTab === "methods") {
    const curMethod = METHOD_LIST.find(([id]) => id === state.sigMethod) || METHOD_LIST[0];
    const mSigs = getMethodSignificators(chart, state.sigMethod);
    const mLabels = mSigs[0]?.labels || ["L1","L2","L3","L4"];
    const fmtH = arr => arr.length ? (isEn ? arr.join(",") : mmDigits(arr.join(","))) : "-";

    const houseRows = Array.from({ length: 12 }, (_, idx) => {
      const h = idx + 1;
      const cols = mLabels.map((_, lvIdx) =>
        mSigs.filter(r => r.levels[lvIdx]?.includes(h)).map(r => pName(r.planet.name, isEn)).join(isEn ? ", " : "၊ ") || "-"
      );
      return { h, cols };
    });

    const allMethods = METHOD_LIST.map(([id]) => getMethodSignificators(chart, id));
    const consensusRows = mSigs.map(row => {
      const counts = new Map();
      for (const mList of allMethods) {
        const hit = mList.find(x => x.planet.index === row.planet.index);
        for (const h of new Set(hit?.levels.flat() || [])) counts.set(h, (counts.get(h) || 0) + 1);
      }
      const agreed = [...counts.entries()].filter(([, cnt]) => cnt >= 4).map(([h]) => h).sort((a, b) => a - b);
      return { planet: row.planet.name, houses: agreed };
    });

    const supportRows = Array.from({ length: 12 }, (_, idx) => {
      const h = idx + 1;
      const supportingMethods = allMethods.filter(mList => mList.some(r => r.levels.some(lv => lv.includes(h))));
      const planets = mSigs.filter(r => supportingMethods.some(mList => mList.some(x => x.planet.index === r.planet.index && x.levels.some(lv => lv.includes(h))))).map(r => pName(r.planet.name, isEn));
      return { h, ratio: `${supportingMethods.length}/${METHOD_LIST.length}`, planets: planets.join(isEn ? ", " : "၊ ") || "-" };
    });

    const descTxt = state.sigMethod === "fourStep"
      ? (isEn ? "The standard KP Four-Step significator chain is used." : "KP Four-Step အကျိုးဆောင်စနစ်ကို မူလအတိုင်း အသုံးပြုထားပါတယ်။")
      : (isEn ? "The selected significator method is shown level by level, including Rahu/Ketu agency where applicable." : "ရွေးထားသော KP အကျိုးဆောင်နည်းစနစ်အလိုက် အဆင့်ဆင့်တွက်ချက်မှုကို ပြသထားပါတယ်။ ရာဟု/ကိတ် ကိုယ်စားပြုအကျိုးဆောင်မှုကို ထည့်တွက်ထားပါတယ်။");

    body.innerHTML = `
      <section class="kp-card">
        <h2 class="sig-heading" style="margin-bottom:10px;"><span>☷</span> ${isEn ? "Select Significator Method" : "အကျိုးဆောင်တွက်နည်းရွေးချယ်ရန်"}</h2>
        <button id="btn-open-method-modal" type="button" class="method-trigger">
          <span>${escHtml(isEn ? curMethod[2] : curMethod[1])}</span>
          <span>▾</span>
        </button>
        <p style="margin:8px 0 0;font-size:0.8rem;color:var(--muted);">${escHtml(descTxt)}</p>
      </section>

      <h3 class="sig-heading" style="margin-top:12px;">${isEn ? "Planet Significators" : "ဂြိုဟ်အကျိုးဆောင်များ"}</h3>
      <div class="sig-scroll" style="margin-bottom:14px;">
        <table class="sig-table">
          <thead><tr><th>${isEn ? "Planet" : "ဂြိုဟ်"}</th>${mLabels.map(l => `<th>${escHtml(l)}</th>`).join("")}</tr></thead>
          <tbody>
            ${mSigs.map(row => `<tr><th>${escHtml(pName(row.planet.name, isEn))}</th>${row.levels.map(lv => `<td>${fmtH(lv)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>

      <h3 class="sig-heading">${isEn ? "House Significators" : "ဘာဝအကျိုးဆောင်ဂြိုဟ်များ"}</h3>
      <div class="sig-scroll" style="margin-bottom:14px;">
        <table class="sig-table">
          <thead><tr><th>${isEn ? "House" : "ဘာဝ"}</th>${mLabels.map(l => `<th>${escHtml(l)}</th>`).join("")}</tr></thead>
          <tbody>
            ${houseRows.map(r => `<tr><th>${isEn ? r.h : mmDigits(r.h)}</th>${r.cols.map(c => `<td>${escHtml(c)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>

      <h3 class="sig-heading">${isEn ? "Seven-Method Consensus" : "နည်းစနစ် ၇ မျိုး သဘောတူညီသော အကျိုးဆောင်ဘာဝများ"}</h3>
      <div class="sig-scroll" style="margin-bottom:14px;">
        <table class="sig-table">
          <thead><tr><th>${isEn ? "Planet" : "ဂြိုဟ်"}</th><th>${isEn ? "Repeated Houses" : "ထပ်တူကျသောဘာဝများ"}</th></tr></thead>
          <tbody>
            ${consensusRows.map(r => `<tr><th>${escHtml(pName(r.planet, isEn))}</th><td>${fmtH(r.houses)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>

      <h3 class="sig-heading">${isEn ? "House Support Across 7 Methods" : "နည်းစနစ် ၇ မျိုးအလိုက် ဘာဝထောက်ခံမှု"}</h3>
      <div class="sig-scroll">
        <table class="sig-table">
          <thead><tr><th>${isEn ? "House" : "ဘာဝ"}</th><th>${isEn ? "Methods" : "ထောက်ခံနည်းစနစ်"}</th><th>${isEn ? "Planets" : "အကျိုးဆောင်ဂြိုဟ်"}</th></tr></thead>
          <tbody>
            ${supportRows.map(r => `<tr><th>${isEn ? r.h : mmDigits(r.h)}</th><td>${escHtml(r.ratio)}</td><td>${escHtml(r.planets)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
    $("btn-open-method-modal").onclick = openMethodModal;
    return;
  }

  if (state.activeTab === "aspectEast") {
    const plToPl = getAspects(chart, true, false, isEn);
    const plToHouse = getAspects(chart, true, true, isEn);
    const renderGrid = (title, col2Head, rows) => `
      <div class="asp-section-title">${escHtml(title)}</div>
      <div class="asp-grid-box">
        <div class="asp-grid-head"><b>${isEn ? "Planet" : "ဂြိုဟ်"}</b><b>${escHtml(col2Head)}</b></div>
        ${rows.map((r, i) => `
          <div class="asp-grid-row${i % 2 === 1 ? " shaded" : ""}">
            <strong>${escHtml(pName(r.planet, isEn))}</strong>
            <div>${escHtml(r.targets.length ? r.targets.join(", ") : "-")}</div>
          </div>`).join("")}
      </div>`;

    body.innerHTML =
      renderGrid(isEn ? "Planet-to-Planet Aspects" : "ဂြိုဟ် အချင်းချင်း အမြင်များ", isEn ? "Aspected Planets" : "မြင်ရသော ဂြိုဟ်များ", plToPl)
      + renderGrid(isEn ? "Planet-to-House Aspects" : "ဂြိုဟ်မှ အိမ်များသို့ အမြင်များ", isEn ? "Aspected Houses" : "မြင်ရသော အိမ်နံပါတ်များ", plToHouse);
    return;
  }

  if (state.activeTab === "aspectWest") {
    const plToPl = getWesternAspectList(chart, false, isEn);
    const plToHouse = getWesternAspectList(chart, true, isEn);
    const renderWestGrid = (title, col2Head, rows) => `
      <div class="asp-section-title">${escHtml(title)}</div>
      <div class="asp-grid-box">
        <div class="asp-grid-head"><b>${isEn ? "Planet" : "ဂြိုဟ်"}</b><b>${escHtml(col2Head)}</b></div>
        ${rows.map((r, i) => `
          <div class="asp-grid-row${i % 2 === 1 ? " shaded" : ""}">
            <strong>${escHtml(pName(r.planet, isEn))}</strong>
            <div>${r.items.length
              ? `<div class="west-badges">${r.items.map(it => `<span class="west-badge ${it.cls}">${escHtml(it.text)}</span>`).join("")}</div>`
              : "-"}</div>
          </div>`).join("")}
      </div>`;

    body.innerHTML =
      renderWestGrid(isEn ? "Planet-to-Planet Aspects (Western)" : "ဂြိုဟ် အချင်းချင်း အမြင်များ", isEn ? "Aspected Planets" : "မြင်ရသော ဂြိုဟ်များ", plToPl)
      + renderWestGrid(isEn ? "Planet-to-House Aspects (Western)" : "ဂြိုဟ်မှ အိမ်များသို့ အမြင်များ", isEn ? "Aspected Houses" : "မြင်ရသော အိမ်နံပါတ်များ", plToHouse)
      + `<section class="kp-card">
          <h3 style="text-align:center;">${isEn ? "Western Aspect Color Guide (±6° Orb)" : "အနောက်တိုင်းအမြင် အရောင်အညွှန်း (±၆° Orb)"}</h3>
          <div class="west-legend-grid">
            <span class="west-legend-item wb-conj">${isEn ? "Conjunction (0°)" : "ပူးယှဉ် (0°)"}</span>
            <span class="west-legend-item wb-sextile">Sextile (60°)</span>
            <span class="west-legend-item wb-square">Square (90°)</span>
            <span class="west-legend-item wb-trine">Trine (120°)</span>
            <span class="west-legend-item wb-opp" style="grid-column:1/-1;">Opposition (180°)</span>
          </div>
        </section>`;
    return;
  }

  if (state.activeTab === "fortuna") {
    const f = getFortuna(chart);
    body.innerHTML = `
      <section class="kp-card">
        <h2 style="color:var(--blue);">${isEn ? "Part of Fortune (Fortuna)" : "ကံလဂ် (Fortuna)"}</h2>
        <div class="fortuna-grid">
          <div class="fortuna-cell"><small>${isEn ? "Position" : "တည်နေရာ"}</small><strong>${escHtml(formatSignDeg(f.longitude, isEn))}</strong></div>
          <div class="fortuna-cell"><small>${isEn ? "Sign Lord" : "ရာသီသခင်"}</small><strong>${escHtml(pName(f.lords.signLord, isEn))}</strong></div>
          <div class="fortuna-cell"><small>${isEn ? "Star Lord" : "နက္ခတ်သခင်"}</small><strong>${escHtml(pName(f.lords.starLord, isEn))}</strong></div>
          <div class="fortuna-cell"><small>${isEn ? "Sub Lord" : "ဘုတ္တိသခင်"}</small><strong>${escHtml(pName(f.lords.subLord, isEn))}</strong></div>
          <div class="fortuna-cell"><small>${isEn ? "Sub-Sub Lord" : "ဝိဘုတ္တိသခင်"}</small><strong>${escHtml(pName(f.lords.subSubLord, isEn))}</strong></div>
        </div>
      </section>
    `;
  }
}

// ==================== 12B. READINGS SCREEN RENDERER (CLEAN — NO CALCULATION DETAILS) ====================
function renderReadingsScreen() {
  const chart = state.currentChart;
  if (!chart) return;
  const box = $("readings-body");
  const isEn = state.isEn;
  const p = chart.profile;
  const nameStr = p.name?.trim() || (isEn ? "Native" : "ဇာတာရှင်");

  if (p.isHorary) {
    const hr = evaluateHoraryQuestion(chart, state.selectedHoraryQuestion, isEn);
    box.innerHTML = `
      <section class="reading-intro">
        <div class="reading-icon">✦</div>
        <div>
          <h2>${escHtml(isEn ? hr.topic.en : hr.topic.mm)}</h2>
          <p>${isEn ? "Horary reading for the selected question." : "ရွေးထားသော ဟူးရားမေးခွန်းအတွက် ဟောစာတမ်း"}</p>
        </div>
      </section>
      <section class="kp-card">
        <button id="btn-change-horary-q" type="button" class="kp-secondary-btn" style="width:100%;margin-bottom:12px;">
          ${isEn ? "Change Horary Question (247)" : "ဟူးရားမေးခွန်း ပြောင်းလဲရွေးချယ်ရန် (၂၄၇ ခု)"}
        </button>
        <div class="kp-reading-box">${escHtml(hr.prediction)}</div>
      </section>
    `;
    $("btn-change-horary-q").onclick = () => openQuestionModal(true);
    return;
  }

  const isAll = state.selectedTopic === "all";
  const topicsToShow = isAll ? NATAL_TOPICS : [NATAL_TOPICS.find(t => t.id === state.selectedTopic) || NATAL_TOPICS[0]];

  box.innerHTML = `
    <section class="reading-intro">
      <div class="reading-icon">✦</div>
      <div>
        <h2>${isEn ? "KP Natal Readings" : "KP မူလဇာတာအဟောများ"}</h2>
        <p>${escHtml(nameStr)} · ${isEn ? "Choose a topic to view its reading." : "ကြည့်လိုသော အဟောခေါင်းစဉ်ကို ရွေးချယ်ဖတ်ရှုပါ။"}</p>
      </div>
    </section>

    <label class="reading-picker">
      <span>${isEn ? "Select a reading category" : "ကြည့်လိုသော အဟောအမျိုးအစားကို ရွေးပါ"}</span>
      <select id="sel-reading-topic">
        <option value="all" ${isAll ? "selected" : ""}>${isEn ? "All KP Natal Readings (Complete)" : "အဟောအားလုံး တစ်စုတည်းကြည့်ရန် (ကဏ္ဍအားလုံးအပြည့်)"}</option>
        ${NATAL_TOPICS.map(t => `<option value="${t.id}" ${t.id === state.selectedTopic ? "selected" : ""}>${escHtml(isEn ? t.en : t.mm)}</option>`).join("")}
      </select>
    </label>

    ${topicsToShow.flatMap(t => computeNatalCategorySections(chart, t.id, isEn)).map(sec => `
      <section class="kp-card">
        <h3>${escHtml(isEn ? sec.en : sec.mm)}</h3>
        <div class="kp-reading-box">${escHtml(sec.prediction)}</div>
      </section>`).join("")}
  `;

  $("sel-reading-topic").onchange = e => {
    state.selectedTopic = e.target.value;
    renderReadingsScreen();
  };
}

// ==================== 13. MODALS: CITIES, QUESTIONS, METHODS, ROTATION, SAVED, PDF ====================
function openMethodModal() {
  const host = $("method-radio-list");
  host.innerHTML = METHOD_LIST.map(([id, mm, en]) => `
    <button type="button" class="kp-radio-item${id === state.sigMethod ? " selected" : ""}" data-mid="${id}">
      <span>${escHtml(state.isEn ? en : mm)}</span>
      <span class="kp-radio-circle"></span>
    </button>`).join("");
  host.querySelectorAll(".kp-radio-item").forEach(btn => {
    btn.onclick = () => {
      state.sigMethod = btn.dataset.mid;
      $("modal-method").hidden = true;
      renderResultTab();
    };
  });
  $("modal-method").hidden = false;
}

async function openCityModal() {
  $("modal-city").hidden = false;
  $("inp-city-search").value = "";
  $("city-status").textContent = state.isEn ? "Loading cities..." : "မြို့စာရင်း ဖတ်နေပါသည်…";
  const all = await loadCities();
  const renderList = q => {
    const hits = searchCities(all, q, 80);
    $("city-status").textContent = state.isEn ? `${hits.length} of ${all.length} locations` : `မြို့ပေါင်း ${mmDigits(all.length)} အနက် ${mmDigits(hits.length)} ခု ပြထားသည်`;
    $("city-list").innerHTML = hits.map((c, idx) => `
      <button type="button" class="kp-list-item" data-cidx="${idx}">
        <strong>${escHtml(cityLabel(c))}</strong>
        <small>Lat ${Number(c.lat).toFixed(4)} · Lon ${Number(c.lon).toFixed(4)} · UTC+${c.tz}</small>
      </button>`).join("");
    $("city-list").querySelectorAll(".kp-list-item").forEach(btn => {
      btn.onclick = () => {
        const c = hits[Number(btn.dataset.cidx)];
        state.selectedCity = c;
        $("selected-city-text").textContent = cityLabel(c);
        $("inp-lat").value = Math.abs(Number(c.lat)).toFixed(4);
        $("btn-lat-hemi").textContent = Number(c.lat) < 0 ? "S" : "N";
        $("inp-lon").value = Math.abs(Number(c.lon)).toFixed(4);
        $("btn-lon-hemi").textContent = Number(c.lon) < 0 ? "W" : "E";
        $("inp-tz").value = c.tz;
        $("modal-city").hidden = true;
      };
    });
  };
  renderList("");
  $("inp-city-search").oninput = e => renderList(e.target.value);
  setTimeout(() => $("inp-city-search").focus(), 60);
}

async function openQuestionModal(refreshReadingAfter = false) {
  $("modal-question").hidden = false;
  $("inp-question-search").value = "";
  $("question-status").textContent = state.isEn ? "Loading horary questions..." : "ဟူးရားမေးခွန်းများ ဖတ်နေပါသည်…";
  const all = await loadHoraryQuestions();
  const renderQs = q => {
    const kw = normSearch(q);
    const hits = kw ? all.filter(item => normSearch(`${item.titleMm} ${item.titleEn} ${item.groupMm} ${item.groupEn}`).includes(kw)) : all;
    $("question-status").textContent = state.isEn ? `${hits.length} questions` : `မေးခွန်းစုစုပေါင်း ${mmDigits(hits.length)} ခု`;
    const groups = new Map();
    for (const item of hits) {
      const g = state.isEn ? (item.groupEn || item.groupMm) : item.groupMm;
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(item);
    }
    let html = "";
    for (const [gName, items] of groups.entries()) {
      html += `<div class="kp-list-group-title">${escHtml(gName)} (${items.length})</div>`;
      html += items.map(it => `<button type="button" class="kp-list-item" data-qkey="${escHtml(it.key)}">
        <strong>${escHtml(state.isEn ? (it.titleEn || it.titleMm) : it.titleMm)}</strong>
        <small>${escHtml(state.isEn ? it.titleMm : (it.titleEn || ""))}</small>
      </button>`).join("");
    }
    $("question-list").innerHTML = html;
    $("question-list").querySelectorAll(".kp-list-item").forEach(btn => {
      btn.onclick = () => {
        const picked = all.find(x => x.key === btn.dataset.qkey);
        if (picked) {
          state.selectedHoraryQuestion = picked;
          $("selected-question-text").textContent = state.isEn ? (picked.titleEn || picked.titleMm) : picked.titleMm;
          $("modal-question").hidden = true;
          if (refreshReadingAfter && state.currentChart) renderReadingsScreen();
        }
      };
    });
  };
  renderQs("");
  $("inp-question-search").oninput = e => renderQs(e.target.value);
  setTimeout(() => $("inp-question-search").focus(), 60);
}

function openSavedModal() { $("modal-saved").hidden = false; renderSavedList(); }

function renderSavedList() {
  const list = getSavedCharts();
  const box = $("saved-list");
  if (!list.length) {
    box.innerHTML = `<p style="text-align:center;color:var(--muted);padding:24px 8px;">${state.isEn ? "No saved charts yet." : "သိမ်းထားသော ဇာတာမှတ်တမ်း မရှိသေးပါ။"}</p>`;
    return;
  }
  const pad2 = v => String(v ?? 0).padStart(2, "0");
  box.innerHTML = list.map(item => `
    <div class="kp-saved-item">
      <button type="button" class="kp-saved-open" data-sid="${escHtml(item.id)}">
        <strong>${escHtml(item.name || (state.isEn ? "Unnamed" : "အမည်မထည့်ထား"))} ${item.isHorary ? `(H-${item.horaryNumber})` : ""}</strong>
        <small>${pad2(item.day)}/${pad2(item.month)}/${item.year} ${pad2(item.hour)}:${pad2(item.min)} · ${escHtml(item.cityName || "")}</small>
      </button>
      <button type="button" class="kp-saved-del" data-delid="${escHtml(item.id)}" aria-label="Delete">×</button>
    </div>`).join("");

  box.querySelectorAll(".kp-saved-open").forEach(btn => {
    btn.onclick = () => {
      const found = list.find(x => x.id === btn.dataset.sid);
      if (found) {
        fillFormProfile(found);
        $("modal-saved").hidden = true;
        showScreen("entry");
        showToast(state.isEn ? "Chart loaded" : "ဇာတာအချက်အလက် ထည့်သွင်းပြီးပါပြီ");
      }
    };
  });
  box.querySelectorAll(".kp-saved-del").forEach(btn => {
    btn.onclick = () => {
      state.pendingDeleteId = btn.dataset.delid;
      $("confirm-title").textContent = state.isEn ? "Confirm Delete" : "ဖျက်ရန် အတည်ပြုပါ";
      $("confirm-msg").textContent = state.isEn ? "Are you sure you want to delete this saved chart?" : "ဤဇာတာမှတ်တမ်းကို ဖျက်လိုသည်မှာ သေချာပါသလား?";
      $("btn-confirm-cancel").textContent = state.isEn ? "Cancel" : "မဖျက်ပါ";
      $("btn-confirm-ok").textContent = state.isEn ? "Delete" : "ဖျက်မည်";
      $("modal-confirm").hidden = false;
    };
  });
}

function openPdfModal() {
  if (!state.currentChart) return;
  $("pdf-options-box").hidden = false;
  $("pdf-progress-box").hidden = true;
  $("pdf-done-box").hidden = true;
  $("modal-pdf").hidden = false;
}

// ==================== 14. INIT & EVENT BINDINGS ====================
function initApp() {
  loadPrefs();
  setFormToNow(true);
  applyAppearance();
  updateLiveClock();
  setInterval(updateLiveClock, 5000);

  ["inp-day","inp-month","inp-year","inp-hour","inp-min","inp-sec"].forEach(id => {
    const el = $(id);
    if (!el) return;
    el.addEventListener("focus", () => { state.dateTimeManual = true; });
    el.addEventListener("input", () => { state.dateTimeManual = true; });
  });

  $("btn-font-cycle").onclick = () => {
    state.fontIdx = (state.fontIdx + 1) % FONTS.length;
    savePrefs(); applyAppearance();
    showToast(`Font: font${state.fontIdx + 1}.ttf`);
  };
  $("btn-font-dec").onclick = () => { state.fontScale = Math.max(0.8, Number((state.fontScale - 0.06).toFixed(2))); savePrefs(); applyAppearance(); };
  $("btn-font-inc").onclick = () => { state.fontScale = Math.min(1.3, Number((state.fontScale + 0.06).toFixed(2))); savePrefs(); applyAppearance(); };
  $("btn-lang-toggle").onclick = () => { state.isEn = !state.isEn; savePrefs(); applyAppearance(); updateLiveClock(); };
  $("chk-lang").onchange = e => { state.isEn = e.target.checked; savePrefs(); applyAppearance(); updateLiveClock(); };
  $("btn-theme-toggle").onclick = () => { state.theme = state.theme === "dark" ? "light" : "dark"; savePrefs(); applyAppearance(); };

  $("btn-back").onclick = () => {
    if (state.screen === "readings") showScreen("result");
    else showScreen("entry");
  };
  $("btn-open-saved-top").onclick = openSavedModal;
  $("btn-saved-charts").onclick = openSavedModal;

  $("mode-natal").onclick = () => setMode("natal");
  $("mode-horary").onclick = () => setMode("horary");
  $("sel-horary-system").onchange = e => {
    const maxV = Number(e.target.value);
    $("inp-horary-num").max = String(maxV);
    if (Number($("inp-horary-num").value) > maxV) $("inp-horary-num").value = maxV;
  };
  $("btn-random-horary").onclick = () => {
    const maxV = Number($("sel-horary-system").value);
    $("inp-horary-num").value = String(Math.floor(Math.random() * maxV) + 1);
  };

  $("btn-set-now").onclick = () => { setFormToNow(true); showToast(state.isEn ? "Synced to current time" : "ယခုအချိန်သို့ ချိန်ညှိပြီးပါပြီ"); };
  $("btn-pick-city").onclick = openCityModal;
  $("btn-pick-question").onclick = () => openQuestionModal(false);
  $("btn-lat-hemi").onclick = e => { e.target.textContent = e.target.textContent === "N" ? "S" : "N"; };
  $("btn-lon-hemi").onclick = e => { e.target.textContent = e.target.textContent === "E" ? "W" : "E"; };

  $("btn-save-profile").onclick = () => {
    try {
      const prof = readFormProfile();
      validateProfile(prof);
      const list = getSavedCharts();
      list.unshift({ ...prof, id: "kp_" + Date.now() });
      setSavedCharts(list.slice(0, 60));
      showToast(state.isEn ? "Chart saved!" : "ဇာတာမှတ်တမ်း သိမ်းဆည်းပြီးပါပြီ");
    } catch (err) { showToast(err?.message || "Save error"); }
  };

  $("btn-confirm-cancel").onclick = () => { state.pendingDeleteId = null; $("modal-confirm").hidden = true; };
  $("btn-confirm-ok").onclick = () => {
    if (state.pendingDeleteId) {
      setSavedCharts(getSavedCharts().filter(x => x.id !== state.pendingDeleteId));
      state.pendingDeleteId = null;
      renderSavedList();
      showToast(state.isEn ? "Deleted" : "ဖျက်ပြီးပါပြီ");
    }
    $("modal-confirm").hidden = true;
  };

  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.onclick = () => { $(btn.dataset.close).hidden = true; };
  });
  ["modal-method", "modal-rotation", "modal-city", "modal-question", "modal-saved"].forEach(id => {
    const el = $(id);
    if (el) el.onclick = e => { if (e.target === el) el.hidden = true; };
  });

  document.querySelectorAll("#result-tabs button").forEach(btn => {
    btn.onclick = () => { state.activeTab = btn.dataset.tab; renderResultTab(); };
  });

  $("btn-open-readings").onclick = () => { showScreen("readings"); renderReadingsScreen(); };
  $("btn-readings-to-chart").onclick = () => { showScreen("result"); renderResultTab(); };
  $("btn-export-pdf").onclick = openPdfModal;
  $("btn-export-pdf-2").onclick = openPdfModal;
  $("btn-pdf-quick").onclick = openPdfModal;

  $("btn-start-pdf").onclick = async () => {
    $("pdf-options-box").hidden = true;
    $("pdf-progress-box").hidden = false;
    $("pdf-done-box").hidden = true;
    $("pdf-progress-fill").style.width = "4%";
    try {
      const fileName = await exportKPReportPdf(state.currentChart, {
        scope: $("sel-pdf-scope").value,
        author: $("inp-pdf-author").value.trim() || "Moe Htet Kyaw - Astrology",
        accent: $("inp-pdf-color").value || "#303f9f",
        isEn: state.isEn,
        chartStyle: state.chartStyle,
        chartTheme: state.chartTheme,
        rotHouse: state.rotHouse,
        sigMethod: state.sigMethod,
        selectedTopic: state.selectedTopic,
        selectedHoraryQ: state.selectedHoraryQuestion,
        liveTransitChart: state.liveTransitChart,
        onProgress: (pct, msg) => {
          $("pdf-progress-fill").style.width = `${pct}%`;
          $("pdf-progress-text").textContent = msg;
        }
      });
      $("pdf-progress-box").hidden = true;
      $("pdf-done-box").hidden = false;
      $("pdf-done-msg").textContent = state.isEn
        ? `Your KP Astrology PDF (${fileName}) has been exported successfully.`
        : `KP နက္ခတ်ဗေဒင် PDF ဖိုင် (${fileName}) ကို အောင်မြင်စွာ ထုတ်ယူသိမ်းဆည်းပြီးပါပြီ။`;
    } catch (err) {
      $("pdf-progress-box").hidden = true;
      $("pdf-options-box").hidden = false;
      showToast((state.isEn ? "PDF Error: " : "PDF ထုတ်ရာတွင် အမှားဖြစ်ပွားသည်: ") + (err?.message || err));
    }
  };

  $("kp-entry-form").onsubmit = async e => {
    e.preventDefault();
    const errEl = $("form-error");
    errEl.hidden = true;
    try {
      const prof = readFormProfile();
      validateProfile(prof);
      showScreen("loading");
      const chart = await calculateKPChart(prof);
      state.currentChart = chart;
      state.liveTransitChart = null;
      state.chartLayer = "natal";
      state.rotHouse = 1;
      state.activeTab = "chart1";
      state.timingBody = "လဂ်";
      state.timingResult = null;
      state.timingError = "";
      state.timingSearching = false;
      initTransitDateTimeNow(prof.tz);

      const list = getSavedCharts();
      const dupIdx = list.findIndex(x => x.name === prof.name && x.day === prof.day && x.month === prof.month && x.year === prof.year && x.hour === prof.hour && x.min === prof.min && x.isHorary === prof.isHorary && x.horaryNumber === prof.horaryNumber);
      if (dupIdx >= 0) list.splice(dupIdx, 1);
      list.unshift({ ...prof, id: "kp_" + Date.now() });
      setSavedCharts(list.slice(0, 60));

      showScreen("result");
      renderResultTab();

      if (!prof.isHorary) {
        computeTransitAtStateTime();
        syncTimingLordsFromCurrentStart();
      }
    } catch (err) {
      showScreen("entry");
      errEl.textContent = err?.message || String(err);
      errEl.hidden = false;
    }
  };

  loadHoraryQuestions().then(list => {
    if (list.length && !state.selectedHoraryQuestion) {
      state.selectedHoraryQuestion = list[0];
      applyStaticLabels();
    }
  });

  window.onAndroidLocation = async (lat, lon) => {
    const nLat = Number(lat), nLon = Number(lon);
    if (!Number.isFinite(nLat) || !Number.isFinite(nLon)) return;
    if (state.screen !== "entry") return;
    $("inp-lat").value = Math.abs(nLat).toFixed(4);
    $("btn-lat-hemi").textContent = nLat < 0 ? "S" : "N";
    $("inp-lon").value = Math.abs(nLon).toFixed(4);
    $("btn-lon-hemi").textContent = nLon < 0 ? "W" : "E";
    try {
      const all = await loadCities();
      let nearest = null, bestD = Infinity;
      for (const c of all) {
        const dLat = Number(c.lat) - nLat, dLon = Number(c.lon) - nLon;
        const d2 = dLat * dLat + dLon * dLon;
        if (d2 < bestD) { bestD = d2; nearest = c; }
      }
      if (nearest && bestD < 2.25) {
        state.selectedCity = nearest;
        $("selected-city-text").textContent = cityLabel(nearest);
        if (Number.isFinite(Number(nearest.tz))) $("inp-tz").value = nearest.tz;
      } else {
        $("selected-city-text").textContent = `${nLat.toFixed(4)}, ${nLon.toFixed(4)}`;
      }
    } catch {}
  };
}

document.addEventListener("DOMContentLoaded", initApp);
