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
 data.master=6;data.support=[64,112];data.knownBooks=[6,64,112,3,65,96,113]
 data.moves=[33,-1,-1,-1];data.slots=[-1,-1,-1];data.pendingMoves=null;data.nextSlots=null
 data.practice=[];data.bookRanks=[]
 for(const i of data.knownBooks){data.practice[i]=9999;data.bookRanks[i]=i===6?5:0}
 current=2
 changeManual()
 const cards=[...D.querySelectorAll('.tiles47 button')]
 ensure(cards.length===7,'known books '+cards.length)
 const order=[112,64,6,113,96,65,3]

 ensure(cards.every((b,k)=>b.querySelector('b').textContent===library[order[k]].name),'grade order')
 ensure(cards.slice(0,3).every(b=>b.querySelector('.training42')),'pinned')
 ensure(cards.every(b=>b.scrollWidth<=b.clientWidth+2),'book width')
 const saved=()=>JSON.stringify([data.master,data.support,data.bookRanks,data.practice])
 const before=saved()
 switchMaster(64)
 ensure(saved()===before&&D.querySelectorAll('.compareBook42>div').length===7,'preview')
 D.querySelector('[onclick="bookInfo(64)"]').click()
 ensure(saved()===before,'cancel')
 setSupport(64,0);ensure(D.textContent.includes('確認卸下')&&saved()===before,'support remove')
 setSupport(96,1);ensure(D.textContent.includes('輔修二')&&saved()===before,'support change')
 switchMaster(64)
 const expected=[...D.querySelectorAll('.compareBook42>div')].slice(1).map(r=>Number(r.children[2].textContent))
 apply42()
 ensure(data.master===64&&data.support[0]===6&&data.support[1]===112,'swap')
 ensure(['力量','根骨','身法','靈力','神識','悟性'].every((k,n)=>bookStat(k)===expected[n]),'values')
 sequenceMenu(0)
 const moves=[...D.querySelectorAll('.choices195 button')]
 ensure(moves.slice(0,7).map(x=>x.querySelector('.training42')?.textContent.slice(-2)).join() === '天品,玄品,黃品,天品,地品,玄品,黃品','move grade order '+moves.map(x=>x.textContent))
 ensure(moves.slice(0,3).every(x=>x.classList.contains('studying42')),'pin moves')
 ensure(moves.every(b=>b.scrollWidth<=b.clientWidth+2),'move width')
})
console.log('OK 2.0.42')
}finally{await b.close()}})()
