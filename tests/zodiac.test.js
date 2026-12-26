const fs = require('fs');
const assert = require('assert').strict;
const scene = require('vm').runInNewContext(fs.readFileSync(__dirname+'/../js/zodiac.js','utf8')+';zodiacScene');
// Independently transcribed HKO dates, January days followed by February days.
const starts = [210,129,217,206,126,213,203,123,211,131,219,208,128,215,204,124,212,201,122,210,130,217,206,126];
const cycle = 'rat ox tiger rabbit dragon snake horse goat monkey rooster dog pig'.split(' ');
let count=0;
for(const [i,start] of starts.entries()){
 const y=2024+i;
 const animal=cycle[(y-2020)%12];
 for(let d=-1;d<=15;d++) for(let t=0;t<1440;t++) for(const sec of [0,59]){
   const date=new Date(y,start<200?0:1,start%100+d,Math.floor(t/60),t%60,sec);
   const expected=d<0||d>14?null:animal+'-'+(t%4+1);
   assert.equal(scene(date),expected,String(date));
   count++;
 }
}
for(const y of [2023,2048])assert.equal(scene(new Date(y,1,12)),null);
for(const animal of cycle){
 let bytes=0;
 for(let n=1;n<=4;n++){
   const size=fs.statSync(__dirname+'/../assets/zodiac/'+animal+'-'+n+'.webp').size;
   assert(size>0&&size<200000);
   bytes+=size;
 }
 assert(bytes<800000);
}
console.log('PASS',count,'minute-boundary checks, unsupported years and asset budgets');

const clockSource=fs.readFileSync(__dirname+'/../js/clock.js','utf8');
const selectLandscape=require('vm').runInNewContext(clockSource.replace(/startClock\(\);\s*$/,'')+';landscape');
const names=['dawn','daylight','sunset','moonlake'];
let normal=0;
for(let t=0;t<1440;t++)for(const sec of [0,59]){
 const date=new Date(2026,11,26,Math.floor(t/60),t%60,sec);
 assert.equal(selectLandscape(date),names[t%4]);
 normal++;
}
for(const name of names)assert(fs.statSync(__dirname+'/../assets/'+name+'.webp').size>0);
console.log('PASS',normal,'normal minute-boundary checks and four landscape files');
