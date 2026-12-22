'use strict';
window.zodiacPreview = (() => {
  const animal = document.querySelector('#animal');
  const scene = document.querySelector('#scene');
  const play = document.querySelector('#play');
  const exit = document.querySelector('#exit');
  const names = [
    'Dragon Snake Horse Goat Monkey Rooster Dog Pig Rat Ox Tiger Rabbit'.split(' '),
    [...'龍蛇馬羊猴雞狗豬鼠牛虎兔'], [...'龙蛇马羊猴鸡狗猪鼠牛虎兔']
  ];
  const titles = [
    ['Plum dusk','Moonlight','Golden dawn','Lantern night'],
    ['梅林暮色','月夜山水','金色晨曦','元宵燈火'],
    ['梅林暮色','月夜山水','金色晨曦','元宵灯火']
  ];
  for (const value of animals) animal.add(new Option(value,value));
  animal.value = 'goat';
  for (let n=1;n<=4;n++) scene.add(new Option(String(n),String(n)));
  let timer, language=0;
  function updatePlay() {
    play.textContent = (timer ? ['Pause','暫停','暂停'] : ['Play · 5s','播放 · 5秒','播放 · 5秒'])[language];
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    updatePlay();
  }
  function changed() {
    stop();
    api.onScene();
  }
  animal.onchange = scene.onchange = changed;
  play.onclick = () => {
    if (timer) return stop();
    timer = setInterval(()=>{
      scene.selectedIndex = (scene.selectedIndex+1)%4;
      api.onScene();
    },5000);
    updatePlay();
  };
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) stop(); });
  window.addEventListener('pagehide',stop);
  const api = {
    scene: () => animal.value + '-' + scene.value,
    translate(index) {
      language = index;
      document.title = ['Zodiac preview','生肖預覽','生肖预览'][index];
      exit.textContent = ['Exit preview','結束預覽','退出预览'][index];
      animal.setAttribute('aria-label',['Animal','生肖','生肖'][index]);
      scene.setAttribute('aria-label',['Scene','場景','场景'][index]);
      names[index].forEach((name,i)=>animal.options[i].textContent=name);
      titles[index].forEach((title,i)=>scene.options[i].textContent=title);
      updatePlay();
    }
  };
  return api;
})();
