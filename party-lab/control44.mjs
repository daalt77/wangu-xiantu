import {lordGear44} from './encounter.mjs'; import {dexAim52,opposed52} from './rules37.mjs'
// All time values are combat milliseconds. One bar is one normal action interval.
export function speed44(e,now){
 return (e.age>0?.85:1)*(e.coldEnd29>now?1-.05*e.cold29:1)
}
export function resistance44(slot,special,index,elite){
 return index===0&&(slot||special)?(slot===6?.5:special?.7:.6):elite?.8:1
}
export function shred44(e,b,now){
 const x=b||e
 return Math.max(e.strongDiv44>now?.7:0,x.break>now?.4:0,x.strong44>now?.7:0,e.break29>now?.4:0,e.rage29>now?e.shred29||0:0)
}
export function break44(x,id,now){
 x.break=now+6000
 if(id===6||id===22)x.strong44=now+6000
}
export function hard44(e,now,period,resistance){
 let span=0,label=''
 function take(name,ms){if(ms>span){span=ms;label=name}}
 for(const [key,name] of [['ice55','冰凍'],['ice','冰凍'],['stun56','暈眩'],['stun37','暈眩']]){
  if(e[key]>0){take(name,period*1);e[key]=0}
 }
 // Timed freeze retain their effective expiry for other skills.
 for(const [key,name] of [['ice29','冰凍']]){
  if(e[key]>now&&e[key]!==e['applied'+key])take(name,e[key]-now)
 }
 if(!span)return 0
 const chain=resistance<=.7&&now-e.lastHard44<8000?Math.min(3,(e.chain44||0)+1):0
 e.lastHard44=now;e.chain44=chain
 const end=now+Math.round(span*resistance*[1,.7,.4,.2][chain])
 const added=Math.max(0,end-Math.max(now,e.ctrlUntil177||0))
 if(added){e.ctrlUntil177=end;e.ctrlName177=label}
 for(const [key,name] of [['ice29','冰凍']]){
  const old=e['applied'+key]||0
  if(name===label||e[key]>now&&e[key]!==old)e['applied'+key]=e[key]=Math.max(old,end)
 }
 return added
}

export function charged44(e,now){
 return e.voltEnd44>now?e.volt44||0:0
}
export function addVolt44(e,now,n=1){
 e.volt44=Math.min(5,charged44(e,now)+n)
 e.voltEnd44=now+8000
}
export function discharge44(e,now,attack){
 const stacks=charged44(e,now)
 e.volt44=e.voltEnd44=0
 return Math.round(attack*.4*stacks)
}
export function electric44(e,id,now,others){
 addVolt44(e,now,[2,11,16,24,105,130,173].includes(id)?2:1)
 if(id===16)e.paralysis=e.paralysis55=1
 if(id===61||id===171){
  const next=others.find(x=>x!==e&&(x.hp??x.v)>0)
  if(next)addVolt44(next,now)
 }
}
export function daze44(e,turns=3){
 if(!e.daze)e.drain44=true
 e.daze=Math.max(e.daze||0,turns)
}
export function drain44(e,boss){
 if(!e.drain44)return
 delete e.drain44
 if(boss)boss.charge=Math.max(0,(boss.charge||0)-1)
 else if(e.charge84)e.charge84--
}
export function miss44(e,now,dodge=0){
 return Math.min(.90,dodge+(e.daze?.4:0)+(e.blind29>now?.15:0))
}

