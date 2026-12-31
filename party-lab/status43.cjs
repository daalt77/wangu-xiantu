const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(path==='./index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(path,'utf8').replace(' function project23(){',' window.test42=()=>{rev=1;return project23()};function project23(){')});if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
const {replyKey43}=await import("./bosses.mjs");const {arts}=await import("./hero.mjs"),{effects}=await import("./catalog.mjs");await p.evaluate(async rows=>{
data.created=true;current=0;document.querySelector('#gate')?.remove();M.hidden=false;M.classList.remove('reading','born');document.body.className='';M.style.setProperty('display','flex','important');M.style.setProperty('visibility','visible','important')

 const ensure=(ok,label)=>{if(!ok)throw Error(label)}
let checked46=0
for(const [i,,key,id,el,move] of rows){
 if(bookExtras[i]){ensure(bookExtras[i][0]===id&&skills[i][0]===move,"extra "+i);continue}
 const book=library[id]
 if(book&&book.grade<2)checked46++,ensure(book.move===move&&book.skill===i&&moveElement(i)===el&&skills[i][2].includes(sigText46(book)),'manual '+id+' '+move+' '+i+' '+moveElement(i)+' vs '+el)
}
ensure(checked46===115,"count "+checked46)
for(const [i,,key] of rows)ensure(reply128(i,true)===key,"reply "+i+" "+reply128(i,true)+" vs "+key)
for(const [i,type] of rows)ensure((effect55(i)||'')===type,'effect '+i+' '+effect55(i)+' vs '+type)
reset89();battle=2;clock89.ms=3000
const a50={v:10000,max:10000,cell:1,n:'王',strongDiv44:4000,break29:5000}
en=[a50]
const b50=clock89.lord128={bad:{封:6000,緩:6000,咒:6000,火:6000,血:6000,毒:6000},traits:[25],inv:5000,burn:1,poison:1,cuts197:1,fireBase197:100,fireN:3,toxinN:3,r:1,share:5000,protect:5000}
shield45=10;clock89.toxic46=20
const names50=()=>states196(a50,0).map(x=>x[0])
ensure(names50().includes('無敵')&&names50().includes('強力破甲')&&!names50().includes('破甲'),'solo shred')
ensure(shred44(a50,b50,3000)===.7&&shred44(a50,b50,4000)===.4,'physical shred')
ensure(hitLord128(b50,a50,100,'普攻','王',{})===0,'direct immune')
const self50=states196(null).map(x=>x[0])
for(const name of ['霸體','分傷','封招','緩速','詛咒','中毒','流血','燃燒','護盾','毒盾'])ensure(self50.includes(name),name)
const all50={board46:[{end:10000}],blind29:10000,flame29:10000,frost29:10000,coldEnd29:10000,cold29:2,voltEnd44:10000,volt44:2,mark29:1,daze:2,age:1,locked:1,weak:1,confuse188:10000,break29:10000}
const effects50={traits:[25],taunt:10000,counter:10000,silence:10000,wound:10000,stop:10000}
const mock50={...all50,...effects50,ice55:1,stun56:1,paralysis55:1,bind55:1,frail55:2,fire:1,bleed:1,poison55:1}
const covered=new Set([...self50,...names50(),...states196(mock50,1).map(x=>x[0])])
clock89.ms=8000;for(const [name] of states196(mock50,1))covered.add(name)
clock89.ms=3000
ensure(covered.size===36&&Object.keys(legend196).every(k=>covered.has(k)),'solo '+Object.keys(legend196).filter(k=>!covered.has(k)))
a50.v=5000;b50.stop=4000;restoreLord128(b50,100);ensure(a50.v===5000,'stop')
b50.stop=0;b50.wound=4000;restoreLord128(b50,100);ensure(a50.v===5050,'wound')
b50.wound=0;restoreLord128(b50,100);ensure(a50.v===5150,'heal')
ensure(speed44({age:3,cold29:2,coldEnd29:4000},3000)===.85*.9,'age x chill')
ensure(control55({frail55:2}).scale===.75,'frail')
ensure(miss44({blind29:5000},3000)===.15,'blind')
const node50=$('self93')
renderTeam()
flags196(node50,states196(null),true)
const bar50=node50.querySelector('.hero196'),art50=node50.querySelector('.paintingB')
const rail=bar50.getBoundingClientRect(),art=art50.getBoundingClientRect();ensure(rail.height>0&&rail.right<=art.left&&rail.bottom<=art.bottom&&rail.top>=art.top,'solo side rail')
ensure(bar50.title.includes('毒盾')&&bar50.title.includes('封招'),'hero icons')
h=10000;badTick128(b50);ensure(h<10000,'hero dots')
clock89.ms=6000
ensure(!names50().includes('無敵')&&states196(null).length===2,'expired')
shield45=0;reset89();battle=0
const old=proc188
try{
 for(const [i,type] of rows){
 const key=({中毒:'poison55',燃燒:'fire',感電:'volt44',禁錮:'bind55',冰凍:'ice55',衰弱:'frail55'})[type]
 if(!key)continue
 let n=0;proc188=()=>++n===1
 const a={v:50000,max:50000};apply55(i,a,100)
 ensure(n===1&&a[key]&&states196(a,1).some(x=>x[0]===type),'solo '+i+' '+type+' '+n)
 if(i===132)ensure(a[key]===3,'triple')
 }
}finally{proc188=old}
},[...arts.keys()].map(i=>[i,effects[i][1],replyKey43(arts.get(i)),arts.get(i).book,effects[i][0],arts.get(i).name]))
console.log('OK solo and cloud effect catalog',arts.size)
}finally{await b.close()}})()
