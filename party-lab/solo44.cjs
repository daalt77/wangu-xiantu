const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(path==='./index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(path,'utf8').replace(' function project23(){',' window.test42=()=>{rev=1;return project23()};function project23(){')});if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
await p.evaluate(()=>{
data.created=true;current=0;document.querySelector('#gate')?.remove();M.hidden=false;M.classList.remove('reading','born');document.body.className='';M.style.setProperty('display','flex','important');M.style.setProperty('visibility','visible','important')

 const ensure=(ok,label)=>{if(!ok)throw Error(label)}
reset89();battle=2;data.zone=0
const a={cell:4,max:1000000,v:1000000,n:'王'}
en=[a];clock89.lord128={traits:[10,15],phase:0,threshold:.5,shield:0,r:0}
data.form49=-1;data.master=-1;data.knownBooks=[];data.support=[];data.inherit30=[]
function once(key,n,want){
 const start=a.v;stack124(a,key,n,3,data.name,10000,true)
 tick124(a,key,0)
 ensure(start-a.v===want,key+' '+(start-a.v)+' expected '+want)
 write124(a,key,0,0,0)
}
addVolt44(a,0,5)
once('fire',4,Math.round(12500/1.004))
once('poison55',15,15450+225*rank())
ensure(discharge44(a,1,100)===200,'five stacks')
once('fire',4,Math.round(10000/1.004))
once('poison55',15,15450+225*rank())
once('bleed',6,Math.round(3780/1.004))
clock89.lord128.break=5000;a.weak=2;once('bleed',6,Math.round(9882/1.0024))
for(const v of [400,800,1200,1600,2000,40])stack124(a,'fire',1,3,data.name,v,true)
ensure(a.layers125.fire.reduce((v,k)=>v+k,0)===1400,'strong fire')
for(let i=0;i<3;i++)burn124(a,0)
ensure(!a.fire,'expired')
data.master=6;data.knownBooks=[6];clock89.lord128={cast:null,bad:{},id:0,rush:0,phase:0,traits:[]}
const initialPeriod=2250/1.1025,freeze=Math.round(initialPeriod*0.5)
clock89.due.e0=initialPeriod;a.ice55=1
checkBreak128()
ensure(clock89.due.e0===initialPeriod+freeze&&a.ice29===freeze,'lord freeze')
checkBreak128()
ensure(clock89.due.e0===initialPeriod+freeze,'no duplicate')
a.charge84=2;daze44(a);checkBreak128()
ensure(a.charge84===1&&clock89.due.e0===initialPeriod+freeze&&!control55(a).blocked,'soft control')
daze44(a);checkBreak128();ensure(a.charge84===1&&a.daze===3,'refresh')
ensure(miss44(a,0)===.4,'accuracy')
a.frail55=2;a.locked=true;a.age=3
ensure(control55(a).scale===.75&&speed44(a,0)===.85,'frail and aging')
})
console.log('OK 2.0.44 solo damage, armor, refresh')
}finally{await b.close()}})()
