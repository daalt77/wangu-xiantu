import {spellElement47} from './elements47.mjs'
import {spellHits188} from './rules37.mjs'
import {weakHit44} from './path44.mjs'
const weak44=["火","水","雷","火","劍","雷","劍","水","劍","土","水","土","雷","木","空間","風","風","劍","風","水","火","風","土","風","火","雷","木","水","風","水","火","木","火","木","土","木","土","木","水","木","木","風","劍","風","木","土","風","空間","雷","木","土","雷","雷","水","土","雷","水","木","雷","木","土","雷","雷","土","空間","水","木","空間","雷","空間","空間","劍","火","空間","空間","劍","劍","雷","劍","木","空間","火","風","空間","火","木","火","風","火","風","火","空間","火","空間","土","火","劍","雷","劍","土","風","劍","水","土","劍","土","雷","水","劍","土","水","雷"]
import {path44} from './path44.mjs'
import {foeEvade44,foePower44,drain44,break44,shred44} from './control44.mjs'
import {armor44,ward44} from './dot44.mjs'
import {teamPeriod33} from './encounter.mjs'
import {boost29,confused44,defend37} from './battle-effects.mjs'
import rites from './rites.mjs'
import {depth,teamAttack28} from './encounter.mjs'

import {effects} from './catalog.mjs'

