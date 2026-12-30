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
 const tags=[...arena.querySelectorAll('.enemy26 em')]
 if(tags.length!==5||!tags[0].textContent.includes('流血×1')||tags.some(x=>!x.title.includes('剩餘 4 次')||x.offsetWidth<1||!x.textContent.includes('怒')))throw Error('bleed badge')
})
await p.screenshot({path:'/tmp/bleed43.png'})
console.log('OK 5 targets with bleed + taunt')
}finally{await b.close()}})()
