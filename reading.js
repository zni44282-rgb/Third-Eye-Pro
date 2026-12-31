const byId = id => document.getElementById(id);
const grid = byId('grid');
const status = byId('status');
const question = byId('question');
const answer = byId('ai-answer');
const retry = byId('retry');
const readSelected = byId('read-selected');
const shuffleButton = byId('reset');
const yatraSubmit = byId('yatra-submit');
const themeToggle = byId('theme-toggle');
const fontToggle = byId('font-toggle');
const fontBadge = byId('font-badge');
const closeReading = byId('close-reading');

const deck = (() => {
  try {
    if (window.AndroidBridge && typeof window.AndroidBridge.d === 'function') {
      return JSON.parse(window.AndroidBridge.d());
    }
  } catch (e) {}
  return [];
})();

const tarotCalendarModes = Object.freeze({ daily: 1, weekly: 3, monthly: 4, yearly: 12 });
const tarotMonthNames = [
  'ဇန်နဝါရီ', 'ဖေဖော်ဝါရီ', 'မတ်', 'ဧပြီ', 'မေ', 'ဇွန်',
  'ဇူလိုင်', 'ဩဂုတ်', 'စက်တင်ဘာ', 'အောက်တိုဘာ', 'နိုဝင်ဘာ', 'ဒီဇင်ဘာ'
];
const tarotMyanmarNumber = value => String(value).replace(/[0-9]/g, digit => '၀၁၂၃၄၅၆၇၈၉'[Number(digit)]);
const tarotDateKey = date => date.toISOString().slice(0, 10);

function getYangonYMD(now = new Date()) {
  try {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Yangon', year: 'numeric', month: 'numeric', day: 'numeric'
    });
    const parts = Object.fromEntries(fmt.formatToParts(now).map(({ type, value }) => [type, Number(value)]));
    if (parts.year && parts.month && parts.day) {
      return { year: parts.year, month: parts.month, day: parts.day };
    }
  } catch (e) {}
  const mm = new Date(now.getTime() + 390 * 60000);
  return { year: mm.getUTCFullYear(), month: mm.getUTCMonth() + 1, day: mm.getUTCDate() };
}

function tarotCalendarPeriod(activeMode, now = new Date()) {
  if (!Object.prototype.hasOwnProperty.call(tarotCalendarModes, activeMode)) return null;
  const { year, month, day } = getYangonYMD(now);
  const monthIndex = month - 1;
  const date = (monthOffset, dayOfMonth) => new Date(Date.UTC(year, monthIndex + monthOffset, dayOfMonth));
  const today = date(0, day);
  let segments;
  if (activeMode === 'daily') {
    segments = [{ title: 'ဒီနေ့', start: today, end: today }];
  } else if (activeMode === 'weekly') {
    const monday = day - (today.getUTCDay() + 6) % 7;
    segments = [
      { title: 'ရက် သတ္တပါတ် အစ', start: date(0, monday), end: date(0, monday + 1) },
      { title: 'ရက် သတ္တပါတ် အလယ်', start: date(0, monday + 2), end: date(0, monday + 4) },
      { title: 'ရက် သတ္တပါတ် အကုန်', start: date(0, monday + 5), end: date(0, monday + 6) }
    ];
  } else if (activeMode === 'monthly') {
    const labels = ['လ အစ', 'လ အလယ် ပထမပိုင်း', 'လ အလယ် ဒုတိယပိုင်း', 'လ ကုန်ပိုင်း'];
    segments = labels.map((title, index) => ({
      title,
      start: date(0, 1 + index * 7),
      end: index === labels.length - 1 ? date(1, 0) : date(0, (index + 1) * 7)
    }));
  } else {
    segments = Array.from({ length: 12 }, (_, index) => ({
      title: tarotMonthNames[index],
      start: new Date(Date.UTC(year, index, 1)),
      end: new Date(Date.UTC(year, index + 1, 0))
    }));
  }
  return {
    segments,
    start: segments[0].start,
    end: segments[segments.length - 1].end
  };
}

