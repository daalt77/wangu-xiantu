const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(path==='./index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(path,'utf8').replace(' function project23(){',' window.test42=()=>{rev=1;return project23()};function project23(){')});if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
const rows=await p.evaluate(()=>{
 data.created=true;current=0;data.master=null;data.support=[];data.inherit30=[];data.knownBooks=[]
 data.body=[];data.worn={};data.slots=[-1,-1,-1];data.moves=[-1,-1,-1,-1]
 reset89();battle=0;data.zone=0;team=[]
 data.xp=threshold73(8,8);data.realmIndex=8;data.points188=[];data.race=0;data.curve179=true
 if(rank()!==8||floor73(rank(),data.xp)!==8)throw Error('rank')
 return cards49.map((a,id)=>{
  data.form49=id;reset89()
  const [strength,root,agility,magic,mind,wisdom]=["力量","根骨","身法","靈力","神識","悟性"].map(stat)
  const rate={mult:critMultiplier(0),crit:critRate(true),hit:hitRate188(true),status:.45}
  return {name:a.name,physique:id,rank:8,strength,root,agility,magic,mind,wisdom,attack:atk(0),maxHP:hpMax(),maxMP:mpMax(),guard37:projectedGuard37(),rates42:{0:rate,2:rate}}
 })
})
console.log(JSON.stringify(rows))
}finally{await b.close()}})()
