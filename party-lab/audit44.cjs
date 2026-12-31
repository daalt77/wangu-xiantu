const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(path==='./index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(process.env.SOURCE||path,'utf8').replaceAll('h-=d;lost56(d)',"window.injury?.(d,name||'普攻');h-=d;lost56(d)")
.replace("h-=pulse.cost","h-=pulse.cost;window.auditMin20?.(h)").replace("pay:n=>h-=n","pay:n=>{h-=n;window.auditMin20?.(h)}")
.replace('else h=Math.max(0,h-hit)',"else {window.injury?.(hit,'反震');h=Math.max(0,h-hit)}")
.replace('h=Math.max(0,h-d)',"window.injury?.(d,'異常侵蝕');h=Math.max(0,h-d)")
.replace('if(b.guard===3)h-=n',"if(b.guard===3){window.injury?.(n,'分攤');h-=n}")
.replace('const it=castSteps86(i)',"window.actionAudit?.(i,extra49);const it=castSteps86(i)")
.replace('if(clock89.echoDiv44)clock89.repeatDiv44=false','if(clock89.echoDiv44){window.echoAudit?.();clock89.repeatDiv44=false}')
.replace('logHit(who,skill,a.n,old-a.v)',`if(k===0&&window.tot&&old>a.v){
 const key=skill==='中毒'||skill==='神通溢療'||skill==='劍外飛仙'||skill==='長青焚生'?skill:meta?.divine44?'神通':meta?.petFX?'靈獸':meta?.basic201?'普攻':meta?.direct187?'招式':meta?.spirit31?'器靈':meta?.resolved44?'異常':skill
 window.tot[key]=(window.tot[key]||0)+old-a.v
} logHit(who,skill,a.n,old-a.v)`).replace('R=Math.random,','R=()=>window.rollFull44?window.rollFull44():Math.random(),').replace(' function project23(){',' window.test42=()=>{rev=1;return project23()};function project23(){')});if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
// Keep cosmetic timers and the real-time ticker out of the isolated test clock.
await p.addInitScript(()=>{let seed=90210
 const roll=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 window.rollFull44=roll;Math.random=roll;Date.now=()=>1800000000000;window.setInterval=()=>0;window.requestAnimationFrame=()=>0})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
