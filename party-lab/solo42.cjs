const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(path==='./index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(path,'utf8').replace(' function project23(){',' window.test42=()=>{rev=1;return project23()};function project23(){')});if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
await p.evaluate(async()=>{
data.created=true;current=0;document.querySelector('#gate')?.remove();M.hidden=false;M.classList.remove('reading','born');document.body.className='';M.style.setProperty('display','flex','important');M.style.setProperty('visibility','visible','important')

 const ensure=(ok,label)=>{if(!ok)throw Error(label)}
 data.moves=[33,-1,-1,-1];data.slots=[-1,-1,-1];data.knownBooks=[6,119];data.practice=[];data.bookRanks=[];data.practice[119]=24;data.support=[];data.master=6;data.practice[6]=100
 const priorDex=[data.form49,data.points188,data.xp,data.realmIndex]
 try{
  data.form49=-1;data.xp=0;data.realmIndex=0;data.points188=[0,0,0,0,0,0]
  const baseHit=hitRate188(true),baseDex=stat('悟性')
  data.points188[3]=5
  ensure(hitRate188(true)===baseHit&&fields188[3]==='悟性 INT','INT does not grant accuracy')
  data.points188[3]=0;data.points188[4]=5
  const dexHit=hitRate188(true),delta=stat('悟性')-baseDex
  ensure(fields188[4]==='靈巧 DEX'&&dexHit>baseHit&&Math.abs(dexHit-baseHit-.002*delta)<1e-8,'DEX accuracy')
  ensure(window.test42().rates42[0].hit===dexHit,'cloud DEX accuracy')
  data.realmIndex=10;data.xp=threshold73(10,8);data.points188=[50,40,0,0,0,0]
  ensure(grantPoints188()===308&&remain188()===28&&allocated188(0)===40,'legacy excess returned')
  const before=stat('力量')
  data.points188[0]=40
  ensure(stat('力量')===before&&remain188()===28,'old overcap not applied')
  ensure(row10(fields188[0],0,before,'').includes('disabled'),'full disabled')
  const old=[panel,save,busy,syncVitals]
  try{
   panel=save=syncVitals=()=>{};busy=false
   train188(0);train188(-2)
   ensure(data.points188[0]===40&&data.points188[1]===40&&Math.max(...data.points188)===40&&remain188()<2,'auto cap')
   train188(-1);ensure(remain188()===308,'reset')
   data.points188[2]=20
   ensure(vitMagic188()===Math.floor((102+stat('根骨'))/10)&&window.test42().guard37.mdef===defenseRating188(true),'VIT magic')
   data.form49=30
   ensure(swiftAttack188(0)===73+stat('身法')&&swiftAttack188(127)===swiftAttack188(0)&&swiftAttack188(146)===0,'physical agility')
  }finally{[panel,save,busy,syncVitals]=old}
 }finally{[data.form49,data.points188,data.xp,data.realmIndex]=priorDex}
 const projection=window.test42()
 ensure(projection.rates42[0].hit===Math.min(1,hitRate188(true))&&projection.rates42[0].crit===critRate(true),'rates')
 const saved=[en,battle,data.zone,boost31]
 try{
  data.zone=trail[1];battle=0;en=['沙狼','精英','影衛','靈猿','山鷹'].map(n=>({n,v:1}))
  ensure([.02,.03,.08,.08,.08].every((d,k)=>defenseTarget44(k).dodge===d),'patrol evasion')
  battle=2;ensure(enemyGuard(0)===15&&defenseTarget44(0).dodge===.033,'lord rates')
  battle=3;ensure(defenseTarget44(0).dodge===.05,'demon')
  battle=0;en[0].pass74=1;ensure(defenseTarget44(0).dodge===.04,'pass')
  boost31=(key,...args)=>key==='命中'?20:saved[3](key,...args)
  ensure(window.test42().rates42[0].reserve44===.08&&aim44(hitRate188(),en[0],.08)===1,'reserve')
 }finally{[en,battle,data.zone,boost31]=saved}
 const base=dodgeChance(),block=block188()
 clock89.buff29={dodge:{v:.1,end:1e9},block:{v:.2,end:1e9}}
 ensure(Math.abs(dodgeChance()-Math.min(.6,base+.1))<.0001,'dodge')
 ensure(Math.abs(block188()-Math.min(blockLimit(),block+20))<.0001,'guard')
 for(const n of [3,2]){
  data.master=n===2?119:6
  const events=[]
  team=[null,{hp:100,pet:3,stage29:0,name:'測試'}];t=0;h=100;en=[{cell:4,n:'木樁',v:10000}]
  cast102=name=>events.push(name);strike=()=>{};petDmg57=()=>10;release188=()=>{};castLocal29=()=>{}
  for(let j=1;j<=n;j++){
    Array.from(petActions86(1))
    ensure(events.length===(j===n?n+1:j),'cast '+j)
  }
  ensure(events[n]==='紫電穿梭'&&team[1].charge107===0,'reset')
 }
})
console.log('OK solo, projection, dodge, guard and immediate pet release')
}finally{await b.close()}})()
