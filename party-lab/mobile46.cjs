const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
await p.evaluate(async()=>{
data.created=true;current=0;document.querySelector('#gate')?.remove();M.hidden=false;M.classList.remove('reading','born');document.body.className='';M.style.setProperty('display','flex','important');M.style.setProperty('visibility','visible','important')
const root=document.createElement('div');root.id='live25';root.style.cssText='position:absolute;inset:0;z-index:100;overflow:auto;pointer-events:auto';$('battleB').append(root)
const {connect}=await import('./party-lab/adventure25.mjs?v=46')
let v={push:false,battleMs:5000,session:'a',code:'abc',wave:1,zone:2,pass:3,xp:10,stones:6,drops:0,events:[],party:[0,1].map(i=>({self:i===1,identity:{name:i?'自己':'隊長',race:0,gender188:'男',form49:1},xp32:5,rank:1,hp:888,maxHP:999,mp:120,maxMP:220,pets:[0,1].map(slot=>({id:2,slot,hp:2,max:4,charge:2,name:"玄甲龜"}))})),fight:{name:'玉髓礦脈',enemies:Array.from({length:7},(_,cell)=>({title:'玉髓蛇',cell,hp:30,max:40}))}}
window.calls46=[]
window.fetch=async(url,o)=>{
 const a=JSON.parse(o.body).action
 calls46.push(a)
 if(calls46.length===2)return {ok:true,json:async()=>({error:'reopen'})}
 if(calls46.length===3)throw new TypeError('offline')
 return {ok:true,json:async()=>v}
}
window.stop46=connect({root,refresh:()=>({}),signature:()=>1,load:()=>v,credentials:async()=>1,progress:()=>'',portrait:portraitB,petSrc,points10,apply:()=>{},report:()=>{},back:()=>root.remove()})
})
await p.waitForFunction(()=>document.querySelector('.push34')?.disabled)
await p.evaluate(()=>{
 window.original46=document.querySelector('.push34')
 window.hero46=document.querySelector('.hero21 article')
})
await p.waitForFunction(()=>calls46.length>=4&&!original46.disabled)
await p.evaluate(()=>{
 if(!original46.isConnected||!hero46.isConnected||calls46.slice(0,4).join()!=='open,sync,open,open')throw Error('reconnect')
 if(JSON.parse(sessionStorage.battleSync46).map(x=>x.reason).join()!=='reopen,TypeError,restored')throw Error('log')
 stop46();$('live25').remove()
 data.adventure25={session:'demo',zone:2}
 remember47({session:'demo',zone:2,pass:5,maxZone47:4})
})
await p.locator('#atlas46').click({timeout:3500})
await p.waitForTimeout(650)
await p.screenshot({path:"/tmp/world46.png"})
await p.evaluate(async()=>{
 const img=new Image();img.src='./realms46.webp';await img.decode()
 const islands=[...document.querySelectorAll('.big46 .pin46')]
 if(islands.length!==7)throw Error('island count')
 for(const island of islands){
  const r=island.getBoundingClientRect()
  if(document.elementFromPoint(r.left+r.width/2,r.top-20)!==island)throw Error('landmark '+island.textContent)
 }
})
const spot=await p.locator('.sea46 .here46').boundingBox()
await p.mouse.click(spot.x+spot.width/2,spot.y-20)
await p.waitForTimeout(650)
await p.screenshot({path:"/tmp/region46.png"})
await p.locator(".sea46 .here46").click({timeout:2000})
await p.evaluate(()=>{
 if(document.querySelectorAll('.trail46 b').length!==6||!document.querySelector('.stop47.now47')?.textContent.includes('領地王'))throw Error('map')
})
await p.waitForTimeout(650)
await p.screenshot({path:'/tmp/atlas46.png'})
await p.evaluate(()=>{
 const before=data.zone,seen=new Set()
 for(let i=0;i<7;i++){
  chart46(i)
  const buttons=[...D.querySelectorAll('.pin46')]
  if(buttons.length!==16)throw Error('count')
  for(const button of buttons){
   if(button.scrollWidth>button.clientWidth+1)throw Error('overflow '+button.textContent)
   button.click()
   const z=+D.querySelector('.atlas47').dataset.zone
   if(z>>4!==i||D.querySelectorAll('.stop47').length!==6)throw Error('route')
   seen.add(z)
   D.querySelector('.nav46 button').click()
   if(+D.querySelector('.chart46').dataset.world!==i)throw Error('back')
  }
 }
 if(seen.size!==112||data.zone!==before)throw Error('travel')
 D.close()
 const old={name:'鳳羽衣',q:'史詩',id:'a',instanceId:'a',slot:1,mods:[],v:3}
 const bad={...old,name:'星辰袍',q:'稀有',id:'b',instanceId:'b',v:5}
 data.items=[old,bad];data.worn={1:'a'}
 const saved=data.worn,real=values30
 if(!real().length)throw Error('sheet')
 let next=[1660,278,15910,214,2120,25.84,13.9,42.1,42.1,161,242,112,2]
 const baseline=[1770,281,16030,215,2230,25.92,14.05,43.1,43.1,168,244,113,2]
 values30=()=> (data.worn[1]==='b'?next:baseline).map((n,i)=>['metric'+i,n,'',i===12])
 if(better63().length||tile223(bad,0).includes('up223')||data.worn!==saved)throw Error('all red')
 next[0]=1880
 if(better63().length)throw Error('mixed')
 next=baseline.slice()
 if(better63().length)throw Error('flat')
 next[12]=1.8
 if(better63()[0]?.a!==bad||data.worn!==saved)throw Error('faster')
 values30=real
 old.mods=[['strength79',7],['root79',2],['mind79',1]]
 bad.v=12
 if(score66(bad)<=score66(old)||better63().length||!swapSheet30(bad,1).includes('#ffa29c'))throw Error('real tradeoff')
 bad.mods=[...old.mods,['strength79',5]]
 if(better63()[0]?.a!==bad||data.worn!==saved)throw Error('real upgrade')
})
console.log('OK sync recovery, map, gear regression')
}finally{await b.close()}})()