const picked=process.env.SOLO||process.env.PICK?JSON.parse(fs.readFileSync(process.argv[2])):null
const rows=await p.evaluate(({picked,safe,gear,hidden45})=>{
 let seed=44187;window.rollFull44=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 Object.assign(data,{created:true,name:'試煉',base248:1,room248:'',dirty248:false,master:114,support:[0,112],inherit30:[],knownBooks:[114,0,112],practice:[],bookRanks:[],promoted2:{},body:[],items:[],worn:{},slots:[-1,-1,-1],moves:[1,2,139,141],sequence:[0,1,2,3],pet:2,pet2:3,pets:{2:true,3:true},evo29:{2:2,3:2},xp:Math.ceil(threshold73(8,8)),realmIndex:8,points188:[],race:0,curve179:true,slotForge30:[],basicOnlyG:false})
 current=0;reset89();battle=0;data.zone=trail[83];team=[]
 const pool={}
 for(let j=0;j<5000&&Object.keys(pool).length<76;j++){
  const a=weapon(false,data.zone,1,1)
  if(a.q!=='傳說'||pool[a.name]||!gearFits(a,a.slot))continue
  a.spirit31=true;a.soul=30000
  pool[a.name]=a
 }
 const plans=[
 [4,'撼地神鎚 鎮獄重鎚','山岳甲 碎岩靴 崑山玉 龍骨戒 玄山印 紫微星珠',[142,129,295,125],[295,142,11,2],[23,5],[2,23]],
 [7,'破軍龍槍 斷岳狂刀','血焰衣 掣電靴 澄心玉 赤鱗戒 春泉葫蘆 紫微星珠',[283,125,247,145],[247,283,2,11],[0,7],[2,17]],
 [12,'萬木靈杖 鳴凰仙琴','血焰衣 掣電靴 碧篁玉 青藤戒 春泉葫蘆 歸潮珠',[140,132,134,146],[132,146,144,140],[19,20],[2,19]],
 [17,'焚天炎杖 赤霄魔刀','血焰衣 燼行履 丹霞佩 星塵戒 紅蓮燈 朱雀扇',[139,286,293,298],[139,298,286,247],[4,22],[4,2]],
 [20,'霜汐法杖 焚天炎杖','寒潮鎧 渡水靴 寒月佩 冰魄戒 寒山鐘 紅蓮燈',[139,144,286,289],[144,139,281,298],[21,4],[21,22]],
 [25,'九曜琴 鳴凰仙琴','燃羽甲 聽竹靴 寒月佩 冰魄戒 歸潮珠 寒山鐘',[144,140,146,289],[144,303,140,281],[2,21],[20,21]],
 [30,'流霞羽扇 裂雲長弓','孤雲袍 踏風履 流風佩 飛羽戒 天風鈴 紫微星珠',[287,146,127,305],[287,299,146,296],[1,7],[1,8]],
 [33,'逐電銀槍 血河長刀','鳴雷甲 掣電靴 雷鳴佩 焚心戒 引雷幡 照夜鏡',[283,11,2,295],[247,2,11,306],[18,15],[18,3]],
 [38,'逐電銀槍 雷獄神劍','鳴雷甲 掣電靴 雷鳴佩 霹靂戒 引雷幡 紫微星珠',[11,2,306,295],[306,11,2,303],[3,15],[3,7]],
 [43,'雷獄神劍 流光仙劍','孤雲袍 掣電靴 天衡儀 赤鱗戒 天風鈴 紫微星珠',[1,141,123,138],[141,1,11,123],[8,7],[8,3]],
 [48,'太虛道劍 破軍龍槍','孤雲袍 星河履 星魂佩 星芒戒 天風鈴 紫微星珠',[143,145,291,283],[291,143,283,131],[12,7],[12,11]]
 ]
 const rows=[]
 for(const [id,weapons,armor,m1,m2,p1,p2] of plans)for(let variant=0;variant<48;variant++){
  if(picked&&picked[id]!==variant)continue
  const alternatives={
   4:[[1,142,129,141],[283,142,129,295]],7:[[247,1,283,141],[283,295,247,11]],12:[[1,140,132,141],[283,140,146,132]],17:[[1,139,286,141],[283,139,298,247]],20:[[1,139,144,141],[283,139,144,247]],25:[[1,144,140,141],[283,144,146,140]],30:[[287,1,141,146],[287,247,299,283]],33:[[283,247,11,295],[1,247,141,11]],38:[[1,11,141,306],[283,11,306,295]],43:[[1,141,283,247],[1,141,123,247]],48:[[1,143,291,141],[283,143,247,291]]
  }
  const main={
   4:[129,142],7:[247,283],12:[140,132],17:[139,298],20:[139,144],25:[144,140],30:[287,299],33:[295,247],38:[306,295],43:[123,247],48:[143,291]
  }[id]
  const moves=variant>=32?(variant&2?[283,main[0],1,main[1]===283?141:main[1]]:[1,main[0],141,main[1]]):variant&16?alternatives[id][variant&2?1:0]:variant&2?m2:m1,pets=variant&4?p2:p1,parts=armor.split(' ')
  if(variant&8){parts[0]='竹隱袍';parts[1]='掣電靴';parts[3]='星芒戒';parts[5]='紫微星珠';if(parts[4]===parts[5])parts[4]='天風鈴'}
  if(variant>=32){parts[1]='掣電靴';parts[3]=variant&8?'赤鱗戒':'星芒戒';parts[4]='天風鈴';parts[5]='紫微星珠'}
  if(safe==='yes'||['mix','final'].includes(safe)&&[20,25,30,33,38,43].includes(id)){
   parts[5]='春泉葫蘆'
   if(parts[4]===parts[5])parts[4]='玄山印'
   if([17,25,30,38,43].includes(id))parts[0]='燃羽甲'
  }
  if(safe==='adapt'||safe==='final'&&[4,7,12,17].includes(id)){
   if([7,12,17,20,25,30,33,38,43].includes(id))parts[5]='春泉葫蘆'
   if([7,25,30,38,43].includes(id))parts[0]='燃羽甲'
   if(id===4)parts[0]='山岳甲'
   if(id===48)parts[1]='星河履'
   if(parts[4]===parts[5])parts[4]='玄山印'
  }
  const items=[weapons.split(' ')[variant&1],...parts].map((name,i)=>{
   const item=pool[name]
   if(!item||!gearFits(item,i))throw Error(name+' '+i+' '+Object.keys(pool).join(' '))
   if(gear==='epic'){
    for(let tries=0;tries<2000;tries++){
     const a=weapon(false,data.zone,0,1)
     if(a.q==='史詩'&&gearFits(a,i)&&(i||a.weaponSchool===item.weaponSchool))return a
    }
    throw Error('epic '+name)
   }
   if(gear==='normal')return {...item,soul:0,spirit31:false}
   return {...item}
  })
  const knownBooks=hidden45?(id%2?[120,24,39,60]:[60,24,39,120]):[...new Set(moves.map(i=>i===1?114:i===2||i===11?0:i===247?129:i>=280?i-146:i-27))]
  if(hidden45){data.windLearned=true;moves.splice(0,4,51,66,87,219);data.inherit30=knownBooks.slice(3)}
  if(knownBooks.length!==3&&knownBooks.length!==4)throw Error('books '+id)
  Object.assign(data,{form49:id,items,worn:items.map(a=>a.id),moves,pet:pets[0],pet2:pets[1],pets:Object.fromEntries(pets.map(i=>[i,true])),evo29:Object.fromEntries(pets.map(i=>[i,2])),knownBooks,master:knownBooks[0],support:knownBooks.slice(1,3),practice:[],bookRanks:[],promoted2:{}})
  for(const i of knownBooks){data.promoted2[i]=3;data.bookRanks[i]=9;data.practice[i]=studyCap(i)}
  if(!items.every(a=>gearTier77(a)===8&&fits49(a))||!pets.every(can57)||!moves.every(allowed188))throw Error('invalid '+id+' '+moves.filter(i=>!allowed188(i))+' '+pets.filter(i=>!can57(i)))
  reset89()
  const info=[cards49[id].name,items.map(a=>a.name),knownBooks.map(i=>library[i].name),moves.map(i=>skills[i][0]),pets.map(i=>routes29[i][2])]
  rows.push({id,variant,info,calculated:window.test42(),record:{roomId:'',schema:248,revision:1,state:JSON.stringify(data)}})
 }
 return rows
},{picked,hidden45:process.env.HIDDEN45==="1",safe:process.env.SAFE,gear:process.env.GEAR})
const {character}=await import('./character.mjs')
for(const r of rows){
 const k=character('test',{owner:'test',...r})
 if(k.rotation.length!==4||(!process.env.GEAR&&k.ids31?.length!==7)||k.companions.length!==2||Object.values(k.books).some(b=>b.stage!==7||b.level!==10))throw Error('invalid '+r.id+JSON.stringify([k.books,k.rotation,k.ids31]))
 r.kit=k
 delete r.calculated
}
// PICK=1 SAFE=final PAIR_CHECK=1 node party-lab/audit44.cjs party-lab/chosen44.json
if(process.env.PAIR_CHECK){
const {act,reset}=await import('./hero.mjs')
const row=rows.find(x=>x.id===30)
const results=await p.evaluate(state=>{
 current=1;wait=async()=>{};auto=false;damage120=draw=logG=cast102=actionBarsG=shine=banner128=()=>{}
 Object.assign(data,JSON.parse(state));data.zone=trail[111]
 start(false,2);auto=false
 for(const key of ['physPen','magicPen']){
  for(const slot of [0,4,5,6])if(!poolFor184({slot,mods:[],gearTier77:0},1).includes(key))throw Error('pool '+slot)
  if(range184(key,6)[0]!==3||range184(key,1)[1]!==10)throw Error('range')
 }
 const w=worn(0),old=w.mods
 w.mods=[['physPen',7],['magicPen',8]]
 if(mod('physPen')!==7||mod('magicPen')!==8||skillScope40(287,()=>mod('physPen')+mod('magicPen'))!==0)throw Error('weapon scope')
 w.mods=old
 const res=[]
 for(const ratio of [.75,.3])for(const critical of [false,true])for(const level of [0,5])for(const i of [0,...data.moves])skillScope40(i,()=>{
 en[0].v=en[0].max*ratio;clock89.gust44=level;clock89.gustEnd44=99999
 clock89.gifts44=level?{agi:{v:.25,end:99999}}:{}
 const v=base122(i,powerForArt(i))
 res.push([level,i,critical,ratio,directPower(0,v,i,critical,1)])
 })
 return res
},row.record.state)
for(const [level,i,crit,ratio,want] of results){
 const c={...row.kit,rotation:[i]},x={build:c}
 reset(x);x.swings=3;x.time29=0;x.spirit31={started:true,crit};x.gust44=level;x.gustEnd44=99999
 x.gifts44=level?{agi:{v:.25,end:99999}}:{}
 const f={hp:1000000*ratio,max:1000000,cell:4,chief:true}
 let n
 act(x,[x],[f],()=>.95,(e,d)=>{n??=d;return d})
 if(n!==want)throw Error(JSON.stringify({level,i,crit,ratio,want,n}))
}
console.log('OK 神行普攻、四招、暴擊、半血、身法與雙穿透詞綴',results.length)
return
}
if(!process.env.SOLO){console.log(JSON.stringify(rows.map(({record,...r})=>r)));return}

