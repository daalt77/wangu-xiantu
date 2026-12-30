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

 const ensure=(ok,label)=>{if(!ok)throw Error(label)}
 const i=books.indexOf('金剛鎮岳功')
 ensure(i>=0,'missing manual')
 data.master=i;data.support=[1,2];data.knownBooks=[i,0,1,2]
 data.practice=[];data.practice[i]=6
 for(let j=0;j<6;j++)trainLibrary(2,[])
 ensure(bookStage(i)===1&&data.practice[1]===6&&data.practice[2]===6,'solo')
 data.adventure25={session:'test',books33:{'normal:1':200}}
 creditStudy40(undefined)
 ensure(data.practice[i]===12,'no retroactive payment')
 data.master=0
 for(let j=0;j<2;j++)creditStudy40({[i]:3,1:3,2:3})
 ensure(data.practice[i]===15&&!data.practice[0]&&data.practice[1]===9,'swap and replay')
 creditStudy40({[i]:3,1:4,2:4,0:1})
 ensure(data.practice[0]===1&&data.practice[1]===10,'delta')
 delete data.adventure25
 data.form49=0
 data.items=[{id:'w',slot:0,weaponSchool:'劍法',mods:[['art79',30],['strength79',5]]},{id:'a',slot:1,mods:[['art79',8]]}]
 data.worn={0:'w',1:'a'}
 for(let j=1;j<=306;j++)if(skills[j]){
  const first=school226(j,0)
  ensure(first&&first===school226(j,5),'fixed '+j)
 }
 ensure(skillScope40(1,()=>mod('art79'))===38,'same')
 ensure(skillScope40(38,()=>mod('art79'))===8,'fist')
 ensure(skillScope40(38,()=>mod('strength79'))===5,'attribute')
 ensure(info226(38).includes('拳法'),'detail')
 data.form49=39
 ensure(school226(38,2)==='劍法'&&skillScope40(38,()=>mod('art79'))===38,'sword one')
 data.form49=0;data.items=[];data.worn={}
 data.evo29={};data.shards29={15:90};data.pets={15:true}
 data.realmSchema=1;data.realmIndex=1;data.xp=18000
 petDetail(15)
 ensure(D.textContent.includes('尚缺 10 片')&&D.textContent.includes('需達鍛骨境')&&D.querySelector('button:disabled'),'90 fragments')
 data.shards29[15]=200
 upgradePet29(15)
 ensure(data.shards29[15]===200,'too early')
 data.realmIndex=2;data.xp=72000
 upgradePet29(15);upgradePet29(15)
 ensure(level29(data,15)===1&&data.shards29[15]===100,'stage two')
 data.realmIndex=4;data.xp=450000
 upgradePet29(15)
 ensure(level29(data,15)===2&&data.shards29[15]===0,'stage three')
})
console.log('OK solo, study, replay, swap, evolution gates')
}finally{await b.close()}})()
