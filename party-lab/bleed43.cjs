const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu']});try{
const p=await b.newPage({deviceScaleFactor:2,viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
await p.route('**/*',r=>{
 const f='.'+new URL(r.request().url()).pathname
 if(f==='/.'||f==='./')return r.fulfill({contentType:'text/html',body:'<main><div id="battleB"><div id="live25" style="height:640px"></div></div></main>'})
 if(f.endsWith('.mjs')&&fs.existsSync(f))return r.fulfill({contentType:'text/javascript',body:fs.readFileSync(f,'utf8')+(f.endsWith('adventure25.mjs')?'\nexport {draw26,layout,css,legend196,glyph49}':'')})
 return r.abort()
})
await p.goto('http://localhost/')
await p.evaluate(async()=>{
 const {draw26,layout,css,legend196,glyph49,statusList43}=await import('/party-lab/adventure25.mjs')
 if(Object.keys(legend196).some(k=>!glyph49[k]))throw Error('missing glyph')
 document.body.style.margin='0';document.body.style.background='#111a28'
 const root=document.querySelector('#live25')
 root.innerHTML='<style>*{box-sizing:border-box}'+css.replaceAll('#trial21','#live25')+layout+'</style><div class="screen"></div>'
 const arena=root.lastChild
 const api={points10:n=>n*10,portrait:()=>''}
 const v={zone:2,wave:1,pass:5,events:[],battleMs:0,party:[],fight:{slot:6,name:'玉髓礦脈',enemies:['翠髓玄龜王','弓手','護衛','近衛','弓手'].map((title,cell)=>({cell,title,hp:20565,max:22603,rage29:4000,dots:{bleed:{values:[1],left:4}}}))}}
 draw26(root,arena,v,api)
 const tags=[...arena.querySelectorAll('.enemy26 .effects43')]
 if(tags.length!==5||!tags[0].querySelector('[data-state="流血"]')||tags.some(x=>!x.title.includes('剩餘 4 次')||x.offsetWidth<1||!x.title.includes('嘲諷')))throw Error('bleed badge')
 for(const e of v.fight.enemies){
  e.dots.fire={values:[33,33],left:2};e.dots.poison={values:[30,30,30],left:3};e.paralysis=1
 }
 draw26(root,arena,v,api)
 if(!tags[0].querySelector('[data-state="中毒"][data-stack="3"]')||!tags[0].querySelector('[data-state="燃燒"][data-stack="2"]'))throw Error('dots')
 tags[2].click()
 if(!document.querySelector('dialog').textContent.includes('麻痺'))throw Error('more')
 document.querySelector('dialog button').click()
 window.pair50=()=>{
  const now=3000
  v.battleMs=now
  const bad=Object.fromEntries(['burn','poison','cuts','seal','slow','curse'].map(k=>[k,{start44:0,until:6000,count:2,left:2}]))
  v.fight.boss={bad,protect:5000,share:6000,traits:[]}
  v.party=['天邊','同行'].map((name,i)=>({self:!i,identity:{name},rank:2,pets:[],hp:900,maxHP:1000,mp:120,maxMP:150,shield:100,toxic46:i?0:50,short50:!!i}))
  api.portrait=()=>'<div class="paintingB" style="width:70%"></div>'
  v.wave++
  draw26(root,arena,v,api)
const all50={board46:[{end:10000}],blind29:10000,flame29:10000,frost29:10000,coldEnd29:10000,cold29:2,voltEnd44:10000,volt44:2,mark29:1,daze:2,age:1,locked:1,weak:1,confuse188:10000,break29:10000}
const effects50={traits:[25],taunt:10000,counter:10000,silence:10000,wound:10000,stop:10000}
  const mock50={...all50,hp:1,invUntil:10000,ice:1,stun37:1,paralysis:1,bind:1,frail:1}
  const covered=new Set([...statusList43(v.party[0],v.fight.boss,now,true),...statusList43(mock50,effects50,now),...statusList43({...mock50,strongDiv44:10000},effects50,8000)].map(x=>x.name))
  if(covered.size!==36||Object.keys(legend196).some(k=>!covered.has(k)))throw Error('pair '+Object.keys(legend196).filter(k=>!covered.has(k)))
  const cards=[...arena.querySelectorAll('.hero21 article')]
  for(const [i,card] of cards.entries()){
   const bar=card.querySelector('.effects43'),r=bar.getBoundingClientRect(),art=card.querySelector('.paintingB').getBoundingClientRect()
   if(!r.height||r.bottom>art.bottom||r.right>art.left||r.top<art.top||bar.scrollHeight>bar.clientHeight)throw Error('side '+JSON.stringify([r,art]))
   for(const name of ['封招','緩速','毒盾'])if(bar.title.includes(name)===!!i)throw Error(name+bar.title)
   if(!bar.title.includes('護盾')||bar.title.includes('封靈'))throw Error('shield')
   bar.click()
   const dialog=document.querySelector('dialog[open]')
   if(!dialog.textContent.includes(v.party[i].identity.name)||!dialog.textContent.includes('中毒'))throw Error('owner')
   dialog.querySelector('button').click()
  }
  const foe=v.fight.enemies[0]
  Object.assign(foe,{daze:1,strongDiv44:4000,break29:5000})
  draw26(root,arena,v,api)
  const names=()=>statusList43(foe,v.fight.boss,v.battleMs).map(x=>x.name)
  if(!names().includes('強力破甲')||names().includes('破甲'))throw Error('double shred')
  foe.daze=0;v.battleMs=4000;draw26(root,arena,v,api)
  if(!arena.textContent.includes('失神解除')||!names().includes('破甲')||names().includes('強力破甲'))throw Error('expiry50')
  v.battleMs=6000;v.party[0].hp=0;draw26(root,arena,v,api)
  if(cards[0].querySelector('.effects43')||cards[1].querySelector('.effects43').title.trim()!=='護盾')throw Error('stale')
 }
 window.end43=()=>{for(const e of v.fight.enemies){e.dots={};e.paralysis=0;e.rage29=0}
 draw26(root,arena,v,api)
 if(arena.querySelector('.effects43'))throw Error('stale statuses')
 v.fight.slot=0;v.wave++
 for(const e of v.fight.enemies){e.wound=v.battleMs+8000;e.taunt=v.battleMs+2000}
 draw26(root,arena,v,api)
 const tag=arena.querySelector('.effects43')
 if(!tag.querySelector('[data-state="重傷"]')||!tag.querySelector('[data-state="嘲諷"]')||!tag.title.includes("剩餘 2 秒")||tag.textContent||tag.scrollWidth>tag.clientWidth||/怒|創/.test(arena.textContent))throw Error('taunt '+tag.outerHTML)
 tag.click()
 const dialog=document.querySelector('dialog')
 if(!dialog.textContent.includes('治療效果減半')||!dialog.textContent.includes('優先攻擊嘲諷者'))throw Error('hint')
 dialog.querySelector('button').click()
 window.expire49=()=>{v.battleMs+=2000;draw26(root,arena,v,api)
 if(tag.querySelector('[data-state="嘲諷"]')||!tag.querySelector('[data-state="重傷"]'))throw Error('expiry')
 const [a,b,c,d,f]=v.fight.enemies
 Object.assign(a,{taunt:9000,ice:1,paralysis:1,locked:1,weak:1,age:1,bind:1,daze:1,frail:1})
 b.taunt=9000
 c.dots={fire:{values:[1,1],left:2},poison:{values:Array(15).fill(1),left:3},bleed:{values:[1],left:4}}
 d.cold29=3;d.coldEnd29=8000;f.volt44=4;f.voltEnd44=8000
 draw26(root,arena,v,api)
 if(!tag.querySelector('.more49')||tag.scrollWidth>tag.clientWidth)throw Error('overflow '+tag.outerHTML)
 tag.click()
 const panel=[...document.querySelectorAll('dialog')].at(-1)
 if(!panel.textContent.includes('重傷')||!panel.textContent.includes('衰老'))throw Error('missing details')
 panel.querySelector('button').click()
 }
 }
})
await p.screenshot({path:'/tmp/bleed43.png'})
await p.evaluate(()=>window.end43())
await p.waitForTimeout(620)
await p.screenshot({path:'/tmp/taunt49.png'})
await p.evaluate(()=>window.expire49())
await p.waitForTimeout(650)
await p.screenshot({path:'/tmp/preview49.png',clip:{x:0,y:0,width:390,height:220}})
await p.evaluate(()=>window.pair50())
console.log('OK 5 targets with dots, control, taunt, overflow panel and expiry')
}finally{await b.close()}})()
