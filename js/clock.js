'use strict';
function reading(now, lang) {
  const h = now.getHours(), m = now.getMinutes();
  const block = Math.floor(m / 5);
  const digital = [h,m].map(n => String(n).padStart(2,'0')).join(':');
  const preview = window.zodiacPreview;
  const dots = m % 5;
  if (lang === 'en') {
    const ref = (h + Number(block > 6)) % 24;
    const words = ['IT','IS',...minuteWords[block],hourWords[ref % 12 || 12]];
    if (!block) words.push("O'CLOCK");
    words.push(ref < 12 ? 'AM' : 'PM');
    const cells = words.flatMap(word => wordPositions[word].map(([r,c]) => r*11+c));
    return {cells,dots,digital,bottom:digital};
  }
  const period = [5,9,12,13,18,24].findIndex(end => h < end);
  const cells = [1,2,3,4,5,...periods[period],...hours[h%12],29,...minutes[block]].map(n=>n-1);
  const bottom = '子丑寅卯辰巳午未申酉戌亥'[Math.floor((h+1)/2)%12] + (lang==='zh-Hant'?'時':'时');
  return {cells,dots,digital,bottom};
}

function landscape(hour) {
  if (hour < 5 || hour >= 19) return 'moonlake';
  if (hour < 8) return 'dawn';
  if (hour < 17) return 'daylight';
  return 'sunset';
}

function startClock() {
  const buttons = [...document.querySelectorAll('nav button')];
  const preview = window.zodiacPreview;
  const dots = document.querySelectorAll('i');
  const face = document.querySelector('#face');
  const letters = document.querySelector('#letters');
  const footer = document.querySelector('footer');
  const key = 'wordClockLanguage';
  const background = document.querySelector('#background');
  const backgroundKey = 'wordClockBackground';
  const labels = {
    dawn: ['Dawn','黎明','黎明'],
    daylight: ['Daylight','白晝','白昼'],
    sunset: ['Sunset','日落','日落'],
    moonlake: ['Moonlit','月夜山水','月夜山水'],
    auto: ['Automatic','自動','自动'],
    plain: ['Charcoal','炭灰色','炭灰色']
  };
  let initial;
  try { initial = localStorage.getItem(backgroundKey); } catch {}
  background.value = Object.keys(labels).includes(initial) ? initial : 'auto';
  if (preview) preview.initializeBackground(background.value);
  const stylesheet = document.querySelector('link[rel=stylesheet]').href;
  function paintBackground(now) {
    const mode = background.value;
    const scene = preview ? preview.scene() : mode === 'auto' ? zodiacScene(now) : null;
    const surface = scene ? 'zodiac' : mode === 'auto' ? landscape(now.getHours()) : mode;
    if (document.body.dataset.background !== surface) document.body.dataset.background = surface;
    if (document.body.dataset.scene === (scene || '')) return;
    document.body.dataset.scene = scene || '';
    if (scene) document.body.style.setProperty('--scene','url("' + new URL('../assets/zodiac/'+scene+'.webp', stylesheet).href + '")');
    else document.body.style.removeProperty('--scene');
  }
  let chosen = background.value;
  background.oninput = background.onchange = () => {
    chosen = background.value;
    if (preview) preview.backgroundChanged();
    paintBackground(new Date());
    try { if (!preview) localStorage.setItem(backgroundKey,background.value); } catch {}
  };
  let lang, timer;
  function refresh() {
    clearTimeout(timer);
    const now = new Date();
    paintBackground(now);
    const view = reading(now,lang);
    [...letters.children].forEach((el,i)=>el.classList.toggle('on',view.cells.includes(i)));
    dots.forEach((el,i)=>el.classList.toggle('on',i<view.dots));
    footer.textContent = view.bottom;
    face.setAttribute('aria-label',view.digital);
    timer = setTimeout(refresh,60000-now.getSeconds()*1000-now.getMilliseconds());
  }
  function select(index) {
    lang = buttons[index].lang;
    document.documentElement.lang = lang;
    document.title = ['Word Clock','文字時鐘','文字时钟'][index];
    document.querySelector('nav').setAttribute('aria-label',['Language','語言','语言'][index]);
    background.setAttribute('aria-label',['Background','背景','背景'][index]);
    for (const option of background.options) option.textContent = labels[option.value][index];
    if (preview) preview.translate(index);
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
    const rows = index ? grids[index-1] : grid;
    letters.replaceChildren(...[...rows.join('')].map((ch,i)=>{
      const el = document.createElement('span');
      el.textContent = ch;
      if (!index && i===104) el.className = 'apostrophe';
      return el;
    }));
    refresh();
  }
  buttons.forEach((button,i)=>button.onclick=()=>{
    select(i);
    try { if (!preview) localStorage.setItem(key,lang); } catch {}
  });
  if (preview) preview.onScene = () => paintBackground(new Date());
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  select(Math.max(0,buttons.findIndex(b=>b.lang===saved)));
  document.addEventListener('visibilitychange',()=>{ if (!document.hidden) refresh(); });
  window.addEventListener('focus',refresh);
  window.addEventListener('pageshow',()=>{
    if (!preview) background.value = chosen;
    refresh();
  });
}
startClock();