// Legacy wisdom field stores DEX. Keep excess accuracy through the contest.
export function hitBudget44(wisdom,bonus=0){
 return Math.max(0,1+dexAim52(wisdom)+bonus)
}
export function defenses44(zone,slot,special,k,count,name){
 const patrol=!slot&&!special
 const chief=k===0&&!patrol,elite=patrol&&k===1&&count>=5
 const guard=zone===1?0:chief?15:elite||/護衛|近衛/.test(name)?10:0
 const dodge=chief?(slot===6?3:special?5:4):elite?3:zone===1?1:
  patrol&&/(影衛|鷹|靈猿)$/.test(name)?8:2
 return {guard,dodge:dodge/100}
}
// Effective enemy ratings are derived on demand, including summons and resumed rooms.
export function monster44(zone,realm,slot,special,k,count,name){
 const r=Math.max(0,realm||0),z=zone||1
 const chief=k===0&&!!(slot||special),elite=!slot&&!special&&k===1&&count>=5
 const type=(z+k)%3-1,quality=chief?4:elite?2:0
 const initial=defenses44(z,slot,special,k,count,name)
 // Native lord progression, independent of the attacking player.
 const lord=slot===6&&chief
 const [atk,armor,speed,aim]=lord?[[1.05,1.1,1.1,1.1],[1.15,1.25,1.25,1.25],[1.4,1.5,1.5,1.5],[2,2,2,2],[2.2,2.12,2.1,2.1],[2.4,2.22,2.2,2.2]][Math.max(0,Math.min(5,r-5))]:[1,1,1,1]
 const gear=lord?lordGear44(r):[],armorBonus=lord?(1+(gear.find(g=>g.slot==='armor')?.pct||0)/100)*(r>=7?1.12:1)*(1+Math.max(0,Math.min(19,zone-93))/190):1,attack47=lord&&r>=7?1.08*(r===8?1.21:1):1
 const agi=Math.round(initial.dodge*1000*speed),base=100+2*r+quality
 const lateLord47=lord&&r>=7,pen47=lateLord47?Math.round(5+10*(Math.min(10,r)-7)/3):0
 const baseDef47=Math.round((20*r*(1+.12*type)+quality)*armor*armorBonus)
 const elemental47=Math.min(60,Math.round((r*2+quality)*armorBonus))+(lateLord47?8:0)
 const stats={pen47,poisonRes47:Math.min(75,2*r+quality+(lateLord47?5:0)),base,str:Math.round((base+3*type)*atk*attack47),int:Math.round((base-3*type)*atk*attack47),
  def:lateLord47?Math.round(baseDef47*1.2):baseDef47,allRes47:elemental47,res47:Object.fromEntries(["空間","風","雷","金","木","水","火","土"].map((el,j)=>[el,Math.min(75,elemental47+(j===(z+k)%8?8:0))])),
  gear,agi,dex:Math.round((r*4+quality*2)*aim),guard:initial.guard,dodge:agi/1000}
 if(slot===6&&k>0&&k<=4&&['護衛','弓手','咒師','近衛'].includes(name)){
  const owner=monster44(zone,realm,6,false,0,count,'')
  for(const key of ['str','int'])stats[key]+=Math.round(owner[key]*.18)
  stats.def+=owner.def*.5
  stats.allRes47+=owner.allRes47*.5
  for(const key in stats.res47)stats.res47[key]+=owner.res47[key]*.5
 }
 if(lord||(!slot&&!special)){
  for(const key of ['str','int','def','agi','dex','guard','allRes47','poisonRes47'])stats[key]*=1.05
  stats.dodge=stats.agi/1000
  for(const key in stats.res47)stats.res47[key]=Math.min(75,stats.res47[key]*1.05)
 }
 stats.mind=chief?4*r+quality*2:0
 if(chief&&!special&&slot>=1&&slot<=6&&r>=2){
  stats.bossScale73=1.05
  stats.def*=stats.bossScale73
  stats.int*=stats.bossScale73
 }
 return stats
}
export function enemyBasic59(power,realm,name){
 return realm>=2&&(!name||name==='普攻')?Math.round(power*1.10):power
}
export function foePower44(d,m,magic,ordinary=false){
 // Map scaling already includes level and class. Apply specialization and the intrinsic lord multiplier once.
 return m?Math.round(d*(magic?m.int:m.str)/m.base*(m.bossScale73&&!ordinary?1.10:1)):d
}
export function foeEvade44(dodge,m){return opposed52(dodge,dexAim52(m?.dex),1)}
export function foePierce44(physical,base,typed,body){
 return Math.min(100,Math.max(base||0,physical?body||0:0)+(typed||0))
}
export function foeRating44(m,physical){return physical?m.def/20:0}
export function beastSkill44(kind,alive){return kind===12&&alive?1.3:1}
export function extraBook44(active,roll){return active&&roll()<.2?1:0}
export function evade44(e,rate=e.dodge44||0){
 return Math.max(0,rate-(e.daze?.20:0))
}
export function aim44(chance,e,rate){
 return opposed52(chance,evade44(e,rate),1)
}

// Each tier row is the full effective bonus, not a delta.
export function voidDodge44(id){return [0.10,0.10,0.15,0.20,0.20][id-44]||0}
export function voidTurns44(id){return id>=45&&id<=48?4:3}
export function voidDamage44(id,dazed){return dazed?(id===48?1.3:id===47?1.3:1):1}
export function voidHeal44(max){return Math.ceil(max*.02)}
// One bit per defender, cleared on the attacker's next normal turn.
export function voidEvade44(e,id,slot,rng){
 if(id<46||id>48||!Number.isInteger(id))return false
 if(rng()<.3){
  daze44(e,4)
  e.freshVoid44=true
 }
 if(id!==48||((e.voidMask44||0)&(1<<slot)))return false
 e.voidMask44=(e.voidMask44||0)|(1<<slot)
 return true
}
export function endDaze44(e){
 if(e.daze&&!e.freshVoid44)e.daze--
 delete e.freshVoid44
}
