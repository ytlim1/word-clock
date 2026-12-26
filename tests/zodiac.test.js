const fs = require('fs');
const assert = require('assert').strict;
const select = require('vm').runInNewContext(fs.readFileSync(__dirname+'/../js/zodiac.js','utf8')+';automaticBackground');
// Independently transcribed HKO dates, January days followed by February days.
const starts = [210,129,217,206,126,213,203,123,211,131,219,208,128,215,204,124,212,201,122,210,130,217,206,126];
const cycle = 'rat ox tiger rabbit dragon snake horse goat monkey rooster dog pig'.split(' ');
const regular = ['dawn','daylight',1,'sunset','moonlake',2,'dawn','daylight',3,'sunset','moonlake',4];
const festival = ['dawn',1,'daylight',2,'sunset',3,'moonlake',4];
let count=0;
for(const [i,start] of starts.entries()){
 const y=2024+i;

 for(let d=-1;d<=15;d++) for(let t=0;t<1440;t++) for(const sec of [0,59]){
   const date=new Date(y,start<200?0:1,start%100+d,Math.floor(t/60),t%60,sec);
   const animal=cycle[(y-2020-(d<0?1:0))%12];
   const pattern=d<0||d>14?regular:festival;
   const slot=pattern[t%pattern.length];
   const expected=typeof slot==='number'?animal+'-'+slot:slot;
   const result=select(date);
   assert.equal(result.scene||result.surface,expected,String(date));
   count++;
 }
}
for(const y of [2023,2048])assert.equal(select(new Date(y,1,12,0,2)).surface,'sunset');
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

const names=['dawn','daylight','sunset','moonlake'];
let normal=0;
for(let t=0;t<1440;t++)for(const sec of [0,59]){
 const date=new Date(2026,11,26,Math.floor(t/60),t%60,sec);
 const result=select(date);
 const slot=regular[t%12];
 assert.equal(result.scene||result.surface,typeof slot==='number'?'horse-'+slot:slot);
 normal++;
}
for(const name of names)assert(fs.statSync(__dirname+'/../assets/'+name+'.webp').size>0);
console.log('PASS',normal,'normal minute-boundary checks and four landscape files');
