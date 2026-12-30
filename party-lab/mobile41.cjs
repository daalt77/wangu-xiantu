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
 const ids=library.filter(b=>b.grade===0).slice(0,4).map(b=>b.id)
 const [a,b,c,d]=ids
 data.knownBooks=[a,b,c];data.bookRanks=[];data.bookRanks[a]=3;data.bookRanks[b]=5;data.bookRanks[c]=3
 data.sutra221={minor:0,major:0,pages:{[d]:49,[a]:1,[b]:0,[c]:32}};filter221=0
 const list=document.createElement('div');list.innerHTML=shelf221()
 const top=[...list.querySelectorAll('.list221>div>div>b')].slice(0,4).map(x=>x.textContent)
 ensure(top.join() === [b,c,a,d].map(j=>library[j].name).join(),'rank/pages '+top)
 const ranks=data.bookRanks,owned=data.knownBooks
 const sample=['寒枝劍訣','落葉刀法'].map(name=>library.find(b=>b.name===name).id)
 data.knownBooks=sample;data.bookRanks={[sample[0]]:5,[sample[1]]:3}
 const before=JSON.stringify(data.bookRanks)
 list.id='path221';document.body.append(list);list.innerHTML=shelf221()
 for(const width of [350,310]){
  list.style.width=width+'px'
  const rows=list.querySelectorAll('.list221>div')
  for(const [j,rank] of [6,4].entries()){
   const details=rows[j].querySelector('small')
   ensure(rows[j].querySelector('b').textContent===library[sample[j]].name,'sample order')
   ensure(details.querySelectorAll('br').length===2&&details.textContent.includes('黃品｜第'+rank+'重（上限10重）')&&details.textContent.includes('熟練度｜')&&details.textContent.includes('升重殘頁｜0 / 50'),details.innerHTML)
   ensure(rows[j].scrollWidth<=rows[j].clientWidth+1,'overflow')
  }
 }
 ensure(JSON.stringify(data.bookRanks)===before,'reading must preserve ranks')
 list.remove();data.knownBooks=owned;data.bookRanks=ranks
 const stage=document.createElement('div');document.body.append(stage)
 const src=document.createElement('div'),target=document.createElement('div')
 src.style.cssText='position:fixed;left:112px;top:640px;width:99px;height:99px'
 target.style.cssText='position:fixed;left:143px;top:111px;width:99px;height:94px'
 document.body.append(src,target)
 for(const [id,school] of [[2,'雷系'],[139,'火系'],[247,'刀法']]){
  data.form49=0
  ensure(artSchool(id)===school,'wrong tags '+id)
  for(const event of [null,school]){
   stage.replaceChildren()
   const flight={}
   cast226(id,src,[target],skills[id][0],7,stage,'',flight,event)
   if(id!==247){
    ensure(stage.querySelector('.element41 svg')&&!stage.querySelector('.weapon226'),'element '+id)
    ensure(flight.animation.effect.getTiming().duration===1375,'contact')
    ensure(!info226(id).includes('杖法'),'forced weapon')
   }else ensure(!stage.querySelector('.element41'),'blade')
  }
 }
 data.form49=39
 ensure(artSchool(2)==='劍法','sword conversion')
 data.form49=0
 stage.remove();src.remove();target.remove()
 const oldRotation=rotation84
 try{
  rotation84=()=>[2,139]
  arena199()
  const box=document.querySelector('#arena199')
  box.querySelector('.cast').click()
  ensure(box.querySelector('.last').textContent.includes('雷系')&&box.querySelector('.element41 svg'),'arena lightning')
  box.querySelector('.move').value='1'
  box.querySelector('.cast').click()
  ensure(box.querySelector('.last').textContent.includes('火系'),'arena fire')
  box.querySelector('.leave').click()
 }finally{rotation84=oldRotation}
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
 D.close();data.knownBooks=sample;data.bookRanks={[sample[0]]:5,[sample[1]]:9}
 data.lord187={yellow:1};data.sutra221={pages:{[sample[0]]:48,[sample[1]]:29}}
 data.g=29999;data.evo29={};data.shards29={15:99};data.wildShard41=0
 refreshReady41()
 ensure(!$('drops33').classList.contains('goldAlert41'),'no false glow')
 data.sutra221.pages[sample[0]]=49;data.wildShard41=1;data.g=30000
 toggleDrops33(true)
 ensure($('drops33').classList.contains('goldAlert41')&&$('readyBox41').querySelectorAll('button').length===3,'all three upgrades')
 const cur=()=>JSON.stringify([data.g,data.sutra221.pages,data.shards29,data.wildShard41,data.bookRanks,data.lord187.yellow])
 const stock=cur()
 for(const kind of ['pet','grade','rank']){
  toggleDrops33(true);$('readyBox41').querySelector('[onclick*="'+kind+'"]').click()
  if(kind==='rank')ensure($('rankRow41-'+sample[0])?.classList.contains('focusRank41'),'jump to rank')
  else {ensure(D.open,'open '+kind);D.close()}
  ensure(stock===cur(),'navigation should not spend materials')
 }
 data.sutra221.pages={};data.wildShard41=0;refreshReady41()
 ensure($('readyBox41').hidden&&!$('drops33').classList.contains('goldAlert41'),'clear glow')
 recent33('傳說・裂雲長弓');refreshReady41()
 ensure($('drops33').classList.contains('goldAlert41'),'new legendary')
 toggleDrops33(true)
 ensure($('dropRows33').querySelector('.legendLine41')&&!$('drops33').classList.contains('goldAlert41'),'read legendary')
 const legend=weapon(false,0,1);legend.feed77=100;legend.gearTier77=0
 data.items=[legend];data.stash=[];data.worn={}
 refreshReady41()
 ensure(upgrades41().some(([k])=>k==='gear'),'gear ready')
 const copy=JSON.parse(JSON.stringify(legend))
 copy.id=copy.instanceId=crypto.randomUUID();copy.feed77=0;copy.lock=false
 legend.id=legend.instanceId=crypto.randomUUID();legend.soul=copy.soul=0
 data.items.push(copy);data.keep184=false
 refreshReady41()
 ensure(upgrades41().some(([k])=>k==='soul'),'spirit ready '+legend.name)
 openReady41('soul',0);ensure(D.open&&D.textContent.includes('器靈吞噬')&&data.items.length===2,'manual soul');D.close()
 toggleDrops33(true);openReady41('gear',0)
 ensure(D.open&&D.textContent.includes('升至')&&legend.feed77===100,'manual gear')
})
console.log('OK 2.0.41 ranking, fire, thunder, school, sword exception, practice, evolution')
}finally{await b.close()}})()
