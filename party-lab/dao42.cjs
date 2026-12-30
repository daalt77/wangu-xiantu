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
 const ids=library.filter(b=>b.grade===3).map(b=>b.id)
 ensure(ids.length===18,'catalog')
 data.knownBooks=[6,...ids];data.practice=[];data.bookRanks=[];data.support=[];data.promoted2={6:3}
 for(const i of ids){
  data.master=i;data.practice[i]=23;ensure(!dao42(i),'locked '+i)
  data.practice[i]=24;ensure(dao42(i)&&daoInfo42(i).includes('已啟用'),'active '+i)
  data.master=6;ensure(!dao42(i),'inactive '+i)
  data.support=[i];ensure(dao42(i),'support '+i);data.support=[]
 }
 data.practice[6]=1800;data.keepStage42={}
 ensure(studyCap(6)===14400&&bookStage(6)===7&&bookPct(6)===12.5&&!dao42(6),'legacy')
 ensure(stageLabel42(6).includes('保留'),'retained')
 ensure(daoShield42(190,1000,50)===200&&daoShield42(260,1000,50)===260,'shield')
 ensure(daoMana42(()=>true,33,'琴法',false)===13,'mana')
 const hit=shock=>daoFactor42(()=>true,'鎚法','雷',1,false,false,shock)
 ensure(hit(false)===1&&hit(true)===1.4,'shock')
})
console.log('OK dao42')
}finally{await b.close()}})()
