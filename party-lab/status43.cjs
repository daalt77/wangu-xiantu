const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(path==='./index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(path,'utf8').replace(' function project23(){',' window.test42=()=>{rev=1;return project23()};function project23(){')});if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
const {replyKey43}=await import("./bosses.mjs");const {arts}=await import("./hero.mjs"),{effects}=await import("./catalog.mjs");await p.evaluate(async rows=>{
data.created=true;current=0;document.querySelector('#gate')?.remove();M.hidden=false;M.classList.remove('reading','born');document.body.className='';M.style.setProperty('display','flex','important');M.style.setProperty('visibility','visible','important')

 const ensure=(ok,label)=>{if(!ok)throw Error(label)}
let checked46=0
for(const [i,,key,id,el,move] of rows){
 if(bookExtras[i]){ensure(bookExtras[i][0]===id&&skills[i][0]===move,"extra "+i);continue}
 const book=library[id]
 if(book&&book.grade<2)checked46++,ensure(book.move===move&&book.skill===i&&moveElement(i)===el&&skills[i][2].includes(sigText46(book)),'manual '+id+' '+move+' '+i+' '+moveElement(i)+' vs '+el)
}
ensure(checked46===115,"count "+checked46)
for(const [i,,key] of rows)ensure(reply128(i,true)===key,"reply "+i+" "+reply128(i,true)+" vs "+key)
for(const [i,type] of rows)ensure((effect55(i)||'')===type,'effect '+i+' '+effect55(i)+' vs '+type)
const old=proc188
try{
 for(const [i,type] of rows){
 const key=({中毒:'poison55',燃燒:'fire',感電:'volt44',禁錮:'bind55',冰凍:'ice55',衰弱:'frail55'})[type]
 if(!key)continue
 let n=0;proc188=()=>++n===1
 const a={v:50000,max:50000};apply55(i,a,100)
 ensure(n===1&&a[key]&&states196(a,1).some(x=>x[0]===type),'solo '+i+' '+type+' '+n)
 if(i===132)ensure(a[key]===3,'triple')
 }
}finally{proc188=old}
},[...arts.keys()].map(i=>[i,effects[i][1],replyKey43(arts.get(i)),arts.get(i).book,effects[i][0],arts.get(i).name]))
console.log('OK solo and cloud effect catalog',arts.size)
}finally{await b.close()}})()
