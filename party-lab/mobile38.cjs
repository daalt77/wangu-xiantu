const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
await p.evaluate(async()=>{
data.created=true;current=0;document.querySelector('#gate')?.remove();M.hidden=false;M.classList.remove('reading','born');document.body.className='';M.style.setProperty('display','flex','important');M.style.setProperty('visibility','visible','important')
const root=document.createElement('div');root.id='live25';root.style.cssText='position:absolute;inset:0;z-index:100;overflow:auto;pointer-events:auto';$('battleB').append(root)
const {connect}=await import('./party-lab/adventure25.mjs?v=38')
let v={push:false,battleMs:5000,session:'a',code:'abc',wave:1,zone:2,pass:3,xp:10,stones:6,drops:0,events:[],party:[0,1].map(i=>({self:i===1,identity:{name:i?'自己':'隊長',race:0,gender188:'男',form49:1},xp32:5,rank:1,hp:888,maxHP:999,mp:120,maxMP:220,pets:[0,1].map(slot=>({id:2,slot,hp:2,max:4,charge:2,name:"玄甲龜"}))})),fight:{name:'玉髓礦脈',enemies:Array.from({length:7},(_,cell)=>({title:'玉髓蛇',cell,hp:30,max:40}))}}
window.applied=[];window.times=[];window.fetch=async(url,o)=>{const a=JSON.parse(o.body).action;times.push(performance.now());if(a==='sync'){if(!window.released)await new Promise(r=>window.release=()=>{window.released=true;r()});v.party[1].pets[0].hp=1};if(a==='push')v.push=true;if(a==='retreat')v.push=false;return ({ok:true,json:async()=>JSON.parse(o.body).action==='leave'?{closed:true}:v})}
connect({root,refresh:()=>({}),signature:()=>1,load:()=>v,credentials:async()=>1,progress:()=>'',portrait:portraitB,petSrc,points10,apply:x=>applied.push(x.wave),report:()=>{},back:()=>root.remove(),xpStats:()=>({realm:'健體境・第6層',pct:20,label:'經驗 1200/6000 20%'})})
})

await p.waitForFunction(()=>window.release)
await p.evaluate(async()=>{
 const wait=()=>new Promise(r=>requestAnimationFrame(r))
 const label=document.querySelector('.hero21 article small').firstChild
 M.classList.add('reading');await wait()
 D.showModal();D.textContent='裝備明細';M.classList.remove('reading');await wait()
 if(!D.open||times.length!==2)throw Error('dialog')
 D.close();await wait();release()
 window.sameLabel=()=>label===document.querySelector('.hero21 article small').firstChild
})
await p.waitForFunction(()=>times.length>=3&&applied.length>=2)
await p.evaluate(()=>{
 if(!sameLabel()||times.length!==3||applied.length!==2)throw Error(JSON.stringify([times,applied,sameLabel()]))
 console.log('resume')
})
console.log('OK delayed sync, nested dialog, resume once, stable card text')
console.log(await p.evaluate(async()=>{
 const wait=ms=>new Promise(r=>setTimeout(r,ms))
 const result=[]
 for(const [open,close] of [[()=>M.classList.add('reading'),()=>M.classList.remove('reading')],[()=>D.showModal(),()=>D.close()],[()=>toggleDrops33(true),()=>toggleDrops33(false)],[()=>partnerMenu(),()=>document.querySelector('.team33').remove()]]){
  open();const n=times.length;await wait(1250);if(times.length!==n)throw Error('poll while inactive')
  close();await wait(180);if(times.length!==n+1)throw Error('resume '+times.length+' vs '+n)
  result.push('OK')
 }
 return result
}))
for(const label of ["推圖","撤退"]){await p.getByRole("button",{name:label,exact:true}).and(p.locator(".push34")).click({timeout:2000});console.log(label,await p.locator(".push34").innerText(),await p.locator(".enemy26 .mp26").count())}
await p.evaluate(()=>partnerMenu())
await p.locator('.team33 button').first().click()
await p.waitForFunction(()=>!document.querySelector('#live25'))
console.log('OK exit')
}finally{await b.close()}})()
