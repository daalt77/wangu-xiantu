const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(path==='./index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(process.env.SOURCE||path,'utf8').replace('R=Math.random,','R=()=>window.rollFull44?window.rollFull44():Math.random(),').replace(' function project23(){',' window.test42=()=>{rev=1;return project23()};function project23(){')});if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
const rows=await p.evaluate(()=>{
 let seed=44187;window.rollFull44=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 Object.assign(data,{created:true,name:'試煉',base248:1,room248:'',dirty248:false,master:114,support:[0,112],inherit30:[],knownBooks:[114,0,112],practice:[],bookRanks:[],promoted2:{},body:[],items:[],worn:{},slots:[-1,-1,-1],moves:[1,2,139,141],sequence:[0,1,2,3],pet:2,pet2:3,pets:{2:true,3:true},evo29:{2:2,3:2},xp:Math.ceil(threshold73(8,8)),realmIndex:8,points188:[],race:0,curve179:true,slotForge30:[],basicOnlyG:false})
 current=0;reset89();battle=0;data.zone=trail[83];team=[]
 for(const i of data.knownBooks){data.bookRanks[i]=9;data.practice[i]=studyCap(i)}
 for(let j=0;j<1000&&data.items.length<7;j++){
  const a=weapon(false,data.zone,1,1)
  if(a.q!=='傳說'||data.worn[a.slot]||(!a.slot&&a.weaponSchool!=='劍法')||!gearFits(a,a.slot)||data.items.some(x=>x.name===a.name))continue
  a.spirit31=true;a.soul=30000
  data.worn[a.slot]=a.id;data.items.push(a)
 }
 if(data.items.length!==7||data.items.some(a=>gearTier77(a)!==8)||rank()!==8||floor73(rank(),data.xp)!==8)throw Error(JSON.stringify(data.items.map(a=>[a.slot,a.name,gearTier77(a)])))
 const info={items:data.items.sort((a,b)=>a.slot-b.slot).map(x=>[x.name,x.v]),books:data.knownBooks.map(i=>[library[i].name,grade2(i),bookStage(i)]),pets:[2,3].map(i=>[routes29[i][2],study57(i)])}
 return {info,rows:[4,7,12,17,20,25,30,33,38,43,48].map(id=>{
  data.form49=id;reset89()
  const calculated=window.test42()
  return {id,calculated,record:{roomId:'',schema:248,revision:1,state:JSON.stringify(data)}}
 })}
})
const {chiefState}=await import('./bosses.mjs'),{encounter,realm}=await import('./encounter.mjs')
const bosses=await p.evaluate(()=>trail.map(z=>codex128(z)))
if(bosses.length!==112)throw Error('catalog')
for(const [i,x] of bosses.entries()){
 const zone=i+1,fight=encounter(zone,6,realm(zone),true,2,5),b=chiefState({fight,zone})
 if(!x.acts.length||!x.traits.length||JSON.stringify([x.acts,x.traits])!==JSON.stringify([b.acts,b.traits]))throw Error('rotation '+zone)
}
console.error('112 boss rotations match')
if(process.env.SOLO){
 const output=await p.evaluate(async({count,zones})=>{
  // Suppress presentation only. Keep hero89, pet actions, boss AI and the combat clock.
  current=1;wait=async()=>{};auto=false
  damage120=()=>{};draw=()=>{};logG=()=>{};cast102=()=>{};actionBarsG=()=>{};shine=()=>{};banner128=()=>{}
  const results=[]
  for(const z of zones)for(const id of [4,7,12,17,20,25,30,33,38,43,48]){
   let ms=0,net=0,wins=0,total=0
   for(let i=1;i<=count;i++){
    let seed=91771*i
    window.rollFull44=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
    data.zone=trail[z-1];data.form49=id
    start(false,2);auto=false
    const boss=en[0]
    if(!team[1]?.hp||!team[2]?.hp||!lord128())throw Error('party')
    while(h>0&&t>=0&&clock89.ms<240000){
     const due=Object.values(clock89.due).filter(x=>x>clock89.ms)
     await advanceTime89(Math.min(240000,clock89.ms+1000,...due))
    }
    total+=clock89.ms;net+=boss.max-boss.v
    if(h>0&&t<0){wins++;ms+=clock89.ms}
   }
   results.push([z,id,wins,+((ms/wins||0)/750).toFixed(2),Math.round(net*7500/total)])
  }
  return results
 },{count:Number(process.env.SOLO),zones:(process.env.ZONES||'93').split(',').map(Number)})
 console.log(output.map(r=>r.join(' ')).join('\n'))
 return
}
const {character}=await import('./character.mjs')
const kits={}
for(const row of rows.rows){
 const k=character('test',{owner:'test',...row})
 if(k.rotation.length!==4||k.companions.length!==2||k.ids31?.length!==7||Object.values(k.books).some(b=>b.stage!==7||b.level!==10))throw Error(JSON.stringify([k.rotation,k.companions,k.ids31,k.books]))
 kits[row.id]=k
}
console.error(JSON.stringify(rows.info))
console.log(JSON.stringify(kits))
}finally{await b.close()}})()