function tarotDateLabel(date) {
  const year = tarotMyanmarNumber(date.getUTCFullYear());
  const month = tarotMonthNames[date.getUTCMonth()];
  const day = tarotMyanmarNumber(date.getUTCDate());
  return `${year} ${month} ${day}`;
}

function tarotDateRangeLabel({ start, end }) {
  if (tarotDateKey(start) === tarotDateKey(end)) return tarotDateLabel(start);
  return `${tarotDateLabel(start)} မှ ${tarotDateLabel(end)} အထိ`;
}

// Theme & Font controls
function applyTheme(theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  if (themeToggle) themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
  try { localStorage.setItem('mhk_tarot_theme', next); } catch (e) {}
}

let fontIndex = 1;
function applyFont(idx) {
  fontIndex = ((idx - 1 + 6) % 6) + 1;
  document.documentElement.setAttribute('data-font', `font${fontIndex}`);
  if (fontBadge) fontBadge.textContent = `Font ${fontIndex}`;
  try { localStorage.setItem('mhk_tarot_font', String(fontIndex)); } catch (e) {}
}

(() => {
  try {
    applyTheme(localStorage.getItem('mhk_tarot_theme') || 'dark');
    applyFont(Number(localStorage.getItem('mhk_tarot_font')) || 1);
  } catch (e) {
    applyTheme('dark');
    applyFont(1);
  }
})();

if (themeToggle) {
  themeToggle.onclick = () => {
    const cur = document.documentElement.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  };
}
if (fontToggle) {
  fontToggle.onclick = () => applyFont(fontIndex + 1);
}

const limits = { one: 1, three: 3, twelve: 12, question: 1, yatra: 1, ...tarotCalendarModes };
const positions = ['အတိတ်', 'လက်ရှိ', 'ရှေ့ဆက်စဉ်းစားရန်'];
let mode = 'one';
let calendarPeriod = null;
let drawn = [];
let requestId = 0;
let shuffleTimer;
let shuffling = false;

function clearFlyingCards() {
  for (const el of document.querySelectorAll('.flying-card')) el.remove();
  for (const fig of document.querySelectorAll('.card-pending')) {
    fig.classList.remove('card-pending');
  }
}

function show(page) {
  clearFlyingCards();
  for (const id of ['menu', 'selection', 'result']) byId(id).hidden = id !== page;
  window.scrollTo(0, 0);
}

function cancelReading() {
  requestId++;
}

function returnHome() {
  cancelReading();
  clearTimeout(shuffleTimer);
  clearFlyingCards();
  shuffling = false;
  show('menu');
}

function updateSelection() {
  readSelected.hidden = mode === 'yatra' || shuffling || drawn.length !== limits[mode]
    || (mode === 'question' && !question.value.trim());
  if (mode === 'yatra') {
    grid.hidden = true;
    status.textContent = 'ပြဿနာကို ရေးပြီး ခလုတ်နှိပ်ပါ။';
    return;
  }
  const remaining = limits[mode] - drawn.length;
  const needsQuestion = mode === 'question' && !question.value.trim();
  grid.hidden = needsQuestion && !shuffling;
  if (shuffling) return;
  status.textContent = needsQuestion ? 'ကတ်မရွေးခင် မေးခွန်းရေးပါ။' : remaining
    ? `နောက်ထပ် ${tarotMyanmarNumber(remaining)} ကတ် ရွေးပါ။`
    : 'ကတ်ရွေးပြီးပါပြီ။';
}

function position(index) {
  if (calendarPeriod && calendarPeriod.segments[index]) return calendarPeriod.segments[index].title;
  if (mode === 'three') return positions[index];
  if (mode === 'twelve') return `လ ${tarotMyanmarNumber(index + 1)}`;
  if (mode === 'question') return 'မေးခွန်းအတွက် ရွေးထားသောကတ်';
  if (mode === 'yatra') return 'အဆောင်တားရော့ကတ်';
  return 'ရွေးထားသောကတ်';
}

