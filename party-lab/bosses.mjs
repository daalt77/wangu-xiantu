import {ailment72,bonus72} from './ailment72.mjs'
import {foeKind74,foeApply74} from './foe74.mjs'
import {basicBonus206,lordInterval67,rite65,basic79,shield79,lord77,race77,speed77,charge77} from './lord77.mjs'
import {add44,cap44,value44,schedulePoison47,pulsePoison47} from './dot44.mjs'
import {pathFactor44} from './path44.mjs'
import {spellElement47} from './elements47.mjs'
import {bossPierce62,bossAim51,bossBreak51,spellHits188} from './rules37.mjs'
import {weakHit44} from './path44.mjs'
const weak44=["火","水","雷","火","劍","雷","劍","水","劍","土","水","土","雷","木","空間","風","風","劍","風","水","火","風","土","風","火","雷","木","水","風","水","火","木","火","木","土","木","土","木","水","木","木","風","劍","風","木","土","風","空間","雷","木","土","雷","雷","水","土","雷","水","木","雷","木","土","雷","雷","土","空間","水","木","空間","雷","空間","空間","劍","火","空間","空間","劍","劍","雷","劍","木","空間","火","風","空間","火","木","火","風","火","風","火","空間","火","空間","土","火","劍","雷","劍","土","風","劍","水","土","劍","土","雷","水","劍","土","水","雷"]
import {path44} from './path44.mjs'
import {charged44,enemyBasic59,foePower44,drain44,break44,shred44} from './control44.mjs'
import {armor44,ward44} from './dot44.mjs'
import {teamPeriod33} from './encounter.mjs'
import {petBonus50,petAbsorb50} from './beast29.mjs'
import {boost29,confused44,defend37} from './battle-effects.mjs'
import rites from './rites.mjs'
import {depth,teamAttack28} from './encounter.mjs'

import {effects} from './catalog.mjs'

