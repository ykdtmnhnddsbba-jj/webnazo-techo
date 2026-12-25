/* data.js の点検: node scripts/check.js */
const {ITEMS,ITEMS_RAW,COURSE,HUBS,LISTS}=require('../data.js');
const bad=[],ids=new Set(),urls=new Set();
const G=['ken','esc','short','flash','uchu','big','corp'];
ITEMS_RAW.forEach(r=>{if(r.length!==14)bad.push('列の数がちがう: '+r[0])});
ITEMS.forEach(x=>{
  const e=m=>bad.push(x.id+': '+m);
  if(ids.has(x.id))e('id が重複');ids.add(x.id);
  if(urls.has(x.url))e('URL が重複');urls.add(x.url);
  if(!/^https:\/\//.test(x.url))e('https でない');
  if(/line\.me|lin\.ee/.test(x.url))e('LINE のリンク');
  if(!G.includes(x.g))e('種類');
  if(!(x.lv>=0&&x.lv<=5)||(!x.lv)!==(!x.lvs))e('難易度と出どころ');
  if((!x.t0&&!x.t1)!==(!x.ts)||(x.t1&&x.t0>x.t1))e('時間と出どころ');
  if(!['','pc','sp','both'].includes(x.dev))e('端末');
  if(/[^hks2y]/.test(x.fl))e('印');
  if(!x.title||!x.by||!x.d)e('空欄');
});
COURSE.forEach(s=>s.ids.forEach(([id])=>{if(!ids.has(id))bad.push('コースに無い id: '+id)}));
[...HUBS,...LISTS].forEach(h=>{if(!/^https:\/\//.test(h[1]))bad.push('リンク集: '+h[0])});
if(bad.length){console.error(bad.join('\n'));process.exit(1)}
console.log('OK '+ITEMS.length+'件');
