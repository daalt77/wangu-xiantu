const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
const count=await p.evaluate(async()=>{
data.created=true;current=0;document.querySelector('#gate')?.remove();M.hidden=false;M.classList.remove('reading','born');document.body.className='';M.style.setProperty('display','flex','important');M.style.setProperty('visibility','visible','important')
 const seen=new Set(),jobs=[]
 const check=(src,label,move=false)=>{
  const a=new Image();a.src=src
  if(!a.src.startsWith('blob:')&&!a.src.startsWith('data:image/'))throw Error(label+' not packed '+a.src)
  jobs.push(a.decode().then(()=>{
   if(!a.naturalWidth||!a.naturalHeight||move&&artPack48()[parseInt(label)]&&a.naturalWidth!==a.naturalHeight)throw Error(label+' '+a.naturalWidth+' x '+a.naturalHeight)
  },()=>{throw Error(label+' decode failed')}))
 }
 const wrap=document.createElement('div')
 for(const [i,skill] of skills.entries()){
  if(!skill)continue
  const src=sprite(i)
  if(seen.has(src)||src.startsWith('blob:')&&(await fetch(src)).headers.get('content-type')!=='image/webp')throw Error('repeat '+i)
  seen.add(src)
  check(src,i+' '+skill[0],true)
  if(i){
   wrap.innerHTML=moveIcon195(i)
   if(wrap.querySelector('img').src!==src221(src))throw Error('tile '+i)
  }
 }
 function cover(b,cls){
  wrap.innerHTML=manualCover(b.id,cls)
  if(b.id===120&&wrap.firstElementChild.getAttribute('aria-label')!==b.name&&wrap.firstElementChild.alt!==b.name)throw Error('primer label')
  const el=wrap.querySelector('img,image')
  const src=el?.getAttribute('src')||el?.getAttribute('href')
  if(!src||seen.has(src))throw Error('cover '+b.name)
  check(src,b.id+' '+b.name+' '+cls)
 }
 for(const b of library){
  cover(b,'folioMini');cover(b,'folioFace');cover(b,'cover224')
  if(!skills[b.skill])throw Error('no skill '+b.id)
 }
 data.knownBooks=[24,39,60,120];data.promoted2={};data.practice=[];data.bookRanks={}
 for(const i of data.knownBooks){
  data.promoted2[i]=3;data.bookRanks[i]=9;data.practice[i]=99999
  cover(library[i],'folioFace')
  if(wrap.querySelector('img')?.alt!==title46(i))throw Error('awakening '+i)
 }
 await Promise.all(jobs)
 if(seen.size!==307||library.length!==161)throw Error('art coverage changed')
 return [seen.size,library.length,jobs.length]
})
console.log('OK art48 skills, manuals, decodes',count)
}finally{await b.close()}})()
