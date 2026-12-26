const schedule = '凌晨十二 凌晨一 凌晨兩 凌晨三 凌晨四 早上五 早上六 早上七 早上八 上午九 上午十 上午十一 中午十二 下午一 下午兩 下午三 下午四 下午五 晚上六 晚上七 晚上八 晚上九 晚上十 晚上十一'.split(' ');
const endings = '點 點五分 點十分 點十五分 點二十分 點二十五分 點半 點三十五分 點四十分 點四十五分 點五十分 點五十五分'.split(' ');
const simplify = s => s.replace(/現/g,'现').replace(/時/g,'时').replace(/間/g,'间').replace(/點/g,'点').replace(/兩/g,'两');
const check=(ok,msg)=>{if(!ok){window.onerror=null;document.querySelector('pre').textContent='FAIL '+t+' '+msg;throw Error(msg)}};
const buttons=[...document.querySelectorAll('button')];
const language=()=>document.documentElement.lang;
check(language()==='en','invalid storage');
const picker=document.querySelector('#background');
function choose(value,event='change'){
 picker.value=value;
 picker.dispatchEvent(new Event(event));
 check(document.body.dataset.background===value,'background');
 check((getComputedStyle(document.body).backgroundImage==='none')===(value==='plain'),'image');
}
check(picker.value==='auto','invalid background fallback');
const names='TWELVE ONE TWO THREE FOUR FIVE SIX SEVEN EIGHT NINE TEN ELEVEN'.split(' ');
const phrases=['','FIVEPAST','TENPAST','AQUARTERPAST','TWENTYPAST','TWENTYFIVEPAST','HALFPAST','TWENTYFIVETO','TWENTYTO','AQUARTERTO','TENTO','FIVETO'];
const masks=['0000','1000','1100','1110','1111'];
for(const [i,b] of buttons.entries()){
 t=0; b.click();
 check(saved===b.lang&&language()===b.lang,'switch');
 check(picker.getAttribute('aria-label')===(i?'背景':'Background'),'localized picker');
 for(const fixed of ['dawn','daylight','sunset']) choose(fixed);
 choose('moonlake','input');
 choose('plain');
 picker.value='moonlake';
 window.dispatchEvent(new Event('pageshow'));
 check(picker.value==='plain','restored selector');
 check(theme==='plain'&&saved===b.lang,'independent preferences');
 const box=document.querySelector('#face').getBoundingClientRect();
 check(box.width===box.height&&box.width>0,'square');
 const corners=[...document.querySelectorAll('i')].map(el=>{
   const r=el.getBoundingClientRect();
   return (r.top<box.y+box.height/2?'T':'B')+(r.left<box.x+box.width/2?'L':'R')
 });
 check(corners.join()==='TL,TR,BR,BL','order');
 for(t=0;t<1440;t++){
   check(pending.size===1,'duplicate timer');
   const job=[...pending.values()][0];
   check(job.delay===1275,'boundary');
   job.fn();
   const h=Math.trunc(t/60),m=t%60,k=Math.trunc(m/5);
   const lit=[...document.querySelectorAll('span.on')];
   const actual=lit.map(el=>el.textContent).join('');
   let expected,bottom;
   if(!i){
     const ref=m>=35?(h+1)%24:h;
     expected='ITIS'+(k===3||k===9?'A':'')+(t>=695&&t<1415?'PM':'AM')+phrases[k].replace(/^A/,'')+names[ref%12]+(m<5?'OCLOCK':'');
     check(!!document.querySelector('.apostrophe.on')===(m<5),'apostrophe');
     bottom=('0'+h).slice(-2)+':'+('0'+m).slice(-2);
   }else{
     expected='現在時間是'+schedule[h]+endings[k];
     if(i===2)expected=simplify(expected);
     bottom='子丑丑寅寅卯卯辰辰巳巳午午未未申申酉酉戌戌亥亥子'[h]+(i===1?'時':'时');
   }
   check(actual===expected,actual+' vs '+expected);
   check(document.querySelector('footer').textContent===bottom,'footer');
   check([...document.querySelectorAll('i')].map(el=>+el.matches('.on')).join('')===masks[t%5],'dots');
 }
}
t=0;
picker.value='auto';
picker.dispatchEvent(new Event('change'));
const currentArt=()=>document.body.dataset.scene||document.body.dataset.background;
check(theme==='auto'&&currentArt()==='dawn','festival start');
const festive=['dawn','goat-1','daylight','goat-2','sunset','goat-3','moonlake','goat-4'];
for(t=1;t<=60;t++){
 window.dispatchEvent(new Event('focus'));
 check(currentArt()===festive[t%8],'festival minute');
}
t=1439;
festivalDay=20;
window.dispatchEvent(new Event('pageshow'));
check(picker.value==='auto'&&document.body.dataset.scene==='goat-4','day 15');
festivalDay=21;
t=0;
window.dispatchEvent(new Event('focus'));
check(picker.value==='auto'&&document.body.dataset.background==='dawn','day 16');
const byMinute=['dawn','daylight','goat-1','sunset','moonlake','goat-2',
 'dawn','daylight','goat-3','sunset','moonlake','goat-4'];
for(t=0;t<1440;t++){
 const expected=byMinute[t%byMinute.length];
 [...pending.values()][0].fn();
 check(currentArt()===expected,'automatic minute');
 check(getComputedStyle(document.body).backgroundImage.includes(expected+'.webp'),'automatic image');
}
t=0;
festivalDay=6;
choose('plain');
window.dispatchEvent(new Event('focus'));
check(document.querySelector('footer').textContent==='子时','focus');
t=990;
document.dispatchEvent(new Event('visibilitychange'));
check(document.querySelector('footer').textContent==='申时','visibility');
startClock();
check(language()==='zh-Hans','restore');
check(picker.value==='plain','background restore');
blocked=true;
startClock();
check(language()==='en','denied');
choose('plain');
choose('moonlake');
buttons[1].click();
check(language()==='zh-Hant','denied switch');
document.querySelector('pre').textContent='PASS 4320 readings and UI checks';