export function chiefState(r){
 const {slot,rite:id,realm:t}=r.fight
 // Legacy codex has only eight lengths. Continue its final rotation size.
 const n=Math.min(7,t)
 const pick=(len,stride)=>Array.from({length:len},(_,j)=>(id+j*stride)%30)
 const lord=slot===6
 return {lord,id,t,zone48:r.zone,phase:0,index:0,charge:0,spirit:lord?180:100,turn:0,
  acts:pick([1,2,2,3,3,3,4,5][n],t===6?13:t+4),
  traits:pick([1,1,2,2,2,3,3,4][n],t===7?13:t+8),
  cast:null,pulses:0,rush:0,sword:0,bad:{},history:[r.fight.enemies[0].hp],
  wait:1000,depth:depth(r.zone,slot)}
}
export const intervalBoss44=b=>b.lord?Math.round((b.id===10?1550:2250)/2/1.1025/(1+.08*b.rush+(b.id===10&&b.phase?.25:0)+(b.phase===2?.2:0))):875
function shield(b,e,p){
 if(b.lord&&b.zone48<=34)p=Math.min(p,.005)
 e.barrier=Math.min(Math.ceil(e.max*(10+2*b.t)/100),(e.barrier||0)+Math.ceil(e.max*p))
}
function heal(b,e,amount,now){
 if(!e.hp||b.stop>now||amount<=0||e.hp>=e.max)return
 if(b.lord&&b.zone48<=34)amount=Math.min(amount,e.max*.01)
 e.hp=Math.min(e.max,e.hp+Math.round(amount*(b.wound>now?.5:1)))
 if(b.lord&&b.traits.includes(4))shield(b,e,.06)
 if(b.lord&&b.traits.includes(24))b.rush=3
}
function summon(r,title,p,count){
 const young=title==='山狼'&&(r.zone===21||r.zone===25||r.zone===31)
 if(young){
  const b=r.fight.boss
  if(r.battleMs<(b.wolfDue48||0)||r.fight.enemies.some(x=>x.title===title&&x.hp))return
  p=.02;count=1;b.wolfDue48=r.battleMs+20000
 }
 if(title==='幻影'&&r.zone<=34){
  const b=r.fight.boss
  if(r.battleMs<(b.cloneDue48||0)||r.fight.enemies.some(x=>x.title===title&&x.hp))return
  p=.05;count=1;b.cloneDue48=r.battleMs+20000
 }
 const a=r.fight.enemies,max=Math.ceil(a[0].max*p)
 let left=(title==='山狼'?4:2)-a.filter(x=>x.title===title&&x.hp).length
 while(count-->0&&left-->0){
  let k=a.findIndex((x,j)=>j>=5&&!x.hp)
  if(k<0)k=a.length
  if(k>=9)break
  const cell=a[k]?.cell??[0,1,2,3,4,5,6,7,8].find(c=>!a.some(x=>x.cell===c))
  const period=teamPeriod33(Math.round((1800+k*115)*1.15),r.players.length===2,r.fight.slot)
  a[k]={summoned:true,title,cell,hp:max,max,period,wait:period,basic:young?Math.round(a[1].basic*.5):a[1].basic,force:a[1].force}
 }
}
export function cancel(b,e){
 if(b.cast!==null)e.wait=intervalBoss44(b)
 b.cast=null;b.pulses=b.charge=0
}
export function checkPhase(r){
 const b=r.fight.boss,e=r.fight.enemies[0]
 if(!b?.lord)return
 if(!e.hp&&!b.reborn&&b.traits.includes(13)){
   b.reborn=true;e.hp=Math.ceil(e.max*(r.zone<=34?.2:.4));cancel(b,e)
 }
 if(!e.hp){for(const x of r.fight.enemies)if(x.summoned)x.hp=0;return}
 if(!b.phase&&e.hp<=e.max*(b.id===10?.4:.5)){
   b.phase=1
   if(b.traits.includes(8)){delete e.dots;heal(b,e,.12*e.max,r.battleMs)}
   if(b.t>=4)shield(b,e,.1)
   if(b.t>=5)summon(r,'元嬰',.12,1)
 }
 if(b.t>=6&&e.hp<=e.max*.2)b.phase=2
 if(b.traits.includes(29))while((b.stone||0)<3&&e.hp<=e.max*(.75-.25*(b.stone||0))){
   b.stone=(b.stone||0)+1;shield(b,e,.15)
 }
}
const keys=['驅散','淨化','禁療','破盾','霸體','嘲諷','沉默','打斷','破甲','反制','分傷','重傷']
const replies={1:'驅散',2:'打斷',3:'淨化',4:'霸體',6:'破甲',8:'反制',9:'重傷',10:'驅散',11:'打斷',12:'淨化',13:'分傷',22:'破甲',28:'禁療',29:'嘲諷',129:'反制',132:'禁療',133:'淨化'}
export function replyKey43(a){
 if(!a?.id)return ''
 return replies[a.id]||(['失神','冰凍'].includes(effects[a.id][1])||a.kind===8&&effects[a.id][0]==='空間'?'打斷':
 ['破盾','重傷','破甲','沉默','分傷','淨化','嘲諷','打斷','反制','禁療','重傷','霸體','驅散','破盾','沉默'][a.kind]||keys[a.id%12])
}
export function reply(r,actor,a,event){
 const b=r.fight.boss,e=r.fight.enemies[0],now=r.battleMs
 const key=replyKey43(a)
 if(!key)return
 for(const foe of r.fight.enemies){
  if(!foe.hp||b&&foe===e||!event.hits.some(h=>h.cell===foe.cell&&!h.shared&&!h.spirit31))continue
  switch(key){
   case '驅散':foe.invUntil=foe.barrier=0;break
   case '破盾':foe.barrier=0;break
   case '禁療':foe.stop=now+6000;break
   case '重傷':foe.wound=now+8000;break
   case '破甲':break44(foe,a.id,now);foe.weak=Math.max(foe.weak||0,2);break
   case '嘲諷':foe.taunt=now+2000;foe.tank=actor;break
   case '反制':foe.counter=now+6000;break
   case '沉默':foe.silence=now+2000;break
   default:continue
  }
  event.reply=key
 }
 if(!b||!e.hp)return
 if(!['淨化','霸體','分傷','反制'].includes(key)&&!event.hits.some(x=>x.cell===e.cell))return
 event.reply=key
 switch(key){
 case '驅散':e.barrier=b.sword=b.rush=e.invUntil=0;break
 case '破盾':e.barrier=0;break
 case '淨化':b.bad={};break
 case '霸體':b.protect=now+5000;break
 case '禁療':b.stop=now+6000;break
 case '重傷':b.wound=now+8000;break
 case '破甲':break44(b,a.id,now);e.weak=Math.max(e.weak||0,2);break
 case '分傷':b.share=now+6000;b.guard=actor;break
 case '嘲諷':b.taunt=now+2000;b.tank=actor;break
 case '反制':b.counter=now+6000;break
 case '沉默':b.silence=now+2000;cancel(b,e);break
 case '打斷':cancel(b,e);break
 }
}
function units(r){
 return r.players.map((p,i)=>({p,i,slot:-1,max:p.build.maxHP})).concat(
 r.players.flatMap((x,i)=>x.pets.map(p=>({p,i,slot:p.slot,max:p.max})))).filter(x=>x.p.hp)
}
function volley(r,name,raw,all,emit,id=-1,rng=()=>.5,mitigate){
 const b=r.fight.boss,e=r.fight.enemies[0],now=r.battleMs,list=units(r)
 if(!list.length||!e.hp)return
 const target=list.find(x=>e.rage29>now&&x.i===e.tank29&&x.slot===-1)||list.find(x=>b.taunt>now&&x.i===b.tank&&x.slot===-1)||list[b.turn%list.length]
 const hits=[],rage=now<180000?0:1+Math.floor((now-180000)/10000)
 const scale=Math.min(1,.42+.15*b.t+.09*(b.depth-b.t))*(!b.lord&&r.players[0].build.rank>=b.t+2?.6:1)
 const outgoing=Math.round((b.t<=3?.5:1)*(b.lord?Math.round(Math.round(Math.round(raw*scale)*1.386)*(mitigate?.novice??1)):Math.round(raw*scale)))
 const base=foePower44(teamAttack28(b.lord&&[14,21,23,25,29,31,33,34].includes(r.zone)?Math.round(outgoing*(r.zone===25?.56:[14,34].includes(r.zone)?.7:r.zone===31?(name==="普攻"?.60:.75):.85)):outgoing,r.players.length===2,r.fight.slot),mitigate?.monster?.(e),spellHits188.has(name))
 if(e.confuse188>now){confused44(e,base,ev=>emit(ev,null),mitigate);return}
 for(const {p,i,slot,max} of all?[...list.slice(1),list[0]]:[target]){
  if(!p.hp||!e.hp)continue
  let d=base
  if(b.lord){
   let mult=(b.phase&&b.id!==10?1.15:1)*(b.reborn?(r.zone===23?1.15:1.5):1)*(1+(rage&&r.zone<=34?.15+.10*(rage-1):.2*rage))*(1+.08*b.depth)
   if(b.traits.includes(0))mult*=1+Math.floor((1-e.hp/e.max)*10)*([25,31].includes(r.zone)?.06:.12)
   if(b.traits.includes(5)&&b.bad.poison?.until>now)mult*=[29,33].includes(r.zone)?1.15:1.35
   if(b.traits.includes(20)&&b.bad.slow?.until>now)mult*=1.25
   if(b.traits.includes(17)&&r.fight.enemies.slice(1).some(x=>x.hp))mult*=r.zone===34?1.10:1.2
   if(p.hp<max*.3)mult*=b.traits.includes(19)?3:b.traits.includes(3)?2:1
   d=Math.round(d*mult)
  }
  const guard=r.players[b.guard]
  if(b.share>now&&guard&&guard!==p&&guard.hp>1){
    const part=Math.min(guard.hp-1,Math.floor(d*.35))
    guard.hp-=part;d-=part
    if(part)hits.push({i:b.guard,slot:-1,damage:part})
  }
  const hp=p.hp
  if(slot===-1)defend37(e,p,d,rng,ev=>emit(ev,i),name,mitigate,!all)
  else if(!e.daze||rng()>=.4){
   const owner=r.players[i],c=owner.build
   const agi=mitigate?.petAgi44?.(owner)??c.agility??0
   const dodge=foeEvade44(Math.min(.35,(c.gear?.mods?.petDodge79||0)/100+(73+agi)/1000),mitigate?.monster?.(e))
   const inherited=(spellHits188.has(name)?c.res47?.[spellElement47(name)]:c.guard37?.physical)||0
   if(rng()>=dodge)p.hp=Math.max(0,p.hp-Math.round(d*(all?.75:1)*(1-Math.min(75,Math.max(-100,inherited*.5+(p.id===23?30:0)+(owner.guarded46===true?25:owner.guarded46||0)))/100)))
  }
  hits.push({i,slot,damage:Math.max(0,hp-p.hp)})
  if(slot>=0&&!p.hp&&p.id===22&&!p.reborn){p.hp=Math.ceil(max*.3);p.reborn=true}
 }
 emit({enemy:e.cell,name,rite:id,incoming:hits},null)
}
function effect(r,id,power,rng){
 const b=r.fight.boss,a=r.fight.enemies,e=a[0],now=r.battleMs
 const bane=(key,ms,cap=1)=>{
   if(b.protect>now||r.players.some(p=>p.hp&&(p.buff29?.immune?.end>now||p.clean29>now))||rng()>=.45*(1-Math.max(0,...r.players.map(p=>p.build.kit31?.stats.異抗||0))/100))return
   const old=b.bad[key]
   b.bad[key]={start44:now,until:now+ms,count:Math.min(cap,1+(old?.until>now?old.count:0)),power,left:3}
 }
 switch(id){
 case 0:summon(r,'山狼',.055,2);break
 case 1:bane('burn',12000,4);break
 case 4:case 8:case 10:case 15:heal(b,e,e.max*({4:r.zone===18?.01:.08,8:.04,10:r.zone<=34?.0025:.02,15:[27,32].includes(r.zone)?.0025:r.zone===14?.01:.03})[id],now);break
 case 5:case 21:bane('poison',12000,[29,33].includes(r.zone)?3:5);if(id===21)bane('curse',6000);break
 case 6:bane('cuts',10000,8);break
 case 9:summon(r,'幻影',.3,2);break
 case 11:{const p=r.players[0],loss=Math.ceil(p.mp*([13,29,33].includes(r.zone)?.1:.2));p.mp-=loss
 if(b.traits.includes(11))heal(b,e,e.max*Math.min(.08,loss*.0012),now);break}
 case 12:case 28:bane('seal',id===12?4000:5000);break
 case 14:case 29:shield(b,e,id===14?.1:.08);break
 case 16:e.weak=0;break
 case 20:bane('slow',6000);break
 case 22:for(const x of a.slice(1))if(x.hp){x.hp=0;heal(b,e,e.max*.1,now)}break
 case 23:{const x=a.slice(1,5).find(x=>!x.hp)
 if(x){const {title,cell,max,period,basic,force}=x;a[a.indexOf(x)]={title,cell,max,period,basic,force,wait:period,hp:Math.ceil(max/2)}}break}
 case 24:heal(b,e,Math.min(e.max*.18,b.history[0]-e.hp),now);break
 case 26:e.invUntil=now+3000;break
 }
}
function erosion(r,emit){
 const b=r.fight.boss,now=r.battleMs
 for(const [key,d] of Object.entries(b.bad)){
  if(d.until<=now||!['burn','poison','cuts'].includes(key))continue
  const incoming=units(r).map(({p,i,slot,max})=>{
   const u=r.players[i],c=u.build
   const extra=(u.guarded46===true?25:u.guarded46||0)+100*boost29(u,'armor')+(u.spirit31?.guard?10:0)+(c.kit31?.stats?.減傷||0)
   const pts=(key==='poison'?c.toxinRes47:key==='burn'?c.res47?.火:c.guard37?.physical)||0
   const factor=1-Math.max(-100,Math.min(75,pts+extra))/100
   const damage=Math.min(p.hp,Math.round((b.t<=3?.5:1)*1.386*d.count*factor*(key==='poison'?30+15*b.t:Math.max(1,Math.round(key==='burn'?d.power*.2:max*.01)))))
   p.hp-=damage
   return {i,slot,damage}
  })
  emit({enemy:r.fight.enemies[0].cell,name:key,incoming},null)
  if(key!=='cuts'&&!--d.left)delete b.bad[key]
 }
}
export function field(r,emit,rng,mitigate){
 const b=r.fight.boss,e=r.fight.enemies[0]
 b.wait=1000
 if(!e.hp)return
 b.history.push(e.hp);if(b.history.length>9)b.history.shift()
 if(b.t>=3&&r.battleMs%15000===0){
   if(b.t===7)shield(b,e,.05)
   volley(r,'領域震盪',Math.max(Math.round(36*e.force),Math.round(105*(1+.1*b.depth))),true,emit,30,rng,mitigate)
 }
}
export function chiefTurn(r,rng,emit,blocked,bound,weak,sealed,mitigate){
 const b=r.fight.boss,e=r.fight.enemies[0],now=r.battleMs,slot=r.fight.slot
 if(blocked){cancel(b,e);return}
 if(bound||sealed||b.silence>now){if(b.cast!==null)cancel(b,e);if(bound)b.charge=0}
 const scale=(1+.10*b.depth)*weak
 if(b.cast===null){
  if(b.lord)erosion(r,emit)
  if(!r.players.some(x=>x.hp))return
  const base=b.lord?Math.min(215,155+(r.zone-1)*6):145+Math.min(25,(Math.round(b.depth*84)+1)*2)
  volley(r,'普攻',Math.round(base*scale),false,emit,-1,rng,mitigate)
  b.turn++
  b.spirit=Math.min(b.lord?180:100,b.spirit+(b.lord?25:12))
  b.charge=bound?0:Math.min(3,b.charge+1)
  if(e.freshVoid44)drain44(e,b)
  if(b.lord&&b.traits.includes(18))b.rush=Math.min(10,b.rush+1)
  e.wait=intervalBoss44(b)
  if(!e.hp||sealed||bound||b.silence>now||b.charge<(b.lord&&b.phase&&(b.id===10||b.t<4)?2:3)||b.spirit<(b.lord?90:50))return
  if(b.lord)b.cast=b.acts[b.index++%b.acts.length]
  if(b.counter>now){
   b.counter=0;cancel(b,e)
   const damage=Math.min(e.hp,Math.ceil(e.max*.035));e.hp-=damage
   emit({counter:true,hits:[{cell:e.cell,damage}]},null);return
  }
  if(b.lord){
   e.wait=rites[b.cast][1]
   emit({cast:b.cast,name:rites[b.cast][0],delay:e.wait},null);return
  }
  const pool=slot%2?[['追風雙擊',.57,true],['破山爪',1.12,false],['獵魂三噬',.42,true]]:
   [['瀾甲迴潮',.64,true],['攝靈嘯',.86,false],['裂石重擊',1.22,false]]
  const [name,pow,wide]=pool[b.index++%3]
  b.charge=0;b.spirit-=50
  if(!(e.confuse188>now)&&name==='攝靈嘯')r.players[0].mp=Math.max(0,r.players[0].mp-5)
  if(!(e.confuse188>now)&&name==='瀾甲迴潮'&&!e.weak&&weak===1)heal(b,e,Math.ceil(e.max*.035),now)
  const raw=2*Math.round(Math.round((20+5*slot+depth(r.zone,1)*4)*pow)*weak*e.force)
  volley(r,name,wide?Math.max(raw,Math.round(220*scale)):Math.round((510+Math.min(50,raw*.25))*scale),wide,emit,-1,rng,mitigate)
  return
 }
 const id=b.cast,[name,,pow]=rites[id]
 if(!b.pulses){
  b.spirit-=90;b.charge=0
  if(b.traits.includes(28))r.players[0].mp=Math.max(0,r.players[0].mp-10)
  if(id===10||id===15){b.pulses=id===10?5:3;e.wait=1000;return}
 }
 const raw=2*Math.round((60+b.depth*4)*pow*e.force*(1+b.sword*.12)*(id===10&&b.phase?1.3:1)*weak)
 if(!(e.confuse188>now))effect(r,id,raw,rng)
 volley(r,name,r.zone===1&&id===0?raw:Math.max(raw,Math.round((id===10||id===15?105:270)*scale)),true,emit,id,rng,mitigate)
 if(b.pulses&&--b.pulses){e.wait=1000;return}
 if(b.traits.includes(2))b.sword=Math.min(5,b.sword+1)
 b.cast=null;e.wait=intervalBoss44(b)
}

