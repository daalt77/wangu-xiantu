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
 const old={knownBooks:[82],practice:{82:2200},bookRanks:{82:8},sutra221:{pages:{82:20,'82-2':15,'82-3':7}}}
 migrateGu45(old);migrateGu45(old)
 ensure(old.keepStage42[82]===6&&old.sutra221.pages[82]===42&&old.bookRanks[82]===8,'migration')
 ensure(library[145].name==='長河經'&&library[82].grade===3&&library[82].skill===109,'ids')
 data.knownBooks=[82,115,140,141,145,157];data.practice=[];data.support=[];data.inherit30=[]
 for(const i of data.knownBooks)data.practice[i]=24
 data.master=157;data.practice[157]=0;data.body=[];data.moves=[];data.slots=[];data.items=[];data.worn={};data.pets={};data.form49=0
 reset89()
 const rate=critRate(true),burst=critMultiplier(291),pd=defenseRating188(false),md=defenseRating188(true),cost=manaCost(291)
 data.master=157;data.practice[157]=24
 ensure(critRate(true)>=rate+19.99&&Math.abs(critMultiplier(291)-burst-.12)<1e-8,'crit')
 data.master=115
 ensure(defenseRating188(false,0)>=1102&&defenseRating188(true,0)>=1065,'guard')
 data.master=145
 ensure(manaCost(291)===2*cost&&lifeCost(291)===skills[291][1]&&cost56(291).includes('靈力'),'river')
 ensure(atk(291)===Math.round(stat('根骨')/10+offense188(291)*1.6+gear188(0)+bonus(291)+damageBonus(291)+overflow188()+swiftAttack188(291)),'VIT')
 data.master=82
 ensure(limit124('poison55')===20&&rune(9)===0,'gu')
 data.master=140;battle=2
 ensure(layer125('fire',800,0)===375&&layer125('fire',800,1)===300,'flame')
 const ids=library.filter(b=>b.grade===3).map(b=>b.id)
 ensure(ids.length===19&&!daoText42[82],'catalog')
 data.knownBooks=[6,...ids];data.practice=[];data.bookRanks=[];data.support=[];data.promoted2={6:3}
 for(const i of ids.filter(i=>i!==82)){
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
 const byGrade=g=>library.filter(b=>b.grade===g).slice(0,2).map(b=>b.id)
 const [y,y2]=byGrade(0),[x]=byGrade(1),[d]=byGrade(2)
 data.knownBooks=[y,y2,x,d];data.master=y;data.support=[x,d];data.inherit30=[]
 for(const j of data.knownBooks)data.practice[j]=14400
 data.promoted2={[y]:3}
 ensure(role45(0)&&role45(1)&&role45(2)&&!dao42(y),'origin')
 ensure(Math.abs(runeFactor44(1,true)-runeFactor44(1,false)-(rune(1)+6)/100)<1e-8,'finish')
 data.support=[y2];ensure(role45(0)&&!role45(1)&&!role45(2),'unequip')
 data.knownBooks=[120];data.support=[];data.master=120;data.practice[120]=8800;data.bookRanks[120]=9;data.promoted2[120]=2
 ensure(!awakened89()&&books[120]==='基礎武學總綱','earth')
 data.promoted2[120]=3;data.bookRanks[120]=8
 ensure(!awakened89(),'nine')
 data.bookRanks[120]=9;data.practice[120]=0
 ensure(!awakened89(),'not mastered')
 data.practice[120]=8800
 ensure(active89()&&books[120]==='八九玄功'&&library[120].name===books[120]&&passive2(120).includes('25%'),'mastered')
 const dots89=()=>['fire','poison55','bleed'].map(k=>layer125(k,800))
 const strong89=dots89()
 ensure(counterHit89(100,()=>1).damage===125&&counterHit89(100,()=>0).crit,'counter')
 data.master=0;ensure(!active89()&&awakened89(),'unequipped')
 ensure(dots89().every((n,i)=>Math.round(n*1.25)===strong89[i]),'three dots')
 data.master=39;data.knownBooks=[39,142,143];data.support=[142,143];for(const j of data.knownBooks)data.practice[j]=14400
 ensure(venom45()===5&&rune(9)===0&&rune(7)===0&&passive2(142).includes('火招')&&passive2(143).includes('水招'),'name alignment')
 const low=library.filter(b=>b.grade<2)
 ensure(low.length===115&&low.every(b=>sigText46(b)&&skills[b.skill][2].includes(sigText46(b))),'115 signatures')
 for(const i of [24,39,60,120]){
  data.knownBooks=[i];data.master=i;data.support=[];data.bookRanks[i]=9;data.promoted2[i]=3;data.practice[i]=8800
  ensure(ready46(i)&&awake46(i)&&books[i]===title46(i)&&library[i].name===title46(i),'awakening '+i)
  data.master=0;data.inherit30=[i];ensure(!awake46(i)&&ready46(i),'inherit '+i)
  data.support=[i];ensure(awake46(i),'support '+i)
  data.bookRanks[i]=8;ensure(!ready46(i),'rank '+i)
 }
 data.master=24;data.knownBooks=[24,39,60];data.support=[39,60];data.inherit30=[]
 for(const i of data.knownBooks)data.bookRanks[i]=9
 reset89();shield45=0;h=hpMax();m=0
 heal46(100);ensure(shield45===65,'overflow')
 const target46={v:100000,max:100000,cell:2}
 en=[target46];t=0;battle=0;ward46(clock89,hpMax(),0)
 const ward=clock89.toxic46
 retaliation(0,ward,'');ensure(target46.poison55===1&&clock89.toxic46===0,'toxic')
 ensure(ward46(clock89,hpMax(),14999)===0&&ward46(clock89,hpMax(),15000)===ward,'renew')
 h=1;check46();ensure(h===1+Math.round(hpMax()*.4),'rescue')
 h=1;check46();ensure(h===1,'once')
 ensure(effect55(66)==='中毒'&&moveElement(51)==='木'&&effect55(110)==='燃燒','types')
 ensure(hit(false)===1&&hit(true)===1.4,'shock')
 ensure(new Set(low.map(b=>sigText46(b))).size===115&&low.every(b=>passive2(b.id).includes(sigText46(b))),'unique47')
 data.adventure25=null;data.zone=trail[0];data.crowns=[];data.passes74={0:2};data.allRoutes221=true;data.xp=0;data.realmIndex=0;data.realmSchema=11
 ensure(routeOpen(trail[23])&&!routeOpen(trail[24]),'cap47')
 ensure(more().includes('七界山河圖')&&more().includes('chart46()'),'button47')
 chart46();ensure(D.querySelectorAll('.big46 .pin46').length===7,'seven worlds')
 D.querySelector('.top46 button').click();ensure(D.querySelector('.atlas47')?.dataset.zone===String(data.zone),'locate')
 map47()
 ensure(D.querySelectorAll('.stop47').length===6&&D.querySelectorAll('.won47').length===2&&D.querySelectorAll('.atlas47 option').length===112,'map47')
 ensure(D.querySelector('.atlas47').scrollWidth<=D.clientWidth,'width47')
 for(const k of trail)for(let j=1;j<=5;j++)ensure(miniBossD(k,j).name&&boss201(k).name,'names47')
 map47(trail[24]);ensure(data.zone===trail[0]&&D.textContent.includes('超過境界'),'browse47')
 data.crowns=[0];data.adventure25={session:'duo'}
 remember47({session:'duo',zone:1,pass:5,cleared:false,maxZone47:24});map47()
 ensure(D.querySelector('.now47').textContent.includes('領地王')&&D.querySelectorAll('.won47').length===5,'team47')
})
console.log('OK dao42')
}finally{await b.close()}})()