function cardPreview(id, index) {
  const item = deck[id];
  const figure = document.createElement('figure');
  figure.className = 'tarot-card-frame';
  if (!item) return figure;
  const [file, title] = item;

  const imgWrap = document.createElement('div');
  imgWrap.className = 'card-img-wrap';
  const image = document.createElement('img');
  image.src = 'cards/' + file;
  image.alt = title;
  imgWrap.append(image);

  figure.setAttribute('aria-label', position(index) + ' · ' + title);
  figure.append(imgWrap);

  if (calendarPeriod || mode === 'three' || mode === 'twelve') {
    const caption = document.createElement('figcaption');
    caption.textContent = position(index);
    figure.append(caption);
  }

  const brandFooter = document.createElement('div');
  brandFooter.className = 'card-brand-footer';
  brandFooter.textContent = 'Moe Htet Kyaw -Astrolgy';
  figure.append(brandFooter);

  return figure;
}

function makeLogoImg() {
  const img = document.createElement('img');
  img.src = 'astrok_card_logo.png';
  img.alt = '';
  img.onerror = () => {
    const span = document.createElement('span');
    span.textContent = '✦';
    span.className = 'card-symbol';
    img.replaceWith(span);
  };
  return img;
}

function animateCardFlight(startRect, targetFig, cardId) {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !startRect || !startRect.width) {
    targetFig.classList.remove('card-pending');
    targetFig.classList.add('card-landed');
    return;
  }

  const imgSlot = targetFig.querySelector('.card-img-wrap');
  const destRect = (imgSlot || targetFig).getBoundingClientRect();
  if (!destRect.width || !destRect.height) {
    targetFig.classList.remove('card-pending');
    targetFig.classList.add('card-landed');
    return;
  }

  const flyer = document.createElement('div');
  flyer.className = 'flying-card';
  flyer.setAttribute('aria-hidden', 'true');

  const inner = document.createElement('div');
  inner.className = 'flying-card-inner';

  const backFace = document.createElement('div');
  backFace.className = 'flying-face flying-back';
  backFace.append(makeLogoImg());

  const frontFace = document.createElement('div');
  frontFace.className = 'flying-face flying-front';
  const item = deck[cardId];
  if (item) {
    const img = document.createElement('img');
    img.src = 'cards/' + item[0];
    img.alt = '';
    frontFace.append(img);
  }

  inner.append(backFace, frontFace);
  flyer.append(inner);

  flyer.style.left = `${startRect.left}px`;
  flyer.style.top = `${startRect.top}px`;
  flyer.style.width = `${startRect.width}px`;
  flyer.style.height = `${startRect.height}px`;
  document.body.append(flyer);

  // Force layout flush before flying
  flyer.getBoundingClientRect();

  const startCX = startRect.left + startRect.width / 2;
  const startCY = startRect.top + startRect.height / 2;
  const destCX = destRect.left + destRect.width / 2;
  const destCY = destRect.top + destRect.height / 2;
  const dx = destCX - startCX;
  const dy = destCY - startCY;
  const scale = Math.max(0.5, destRect.width / startRect.width);

  requestAnimationFrame(() => {
    flyer.classList.add('is-flying');
    flyer.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
  });

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (flyer.isConnected) flyer.remove();
    targetFig.classList.remove('card-pending');
    targetFig.classList.add('card-landed');
  };

  flyer.addEventListener('transitionend', e => {
    if (e.target === flyer && e.propertyName === 'transform') finish();
  }, { once: true });
  setTimeout(finish, 1220);
}

