const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
await p.route('**/*',r=>{
 const f='.'+new URL(r.request().url()).pathname
 if(f==='/.'||f==='./')return r.fulfill({contentType:'text/html',body:'<main><div id="battleB"><div id="live25" style="height:640px"></div></div></main>'})
 if(f.endsWith('.mjs')&&fs.existsSync(f))return r.fulfill({contentType:'text/javascript',body:fs.readFileSync(f,'utf8')+(f.endsWith('adventure25.mjs')?'\nexport {draw26,layout,css}':'')})
 return r.abort()
})
await p.goto('http://localhost/')
await p.evaluate(async()=>{
 const {draw26,layout,css}=await import('/party-lab/adventure25.mjs')
 const root=document.querySelector('#live25')
 root.innerHTML='<style>'+css.replaceAll('#trial21','#live25')+layout+'</style><div class="screen"></div>'
 const arena=root.lastChild
 const api={points10:n=>n*10,portrait:()=>''}
 const v={zone:2,wave:1,pass:5,events:[],battleMs:0,party:[],fight:{slot:6,name:'玉髓礦脈',enemies:['翠髓玄龜王','弓手','護衛','近衛','弓手'].map((title,cell)=>({cell,title,hp:20565,max:22603,rage29:4000,dots:{bleed:{values:[1],left:4}}}))}}
 draw26(root,arena,v,api)
 const tags=[...arena.querySelectorAll('.enemy26 .effects43')]
 if(tags.length!==5||!tags[0].textContent.includes('流血×1')||tags.some(x=>!x.title.includes('剩餘 4 次')||x.offsetWidth<1||!x.title.includes('嘲諷')))throw Error('bleed badge')
 for(const e of v.fight.enemies){
  e.dots.fire={values:[33,33],left:2};e.dots.poison={values:[30,30,30],left:3};e.paralysis=1
 }
 draw26(root,arena,v,api)
 if(!tags[0].textContent.includes('中毒×3')||!tags[0].textContent.includes('燃燒×2'))throw Error('dots')
 tags[2].click()
 if(!document.querySelector('dialog').textContent.includes('麻痺'))throw Error('more')
 document.querySelector('dialog button').click()
 window.end43=()=>{for(const e of v.fight.enemies){e.dots={};e.paralysis=0;e.rage29=0}
 draw26(root,arena,v,api)
 if(arena.querySelector('.effects43'))throw Error('stale statuses')}
})
await p.screenshot({path:'/tmp/bleed43.png'})
await p.evaluate(()=>window.end43())
console.log('OK 5 targets with dots, control, taunt, overflow panel and expiry')
}finally{await b.close()}})()