function manual54(id,slot){
 return [0,11,143,7,143,3][slot]||3
}
function build55(z,id){
 const pos=(z-1)%16+1,world=Math.floor((z-1)/16),late=pos>=14,advanced=z>=17
 const main=({0:11,1:142,2:3,3:7,4:143,5:40,6:7,7:11,8:7,9:3,10:143,11:59,12:59,13:142,14:11,15:59,17:7,18:3,21:41,23:59})[id]??3
 const primary=advanced?({3:65,7:66,11:68,59:92})[main]??main:main
 const books=[primary],multi=[1,4,5,7,9,10,11,12,13,15,21,23].includes(id)
 if(z>=33)books.push([40,41].includes(main)?82:multi?(primary===92?68:92):[2,17].includes(id)?114:90)
 if(z>=81)books.push([65,66,68,92].find(x=>!books.includes(x)))
 const body=z<9?-1:({0:26,1:13,2:39,4:21,10:21,13:13,18:26})[id]??1
 const sign=z<17?-1:[0,3,5,6,8,9,17,21].includes(id)?24:[1,4,10,12,13,23].includes(id)?11:0
 const special=({0:17,5:z>16?5:null,11:11,13:13,17:17})[id]
 return {books55:books,book54:primary,body55:body,sign55:sign,traits:late&&special!=null?[special]:[],half55:z<9?0:Math.min(.1,(2+world+(pos===16?2:0))/100)}
}
function runeCore54(basic,low,el,attack,finish,fist,fire,water){
 return attack+(low?finish:0)+(basic?fist:el==='火'?fire:el==='水'?water:0)
}
function runeRole56(basic,low,yellow,mystic,earth){
 return (basic&&yellow?8:0)+(low&&mystic?6:0)+(!basic&&earth?4:0)
}
function runeGrade56(g){return 3+3*g}
function bookHit56(b,id,target,now,base,rng,short=0){
 if(!b?.books55||id<0||id>=30||!(base>0))return
 const gu=b.books55.includes(82),venom=b.books55.filter(x=>x===40||x===41).length
 if(!gu&&!venom)return
 const state=(b.venom56??={})[target]??={values:[]}
 let n=0
 if(gu&&state.cast56!==b.cast56){state.cast56=b.cast56;n++}
 if(venom&&ailment72(rng,bonus72(b),.30*venom))n++
 if(!n)return
 const value=Math.round(value44('poison',base,0,false,0,0)*poison55(b)*(b.lord===false?1:b.zone48===101?.55:[88,90].includes(b.zone48)?.65:1))
 const prior59=state.values.length
 add44(state,'poison',cap44('poison',(gu?5:0)+Number(b.active77==='毒'),-1),n,value,-1)
 schedulePoison47(state,now,0)
 if(short)for(let j=prior59;j<state.ttl47.length;j++)if(j>=0)state.ttl47[j]=Math.max(1,Math.floor(3*(1-short/100)))
}
function bookTick56(b,key,now,hp,max,res){
 const d=b.venom56?.[key]
 return d?.values.length?pulsePoison47(d,now,{hp,max,monster:{poisonRes47:res||0}}):0
}
function chiefBook54(book,name,hp,max,b,id){
 const basic=!name||name==='普攻',el=basic?'':spellElement47(name)
 const has=n=>b?.books55?b.books55.includes(n):book===n
 const group=id===-2?name==='斷岳・震波':[1,4,5,7,9,10,11,12,13,15,16,20,21,22,23,24,25,27,28,30].includes(id)
 const bonus=runeCore54(basic,hp<=max/2,el,has(65)?6:has(3)?3:0,has(66)?6:has(7)?3:0,has(68)?6:has(11)?3:0,has(142)?runeGrade56(0):0,has(143)?runeGrade56(1):0)
 const role=runeRole56(basic,hp<=max/2,[3,7,11,40,41,59,142].some(has),[65,66,68,90,92,143].some(has),false)
 const shape=group?(has(92)?6:has(59)?3:0):has(90)?6:0
 const sword=!basic&&id!==-2&&(has(114)||/劍/.test(name))
 return (1+(bonus+shape+role)/100)*(has(114)&&!basic&&id!==-2?1.05:1)*(has(82)&&[5,21].includes(id)?1.25:1)*pathFactor44(b?.body55??-1,!basic,el,sword)
}
function poison55(b){return (b.books55?.includes(82)?1.25:1)*(b.books55?.some(x=>x===40||x===41)?1.03:1)}
function blood55(b,str,rng,now){
 const n=b.sign55,r=b.r??b.t
 if(!(n>=0))return null
 const rate=[25,32,40,50,62,75,88,91,94,97,100][r]
 if(rng()*10000>=(n===24?35:n===11?22:25)*rate)return null
 const power=[35,42,50,58,68,78,89,92,95,98,100][r]
 return {title:n===24?'赤鬃獅・裂喉':n===11?'斷岳・震波':'萬鈞・追擊',wide:n===11,amount:Math.round((n===24?42+(86+str)*.2:n===11?32:46)*power/100)*(n===24&&(b.bad.血>now||b.bad.cuts?.until>now)?2:1)}
}
export function chiefState(r){
 const {slot,rite:id,realm:t}=r.fight
 // Legacy codex has only eight lengths. Continue its final rotation size.
 const n=Math.min(7,t)
 const pick=(len,stride)=>Array.from({length:len},(_,j)=>(id+j*stride)%30)
 const lord=slot===6
 return {lord,id,t,kind68:lord?race77(r.fight.enemies[0].title):null,zone48:r.zone,phase:0,index:0,charge:0,spirit:lord?180:100,turn:0,
  acts:pick([1,2,2,3,3,3,4,5][n],t===6?13:t+4),
  ...(lord?build55(r.zone,id):{book54:manual54(id,slot),traits:[]}),
  cast:null,pulses:0,rush:0,sword:0,bad:{},history:[r.fight.enemies[0].hp],
  wait:1000,depth:depth(r.zone,slot)}
}
export const intervalBoss44=b=>b.lord?Math.round(lordInterval67(b)/speed77(b)/(1+.08*b.rush+(b.id===10&&b.phase?.25:0)+(b.phase===2?.2:0))):875
function shield(b,e,p){if(e.noBuff73){if(e.noBuff73===148)e.daze=Math.max(e.daze||0,1);e.noBuff73=0;return}
 if(b.lord&&b.zone48<=34)p=Math.min(p,.005)
 e.barrier=Math.min(Math.ceil(e.max*(10+2*b.t)/100),(e.barrier||0)+Math.ceil(e.max*p))
}
function healBudget53(b,max,amount){
 return b.zone48>=64?Math.min(amount,Math.max(0,Math.floor(max*.35)-(b.healed53||0))):amount
}
function heal(b,e,amount,now){
 if(!e.hp||b.stop>now||amount<=0||e.hp>=e.max)return
 if(b.lord&&b.zone48<=34)amount=Math.min(amount,e.max*.01)
 const old51=e.hp
 e.hp=Math.min(e.max,e.hp+healBudget53(b,e.max,Math.round(amount*(b.wound>now?.5:e.wound73?1-(e.woundPct73||.4):1))))
 if(e.hp===old51)return
 b.healed53=(b.healed53||0)+e.hp-old51
 e.regen51=(e.regen51||0)+e.hp-old51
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
  const chief=a[0];chief.spawn51=(chief.spawn51||0)+1;chief.minion51=title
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
   b.reborn=true;e.hp=Math.ceil(e.max*(r.zone<=34?.2:r.zone===64?.25:.4));cancel(b,e)
 }
 if(!e.hp){for(const x of r.fight.enemies)if(x.summoned)x.hp=0;return}
 if(!b.active77&&e.hp<=e.max/2){
   b.active77=race77(e.title)
   if(b.active77==='甲')e.barrier=(e.barrier||0)+Math.ceil(e.max*.1)
 }
 if(e.hp<=e.max/2&&b.half55&&!b.halfUsed55){
   b.halfUsed55=true
   e.barrier=Math.min(Math.ceil(e.max*(10+2*b.t)/100),(e.barrier||0)+Math.ceil(e.max*b.half55))
 }
 if(!b.phase&&e.hp<=e.max*(b.id===10?.4:.5)){
   b.phase=1
   if(b.traits.includes(8)){delete e.dots;heal(b,e,.12*e.max,r.battleMs)}

   if(b.t>=5)summon(r,'元嬰',.12,1)
 }
 if(b.t>=6&&e.hp<=e.max*.2)b.phase=2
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
 if(key==='淨化')for(const p of r.players||[])delete p.foe74
 if(key==='霸體')for(const p of r.players||[])p.protect74=now+5000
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
function petHit64(r,e,{p,i,slot},d,name,all,rng,mitigate,id=-1){
 const now=r.battleMs
 let landed56=false
  if(!e.daze||rng()>=.4){
   const owner=r.players[i],c=owner.build
   const agi=mitigate?.petAgi44?.(owner)??c.agility??0
   const monster51=mitigate?.monster?.(e)
   const dodge=petBonus50(p,"dodge",now)+Math.min(.35,(c.gear?.mods?.petDodge79||0)/100+(73+agi)/1000)
   const inherited=(spellHits188.has(name)?c.res47?.[spellElement47(name)]:c.guard37?.physical)||0
   if(rng()>=Math.max(0,dodge-bossAim51(r.fight.slot,monster51))){
    landed56=true;const armor=100*petBonus50(p,'armor',now)
    let loss=Math.round(d*(1+.05*charged44(p.foe74||{},now))*(all?.75:1)*(1-Math.max(-100,Math.min(75,inherited*.5+armor+(p.id===23?30:0)+(owner.guarded46===true?25:owner.guarded46||0))-bossPierce62(r.fight.slot,name,spellHits188.has(name),inherited*.5+(p.id===23?30:0),monster51?.pen47,monster51?.bossScale73))/100))
    const block=Math.max(0,petBonus50(p,'block',now)-bossBreak51(r.fight.slot,monster51)/100)
    if(block&&rng()<block)loss=Math.round(loss/5)
    p.absorbed50=Math.min(loss,p.shield31||0)
    loss=Math.min(p.hp,shield79(petAbsorb50(p,shield79(loss,monster51?.rank77)),monster51?.rank77,true))
    p.hp-=loss
    if(p.hp&&id<0&&foeKind74(e.title,name)!=='daze')foeApply74(p,e.title,name,d,now,rng,(c.kit31?.stats?.異抗||0)+(c.gear?.mods?.status57||0),
     petBonus50(p,'immune',now)||owner.clean29>now||r.fight.boss?.protect>now,monster51)
    e.hp=Math.max(0,e.hp-Math.round(loss*petBonus50(p,'reflect',now)))
   }
  }
 return landed56
}
export function patrolPet64(r,e,d,rng,emit,mitigate){
 const pets=units(r).filter(x=>x.slot>=0)
 if(!pets.length)return false
 const x=pets[(e.petTurn64||0)%pets.length],{p,i,slot}=x,hp=p.hp
 e.petTurn64=(e.petTurn64||0)+1
 p.absorbed50=0
 const landed=petHit64(r,e,x,d,'普攻',false,rng,mitigate)
 const damage=hp-p.hp
 if(!p.hp&&p.id===22&&!p.reborn){p.hp=Math.ceil(p.max*.3);p.reborn=true}
 emit({enemy:e.cell,name:'普攻',incoming:[{i,slot,damage,...(!landed?{defense56:'閃避'}:{}),absorbed50:p.absorbed50}]},null)
 return true
}
function volley(r,name,raw,all,emit,id=-1,rng=()=>.5,mitigate){
 const b=r.fight.boss,e=r.fight.enemies[0],now=r.battleMs,list=units(r)
 if(!list.length||!e.hp)return
 const pets=list.filter(x=>x.slot>=0)
 const rite=b.lord&&id>=0&&id<30?rite65(id,b.phase):null
 const forced=list.find(x=>e.rage29>now&&x.i===e.tank29&&x.slot===-1)||list.find(x=>b.taunt>now&&x.i===b.tank&&x.slot===-1)
 const focus=rite?.single&&(id===3||id===19)?list.reduce((x,y)=>x.p.hp/x.max<=y.p.hp/y.max?x:y):null
 const target=forced||focus||(name==='普攻'&&pets.length?pets[b.turn%pets.length]:list[b.turn%list.length])
 const hits=[],rage=now<180000?0:1+Math.floor((now-180000)/10000)
 const scale=Math.min(1,.42+.15*b.t+.09*(b.depth-b.t))*(!b.lord&&r.players[0].build.rank>=b.t+2?.6:1)
 const outgoing=Math.round((b.t<=3?.5:1)*(b.lord?Math.round(Math.round(Math.round(raw*scale)*1.386)*(mitigate?.novice??1)):Math.round(raw*scale)))
 b.mind=mitigate?.monster?.(e)?.mind||0
 const ref=rite?"普攻":name
 const base=enemyBasic59(foePower44(teamAttack28(b.lord&&[14,21,23,25,29,31,33,34].includes(r.zone)?Math.round(outgoing*(r.zone===25?.56:[14,34].includes(r.zone)?.7:r.zone===31?(ref==="普攻"?.60:.75):.85)):outgoing,r.players.length===2,r.fight.slot),mitigate?.monster?.(e),spellHits188.has(ref),id===-1&&name==="普攻"),r.fight.realm,ref)*(rite?rite.rate*(1+b.sword*.12)*(id===10&&b.phase?1.3:1):1)
 if(e.confuse188>now){confused44(e,base,ev=>emit(ev,null),mitigate);return}
 const targets=all?[...list.slice(1),list[0]]:Array.from({length:rite?.hits||1},(_,j)=>id===2&&!forced?list[j%list.length]:target)
 for(const {p,i,slot,max} of targets){
  if(!p.hp||!e.hp)continue
  let d=base*chiefBook54(b.book54,name,p.hp,max,b,id)
  if(b.lord){
   let mult=(b.active77==='龍'&&name&&name!=='普攻'?1.2:1)*(b.reborn?(r.zone===23?1.15:1.5):1)*(1+(rage&&r.zone<=34?.15+.10*(rage-1):.2*rage))*(1+.08*b.depth)
   if(b.traits.includes(0))mult*=1+Math.floor((1-e.hp/e.max)*10)*([25,31].includes(r.zone)?.06:.12)
   if(b.traits.includes(5)&&b.bad.poison?.until>now)mult*=[29,33].includes(r.zone)?1.15:1.35
   if(b.traits.includes(20)&&b.bad.slow?.until>now)mult*=1.25
   if(b.traits.includes(17)&&r.fight.enemies.slice(1).some(x=>x.hp))mult*=r.zone===34?1.10:1.2
   if(p.hp<max*.3)mult*=b.traits.includes(19)?3:b.traits.includes(3)?2:1
   d*=mult*lord77(b.t,r.players.length===2).atk*basic79(b.t,ref,r.players.length===2)
  }
  d=Math.round(d)+basicBonus206(b.t,r.fight.slot,id,name)
  const guard=r.players[b.guard]
  if(b.share>now&&guard&&guard!==p&&guard.hp>1){
    const part=Math.min(guard.hp-1,Math.floor(d*.35))
    guard.hp-=part;d-=part
    if(part)hits.push({i:b.guard,slot:-1,damage:part})
  }
  const hp=p.hp
  p.absorbed50=0
  let landed56=false
  if(slot===-1)landed56=defend37(e,p,d,rng,ev=>emit(ev,i),name,mitigate,!all,id,b.protect)!==false
  else landed56=petHit64(r,e,{p,i,slot},d,name,all,rng,mitigate,id)
  if(landed56&&!(b.protect>now)&&!(p.clean29>now)&&!(p.buff29?.immune?.end>now))bookHit56(b,id,i+'_'+slot,now,d,rng,slot<0?p.build?.gear?.mods?.short59:0)
  hits.push({i,slot,...(!landed56?{defense56:'閃避'}:hp===p.hp&&!p.absorbed50&&p.guard31!=='格'?{defense56:'抵消'}:{}),damage:Math.max(0,hp-p.hp),...(p.absorbed50?{absorbed50:p.absorbed50}:{})})
  if(slot>=0&&!p.hp&&p.id===22&&!p.reborn){p.hp=Math.ceil(max*.3);p.reborn=true}
 }
 emit({enemy:e.cell,name,rite:id,incoming:hits},null)
}
function effect(r,id,power,rng){
 const b=r.fight.boss,a=r.fight.enemies,e=a[0],now=r.battleMs
 const bane=(key,ms,cap=1)=>{
   if(b.protect>now||r.players.some(p=>p.hp&&(p.buff29?.immune?.end>now||p.clean29>now)) )return
   const toxic=key==='poison'&&b.books55?.includes(82)
   const miss=!['burn','cuts','poison'].includes(key)&&rng()>=Math.min(.95,(b.active77==='靈'?.60:.45)+bonus72(b))*(1-Math.max(0,...r.players.map(p=>(p.build.kit31?.stats.異抗||0)+(p.build.gear?.mods?.status57||0)))/100)
   if(miss)return
   if(toxic)cap+=5
   if(key==='poison'&&b.active77==='毒')cap++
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
 case 11:{let loss=0
 for(const p of r.players)if(p.hp>0){
  const amount=Math.ceil(p.mp*([13,29,33].includes(r.zone)?.1:.2))
  p.mp-=amount;loss+=amount
 }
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
   if(slot<0&&now>=d.until-(d.until-d.start44)*(c.gear?.mods?.short59||0)/100)return {i,slot,damage:0}
   const extra=(u.guarded46===true?25:u.guarded46||0)+100*(slot<0?boost29(u,'armor'):petBonus50(p,'armor',r.battleMs))+(u.spirit31?.guard?10:0)+(c.kit31?.stats?.減傷||0)
   const pts=(key==='poison'?(c.toxinRes47||0)+(p.toxinWard73>now?10:0):key==='burn'?c.res47?.火:c.guard37?.physical)||0
   const factor=1-Math.max(-100,Math.min(75,pts+extra))/100
   const damage=Math.min(p.hp+(slot<0?0:p.shield31||0),Math.round((b.t<=3?.5:1)*1.386*d.count*factor*(key==='poison'?poison55(b)*(30+15*b.t):Math.max(1,Math.round(key==='burn'?d.power*.2:max*.01)))))
   const taken=slot<0?damage:petBonus50(p,'immune',r.battleMs)?0:petAbsorb50(p,damage)
   p.hp-=taken
   return {i,slot,damage:taken,...(damage>taken&&slot>=0&&!petBonus50(p,'immune',r.battleMs)?{absorbed50:damage-taken}:{})}
  })
  emit({enemy:r.fight.enemies[0].cell,name:key,incoming},null)
  if(key!=='cuts'&&!--d.left)delete b.bad[key]
 }
}
export function field(r,emit,rng,mitigate){
 const b=r.fight.boss,e=r.fight.enemies[0]
 b.wait=1000
 if(!e.hp)return
 if(b.venom56){
  const incoming=[]
  for(const {i,slot,p,max} of units(r)){
   const loss=bookTick56(b,i+'_'+slot,r.battleMs,p.hp,max,(r.players[i].build.toxinRes47||0)+(p.toxinWard73>r.battleMs?10:0))
   if(!loss||p.buff29?.immune?.end>r.battleMs)continue
   const damage=Math.min(p.hp,slot<0?loss:petAbsorb50(p,loss))
   p.hp-=damage;incoming.push({i,slot,damage})
  }
  if(incoming.length)emit({enemy:e.cell,name:'功法中毒',incoming},null)
 }
 b.history.push(e.hp);if(b.history.length>9)b.history.shift()
 if(b.t>=3&&r.battleMs%15000===0){

   volley(r,'領域震盪',Math.max(Math.round(36*e.force),Math.round(105*(1+.1*b.depth))),true,emit,30,rng,mitigate)
 }
}
import {bossMove51} from './rules37.mjs'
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
  if(b.lord&&e.hp&&!(e.confuse188>now)){
   const proc=blood55(b,mitigate?.monster?.(e)?.str||0,rng,now)
   if(proc)volley(r,proc.title,proc.amount,proc.wide,emit,-2,rng,mitigate)
  }
  b.turn++
  b.spirit=Math.min(b.lord?180:100,b.spirit+(b.lord?25:12))
  b.charge=bound?0:Math.min(3,b.charge+1)
  if(e.freshVoid44)drain44(e,b)
  if(b.lord&&b.traits.includes(18))b.rush=Math.min(10,b.rush+1)
  e.wait=intervalBoss44(b)
  if(!e.hp||sealed||bound||b.silence>now||b.charge<(b.lord?charge77(b):3)||b.spirit<(b.lord?90:50))return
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
  const [old,power,wide]=pool[b.index++%3]
  const move=bossMove51(e.title,old),name=move?.name||old,pow=move?.power??power
  b.charge=0;b.spirit-=50
  if(!(e.confuse188>now)&&name==='攝靈嘯')r.players[0].mp=Math.max(0,r.players[0].mp-5)
  if(!(e.confuse188>now)&&name==='瀾甲迴潮'&&!e.weak&&weak===1)heal(b,e,Math.ceil(e.max*.035),now)
  const raw=2*Math.round(Math.round((20+5*slot+depth(r.zone,1)*4)*pow)*weak*e.force)
  volley(r,name,wide?Math.max(raw,Math.round(220*scale)):Math.round((510+Math.min(50,raw*.25))*scale),wide,emit,-1,rng,mitigate)
  return
 }
 const id=b.cast,[name,,pow]=rites[id]
 if(!b.pulses){
  b.cast56=(b.cast56||0)+1;b.spirit-=90;b.charge=0
  if(b.traits.includes(28))r.players[0].mp=Math.max(0,r.players[0].mp-10)
  if(id===10||id===15){b.pulses=id===10?5:3;e.wait=1000;return}
 }
 const raw=2*Math.round((60+b.depth*4)*pow*e.force*(1+b.sword*.12)*(id===10&&b.phase?1.3:1)*weak)
 if(!(e.confuse188>now))effect(r,id,raw,rng)
 volley(r,name,Math.round(Math.min(215,155+(r.zone-1)*6)*scale),!rite65(id).single,emit,id,rng,mitigate)
 if(b.pulses&&--b.pulses){e.wait=1000;return}
 if(b.traits.includes(2))b.sword=Math.min(5,b.sword+1)
 b.cast=null;e.wait=intervalBoss44(b)
}

