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
 const projection=window.test42()
 ensure(projection.rates42[0].hit===hitRate188(true)&&projection.rates42[0].crit===critRate(true),'rates')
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
