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
window.roll49=.4
const el=$('self93');document.body.append(el);el.style.cssText='display:block!important;width:110px;height:190px'
const out=[]
for(const deficit of [0,30,500]){
reset89();battle=0;t=0;clock89.ms=2000;en=[{cell:4,v:1e8,max:1e8,n:'試煉'}]
h=hpMax()-deficit;m=mpMax();const old=h
for(const a of castSteps86(12)){}
out.push([h-old,document.body.lastElementChild.textContent.slice(0,20)])
}
return out
})
console.log(result)
}finally{await b.close()}})()