// Apply mitigation before recording actual HP loss. Pets never proc direct-hit traits.
export function incoming(r,e,d,actor,art,rng,hits,crit=false){
 const b=r.fight.boss,now=r.battleMs
 if(!b?.lord||e!==r.fight.enemies[0])return d
 const has=i=>b.traits.includes(i),guards=r.fight.enemies.slice(1).filter(x=>x.hp)
 const physical=!!art&&(!art.id||(!(art.id>=147&&art.id<=218||art.id>=22&&art.id<=29)&&/劍|刀|拳|掌|暗器|弓|鎚|槍|棍/.test(art.school)))
 const direct=actor&&art&&!art.secondary44&&!art.pet44
 const el=art?.element??(!art||art.secondary44?'':art.id?effects[art.id]?.[0]:actor?.build.gear?.element)
 if((direct||art?.pet44)&&weakHit44(weak44[r.zone-1],el,art?.sword44||(!art?.divine44&&(art?.id?art.school:actor?.build.weapon)==='劍法')))d=Math.round(d*1.3)
 if(e.invUntil>now||has(9)&&rng()<(r.zone<=34?.05:.2)*guards.filter(x=>x.title==='幻影').length)return 0
 if(has(23)&&guards.length){
   const g=guards[0],damage=Math.min(g.hp,Math.round(d*.8))
   g.hp-=damage;d-=damage
   if(damage)hits.push({cell:g.cell,damage,shared:true})
 }
 return Math.max(0,Math.round(d))
}

export {erosion}