const cases=rows.filter(x=>picked[x.id]===x.variant&&(!process.env.ONLY||process.env.ONLY.split(',').map(Number).includes(x.id)))
for(const z of (process.env.ZONES||'93,103,112').split(',').map(Number)){
 for(const row of cases){
 console.error('solo',z,row.id)
 const result=await p.evaluate(async({state,z,count,id})=>{
  current=1;wait=async()=>{};auto=false
  damage120=()=>{};draw=()=>{};logG=()=>{};cast102=()=>{};actionBarsG=()=>{};shine=()=>{};banner128=()=>{}
  window.tot={};const log=[];let ms=0,net=0,wins=0,total=0
  for(let i=1;i<=count;i++){
   let seed=91771*(400+i)
   window.rollFull44=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
   Math.random=window.rollFull44;Date.now=()=>1800000000000+(clock89?.ms||0);Object.assign(data,JSON.parse(state));data.zone=trail[z-1]
   start(false,2);auto=false
   const boss=en[0],max=hpMax(),r={max,min:h,taken:0,cause:'',acts:{},extra:0,echo:0}
   window.auditMin20=v=>{r.min=Math.min(r.min,v)}
   window.injury=(d,key)=>{if(h>0&&d>0){r.taken+=Math.min(h,d);r.min=Math.min(r.min,Math.max(0,h-d));if(h<=d)r.cause=key}}
   window.actionAudit=(i,ex)=>{r.acts[i]=(r.acts[i]||0)+1;if(ex)r.extra++}
   window.echoAudit=()=>r.echo++
   if(!team[1]?.hp||!team[2]?.hp||!lord128()||rotation84().length!==4||id49()!==id)throw Error('invalid loadout '+id)
   while(h>0&&t>=0&&clock89.ms<240000){
    const due=Object.values(clock89.due).filter(x=>x>clock89.ms)
    await advanceTime89(Math.min(240000,clock89.ms+1000,...due))
    r.min=Math.min(r.min,h)
   }
   r.min=Math.min(r.min,h);r.left=h;r.ms=clock89.ms;r.win=h>0&&t<0
   if(h>0)r.cause=r.win?'':'超時'
   log.push(r)
   total+=clock89.ms;net+=boss.max-boss.v
   if(h>0&&t<0){wins++;ms+=clock89.ms}
  }
  return [z,id,wins,+((ms/wins||0)/750).toFixed(2),Math.round(net*7500/total),window.tot,net,log,total]
 },{state:row.record.state,id:row.id,z,count:Number(process.env.SOLO)})
 console.log(JSON.stringify(result))
 }
}
}finally{await b.close()}})()
