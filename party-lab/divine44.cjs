const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(path==='./index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(path,'utf8').replace(' function project23(){',' window.test42=()=>{rev=1;return project23()};function project23(){')});if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
const rows=await p.evaluate(async()=>{
 data.created=true;current=0;data.master=6;data.support=[];data.inherit30=[];data.knownBooks=[6]
 data.body=[];data.worn={};data.slots=[-1,-1,-1];data.moves=[-1,-1,-1,-1]
 reset89();battle=0;data.zone=0;team=[]
 const check=(v,label)=>{if(!v)throw Error(label)}
 let n=0


 for(let id=0;id<49;id++){
  reset89();data.form49=id;h=hpMax();m=mpMax();shield45=0;t=0;en=[{cell:1,v:100000,max:100000,n:'測試木樁'}]
  const d=divine44[id]
  check(!!d===(cards49[id].tier>=2),'tier '+id)
  for(let j=1;j<4;j++)check(!soloDiv44(true,false,()=>.5)&&!soloDiv44(false,false),'charge '+id)
  const cast=soloDiv44(true,false,()=>.5)
  if(!d){check(!cast,'locked');continue}
  check(cast===d.name&&clock89.chargeDiv44===0&&en[0].v<100000&&h>0,d.name)
  check(sheet49().includes(d.name),'sheet '+id)
  if(id===46)check(en[0].bleed===2&&en[0].daze===2,'rift')
  if(id===12){h=1;clock89.chargeDiv44=4;soloDiv44(true,false,()=>.5);check(h===1+Math.round(hpMax()*.5)-Math.ceil(hpMax()/5),'heal first')}
  if(id===10){h=1;clock89.chargeDiv44=4;check(!soloDiv44(true,false,()=>.5)&&h===1&&clock89.chargeDiv44===4,'keep charge')}
  n++
 }

 check(n===33,'count')
 reset89();data.form49=43;data.basicOnlyG=true;end=false;t=0;h=hpMax();m=mpMax();en=[{cell:4,max:1e6,v:1e6,n:'測試木樁'}]
 for(let z=1;z<=4;z++){
  await hero89()
  check(clock89.chargeDiv44===z%4,'real turn '+z)
  showGauges188()
  check($('self93').querySelector('.divineMeter44').textContent==='劍一 '+'◆'.repeat(z%4)+'◇'.repeat(4-z%4),'meter')
 }
 return n
})
console.log('OK solo divine',rows)
}finally{await b.close()}})()
