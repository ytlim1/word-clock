'use strict';
window.zodiacPreview = (() => {
  const animal = document.querySelector('#animal');
  const scene = document.querySelector('#scene');
  const play = document.querySelector('#play');
  const exit = document.querySelector('#exit');
  const mode = document.querySelector('#mode');
  const background = document.querySelector('#background');
  const controls = document.querySelector('#preview-controls');
  const toggle = document.querySelector('#toggle-controls');
  const names = [
    'Dragon Snake Horse Goat Monkey Rooster Dog Pig Rat Ox Tiger Rabbit'.split(' '),
    [...'龍蛇馬羊猴雞狗豬鼠牛虎兔'], [...'龙蛇马羊猴鸡狗猪鼠牛虎兔']
  ];
  const titles = [
    ['Plum dusk','Moonlight','Golden dawn','Lantern night'],
    ['梅林暮色','月夜山水','金色晨曦','元宵燈火'],
    ['梅林暮色','月夜山水','金色晨曦','元宵灯火']
  ];
  const landscapes = ['dawn','daylight','sunset','moonlake'];
  for (const value of animals) animal.add(new Option(value,value));
  animal.value = 'goat';
  for (let n=1;n<=4;n++) scene.add(new Option(String(n),String(n)));
  let timer, language=0, normalChoice='auto';
  const zodiac = () => mode.value === 'zodiac';
  function updatePlay() {
    play.textContent = (timer ? ['Pause','暫停','暂停'] : ['Play · 5s','播放 · 5秒','播放 · 5秒'])[language];
  }
  function updateToggle() {
    toggle.textContent = (controls.hidden ? ['Show controls','顯示控制','显示控制'] : ['Hide controls','隱藏控制','隐藏控制'])[language];
    toggle.setAttribute('aria-expanded',String(!controls.hidden));
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    updatePlay();
  }
  function syncMode() {
    animal.hidden = scene.hidden = !zodiac();
    background.value = zodiac() ? 'auto' : normalChoice;
  }
  function changed() {
    stop();
    syncMode();
    api.onScene();
  }
  animal.onchange = scene.onchange = mode.onchange = changed;
  play.onclick = () => {
    if (timer) return stop();
    timer = setInterval(()=>{
      if (zodiac()) scene.selectedIndex = (scene.selectedIndex+1)%4;
      else {
        normalChoice = landscapes[(landscapes.indexOf(normalChoice)+1)%landscapes.length];
        background.value = normalChoice;
      }
      api.onScene();
    },5000);
    updatePlay();
  };
  toggle.onclick = () => {
    controls.hidden = !controls.hidden;
    updateToggle();
  };
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) stop(); });
  window.addEventListener('pagehide',stop);
  const api = {
    scene: () => zodiac() ? animal.value + '-' + scene.value : null,
    initializeBackground(value) {
      normalChoice = value;
      syncMode();
    },
    backgroundChanged() {
      normalChoice = background.value;
      mode.value = 'normal';
      stop();
      syncMode();
    },
    translate(index) {
      language = index;
      exit.textContent = ['Exit preview','結束預覽','退出预览'][index];
      mode.setAttribute('aria-label',['Preview mode','預覽模式','预览模式'][index]);
      mode.options[0].textContent = ['Normal','平日','平日'][index];
      mode.options[1].textContent = ['Zodiac','生肖','生肖'][index];
      animal.setAttribute('aria-label',['Animal','生肖','生肖'][index]);
      scene.setAttribute('aria-label',['Scene','場景','场景'][index]);
      document.querySelector('aside').setAttribute('aria-label',['Preview controls','預覽控制','预览控制'][index]);
      names[index].forEach((name,i)=>animal.options[i].textContent=name);
      titles[index].forEach((title,i)=>scene.options[i].textContent=title);
      updatePlay();
      updateToggle();
    }
  };
  return api;
})();
