const assert = require('assert').strict;
const fs = require('fs');
const grids = [
 ['現在時間是凌晨','早上上午中午下','午晚上十一二兩','三四五六七八九','點半五分十五分','二十五分三十五','四十五五十五分'],
 ['现在时间是凌晨','早上上午中午下','午晚上十一二两','三四五六七八九','点半五分十五分','二十五分三十五','四十五五十五分']
];
// One-based cell numbers in reading order. Design fixtures only.
const periods = [[6,7],[8,9],[10,11],[12,13],[14,15],[16,17]];
const hours = [[18,20],[19],[21],[22],[23],[24],[25],[26],[27],[28],[18],[18,19]];
const minutes = [[],[31,32],[33,35],[33,34,35],[36,37,39],[36,37,38,39],[30],[40,41,42,49],[43,44,49],[43,44,45,49],[46,47,49],[46,47,48,49]];
// Independent daily schedule and literal expected readings.
const schedule = '凌晨十二 凌晨一 凌晨兩 凌晨三 凌晨四 早上五 早上六 早上七 早上八 上午九 上午十 上午十一 中午十二 下午一 下午兩 下午三 下午四 下午五 晚上六 晚上七 晚上八 晚上九 晚上十 晚上十一'.split(' ');
const endings = '點 點五分 點十分 點十五分 點二十分 點二十五分 點半 點三十五分 點四十分 點四十五分 點五十分 點五十五分'.split(' ');
const simplify = s => s.replace(/現/g,'现').replace(/時/g,'时').replace(/間/g,'间').replace(/點/g,'点').replace(/兩/g,'两');
assert.deepEqual(grids[0].map(simplify),grids[1]);
const proofs = {};
const used = new Set();
for (const [i,grid] of grids.entries()) {
 assert.equal(grid.length,7);
 grid.forEach(row=>assert.equal(row.length,7));
 const face = [...grid.join('')];
 const seen = new Set();
 for(let h=0;h<24;h++) for(let m=0;m<60;m+=5){
   const p = [5,9,12,13,18,24].findIndex(end=>h<end);
   const ids = [1,2,3,4,5,...periods[p],...hours[h%12],29,...minutes[m/5]];
   ids.forEach((n,k)=>{assert(Number.isInteger(n)&&n>0&&n<=49&&(!k||n>ids[k-1]));used.add(n)});
   const actual = face.filter((_,j)=>ids.includes(j+1)).join('');
   const expected = '現在時間是'+schedule[h]+endings[m/5];
   assert.equal(actual,i?simplify(expected):expected);
   seen.add(actual);
   const time = [h,m].map(n=>String(n).padStart(2,'0')).join(':');
   proofs[time] = proofs[time] || []; proofs[time][i] = ids;
 }
 assert.equal(seen.size,288);
 console.log('PASS',i?'Simplified':'Traditional',seen.size,'unique readings');
}
assert.equal(used.size,49);
console.log('PASS matching positions, strict reading order, 49/49 cells used');
if(process.argv.includes('--proofs')) {

const path = require('path');
const source = fs.readFileSync(path.join(__dirname,'../original/qlocktwo_chtgpt_June26-2025.html'),'utf8');
const english = JSON.parse(source.match(/const grid = (\[[^;]+\])/)[1]).join('');
const positions = JSON.parse(source.match(/const wordPositions = (\{[^;]+\})/)[1].replace(/^\s*(\w+):/gm,'"$1":'));
assert.equal(english.length,110);
// Static review fixtures, no runtime clock.
const samples = [
 ['16:33','申','HALF PAST FOUR PM'],
 ['00:00','子',"TWELVE O'CLOCK AM"],
 ['06:16','卯','A QUARTER PAST SIX AM'],
 ['09:27','巳','TWENTY FIVE_MIN PAST NINE AM'],
 ['12:00','午',"TWELVE O'CLOCK PM"],
 ['14:39','未','TWENTY FIVE_MIN TO THREE PM'],
 ['23:55','子','FIVE_MIN TO TWELVE AM']
];
function card(lang,letters,lit,bottom,count){
 const dots = [1,2,3,4].map(n=>'<i class="'+(n<=count?'lit':'off')+'"></i>').join('');
 const cells = [...letters].map((c,j)=>{
   const tag=lit.includes(j+1)?'b':'span';
   return '<'+tag+'>'+c+(lang==='en'&&j===104&&lit.includes(105)?"’":"")+'</'+tag+'>';
 }).join('');
 return '<section lang="'+lang+'"><article>'+dots+cells+'</article><footer>'+bottom+'</footer></section>';
}
const rows=samples.map(([stamp,branch,words])=>{
 const count=Number(stamp.slice(-1))%5;
 const lit=('IT IS '+words).split(' ').flatMap(w=>positions[w].map(([r,c])=>11*r+c+1));
 const masks=proofs[stamp.slice(0,4)+(Number(stamp.slice(-1))-count)];
 return '<h2>'+stamp+' · EN / 繁 / 简</h2><main>'+card('en',english,lit,stamp,count)+card('zh-Hant',grids[0].join(''),masks[0],branch+'時',count)+card('zh-Hans',grids[1].join(''),masks[1],branch+'时',count)+'</main>';
});
const html=`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Stage 3A · Static previews</title>
<style>
body{background:#151618;color:#fff6e1;font:16px system-ui;margin:4vw auto;width:min(92vw,1100px)}
h2{font-size:16px;color:#d6bb88;margin:36px 0 12px}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:16px}
section{container-type:inline-size;background:#242528;border-radius:12px}
article{position:relative;aspect-ratio:1;box-sizing:border-box;padding:9%;display:grid;grid-template-columns:repeat(7,1fr);place-items:center;color:#686968;font-size:7cqw}
[lang=en] article{grid-template-columns:repeat(11,1fr);font:4.6cqw monospace}
b{color:#fff6e1}i{position:absolute;width:2.6%;aspect-ratio:1;border-radius:50%;background:#777876;top:5%;left:5%}
i:nth-child(2),i:nth-child(3){left:auto;right:5%}i:nth-child(3),i:nth-child(4){top:auto;bottom:5%}
.lit{background:#fff6e1;box-shadow:0 0 9px #ffe6ac99}
footer{text-align:center;color:#dfbd80;font-size:7cqw;padding-bottom:6%}
[lang=en] footer{color:#fff6e1;font-family:monospace}
</style><h1>Stage 3A · Static previews</h1>`+rows.join('');
const cards=html.split('<section lang="').slice(1);
assert.equal(cards.length,21);
cards.forEach((s,j)=>{
 const k=Math.floor(j/3);
 assert.equal(s.match(/<i class=/g).length,4);
 assert.equal((s.match(/class="lit"/g)||[]).length,[3,0,1,2,0,4,0][k]);
 assert.equal(s.match(/<footer>(.*?)<\/footer>/)[1],[samples[k][0],'申子卯巳午未子'[k]+'時','申子卯巳午未子'[k]+'时'][j%3]);
});
fs.writeFileSync(path.join(__dirname,'../proofs.html'),html);
console.log('PASS 21 static cards, bottom lines and dot counts');
}
