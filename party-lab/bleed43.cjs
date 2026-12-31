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
 const {draw26,layout,css,legend196,glyph49}=await import('/party-lab/adventure25.mjs')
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
console.log('OK 5 targets with dots, control, taunt, overflow panel and expiry')
}finally{await b.close()}})()
