const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(path==='./index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(path,'utf8').replace('R=Math.random,D=', 'R=()=>window.roll49,D=')})
if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
const result=await p.evaluate(async()=>{
data.created=true;current=0;document.querySelector('#gate')?.remove();M.hidden=false;M.classList.remove('reading','born');document.body.className='';M.style.setProperty('display','flex','important');M.style.setProperty('visibility','visible','important')
 const low=library.filter(b=>b.grade<2),fail=[]
 data.newClan188=true;data.knownBooks=low.map(b=>b.id);data.support=[];data.inherit30=[];data.body=[];data.items=[];data.worn={};data.form49=-1;data.practice=[];data.zone=trail[90];data.moves=[];data.slots=[]
 draw=()=>{};testGuard=()=>false;offense188=()=>5000
 const original=sig46
 for(const b of low){
  const id=b.id,s=signature46(id,b.grade)
  function run(on){
   window.roll49=s.control ? .32 : .05
   data.master=id;data.practice[id]=24
   sig46=on?original:()=>({})
   reset89();battle=0;t=0;clock89.ms=2000;clock89.uses47={[id]:s.when==='三'?2:s.when==='雙'?1:0}
   const e={cell:4,v:1e8,max:1e8,n:'試煉',pass74:s.when==='王'?1:0}
   en=[e];if(s.when==='群')en.push({...e,cell:5})
   if(s.when==='伴')team[1]={hp:1,max:1,pet:0}
   shield45=s.when==='盾'?1:0
   h=Math.round(hpMax()*(s.when==='健'?.66:.18));m=Math.round(mpMax()*(s.when==='盈'?.66:.18))
   const it=castSteps86(b.skill)
   while(!it.next().done){}
   return {生:h,靈:m,盾:shield45,穿:e.max-e.v,攻:e.max-e.v,雷:e.volt44||0,火:e.fire||0,控:e.confuse188||0}
  }
  const off=run(false),on=run(true)
  for(const k of s.keys)if(!(on[k]>off[k]))fail.push([id,k,off[k],on[k],clock89.sig46?.id])
 }
 return [low.length,fail]
})
console.log(JSON.stringify(result))
if(result[1].length)throw Error('solo effects')
}finally{await b.close()}})()
