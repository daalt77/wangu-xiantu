import {shield79,pierce77} from './lord77.mjs'
import {ailment72,bonus72} from './ailment72.mjs'
import {foeApply74} from './foe74.mjs'
import {replyTargets73,resetShortest73,saveArt73,blockArt73,guardArt73,petPower73,rules73,respond73,enemy73} from './skills73.mjs'
import {leechHit47,spellElement47,resist47} from './elements47.mjs'
import {spring46,toxic46,rescue46} from './path44.mjs'
import {giftBuff44} from './divine44.mjs'
import {harmony76,directGuard47,swiftDelta44,petEl44,petScale44,thorns44,path44,pathFactor44,pathBonus44,bodyHit44,bodyDefense44,goldGuard45,goldAbsorb45,gust44,wind44,wardAbsorb44,frostHit44} from './path44.mjs'
import {enemyBasic59,foePower44,discharge44,voidDodge44,voidDamage44,voidTurns44,voidHeal44,voidEvade44,endDaze44,addVolt44,charged44,electric44,daze44,miss44} from './control44.mjs'
import {resisted47,schedulePoison47,agePoison47,cap44,add44,value44,context44,tick44} from './dot44.mjs'
import {opposed52,bossAim51,guardedDamage42,shock37,guardCheck37,counter37,spellHits188} from './rules37.mjs'
import {petBuff50,petBonus50,growth29,inherit29,cast29,routes29,titles29,level29} from './beast29.mjs'
import {pets,effects} from './catalog.mjs'
const mod=(c,k)=>c.gear?.mods?.[k]??0
const petTuning21=[[2640,27],[2000,9],[2440,20],[1880,7],[2200,14],[2760,29],[2080,13],[1960,11],[2120,16],[2600,26],[2480,21],[2160,17],[2040,10],[1840,6],[2320,18],[2400,23],[2280,19],[2520,25],[1920,8],[2240,12],[2360,15],[2560,24],[2680,22],[2720,28]]
export function petTempo21(id){return petTuning21[id]??(id===24?[2820,32]:[1760,12])}
const active=(p,id)=>p.pets?.find(u=>u.id===id&&u.hp>0)
export function clampHeal(p,v,bonus=false,kind='regen51'){
 if(!p.hp)return 0
 const a=spring46(p.hp,p.build.maxHP,p.shield||0,Math.round(v*(1+(p.build.gear?.mods?.regen57||0)/100)),p.build.spring46||bonus)
 if(kind&&a.hp>p.hp)p[kind]=(p[kind]||0)+a.hp-p.hp
 p.hp=a.hp
 if(p.build.spring46)p.shield=a.shield
 return a.over
}
export function low46(p){
 const before=p.hp
 if(p.build.spring46)p.hp=rescue46(p,p.hp,p.build.maxHP,()=>{p.sealed=false;p.clean29=(p.time29||0)+3000;p.purge46=true})
 if(p.hp>before)p.regen51=(p.regen51||0)+p.hp-before
}
const mana=(p,v)=>{p.mp=Math.min(p.build.maxMP,p.mp+v)}
const proc=(c,rng,bonus=0)=>rng()<Math.min(.95,bonus+(c.status42??(.45+(c.kit31?.stats.異常命中||0)/100+.1*Number(!!c.focus)+(c.mind||0)/(300+(c.mind||0))*.35)))
import {bossPierce62,armor59,unload59} from './rules37.mjs'
export function startPets(p){
 p.armor59={}
 const c=p.build,wis=42+(c.wisdom||0)
 const own=inherit29(c.maxHP||0,(c.attack||0)+(c.gear?.attack||0),c.maxMP||0)
 p.pets=(c.companions||[]).map((id,slot)=>{
   const scale=growth29(level29(c,id))*(1+(c.study?.[id]||0)*.05)*(c.petBoost?1.5:1)
   const max=Math.round((360+own.hp+Math.round(mod(c,'petLife79')+(102+(c.root||0))*.8+wis))*scale)
   return {slot,id,name:routes29[id][level29(c,id)],stage29:level29(c,id),scale,max,hp:max,charge:0,goal42:c.dao42?.includes(119)?2:3,wait:petTempo21(id)[0],
    atk:own.atk+Math.round(mod(c,'petAtk79')+(151+(c.strength||0)+(c.magic||0))*.06+wis*.18),
    heal:own.heal+Math.round(mod(c,'petHeal79')+(58+(c.mind||0))*.08+wis*.2)}
 })
 p.shield=Math.round((mod(c,"shield79")+(c.maxHP||0)*Math.min(30,mod(c,"openPct57"))/100)*(1+mod(c,"ward57")/100))+(active(p,14)?petHeal(active(p,14),c.maxHP*.05):0)
 p.ward=false;p.revived37=false;p.guardTurns37=0;p.blockUntil37=0;p.eyesUntil37=0;delete p.guard31
}
export function factor(p,a,e){
 const c=p.build,b=c.physique,i=a.id,el=effects[i][0]
 const keys=[i?'art79':'basic79']
 if([6,7,8].includes(i))keys.push('blood79')
 if(i>=147&&i<219||i>=22&&i<30)keys.push('bone79')
 if(el)keys.push('e79'+el)
 if(i&&b===20&&(el==='火'||el==='水'))keys.push(el==='火'?'e79水':'e79火')
 if(e.hp>.8*e.max)keys.push('opening79')
 if(e.weak)keys.push('weak79')
 if(e.chief)keys.push('boss79')
 const body=(1+giftBuff44(p,el,p.time29))*pathFactor44(b,i,el,(i?a.school:c.weapon)==='劍法')
 const pet=active(p,({空間:12,雷:15,水:21})[el])?1.1:1
 return frostHit44(b,e,p.time29)*voidDamage44(b,e.daze)*(i&&c.skill37?1.05:1)*(c.daze37&&(e.daze||e.daze29>p.time29)?1.35:1)*body*pet*(active(p,8)&&a.school==='劍法'?1.1:1)*(1+keys.reduce((v,k)=>v+mod(c,k),0)/100)
}
export function stack(c,e,key,rng,base=c.attack+(c.gear?.attack||0)||0,count=1,left=3,forced=false){
 if(!e.hp)return
 if(key==='poison')base=(c.physBase47??base)+mod(c,'toxinFlat47')/10+(c.physique===12?(c.maxHP||0)*.05:0)
 const bonus=({fire:(path44(c.physique).cap||0)+(c.dao42?.includes(112)?1:0),bleed:c.bleedStyle||0,poison:Math.floor(mod(c,'venom184'))})[key]+(c.extraCap?.[key]||0)
 const d=(e.dots??={})[key]??={values:[]}
 add44(d,key,cap44(key,bonus,c.physique),count,Math.round(value44(key,base,c.rank,c.strongDot,mod(c,'e79火')+(path44(c.physique).火||0),c.fireRune||0)*(c.awake89?1.25:1)*(key==='poison'?(1+((c.venom45||0)+mod(c,'dotAmp47'))/100)*(c.toxin46?1.3:1):1)*(key==='poison'&&c.gu45?1.25:key==='fire'&&c.flame45?1.5*(e.chief||e.special45?1.25:1):1)),c.physique,c.owner44)
 if(key==='poison'&&e.now47!=null)schedulePoison47(d,e.now47,mod(c,'toxinCut47'),mod(c,'dotLife47'))
 if(c.toxin46&&key==='poison'&&d.values.length>=d.cap)e.full46=c.owner44??0
}
export function onHit(c,a,e,v,rng,first=true,now=0,others=[],discharged=false,sig={}){
 if(!e.hp)return
 const i=a.id,[el,type]=effects[i],n=c.strongDot?2:1,rates=c.rates42?.[i]

 const ctrl=(c.control46||0)+(c.signatures46?.[i]?.control||0)/100
 if(type==='燃燒')stack(c,e,'fire',rng,v,n)
 else if(type==='中毒')stack(c,e,'poison',rng,v,n*(i===132?3:1))
 else if(!discharged&&type==='感電')electric44(e,i,now,others)
 else if(type==='冰凍'&&proc(c,rng,ctrl))e.ice=1
 else if(type==='衰弱')e.frail=2
 else if(type==='禁錮'&&proc(c,rng,ctrl))e.bind=2
 if(c.fist37&&a.school==='拳法'&&proc(c,rng,ctrl)&&rng()<.25)e.stun37=1
 if(c.finger37&&a.school==='指法'&&proc(c,rng,ctrl)&&rng()<.25)e.bind=2
 const plus=bonus72(c)
 if(ailment72(rng,plus,i&&c.venom45?(c.venomChance46??.3):0,(c.gear?.mods?.dotChance47||0)/100,first?rates?.dart/100:0))stack(c,e,'poison',rng,v,i&&c.venom45?n:1)
 if(ailment72(rng,plus,sig.shock/100))addVolt44(e,now)
 if(i&&ailment72(rng,plus,c.ignite43?1:c.fireRune?.3:0,sig.burn/100))stack(c,e,'fire',rng,v,n)
 const bonus=(c.control46||0)+(c.chess46?.2:0)+(c.signatures46?.[i]?.control||0)/100
 if(c.music43&&a.school==='琴法'||c.dazeRune&&rng()<Math.min(.95,c.dazeRune/100+bonus)||
    c.sword43&&(a.school==='劍法'||i&&c.skill37)&&rng()<Math.min(.95,.25+bonus)||
    (type==='失神'||a.kind===8&&el==='空間')&&proc(c,rng,bonus))daze44(e,c.long43?4:voidTurns44(c.physique))
 if(c.age43)e.age=3
 if(first){
  if(ailment72(rng,plus,rates?.cutDot/100))stack(c,e,'bleed',rng,v)
  if(rates?.expose&&rng()*100<rates.expose)e.weak=Math.max(e.weak||0,2)
  const turns=i===233||i===22?3:a.kind===2||i===6||i===14?2:0
  if(turns)e.weak=Math.max(e.weak||0,turns)
 }
}
const petHeal=(u,v)=>Math.round(v+u.heal*u.scale)
export function after(p,a,foes,hits,rng,mitigate,over=0,healed=false,mpHit44=p.mp){
 const c=p.build,b=c.physique,i=a.id,el=effects[i][0]
 if(b===20&&i&&p.hp){
  const heal=harmony76(p,el,c.maxHP)
  if(heal)clampHeal(p,heal)
 }
 if(i===48||effects[i][1]==='護盾')p.shield=Math.max(p.shield,Math.min(Math.round(c.maxHP*.4),p.shield+Math.round(c.maxHP*.12*(1+mod(c,"ward57")/100))))
 if(i&&[25,47,48].includes(b)){mana(p,10);if(b===48)clampHeal(p,voidHeal44(c.maxHP))}
 const card=path44(b),now=p.time29||0,attack=c.attack+(c.gear?.attack||0)
 const struck=new Set(hits.filter(h=>!h.shared&&!h.spirit31).map(h=>h.cell))
 const extra=(e,raw,label,physical=false)=>{
  if(!e?.hp||!raw)return
  const kind=physical?{id:0,school:'拳法',secondary44:true}:null
  const n=absorb(e,mitigate?mitigate(e,raw,p,kind,hits):raw)
  e.hp-=n;hits.push({cell:e.cell,damage:n,spirit31:label})
 }
 if(i&&card.fast&&healed)p.fast=true
 if(i&&card.over&&over)extra(foes.find(e=>e.hp),Math.round(over*card.over/100),'聖泉溢療',true)
 if(i&&el==='風'&&card.gust)gust44(p,now,true)
 if(![3,8,133].includes(i)&&struck.size){
  if(card.regen&&!(b===17&&[5,7].includes(i)))clampHeal(p,Math.ceil(c.maxHP*card.regen/100))
  const added=pathBonus44(b,c.maxHP,b===7?mpHit44:c.maxMP,c.rank,c.all47)
  for(const e of foes)if(e.hp){
   const dot=(key,n=1)=>stack(c,e,key,rng,attack,n,3,true)
   if(card.ignite&&el==='火')dot('fire')
   if(!struck.has(e.cell))continue
   extra(e,added,card.hpHit?'長青附傷':'霸泉附傷',true)
   if(!e.hp)continue
   bodyHit44(b,i,el,e,now,rng,{
    dot,volt:n=>addVolt44(e,now,n),layers:key=>e.dots?.[key]?.values.length||0,
    consume:()=>{const d=e.dots.fire;d.values.pop();d.bypass?.pop();d.owners44?.pop();if(!d.values.length)delete e.dots.fire},
    refresh:()=>{e.dots.bleed.left=4},
    hit:(pct,label)=>extra(e,Math.round(attack*pct/100),label)
   })
  }
 }
 if(active(p,0))mana(p,Math.round(c.maxMP*.01))
 if(active(p,2))clampHeal(p,petHeal(active(p,2),c.maxHP*.01))
 if(active(p,6)&&p.mp<c.maxMP/2)mana(p,Math.round(c.maxMP*.02))
 for(const u of p.pets)if(u.hp){
   const old51=u.hp
   if(active(p,10)&&[9,10].includes(u.id))u.hp=Math.min(u.max,u.hp+petHeal(active(p,10),u.max*.02))
   if(active(p,20))u.hp=Math.min(u.max,u.hp+petHeal(active(p,20),u.max*.01))
   u.regen51=(u.regen51||0)+u.hp-old51
 }
}
export function partyPets50(party,event,amount,extra){
 party.forEach((p,i)=>{
  for(const pet of p.pets||[]){
   if(!pet.hp)continue
   const before=pet.hp
   const n=typeof amount==='function'?amount(pet):amount
   if(n>0)pet.hp=Math.min(pet.max,before+n)
   if(pet.hp>before)(event.heals50??=[]).push({i,slot:pet.slot,amount:pet.hp-before})
   extra?.(pet)
  }
 })
}
export function expireCarp62(p,now){
 const a=p.carp62
 if(!a||a.end>now)return
 p.build={...p.build,maxHP:a.hp,maxMP:a.mp}
 p.hp=Math.min(p.hp,a.hp);p.mp=Math.min(p.mp,a.mp)
 delete p.carp62
}
function carp(x,pct,time){
 expireCarp62(x,time)
 const a=x.carp62??={hp:x.build.maxHP,mp:x.build.maxMP,pct:0}
 a.pct=Math.max(pct,a.pct);a.end=time+8000
 x.build={...x.build,maxHP:Math.round(a.hp*(100+a.pct)/100),maxMP:Math.round(a.mp*(100+a.pct)/100)}
}
export function petAct(p,u,enemies,rng,mitigate,party=[p],now=0){
 const live=enemies.filter(e=>e.hp).sort((a,b)=>a.hp-b.hp)
 if(!u.hp||!live.length)return null
 const c=p.build,id=u.id,e=live[0],ready=u.charge>=((c.dao42?.includes(119)?2:3)-(u.fast50?1:0))
 if(ready)u.fast50=false
 u.charge=ready?0:u.charge+1
 let v=ready?(pets[id]?.[2]||40):petTempo21(id)[1]
 const event={pet:id,slot:u.slot,name:ready?titles29[id][u.stage29||0]:'普攻',hits:[]}
 const power=(x,d,primary=false)=>{
   const boost=id===1&&x.hp<=x.max/2?1.2:id===4&&x.dots?.fire?1.25:id===7&&x.weak?1.3:id===13&&primary?1.5:id===16&&charged44(x,now)?1.4:id===19&&x.dots?.poison?1.35:1
   const base=c.attack+(c.gear?.attack||0)
   const agi=Math.round(c.agility*(1+.05*gust44(p,now))*(1+giftBuff44(p,'agi',now)))
   const delta=path44(c.physique).swift?inherit29(0,base+swiftDelta44(c.physique,agi,c.agility),0).atk-inherit29(0,base,0).atk:0
   return Math.round(1.5*petScale44(id,c.rank)*(d+u.atk+delta)*(1+(c.kit31?.stats.靈獸攻擊||0)/100)*boost*u.scale*(1+.08*(c.petStyle||0)+(c.rank>=5?.1:0))*(c.petPower?1.09:1)*(1+(c.petRune||0)/100))
 }
 const hit=(x,d,primary=false)=>{
   const crit=petBonus50(u,'crit',now)>0&&rng()<petBonus50(u,'crit',now)
   const raw=petPower73(p.s73,x,Math.round(power(x,d,primary)*(crit?1.5:1)),ready,now,c.attack+(c.gear?.attack||0),n=>mana(p,n),c.maxMP)
   const damage=absorb(x,mitigate?mitigate(x,raw,null,{id:1,school:"靈獸",element:petEl44[id],pet44:true},event.hits):raw)
   x.hp-=damage
   event.hits.push({cell:x.cell,damage,...(crit?{crit:true}:{})})
 }
 if(!ready){hit(e,v,true);return event}
 const l=u.stage29||0
 const heal=(x,d,flat)=>{
  if(!x.hp)return
  const before=x.hp
  clampHeal(x,flat?Math.round(d):petHeal(u,d),false,null)
  ;(event.heals50??=[]).push({i:party.indexOf(x),amount:x.hp-before})
 }
 cast29({statusBonus:bonus72(p.build),id,l,foes:live,p,party:party.filter(x=>x.hp),now,rng,
  hit:(x,d)=>{if(!x.hp)return 0;const before=x.hp;hit(x,Math.round(d*(1+(u.growth29||0))),true);return before-x.hp},
  max:x=>x.build.maxHP,heal,carp,petBuff50:(k,v,end)=>partyPets50(party,event,0,pet=>petBuff50(pet,k,v,end)),
  petGroup50:(n,flat=true)=>partyPets50(party,event,flat?n:x=>petHeal(u,x.max*n)),
  deer50:(base,end)=>{
   party.forEach((member,i)=>{
    for(const pet of member.pets||[]){
     if(!pet.hp)continue
     const before=pet.hp
     pet.hp=Math.min(pet.max,before+petHeal(u,pet.max*base))
     if(end)pet.deerUntil50=end
     if(pet.hp>before)(event.heals50??=[]).push({i,slot:pet.slot,amount:pet.hp-before})
    }
   })
  },alive:x=>x.hp>0,boss:x=>x.chief,stunned:x=>charged44(x,now),ratio:x=>x.hp/x.build.maxHP,
  dot:(x,k,n)=>stack(c,x,k,rng,power(x,38),n,3,true),layers:(x,k)=>x.dots?.[k]?.values.length||0,clear:(x,k)=>{if(x.dots)delete x.dots[k]},
  mp:(x,f,fast)=>{x.mp=Math.min(x.build.maxMP,x.mp+Math.round(f*x.build.maxMP));if(fast)x.fast=true},
  buff:(x,k,v,end)=>{if(k==='shield')x.shield+=Math.round(x.build.maxHP*v*(1+(x.build.gear?.mods?.ward57||0)/100));else(x.buff29??={})[k]={v,end:Number.isFinite(end)?end:1e9}},
  status:(x,k,d)=>{if(k==='shock')addVolt44(x,now);else if(k==='paralyze')x.paralysis=1;else if(k==='daze')daze44(x,voidTurns44(c.physique));else if(k==='age')x.age=3;else if(k==='frail'||k==='weak')x[k]=Math.max(2,x[k]||0);else x[k+'29']=now+d},
  taunt:(x,d,v)=>{x.rage29=now+d;x.tank29=party.indexOf(p);x.shred29=v},
  clean:(x,all)=>{delete x.foe74;x.sealed=false;x.clean29=now+(all?3000:1000)},
  revive:()=>{const y=party.find(x=>!x.hp);if(y&&!p.revive29){y.hp=Math.ceil(y.build.maxHP*.3);p.revive29=true}},
  leech:d=>{const old=u.hp;u.hp=Math.min(u.max,old+Math.round(d));if(u.hp>old)(event.heals50??=[]).push({i:party.indexOf(p),slot:u.slot,amount:u.hp-old,kind:'吸血'})},grow:()=>u.growth29=Math.min(.3,(u.growth29||0)+.05),
  steal:x=>{p.shield+=x.barrier||0;x.barrier=0}
 })
 return event
}
export function boost29(p,k){const a=p.buff29?.[k];return a?.end>p.time29?a.v:0}
export function defend37(e,p,d,rng,emit,name='',mitigate,single=true,rite=-1,protect=0){

 const armorState=p.armor59??={},armorMod=k=>mod(p.build,k)
 const now=p.time29||0,g=p.build.guard37,stats=p.build.kit31?.stats||{}
 if(p.foe74)d=Math.round(d*(1+.05*charged44(p.foe74,now)))
 d=Math.round(d*(e.weakenDiv44>now?1-e.weakenPct44:1));const power=Math.round(d*(e.rage29>now?1.1:1))
 const magic=spellHits188.has(name)
 
 const dodge=(p.s73?.dodge?.08:0)+(e.miss73?e.missPct73:0)+((p.fan45||0)/100+giftBuff44(p,"avoid",now)+(p.build.agility||0)*((1+.05*gust44(p,now))*(1+giftBuff44(p,'agi',now))-1)/1000+voidDodge44(p.build.physique)+boost29(p,'dodge')+(g?.dodge??((stats.閃避||0)/100))+(active(p,11)?.05:0)+(p.eyesUntil37>now?.25:0)+(p.spirit31?.dodge?.15:0))
 const forced=p.forceDiv44||p.ward||p.guardTurns37>0
 let firstRoll44
 const monster51=mitigate?.monster?.(e),slot51=monster51?.slot51||e.bossSlot51
 const evade51=giftBuff44(p,'windDodge',now)+opposed52(dodge-(p.foe74?.daze?.2:0),bossAim51(slot51,monster51),p.build.physique===30?.75:.6)
 const roll=guardCheck37(g||{disabled:path44(p.build.physique).noGuard,limit:90,base:(stats.格擋||0)+(path44(p.build.physique).guard||0),spell:0},magic,(p.s73?.guardTurns?p.s73.guardBonus:0)+(p.s73?.guard?10:0)+giftBuff44(p,'guard',now)+(p.blockUntil37>now?20:0)+100*boost29(p,'block'),forced,miss44(e,now,evade51),()=>{const x=rng();firstRoll44??=x;return x},slot51,monster51)
 const counterDiv=(n,name)=>{
  if(!n||!e.hp)return
  const hits=[],damage=absorb(e,mitigate?mitigate(e,n,p,null,hits):n)
  e.hp-=damage;hits.push({cell:e.cell,damage});emit({counter:true,name,hits})
 }
 const state73=p.s73??={},shield73=p.shield
 const respond=(evade,block,loss)=>{
  guardArt73(state73,evade,block,loss,Math.max(0,(shield73||0)-(p.shield||0)),p.build.attack+(p.build.gear?.attack||0),g?.def||0,p.build.maxHP,now,{
   shield:p.shield,reset:()=>resetShortest73(p.cooldown73),send:(id,n)=>{
    const hits=[]
    for(const foe of replyTargets73(id,e,mitigate?.foes||[e])){
     const damage=absorb(foe,mitigate?mitigate(foe,Math.round(n),p,null,hits):Math.round(n))
     foe.hp-=damage;hits.push({cell:foe.cell,damage})
    }
    if(hits.length)emit({counter:true,name:rules73[id].name,hits})
   },heal:n=>{if(p.hp)clampHeal(p,Math.round(n))},mpMax:p.build.maxMP,mana:n=>mana(p,n),dot:(key,n)=>stack(p.build,e,key,rng,p.build.attack,n,3,true),cold:()=>{e.cold29=Math.min(5,(e.coldEnd29>now?e.cold29:0)+1);e.coldEnd29=now+8000}
  })
  respond73(state73,evade,block,loss,p.build.attack+(p.build.gear?.attack||0),g?.def||0,p.build.maxHP,shield73>0&&!p.shield,(id,n)=>{
  if(id===336)e.confuse188=now+2000
  const rate=p.build.rates42?.[0],crit=rng()*100<(rate?.crit||0);if(crit)n*=rate?.mult??1.5
  const hits=[]
  for(const foe of id===337&&mitigate?.foes||[e])if(foe.hp){
   const damage=absorb(foe,mitigate?mitigate(foe,Math.round(n),p,{id,school:rules73[id].school},hits):Math.round(n))
   foe.hp-=damage;hits.push({cell:foe.cell,damage})
  }
  if(hits.length)emit({counter:true,name:rules73[id].name,hits})
 })}
 if(roll==='完全閃避'){
  respond(true,false,0)
  if(p.build.physique===48&&firstRoll44<evade51)clampHeal(p,voidHeal44(p.build.maxHP))
  if(p.build.physique===30&&firstRoll44<evade51){const before=p.hp;p.hp=wind44(p,p.build.maxHP,now,p.hp);p.regen51=(p.regen51||0)+p.hp-before;if(e.hp&&rng()<.2)counterDiv(2*Math.round(p.build.agility*(1+.05*gust44(p,now))*(1+giftBuff44(p,'agi',now))),'疾風反擊')}
  if(p.evadeDiv44){p.evadeDiv44=false;counterDiv(2*(p.build.attack+(p.build.gear?.attack||0)),'歸墟反擊')}
  p.guard31='閃'
  if(firstRoll44<dodge&&e.hp&&voidEvade44(e,p.build.physique,mitigate?.slot44?.(p)??0,rng)){
   const hits=[],raw=p.build.attack+(p.build.gear?.attack||0)
   const damage=absorb(e,mitigate?mitigate(e,raw,p,null,hits):raw)
   e.hp-=damage;hits.push({cell:e.cell,damage})
   emit({counter:true,name:'虛空反擊',hits})
  }
  return false
 }
 const blocked=roll==='格擋'
 if(blocked){p.forceDiv44=false;counterDiv(giftBuff44(p,'counter',now),'金剛反擊');p.guard31='格';p.ward=false}
 let incoming
 if(g){
  const pts=(p.windWard73>now&&spellElement47(name)==="風"?5:0)+(state73.earthGuard&&!magic?8:0)+(magic?p.build.res47?.[spellElement47(name)]||0:(g.physical||0)*(state73.defence?1.2:1))+(path44(p.build.physique).dr||0)+100*boost29(p,'armor')+(stats.減傷||0)+(p.spirit31?.guard?10:0)+(p.guarded46===true?25:p.guarded46||0)
  incoming=resisted47(power,pts,p.build.physique,p.hp,p.build.maxHP,p.thunderEnd44>now,monster51?.rank77!=null?pierce77(monster51,name,magic,pts):bossPierce62(slot51,name,magic,g.physical,monster51?.pen47,monster51?.bossScale73))
 }else incoming=protect29(e,p,Math.round(d*(1-(p.guarded46||0)/100)),rng,true)
 if(state73.reduceTurns){incoming=Math.round(incoming*(1-state73.reduce));state73.reduceTurns=0}
 const before=p.hp
 const card=path44(p.build.physique),atk=p.build.attack+(p.build.gear?.attack||0)
 const loss44=bodyDefense44(p.build.physique,e,now,rng,unload59(p.build.physique,blocked?guardedDamage42(incoming):incoming,p.build.maxHP),{
  atk,volt:n=>addVolt44(e,now,n),discharge:()=>discharge44(e,now,atk),
  burn:()=>stack(p.build,e,'fire',rng,atk,1,3,true),
  hit:(n,label)=>{
   if(!e.hp)return
   const hits=[],damage=absorb(e,mitigate?mitigate(e,n,p,{id:1,school:'雷系',element:'雷',secondary44:true},hits):n)
   if(p.build.physique===38)leechHit47(p,p.hp,p.build.maxHP,Math.min(e.hp,damage),38,'雷',false,false,p.build.leech47)
   e.hp-=damage;hits.push({cell:e.cell,damage});emit({counter:true,name:label,hits})
  }
 })
 receive(e,p,loss44,emit,d=>{
  const a=armor59(armorState,now,p.hp,p.build.maxHP,d,blocked,armorMod,rng)
  if(a.thorn)counterDiv(a.thorn,'荊棘玄甲')
  if(a.shield)p.shield=Math.max(p.shield,Math.min(Math.floor(p.build.maxHP*.15),p.shield+a.shield))
  return a
 },monster51?.rank77)
 if(!p.hp&&card.save&&!p.saved44){p.saved44=true;p.hp=Math.ceil(p.build.maxHP*card.save/100)}
 const taken=before-p.hp
 respond(false,blocked,taken)
 if(blocked){
  if(p.hp&&p.build.dao42?.includes(115)){
   const burst=goldGuard45(p,p.build.maxHP),hits=[]
   if(burst)for(const foe of mitigate?.foes||[e])if(foe.hp){
    const hit=absorb(foe,mitigate?mitigate(foe,burst,p,null,hits):burst)
    foe.hp-=hit;hits.push({cell:foe.cell,damage:hit})
   }
   if(hits.length)emit({counter:true,name:'金身護道',hits})
  }
  
  if(p.hp&&g){
   clampHeal(p,g.hp)
   p.mp=Math.min(p.build.maxMP,p.mp+g.mp)
  }
  const ev={counter:true,guard37:true,zero56:taken<=0,name:'格擋反擊',hits:[]}
  const shock=p.build.physique===4?thorns44(g?.def??102+(p.build.root||0),g?.def??102+(p.build.root||0)):shock37(p.build.physique,power,p.build.root||0)
  if(shock)for(const foe of (p.build.physique===4&&mitigate?.foes||[e])){
   if(!foe.hp)continue
   const hit=absorb(foe,mitigate?mitigate(foe,shock,p,null,ev.hits):shock)
   foe.hp-=hit;ev.hits.push({cell:foe.cell,damage:hit,shock37:true})
  }
  const rate=p.build.rates42?.[0]
  const chance=Math.min(80,(rate?.crit??stats.暴擊??0)+(p.eyesUntil37>now?25:0)+(active(p,17)?5:0)+100*boost29(p,'crit'))
  const crit=!!state73.spear||!!(e.hp&&chance>0&&rng()*100<chance);state73.spear=0
  const base89=counter37(power,g?.def??Math.max(0,102+(p.build.root||0)),p.build.maxHP,g?.strong,g?.boost)+Math.round((g?.def||0)*armorMod("counter59")/1000)
  const raw=Math.round(Math.round(blockArt73(e,base89)*(1+armorMod("staffCounter73")/100+(state73.riposte?.4:0))*(p.build.awake89?1.25:1)*(crit?(rate?.mult??1.5):1))*(crit?1+boost29(p,'critical'):1))
  const damage=e.hp?absorb(e,mitigate?mitigate(e,raw,p,null,ev.hits,crit):raw):0
  e.hp-=damage

  ev.hits.push({cell:e.cell,damage,...(crit?{crit:true}:{})});emit(ev)
 }
 if(p.build.reflect37&&taken>0&&e.hp){
  const hits=[],raw=Math.ceil(taken*.05)
  const damage=absorb(e,mitigate?mitigate(e,raw,p,null,hits):raw)
  e.hp-=damage;hits.push({cell:e.cell,damage});emit({counter:true,name:'移花接木',hits})
 }
 if(taken>0&&p.hp>0&&e.hp>0&&p.build.suanni48&&rng()<.2){
  const hits=[],raw=Math.max(1,Math.round(atk*.7*p.build.suanni48))
  const art={id:1,school:'雷系',element:'雷',secondary44:true}
  const damage=absorb(e,mitigate?mitigate(e,raw,p,art,hits):raw)
  e.hp-=damage;hits.push({cell:e.cell,damage})
  emit({counter:true,name:'狻猊雷擊',hits})
 }
 if(p.hp&&rite<0)foeApply74(p,e.title,name,power,now,rng,(stats.異抗||0)+(p.build.gear?.mods?.status57||0),
  p.clean29>now||p.buff29?.immune?.end>now||protect>now||p.protect74>now,monster51,()=>{p.swings=Math.max(0,(p.swings||0)-1)})
 if(!p.hp&&g?.strong&&!p.revived37){p.revived37=true;p.hp=Math.ceil(p.build.maxHP*.2)}
}
export function protect29(e,p,d,rng,checked=false){
 const now=p.time29||0
 const stats=p.build?.kit31?.stats
 if(stats){
  const dodge=(stats.閃避||0)+(p.spirit31?.dodge?15:0)
  if(!checked&&dodge&&rng()*100<dodge){p.guard31='閃';return 0}
  if(!checked&&stats.格擋&&rng()*100<stats.格擋){p.guard31='格';d=guardedDamage42(d)}
  d*=Math.max(.1,1-((stats.減傷||0)+(stats.物防||0)/2+(p.spirit31?.guard?10:0))/100)
 }
 const evade=checked?0:boost29(p,'dodge')+(e.blind29>now?.15:0)
 if(evade&&rng()<evade)return 0
 return Math.round(d*(1-boost29(p,'armor'))*(e.rage29>now?1.1:1))
}
export function absorb(e,amount){
 const lost=Math.min(amount,e.barrier||0)
 if(lost)e.barrier-=lost
 return Math.min(e.hp,amount-lost)
}
export function confused44(e,power,emit,mitigate){
 const hits=[],raw=Math.min(e.hp,Math.max(1,Math.round(power*.5)))
 const loss=absorb(e,mitigate?mitigate(e,raw,null,null,hits):raw)
 e.hp-=loss
 hits.push({cell:e.cell,damage:loss})
 emit({name:'混亂',counter:true,hits})
}
export function enemyTurn(e,p,rng,emit,chief=null,casting=false,mitigate){
 if(!casting){e.blast44=e.purple44=false;e.voidMask44=0;delete e.freshVoid44}
 if(!casting)
 for(const key of ['poison','fire','bleed']){
   const d=e.dots?.[key]
   if(!d||!e.hp||d.next47)continue
   const ctx=mitigate?.dot44?.(e)??context44(e,null,p.time29||0,0,e.chief)
   const {damage,shield}=tick44(key,d,ctx)
   e.barrier=shield
   if(key==="fire")mitigate?.burn44?.(d)
   e.hp-=damage
   emit({dot:key,hits:[{cell:e.cell,damage}]})
   if(!(key==='poison'?agePoison47(d):--d.left))delete e.dots[key]
   if(e.chief)mitigate?.phase44?.()
 }
 if(!e.hp)return
 if(!casting)enemy73(e)
 const blocked=!!(e.stun37||e.ice||!casting&&(e.paralysis||e.shock29>p.time29)&&rng()<.4)
 const bound=!!e.bind||e.bind29>p.time29,scale=e.frail?.75:1,sealed=!!e.locked
 for(const k of casting?(blocked?['stun37','ice']:[]):['stun37','locked','ice','paralysis','bind','frail','weak'])if(e[k])e[k]--
 if(chief){chief(blocked,bound,scale,sealed);if(!casting)endDaze44(e);return}
 const d=enemyBasic59(foePower44(Math.round(e.basic*scale*(mitigate?.novice??1)*(mitigate?.earlyBoss48&&(e.special45||e.chief)?.5:1)),mitigate?.monster?.(e),false),mitigate?.realm59)
 if(!blocked&&e.confuse188>p.time29)confused44(e,d,emit,mitigate)
 else if(!blocked&&!mitigate?.petFirst64?.(d))defend37(e,p,d,rng,emit,"",mitigate)
 endDaze44(e)
}
export function receive(e,p,d,emit,armorHook=null,rank79){
 d=shield79(d,rank79)
 const start50=d
 if(p.build.spring46)d=toxic46(p,p.build.maxHP,p.time29||0,d,()=>stack(p.build,e,'poison',()=>0,undefined,1,5,true))
 d=wardAbsorb44(p,d,p.time29)
 p.shield??=0
 const absorbed=Math.min(d,p.shield)
 p.shield-=absorbed;d-=absorbed;d=goldAbsorb45(p,d);p.absorbed50=start50-d
 d=shield79(d,rank79,true)
 for(const id of [9,5]){
   const u=active(p,id)
   if(!u)continue
   const share=Math.min(u.hp,Math.round(d*(id===9?.30:.20)))
   u.hp-=share;d-=share
 }
 d=directGuard47(p.build.physique,d,p.build.maxHP,p.mp,n=>{p.mp-=n},p.hp,p.thunderEnd44>p.time29)
 if(boost29(p,'reflect'))e.hp=Math.max(0,e.hp-Math.round(d*.15))
 if(p.hp&&p.hp<=d&&boost29(p,'rescue')&&!p.rescued29){d=p.hp-1;p.rescued29=true}
 d=saveArt73(p.s73,p.hp,d,p.mp,p.build.maxMP,n=>p.mp-=n)
 if(p.candle73&&d){p.candle73=false;clampHeal(p,Math.round(p.build.maxHP*.05))}
 if(e.rootHeal73&&e.bind)clampHeal(p,Math.round(p.build.maxHP*.01))
 if(e.weakWard73&&e.frail)p.shield+=Math.round(p.build.maxHP*.01)
 const result59=armorHook?.(d);p.hp=Math.max(0,p.hp-(result59?.loss??d));if(result59?.heal&&p.hp)clampHeal(p,result59.heal);low46(p)
}