// Apply mitigation before recording actual HP loss. Pets never proc direct-hit traits.
export function incoming(r,e,d,actor,art,rng,hits,crit=false){
 const b=r.fight.boss,now=r.battleMs
 if(!b?.lord||e!==r.fight.enemies[0])return d
 const has=i=>b.traits.includes(i),guards=r.fight.enemies.slice(1).filter(x=>x.hp)
 const physical=!!art&&(!art.id||(!(art.id>=147&&art.id<=218||art.id>=22&&art.id<=29)&&/劍|刀|拳|掌|暗器|弓|鎚|槍/.test(art.school)))
 const direct=actor&&art&&!art.secondary44&&!art.pet44
 const el=art?.element??(!art||art.secondary44?'':art.id?effects[art.id]?.[0]:actor?.build.gear?.element)
 if((direct||art?.pet44)&&weakHit44(weak44[r.zone-1],el,art?.sword44||(!art?.divine44&&(art?.id?art.school:actor?.build.weapon)==='劍法')))d=Math.round(d*1.3)
 if(e.invUntil>now||has(9)&&rng()<(r.zone<=34?.05:.2)*guards.filter(x=>x.title==='幻影').length)return 0
 if(has(23)&&guards.length){
   const g=guards[0],damage=Math.min(g.hp,Math.round(d*.8))
   g.hp-=damage;d-=damage
   if(damage)hits.push({cell:g.cell,damage,shared:true})
 }
 const slot44=r.players?.indexOf(actor)??-1
 const timer=slot44===1?"lastPartner44":"lastDirect"
 if(direct&&b[timer]!==now){
   b[timer]=now;b.direct=(b.direct||0)+1
   if(b.direct%5===0){
     if(has(12)&&now>=(b.bellDue47||0)){shield(b,e,b.t<=2?.005:.07);if(b.t<=2)b.bellDue47=now+12000}
     if(has(14))e.invUntil=now+3000
   }
   const reflect=has(27)&&crit?.4:has(7)&&physical?(r.zone===34?.15:.35):0
   if(reflect&&now>=(b.reflectDue||0)){
     b.reflectDue=now+2000
     actor.hp=Math.max(0,actor.hp-Math.min(Math.ceil(d*reflect),Math.ceil(actor.build.maxHP*Math.min(.08,.03+.01*b.t))))
   }
 }
 return Math.max(0,Math.round(d))
}