function renderDeck() {
  const order = deck.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  grid.classList.add('wheel');
  grid.replaceChildren();
  const outerRing = document.createElement('div');
  outerRing.className = 'wheel-ring outer';
  const innerRing = document.createElement('div');
  innerRing.className = 'wheel-ring inner';
  const center = document.createElement('div');
  center.className = 'wheel-center';
  center.setAttribute('aria-hidden', 'true');
  center.append(makeLogoImg());

  const outerCount = Math.min(48, order.length);
  const innerCount = Math.max(1, order.length - outerCount);
  const wheelSize = Math.min(window.innerWidth * 0.94, 380);
  const outerRadius = Math.round(wheelSize * 0.415);
  const innerRadius = Math.round(wheelSize * 0.245);
  const buttons = [];

  order.forEach((id, index) => {
    const isOuter = index < outerCount;
    const ringIndex = isOuter ? index : index - outerCount;
    const totalInRing = isOuter ? outerCount : innerCount;
    const angle = (ringIndex / totalInRing) * 360;
    const radius = isOuter ? outerRadius : innerRadius;

    const button = document.createElement('button');
    button.className = 'back';
    button.type = 'button';
    button.append(makeLogoImg());
    button.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px)`;
    button.setAttribute('aria-label', `ကတ် ${tarotMyanmarNumber(index + 1)} ရွေးရန်`);
    button.onclick = () => {
      if (button.disabled || drawn.length >= limits[mode] || (mode === 'question' && !question.value.trim())) return;
      const startRect = button.getBoundingClientRect();
      button.disabled = true;
      drawn.push(id);
      const fig = cardPreview(id, drawn.length - 1);
      fig.classList.add('card-pending');
      byId('picked').append(fig);
      if (drawn.length === limits[mode]) {
        for (const choice of buttons) choice.disabled = true;
      }
      updateSelection();
      animateCardFlight(startRect, fig, id);
    };
    buttons.push(button);
    (isOuter ? outerRing : innerRing).append(button);
  });

  grid.append(outerRing, innerRing, center);
  updateSelection();
}

function shuffle() {
  if (shuffling) return;
  cancelReading();
  clearFlyingCards();
  shuffling = true;
  readSelected.hidden = true;
  drawn = [];
  byId('picked').replaceChildren();
  grid.classList.remove('wheel');
  grid.replaceChildren();
  shuffleButton.disabled = true;
  grid.hidden = false;
  status.textContent = 'ကတ်များ မွှေနေပါသည်…';
  const stage = document.createElement('div');
  stage.className = 'shuffle-stage';
  stage.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 16; index++) {
    const card = document.createElement('span');
    card.className = 'shuffle-card';
    card.append(makeLogoImg());
    card.style.setProperty('--side', index % 2 === 0 ? '-1' : '1');
    card.style.setProperty('--depth', String(index));
    card.style.setProperty('--delay', `${index * 46}ms`);
    stage.append(card);
  }
  grid.append(stage);
  shuffleTimer = setTimeout(() => {
    shuffling = false;
    shuffleButton.disabled = false;
    renderDeck();
  }, 3000);
}

function renderReadingText(body) {
  answer.replaceChildren();
  const bold = /\*\*([^*\n]+)\*\*/g;
  let start = 0;
  for (const match of body.matchAll(bold)) {
    answer.append(document.createTextNode(body.slice(start, match.index)));
    const strong = document.createElement('strong');
    strong.textContent = match[1];
    answer.append(strong);
    start = match.index + match[0].length;
  }
  answer.append(document.createTextNode(body.slice(start)));
}

function requestReading() {
  if (shuffling || drawn.length !== limits[mode] || ((mode === 'question' || mode === 'yatra') && !question.value.trim())) return;
  const id = ++requestId;
  retry.hidden = true;
  let body = '';
  try {
    if (window.AndroidBridge && typeof window.AndroidBridge.g === 'function') {
      const q = (mode === 'question' || mode === 'yatra') ? question.value.trim() : '';
      body = window.AndroidBridge.g(mode, JSON.stringify(drawn), q) || '';
    }
  } catch (e) {
    body = '';
  }

  if (id !== requestId) return;
  if (!body) {
    answer.textContent = 'အဟော မရသေးပါ။ ပြန်စမ်းနိုင်ပါတယ်။';
    retry.hidden = false;
    return;
  }

  if (mode === 'yatra') {
    const marker = /^\s*\[\[CARD:(\d+)\]\]\s*/;
    const match = body.match(marker);
    if (match && deck[Number(match[1])]) {
      byId('result-cards').replaceChildren(cardPreview(Number(match[1]), 0));
      body = body.slice(match[0].length);
    }
  }

  renderReadingText(body);
  retry.hidden = true;
}

function refreshCalendarPeriod() {
  calendarPeriod = tarotCalendarPeriod(mode);
  const label = calendarPeriod ? tarotDateRangeLabel(calendarPeriod) : '';
  for (const id of ['selection-period', 'result-period']) {
    const element = byId(id);
    if (!element) continue;
    element.textContent = label;
    element.hidden = !calendarPeriod;
  }
}

function openReading() {
  if (shuffling || drawn.length !== limits[mode] || ((mode === 'question' || mode === 'yatra') && !question.value.trim())) return;
  clearFlyingCards();
  refreshCalendarPeriod();
  const titleEl = byId('result-title');
  if (titleEl) titleEl.textContent = calendarPeriod ? byId('mode-title').textContent : 'တားရော့အဟော';
  const resultQuestion = byId('result-question');
  resultQuestion.textContent = (mode === 'question' || mode === 'yatra') ? question.value.trim() : '';
  resultQuestion.hidden = !resultQuestion.textContent;
  if (mode === 'yatra') {
    byId('result-cards').replaceChildren();
  } else {
    byId('result-cards').replaceChildren(...drawn.map(cardPreview));
  }
  show('result');
  requestReading();
}

for (const button of document.querySelectorAll('[data-mode]')) {
  button.onclick = () => {
    mode = button.dataset.mode;
    byId('mode-title').textContent = button.textContent;
    refreshCalendarPeriod();
    byId('question-box').hidden = mode !== 'question' && mode !== 'yatra';
    if (yatraSubmit) yatraSubmit.hidden = mode !== 'yatra';
    shuffleButton.hidden = mode === 'yatra';
    byId('picked').hidden = mode === 'yatra';
    byId('selection-back').textContent = mode === 'yatra' ? 'ပြဿနာအသစ်မေးရန်' : 'ကတ်အသစ်ရွေးရန်';
    const qLabel = document.querySelector('label[for="question"]');
    if (qLabel) {
      qLabel.textContent = mode === 'yatra'
        ? 'ဇာတာရှင်၏ ပြဿနာ / အခက်အခဲကို ရေးပါ'
        : 'သိချင်တဲ့အကြောင်း';
    }
    question.value = '';
    show('selection');
    if (mode === 'yatra') {
      cancelReading();
      clearTimeout(shuffleTimer);
      shuffling = false;
      drawn = [];
      grid.replaceChildren();
      updateSelection();
    } else {
      shuffle();
    }
  };
}

if (yatraSubmit) {
  yatraSubmit.onclick = () => {
    if (!question.value.trim()) {
      status.textContent = 'ပြဿနာကို အရင်ရေးပေးပါ။';
      question.focus();
      return;
    }
    drawn = [0];
    openReading();
  };
}

byId('menu-back').onclick = returnHome;
byId('result-home').onclick = returnHome;
if (closeReading) closeReading.onclick = returnHome;
byId('selection-back').onclick = () => {
  show('selection');
  if (mode === 'yatra') {
    cancelReading();
    updateSelection();
  } else {
    shuffle();
  }
};
shuffleButton.onclick = shuffle;
question.oninput = updateSelection;
retry.onclick = requestReading;
readSelected.onclick = openReading;
