import {lordLife66,stats77} from './lord77.mjs'
import {foeDue74,foeList74,foeTick74} from './foe74.mjs'
import {revivePet73,enemyTick73,tickArt73,pen73} from './skills73.mjs'
import {qi59} from './rules37.mjs'
import {leechTime47,elementHit47} from './elements47.mjs'
import {dexBreak52,opposed52,dexAim52} from './rules37.mjs'
import {novice47} from './encounter.mjs'
import {venomBurst46,boardStats46,resolve46,ward46} from './path44.mjs'
import {effects as effects47} from './catalog.mjs'
import {divineShield45,bodyStrike44,grove44,wardLeft44,fireHeal44} from './path44.mjs'
import {divineTurn44,giftBuff44,giftSpeed44} from './divine44.mjs'
import {petBonus50,petAbsorb50} from './beast29.mjs'
import {partyPets50,clampHeal,low46,stack,absorb} from './battle-effects.mjs?pets=1'
import {path44,gust44,swiftDelta44,thunderWard44} from './path44.mjs'
import {monster44,foeRating44,foePierce44,charged44,drain44,hard44,resistance44,speed44,shred44} from './control44.mjs'
import {pulsePoison47,context44,tick44,bossRes47} from './dot44.mjs'
import {foeDefense37} from './rules37.mjs'
import {teamPeriod33} from './encounter.mjs'
import {patrolPet64,incoming,chiefState,chiefTurn,checkPhase,field,reply,cancel,intervalBoss44} from './bosses.mjs'
import {expireCarp62,boost29,enemyTurn,petAct,petTempo21} from './battle-effects.mjs?pets=1'
// The adapter supplies authenticated identity and server time. No player save writes.
const DAY = 86400000
const LEASE = 15000
import {select,trigger31,arts,act,profile,interval,reset,sample} from './hero.mjs?pets=1'
import {realm,encounter} from './encounter.mjs'
const valid = condition => { if (!condition) throw new Error('invalid action') }
function member(uid, now,index,lab) {
  const kit=index?{physique:31,companions:[9,19],gear:{school:'劍法',attack:12,mods:{art79:10}}}
    :{physique:5,companions:[2,3],gear:{school:'琴法',attack:12,mods:{basic79:10}}}
  const p={uid, build:typeof lab==="object"&&lab?lab:lab?profile({...sample(index),...kit}):sample(index),until:now+LEASE, xp:0, stones:0, drops:0, lastSeq:0, xpDust:0, goldDust:0, lootDust:0}
  reset(p)
  return p
}
function tempoReward39(owner,base,key){
 const units=base*4+(owner[key]||0)
 owner[key]=units%3
 return Math.floor(units/3)
}
function add(r, xp, stones, drops) {
  for (const p of r.players) {
    const base=p.build.rank>=1?Math.max(1,Math.round(xp*.22)):xp
    p.xp += p.session?tempoReward39(p,base,'xpThird39'):base
    p.stones += p.session?tempoReward39(p,stones,'goldThird39'):stones
    p.drops += drops
  }
}
import route41 from './route.mjs'
function observePatrol41(p,z,ms,win){
 if(!(ms>0))return
 if(p.pace41?.z!==z)p.pace41={z,rows:[]}
 const rows=p.pace41.rows
 rows.push([Math.round(ms*4/3),win?1:0])
 if(rows.length>20)rows.shift()
}
function offlineWins41(p,z,ms){
 const rows=p.pace41?.z===z?p.pace41.rows:[]
 const wins=rows.reduce((n,r)=>n+r[1],0)
 const period=rows.length?rows.reduce((n,r)=>n+r[0],0)/wins:60000
 if(!Number.isFinite(period))return 0
 const units=(p.partial41||0)+ms/period
 const count=Math.floor(units+1e-9)
 p.partial41=Math.max(0,units-count)
 return count
}
function patrolSample207(p,z,ms,x,g,type,count){
 if(!(ms>0)||![0,3,4,5].includes(type))return
 if(p.window207?.z!==z)p.window207={z,rows:[],ms:0}
 const w=p.window207,t=Math.max(1,Math.round(ms*4/3))
 w.rows.push([t,x,g,type,count])
 w.ms+=t
 while(w.ms-w.rows[0][0]>=300000)w.ms-=w.rows.shift()[0]
}
function patrolRate207(p,z){
 const w=p.window207
 if(w?.z!==z||!w.ms)return null
 const duration=Math.min(300000,w.ms),mix=[]
 let xp=0,g=0,wins=0
 for(const [i,[t,x,coins,type,count]] of w.rows.entries()){
  if(x==null)continue
  const weight=i===0?1-(w.ms-duration)/t:1
  xp+=x*weight;g+=coins*weight;wins+=weight
  mix.push([wins,type,count])
 }
 return {xp:xp*1000/duration,g:g*1000/duration,wins,mix,duration}
}
function patrolDrops207(p,rate,ms,random,grant){
 const units=(p.partial41||0)+ms*rate.wins/rate.duration
 const n=Math.floor(units+1e-9)
 p.partial41=Math.max(0,units-n)
 for(let i=0;i<n;i++){
  const draw=random()*rate.wins
  const [,type,count]=rate.mix.find(row=>draw<row[0])||rate.mix.at(-1)
  grant(type,count)
 }
}
export function idle(r, ms) {
  ms=Math.min(DAY,ms)
  if(!(ms>0))return
  // Carry fractional experience across offline periods.
  for(const p of r.players) {
    const rate=p.session&&patrolRate207(p,r.zone)
    p.xpDust+=rate?ms*rate.xp*150:ms*(12+r.zone-1+r.pass)*(realm(r.zone)>=1?.9:1)
    p.goldDust+=rate?ms*rate.g*90:ms*12*(2+realm(r.zone))
    p.lootDust+=ms
    p.xp+=Math.floor(p.xpDust/150000)
    p.stones+=Math.floor(p.goldDust/90000)
    const count=Math.floor(p.lootDust/900000)
    if(p.session){
      if(rate||!p.pace41){
        const mods=p.build?.gear?.mods||p.mods207||{}
        patrolDrops207(p,rate||{wins:1,duration:60000,mix:[[1,0,6]]},ms,Math.random,(type,size)=>{
          const key=['normal','','','elite','elder','king'][type]+':'+route41[r.zone-1][0]
          const books=p.books33??={},wins=p.online41??={}
          books[key]=(books[key]||0)+1
          wins[type]=(wins[type]||0)+1
          p.sand30=(p.sand30||0)+sandRoll41(type,size,Math.random)+Math.round(mods.sand79||0)
          if(drops41[type][0]===1||Math.random()<drops41[type][0]+(mods.drop79||0)/100){
            const item=r.zone+'-'+(type||6),loot=p.loot??={}
            loot[item]=(loot[item]||0)+1;p.drops++
          }
        })
      }else{
        // Legacy snapshots from before the rolling window was introduced.
        if(count)p.idleForge41=(p.idleForge41||0)+count
        const n=offlineWins41(p,r.zone,ms)
        if(n){
          const key='normal:'+route41[r.zone-1][0],books=p.books33??={}
          books[key]=(books[key]||0)+n
          let sand=0,drops=0
          for(let i=0;i<n;i++){
            for(let j=0;j<6;j++)if(Math.random()<.01)sand+=3
            if(Math.random()<.08)drops++
          }
          p.sand30=(p.sand30||0)+sand
          if(drops){recordDrop(p,r.zone,0,drops);p.drops+=drops}
        }
      }
    }else p.drops+=count
    p.xpDust%=150000
    p.goldDust%=90000
    p.lootDust%=900000
  }
}
// Only the server chooses wave inputs. Hero rank and output remain lab fixtures.
// type: ordinary, stage, lord, elite, elder, king, vault
const drops41=[
 [.08,.0001,.10,.02],[1,.01,.20,.08],[1,.05,.50,.20],
 [.15,.01/.15/100,.10,.04],[1,.001,.10,.08],[1,.005,.15,.10],[.10,1,1,.05]
]
function sandRoll41(type,n,rand){
 if(type===2||type===6)return rand()<.5?3*(5+Math.floor(rand()*6)):0
 if(type===1)return rand()<.15?3*(2+Math.floor(rand()*3)):0
 if(type===4)return rand()<.05?3*(1+Math.floor(rand()*2)):0
 if(type===5)return rand()<.1?3*(2+Math.floor(rand()*2)):0
 let total=0
 for(let i=0;i<n;i++)if(rand()<(type===3?.02:.01))total+=3
 return total
}
export function nextWave(r) {
  for(const p of r.players)expireCarp62(p,Infinity)
  for(const p of r.players)if(p.nextBuild){p.build=p.nextBuild;delete p.nextBuild}
  const slot=r.push?r.pass+1:0
  const size=r.zone===1&&!r.pass&&r.players.length===2?3:6
  const special=!slot&&r.players[0].session?Math.random():1
  const mode=special<.05?1:special<.1?3:0
  r.fight=encounter(r.zone,slot,r.advanced?r.players[0].build.rank:realm(r.zone),r.players.length===2,r.players[0].build.companions?.length||0,r.pass,size,mode)
  if(slot===6&&r.advanced){
    const e=r.fight.enemies[0]
    e.hp=e.max=lordLife66(e.max,r.fight.realm,r.players.length===2)
  }
  if(slot&&r.advanced)r.fight.boss=chiefState(r)
  r.wave++
  r.score50={damage:0,pet:0,taken:0,blocked:0}
  r.battleMs=0
  r.bodyStrike44=r.players.some(p=>p.build.physique===4)?{wait:5000}:null
  r.grove44=r.players.some(p=>p.build.physique===12)?{wait:1000}:null
  for(const [k,e] of r.fight.enemies.entries()){
    if(slot&&k===0){e.chief=true;e.bossSlot51=slot}
    if(mode&&k===0)e.special45=true
    const span=(1800+k*115)*1.15
    e.period=e.wait=!k&&r.fight.boss?.lord?intervalBoss44(r.fight.boss):teamPeriod33(mode&&k===0?1075:k===0&&slot?(slot===6?Math.round((r.fight.rite===10?1550:2250)/2/1.1025):875):Math.round(span*(k>0&&slot===6&&r.zone===1?1.2:1)),r.players.length===2,slot||mode)
  }
  for(const p of r.players) {
    if(p.nextSequence){
      p.build=profile({...p.build,sequence:p.nextSequence})
      delete p.nextSequence
    }
    p.build={...p.build,owner44:r.players.indexOf(p)}
    p.sealed=false
    delete p.foe74;delete p.protect74;p.buff29={};p.revive29=p.rescued29=false;p.time29=0;p.uses47={};reset(p)
  }
}

function attack(r) {
  const {enemies,slot,xp,stones}=r.fight
  const rand=()=>{
    r.seed=(Math.imul(1664525,r.seed)+1013904223)>>>0
    return r.seed/4294967296
  }
  function burst46(){
    for(const e of enemies)if(e.full46!=null){
      const owner=e.full46
      delete e.full46
      const damage=Math.min(e.hp,venomBurst46(e,e.dots?.poison,r.battleMs,mitigate.dot44(e)))
      if(damage>0){
        e.hp-=damage
        r.events.push({actor:owner,serial:++r.serial,wave:r.wave,name:'毒爆',counter:true,hits:[{cell:e.cell,damage,spirit31:'毒爆'}]})
        if(r.events.length>20)r.events.shift()
        checkPhase(r)
      }
    }
  }
  function emit(event,actor){
    burst46()
    if(!event)return
    if(slot){
     const s=r.score50??={damage:0,pet:0,taken:0,blocked:0}
     for(const hit of event.hits||[]){s.damage+=hit.damage||0;if(event.pet!=null)s.pet+=hit.damage||0}
     for(const hit of event.incoming||[]){s.taken+=hit.damage||0;s.blocked+=hit.absorbed50||0}
    }
    r.events.push({...event,actor,serial:++r.serial,wave:r.wave})
    // The damage queue may rotate before a client polls. Preserve the latest named boss action.
    if(r.fight.boss&&event.enemy===r.fight.enemies[0]?.cell&&event.name&&event.name!=='普攻'&&event.rite!=null)
     r.fight.boss.cue69={serial:r.serial,name:event.name,at:r.battleMs}
    if(r.events.length>20)r.events.shift()
  }
  const b=r.fight.boss,chief=enemies[0]
  if(b?.lord)b.zone48??=r.zone
  const mitigate=(e,d,p,a,hits,crit=false)=>{

   const now=r.battleMs
   const raw=Math.round(d*(1+Math.max(e.weak?.2:0,e.vulnDiv44>now?e.vulnPct44:0)+charged44(e,now)*.05)*(e.ice29>now&&e.frost29>now?1.3:1))
   const shred=shred44(e,e===chief?b:null,now)
   const physical=a&&(!a.id||(!(a.id>=147&&a.id<=218||a.id>=22&&a.id<=29)&&/劍|刀|拳|掌|暗器|弓|鎚|槍|棍/.test(a.school)))
   const cut=physical?path44(p?.build.physique).pierce||0:0
   const gear=a&&!a.secondary44&&!a.pet44?(a.divine44?p?.build.other40:p?.build.gear?.mods):null
   const pen=Math.min(100,pen73(a?.id,e,"")+(a?.pen45?.[physical?"phys":"magic"]||0)+foePierce44(physical,gear?.pierce,gear?.[physical?'physPen':'magicPen'],cut))
   const el=(a?.element??(!a||a.secondary44?'':a.id?effects47[a.id]?.[0]:p?.build.gear?.element))||(!physical?'空間':'')
   const phys47=a?.main47&&p?.build.physique===4?Math.round(raw*(1+Math.max(0,p.build.root||0)/2000)):raw
   const stats47=defense(e),bonus47=e===chief&&b?.lord?bossRes47(b,!el,now,enemies.slice(1).filter(x=>x.hp).length,el):0
   const adjusted=el?elementHit47(raw,el,{res47:{[el]:(stats47.res47[el]||0)+bonus47}},e,gear?Math.min(100,pen73(a?.id,e,el)+(a.pen45?.magic||0)+(gear.magicPen||0)+(gear.pierce||0)):0,(p?.build.ele47||0)+(el==='土'&&p?.build.physique===4?(p.build.root||0)/10:0)):foeDefense37(phys47,foeRating44(stats47,true)+bonus47,shred,pen)
   return incoming(r,e,adjusted,p,a,rand,hits,crit)
  }
  mitigate.phase44=()=>checkPhase(r)
  mitigate.dot44=e=>({...context44(e,e===chief&&b?.lord?b:null,r.battleMs,r.fight.realm,!!(e.chief||e===chief&&r.fight.special41)),monster:defense(e),guards47:enemies.slice(1).filter(x=>x.hp).length,bonus47:e===chief&&b?.lord?bossRes47(b,false,r.battleMs,enemies.slice(1).filter(x=>x.hp).length,"",false):0})
  mitigate.foes=enemies
  mitigate.burn44=d=>{
    if(!d.pureLoss44)return
    const weights=r.players.map(()=>0)
    d.values.forEach((v,i)=>{if(d.bypass[i]&&d.owners44[i]!=null)weights[d.owners44[i]]+=v})
    const total=weights.reduce((a,b)=>a+b,0)
    weights.forEach((v,i)=>{
      const p=r.players[i]
      if(v&&p.build.physique===17){const old=p.hp;p.hp+=fireHeal44(p,r.battleMs,d.pureLoss44*v/total,p.hp,p.build.maxHP);p.regen51=(p.regen51||0)+p.hp-old}
    })
  }
  mitigate.slot44=p=>r.players.indexOf(p)
  const defense=e=>{
    const m=boardStats46(e,monster44(r.zone,r.fight.realm,slot,r.fight.special41,enemies.indexOf(e),enemies.length,e.title),r.battleMs)
    e.res47=m.res47;e.physRes47=m.physical||m.physRes47||0
    if(slot&&e===chief){
      m.level51=1+Math.round(84*(b?.depth||0))
      m.slot51=slot
      if(b?.lord)stats77(m,b)
    }
    return m
  }
  mitigate.realm59=r.fight.realm;mitigate.monster=defense;mitigate.earlyBoss48=r.fight.realm<=3;mitigate.novice=slot===6?novice47(r.zone):1
  mitigate.petAgi44=p=>Math.round((p.build.agility||0)*(1+.05*gust44(p,r.battleMs))*(1+giftBuff44(p,'agi',r.battleMs)))
  for(const e of enemies){
   e.now47=r.battleMs
   const dot=e.dots?.poison
   if(!e.hp||!dot?.next47?.includes(r.battleMs))continue
   const damage=pulsePoison47(dot,r.battleMs,mitigate.dot44(e))
   if(!dot.values.length)delete e.dots.poison
   if(damage){e.hp-=damage;emit({dot:'poison',hits:[{cell:e.cell,damage}]},null);checkPhase(r)}
  }
  mitigate.guard42=e=>defense(e).guard
  mitigate.evasion44=e=>defense(e).dodge
  for(const p of r.players){
    p.time29=r.battleMs
    for(const u of p.pets||[]){
      if(!u.hp||p.clean29>p.time29||petBonus50(u,'immune',p.time29))delete u.foe74
      if(foeDue74(u.foe74)>p.time29)continue
      const x={hp:u.hp,max:u.max,shield:0,monster:{res47:{火:(p.build.res47?.火||0)*.5},def:10*(p.build.guard37?.physical||0),poisonRes47:(p.build.toxinRes47||0)+(u.toxinWard73>p.time29?10:0)}}
      foeTick74(u.foe74,p.time29,x,(dot,n)=>{
        const damage=petAbsorb50(u,n);u.hp-=damage
        emit({dot,name:({fire:'燃燒',bleed:'流血',poison:'中毒'})[dot],incoming:[{i:r.players.indexOf(p),slot:u.slot,damage,absorbed50:n-damage}]},null)
      })
    }
    if(p.clean29>p.time29||!p.hp)delete p.foe74
    if(p.foe74&&foeDue74(p.foe74)<=p.time29){
      const c=p.build,x={hp:p.hp,max:c.maxHP,shield:p.shield||0,monster:{def:20*(c.guard37?.physical||0),res47:c.res47,poisonRes47:(c.toxinRes47||0)+(p.toxinWard73>p.time29?10:0)}}
      foeTick74(p.foe74,p.time29,x,(dot,damage,absorbed50)=>emit({dot,name:({fire:'燃燒',bleed:'流血',poison:'中毒'})[dot],incoming:[{i:r.players.indexOf(p),slot:-1,damage,absorbed50}]},null))
      p.hp=x.hp;p.shield=x.shield;low46(p)
    }
    revivePet73(p.s73,p.pets||[])
    const max=p.build.maxHP
    if(p.hp&&p.s73?.sun&&p.hp<max*.2){p.s73.sun=false;p.s73.sunUsed=true;p.fire=0;p.hp+=Math.round(max*.1)}
    if(p.hp)tickArt73(p,r.battleMs,v=>p.hp=Math.min(max,p.hp+Math.round(max*v)),v=>p.shield=(p.shield||0)+Math.round(max*v),()=>{if(p.daze){p.daze=0;return true}})
    if(p.hp&&p.hp<max/2&&p.s73?.vine){p.s73.vine=false;p.hp+=Math.round(max*.08)}
    if(p.hp&&p.hp<max*.2&&p.lamp73){p.lamp73=false;p.hp+=Math.round(max*.10)}
    for(const x of p.pets||[])if(x.hp)tickArt73(x,r.battleMs,v=>x.hp=Math.min(x.max,x.hp+Math.round(x.max*v)),()=>{},()=>false)
    if(p.hp&&p.build.gear?.mods?.qi59)p.shield=qi59(p.armor59??={},p.time29,p.shield||0,p.build.maxHP,p.build.gear.mods.qi59)
    if(p.build.spring46)ward46(p,p.build.maxHP,p.time29)
    low46(p);if(p.purge46){delete p.foe74;if(b)b.bad={};p.purge46=false}
  }
  for(const e of enemies)if(e.hp)enemyTick73(e,r.battleMs,n=>{const damage=absorb(e,n);e.hp-=damage;emit({name:'十里紅霧',hits:[{cell:e.cell,damage}]},null)},f=>e.wait+=Math.round(e.period*f))
  for(const e of enemies)resolve46(e,r.battleMs,x=>{
   const hits=[],caster=r.players[x.owner]
   const damage=absorb(e,mitigate(e,x.raw,caster,{id:1,school:'棋局',element:'空間',secondary44:true},hits))
   e.hp-=damage;hits.push({cell:e.cell,damage});emit({name:'棋局',hits,counter:true},x.owner);mitigate.phase44()
  })
  if(r.bodyStrike44?.wait===0){
    r.bodyStrike44.wait=5000
    for(const [index,p] of r.players.entries()){
      if(!p.hp||p.build.physique!==4)continue
      const g=p.build.guard37
      const raw=bodyStrike44(g?.def??102+(p.build.root||0),g?.def??102+(p.build.root||0))
      const hits=[]
      for(const e of enemies)if(e.hp){
        const damage=absorb(e,mitigate(e,raw,p,{id:1,school:'體擊術',secondary44:true},hits))
        e.hp-=damage;hits.push({cell:e.cell,damage,bodyStrike44:true});checkPhase(r)
      }
      if(hits.length)emit({name:'體擊術',hits},index)
    }
  }
  if(r.grove44?.wait===0){
    r.grove44.wait=1000
    const roots47=r.players.filter(p=>p.hp>0&&p.build.physique===12)

    if(roots47.length)for(const e of enemies)if(e.hp>0)e.woodLoss47=Math.min(30,(e.woodLoss47||0)+2*roots47.length)
    for(const p of r.players){
      const pulse=p.build.physique===12&&grove44(p.hp,p.build.maxHP,p.build.rank,p.build.wood44,p,p.build.groveFire47)
      if(!pulse||!enemies.some(e=>e.hp))continue
      p.hp-=pulse.cost
      const hits=[]
      for(const e of enemies)if(e.hp){
        e.fireLoss48=Math.min(10,(e.fireLoss48||0)+1)
    const damage=absorb(e,mitigate(e,Math.round(pulse.damage*(1+Math.min(15,e.dots?.poison?.values.length||0)*.02)),p,{id:1,school:'焚生',element:'木',secondary44:true},hits))
        e.hp-=damage;hits.push({cell:e.cell,damage,grove44:true});checkPhase(r)
        if(e.hp&&rand()<.5)stack(p.build,e,"poison",rand,0,1,3,true)
      }
      emit({name:'長青焚生',hits},r.players.indexOf(p))
    }
  }
  if(b?.lord){
    if(!b.wait)field(r,emit,rand,mitigate)
    if(r.battleMs>=240000){r.push=false;nextWave(r);return}
  }
  function controls44(){
    enemies.forEach((e,k)=>{
      if(!e.hp)return
      const boss=!k&&b,now=r.battleMs
      const resist=resistance44(slot,r.fight.special41,k,!slot&&!r.fight.special41&&k===1&&enemies.length>=5)
      const span=(boss?intervalBoss44(b):e.period)/speed44(e,now)/(e.slow73?1-(e.slowPct73||.15):1)
      drain44(e,boss)
      const extra=hard44(e,now,span,resist)
      if(boss){
        const bound=e.bind||e.bind29>now
        if((extra||bound||e.locked)&&b.cast!==null)cancel(b,e)
        if(bound)b.charge=0
      }
      e.wait+=extra
    })
  }
  for(const [index,p] of r.players.entries()){
    if(!p.wait){
      const heals50=[]
      for(const pet of p.pets||[])if(pet.hp&&pet.deerUntil50>r.battleMs){
       const before=pet.hp
       pet.hp=Math.min(pet.max,before+Math.round(pet.max*.025))
       if(pet.hp>before)heals50.push({i:index,slot:pet.slot,amount:pet.hp-before})
      }
      if(p.hp)clampHeal(p,Math.round(p.build.maxHP*boost29(p,"regen")))
      const affected=key=>{
       const x=b?.bad[key];if(!x)return false
       const end=path44(p.build.physique).short&&x.start44!=null?(x.start44+x.until)/2:x.until
       return end>r.battleMs&&chief.hp
      }
      p.sealed=!(p.clean29>r.battleMs)&&!!affected('seal')
      const hpBefore=p.hp
      const event=act(p,r.players,enemies,rand,mitigate)
      if(b?.bad.curse?.until>r.battleMs&&chief.hp&&p.hp>hpBefore)p.hp=hpBefore+Math.round((p.hp-hpBefore)*.3)
      if(heals50.length&&event)event.heals50=[...(event.heals50||[]),...heals50]
      if(event)reply(r,index,arts.get(event.id),event)
      if(event)controls44()
      emit(event,index)
      checkPhase(r)
      if(event?.id&&p.build.physique===30&&p.hp&&enemies.some(e=>e.hp)&&rand()<.2){
       const before=p.swings;p.swings=3
       if(select(p).id){
        const extra=act(p,r.players,enemies,rand,mitigate)
        if(extra){reply(r,index,arts.get(extra.id),extra);controls44();emit(extra,index);checkPhase(r)}
       }else p.swings=before
      }
      if(event&&p.hp&&enemies.some(e=>e.hp)){
       const div=castDiv44(r,p,event,rand,mitigate)
       if(div){emit(div,index);controls44();checkPhase(r)}
      }
      const winds=gust44(p,r.battleMs),wind=1+boost29(p,'wind')
      if(p.foe74?.daze)p.foe74.daze--
      p.wait=Math.round(1/giftSpeed44(p,p.build.agility*(1+.05*winds)*wind,r.battleMs)*interval({...p.build,agility:Math.round(p.build.agility*(1+.05*winds)*wind)})/(p.spirit31?.fast?1.15:1)*(affected('slow')?1/.65:1))
    }
    for(const u of p.pets)if(u.hp&&!u.wait){
      u.goal42=(p.build.dao42?.includes(119)?2:3)-(u.fast50?1:0)
      const actPet=()=>{
        const cast=u.charge>=u.goal42
        const event=petAct(p,u,enemies,rand,mitigate,r.players,r.battleMs)
        if(cast&&event)trigger31(p,r.players,enemies,rand,mitigate,event,{type:'獸'})
        if(cast&&b&&chief.hp&&u.id===6){
         const keys=Object.keys(b.bad).filter(k=>b.bad[k].until>r.battleMs)
         for(const k of keys.slice(0,u.stage29===2?keys.length:1))delete b.bad[k]
        }
        controls44()
        emit(event,index)
        checkPhase(r)
      }
      actPet()
      if(u.charge>=u.goal42&&p.hp&&u.hp&&enemies.some(e=>e.hp))actPet()
      u.wait=Math.round(petTempo21(u.id)[0]/(1+petBonus50(u,'wind',r.battleMs)))
    }
  }
  for(const e of enemies) {
    if(e.wait||!e.hp)continue
    e.wait=e.period
    const cast44=!!(b&&e===chief&&b.cast!==null)
    const target=e.rage29>r.battleMs&&r.players[e.tank29]?.hp?e.tank29:e.taunt>r.battleMs&&r.players[e.tank]?.hp?e.tank:r.players.findIndex(p=>p.hp>0)
    if(target<0)break
    const handler=b&&e===chief?(...args)=>chiefTurn(r,rand,emit,...args,mitigate):null
    const previousHP=r.players[target].hp,prior=r.players.map(x=>x.hp)
    r.players[target].absorbed50=0
    const forced64=(e.rage29>r.battleMs&&r.players[e.tank29]?.hp)||(e.taunt>r.battleMs&&r.players[e.tank]?.hp)
    mitigate.petFirst64=forced64?null:d=>patrolPet64(r,e,d,rand,emit,mitigate)
    enemyTurn(e,r.players[target],rand,event=>emit(event.counter?event:{...event,victim:target},event.counter?target:null),handler,!!handler&&b.cast!==null,mitigate)
    if(!(b&&e===chief&&b.cast!==null)){
      e.wait=Math.max(1,Math.round(e.wait/speed44(e,r.battleMs)/(e.slow73?1-(e.slowPct73||.15):1)))
      if(!cast44&&e.age>0)e.age--
    }
    burst46()
    const evade56=r.players[target].guard31==='閃'
    for(const [idx,actor31] of r.players.entries()){
    const loss=prior[idx]-actor31.hp
    if(actor31.build.kit31&&(actor31.guard31||loss>0)){
      const ev={counter:true,hits:[]}
      trigger31(actor31,r.players,enemies,rand,mitigate,ev,{type:actor31.guard31||'hurt',foe:e,loss})
      if(ev.hits.length||ev.heals50?.length)emit(ev,idx)
    }
    if(actor31.guard31||loss>0)controls44()
    delete actor31.guard31
    }
    if(!handler&&r.players[0].session&&(evade56||previousHP>r.players[target].hp||r.players[target].absorbed50))
     emit({enemy:e.cell,incoming:[{i:target,slot:-1,...(evade56?{defense56:'閃避'}:{}),damage:Math.max(0,previousHP-r.players[target].hp),absorbed50:r.players[target].absorbed50}]},null)
    checkPhase(r)
  }
  for(const p of r.players){
    low46(p)
    if(p.purge46){delete p.foe74;if(b)b.bad={};p.purge46=false}
  }
  if(enemies.some(e=>e.hp)){
    if(!r.players.some(p=>p.hp)){if(!slot)for(const p of r.players)patrolSample207(p,r.zone,r.battleMs,null,0,0,0);r.push=false;nextWave(r)}
    return
  }
  const before50=slot?r.players.map(p=>[p.xp,p.stones]):[]
  if(r.players[0].session){
    const prior207=new Map(r.players.map(p=>[p,[p.xp,p.stones]]))
    add(r,xp,stones,0)
    for(const p of r.players){

      if(p.build.practiceIds40){
        const points=p.practice40??={}
        for(const id of p.build.practiceIds40)points[id]=(points[id]||0)+1
      }
      for(const id of p.build.ids31||[]){
        const earned=p.training31??={}
        earned[id]=(earned[id]||0)+1
      }
      const type=slot===6?2:slot?1:r.fight.special41===1?4:r.fight.special41===3?5:enemies.length>=5?3:0
      if(!slot)patrolSample207(p,r.zone,r.battleMs,p.xp-prior207.get(p)[0],p.stones-prior207.get(p)[1],type,enemies.length)
      const kind=['normal','stage','lord','elite','elder','king'][type]
      const online=p.online41??={}
      online[type]=(online[type]||0)+1
      const key=kind+":"+r.fight.map,books=p.books33??={}
      books[key]=(books[key]||0)+1
      const mods=p.build.gear?.mods||{}
      p.sand30=(p.sand30||0)+sandRoll41(type,enemies.length,Math.random)+Math.round(mods.sand79||0)
      if(drops41[type][0]===1||Math.random()<drops41[type][0]+(mods.drop79||0)/100){
       const key=r.zone+'-'+(type||6),loot=p.loot??={}
       loot[key]=(loot[key]||0)+1;p.drops++
      }
      if(slot&&r.players.length===2)p.teamClears28=(p.teamClears28||0)+1
      if(slot){p.progress??={};p.progress[r.fight.map]=Math.max(p.progress[r.fight.map]||0,slot)}
    }
  }else add(r,xp,stones,r.wave%3===0?1:0)
  if(slot)r.players.forEach((p,j)=>{
    p.clear50={wave:r.wave,zone:r.zone,slot,name:enemies[0].title,ms:r.battleMs,...r.score50,xp:p.xp-before50[j][0],stones:p.stones-before50[j][1]}
  })
  if(slot===6){
    r.cleared=true
    r.push=false
  }else if(slot){
    r.pass=slot
    if(r.players[0].session||r.pass===5)r.push=false
  }
  nextWave(r)
}
export function advance(r, now) {
  const current54=r.fight?.boss
  if(current54&&(current54.book54==null||current54.lord&&!current54.books55)&&r.fight.slot){
    const {book54,books55,body55,sign55,traits,half55}=chiefState(r)
    Object.assign(current54,{book54,books55,body55,sign55,traits,half55,halfUsed55:!!current54.phase})
  }
  const lastOnline=Math.max(...r.players.map(p=>p.until))
  const active=Math.max(0,Math.min(now,lastOnline)-r.at)
  // Only live adventure sessions use scaled time. Presence and idle payouts use wall time.
  let remaining=active
  if(r.players[0].session){
    const units=active*15+(r.remainder38||0)
    remaining=Math.floor(units/20)
    r.remainder38=units%20
  }
  while(remaining>0) {
    const actors=[...r.players,...r.players.flatMap(p=>p.pets.filter(u=>u.hp)),...r.fight.enemies.filter(e=>e.hp)]
    if(r.bodyStrike44)actors.push(r.bodyStrike44)
    if(r.grove44)actors.push(r.grove44)
    if(r.fight.boss?.lord)actors.push(r.fight.boss)
    const due46=r.fight.enemies.flatMap(e=>e.hp?(e.board46||[]).map(x=>x.end-r.battleMs):[]).filter(n=>n>0)
    for(const e of r.fight.enemies)if(e.hp)for(const t of e.dots?.poison?.next47||[])if(t>r.battleMs)due46.push(t-r.battleMs)
    for(const p of r.players)if(p.hp){
      const dt=Math.min(foeDue74(p.foe74),...(p.pets||[]).filter(u=>u.hp).map(u=>foeDue74(u.foe74)))-r.battleMs
      if(Number.isFinite(dt)&&dt>0)due46.push(dt)
    }
    const delay=Math.min(remaining,...actors.map(p=>p.wait),...due46)
    valid(Number.isSafeInteger(delay)&&delay>0)
    for(const p of actors)p.wait-=delay
    remaining-=delay
    for(const p of r.players)if(p.siphon47?.length){
     const gain=leechTime47(p,p.hp,p.build.maxHP,delay,p.build.physique)
     if(gain&&p.hp)clampHeal(p,gain,false,'drain51')
    }
    r.battleMs+=delay
    for(const p of r.players)expireCarp62(p,r.battleMs)
    for(const p of r.players)if(p.build.spring46)ward46(p,p.build.maxHP,r.battleMs)
    if(actors.some(p=>!p.wait)||due46.includes(delay))attack(r)
  }
  const away=Math.max(0,Math.min(now,lastOnline+DAY)-Math.max(lastOnline,r.at))
  if(away) idle(r,away)
  r.at=now
}
// Commands are serialized per room. seq is per member, including retries.
export function maxZone47(players){
 const cap=Math.min(10,1+Math.min(...players.map(p=>(p.nextBuild||p.build).rank??0)))
 for(let z=112;z>1;z--)if(realm(z)<=cap)return z
 return 1
}
export function step(previous, uid, command, now,lab=false) {
  valid(typeof uid==='string' && uid.length>0 && Number.isSafeInteger(now) && now>=0)
  let {action,seq}=command
  valid(Number.isSafeInteger(seq) && seq>0)
  let r=structuredClone(previous)
  if(!r) {
    valid(action==='create' && seq===1)
    r={advanced:!!lab,players:[member(uid,now,0,lab)],zone:1,pass:0,at:now,closed:false,cleared:false,
       seed:1,serial:0,events:[],push:false,wave:0,battleMs:0,revision:0}
    nextWave(r)
  }
  let me=r.players.find(p=>p.uid===uid)
  if(me && seq<=me.lastSeq) return previous
  valid(seq===(me?.lastSeq??0)+1 && now>=r.at)
  if(!me) valid(!r.closed && action==='join' && r.players.length===1)
  if(r.closed) valid(action==='claim'||action==='leave')
  else {
    // Pin the requested objective, not the transient patrol wave.
    const target={pass:r.pass,cleared:r.cleared,push:r.push}
    advance(r,now)
    if(me?.session&&(action==='push'||action==='next')){
      if(command.zone!==r.zone||command.pass!==target.pass||target.push||r.push||
         target.pass!==r.pass||target.cleared!==r.cleared||r.cleared!==(action==='next')||
         (action==='next'&&r.zone>=maxZone47(r.players)))action='sync'
    }
    if(!me) {
      // Do not let a late joiner inherit fractional rewards earned before joining.
      me=member(uid,now,1,lab)
      for(const p of r.players)delete p.window207
      r.players.push(me)
      if(!r.battleMs&&!r.players[0].swings&&r.fight.enemies.every(e=>e.hp===e.max)) nextWave(r)
    } else {
      valid(['resume','sync','pause','push','retreat','next','leave','claim','settings'].includes(action) ||
            (action==='create' && !previous))
      if(action==='settings'){
        // A client can reorder existing slots, never declare skills or stats.
        const {basicOnlyG,sequence}=command
        valid(typeof basicOnlyG==='boolean')
        if(sequence!==undefined){
          valid(Array.isArray(sequence)&&sequence.length<=7&&sequence.every(k=>Number.isInteger(k)&&k>=0&&k<=6)&&new Set(sequence).size===sequence.length)
          me.nextSequence=sequence.slice()
        }
        me.build.basicOnlyG=basicOnlyG
      }
      if(action==='pause') me.until=now
      if(['sync','resume','next','push'].includes(action)) me.until=now+LEASE
      if(action==='push'||action==='next') {
        valid(me.session||(r.players[0]===me && command.zone===r.zone && command.wave===r.wave))
        if(action==='push') {
          valid(!r.cleared&&!r.push)
          r.push=true
          nextWave(r)
        } else {
          valid(r.cleared && r.zone<maxZone47(r.players))
          r.zone++; r.pass=0; r.cleared=false; r.push=false
          nextWave(r)
        }
      }
      if(action==='retreat'){
        valid(me.session)
        if(r.push&&command.wave===r.wave&&command.zone===r.zone&&command.pass===r.pass){
          r.push=false
          nextWave(r)
        }
        me.until=now+LEASE
      }
      if(action==='leave') r.closed=true
    }
  }
  me.lastSeq=seq
  r.revision++
  return r
}
// Cumulative totals only. A future persistent save must commit cursor and delta together.
export function view(r,uid) {
  const me=r.players.find(p=>p.uid===uid)
  valid(me)
  const hp=r.fight.enemies.reduce((n,e)=>n+e.hp,0)
  const {zone,pass,wave,revision,at,closed,push,cleared}=r
  return {...(me.clear50?{clear50:me.clear50}:{}),maxZone47:maxZone47(r.players),battleMs:r.battleMs,fight:structuredClone(r.fight),zone,pass,hp,wave,revision,at,closed,push,cleared,
    events:structuredClone(r.events),nextSequence:me.nextSequence?.slice(),
    party:r.players.map(p=>({self:p===me,foe74:foeList74(p.foe74,r.battleMs),regen51:p.regen51||0,drain51:p.drain51||0,short50:!!path44(p.build.physique).short,clean29:p.clean29||0,immune50:Math.max(p.buff29?.immune?.end||0,p.protect74||0),earned32:p.xp,
      xp32:Number.isSafeInteger(p.build.baseXP32)?p.build.baseXP32+p.xp:null,weapon:p.build.weapon,...(p.build.legend66?{legend66:p.build.legend66}:{}),identity:structuredClone(p.build.identity),rank:p.build.rank,physique:p.build.physique,maxHP:p.build.maxHP,maxMP:p.build.maxMP,pets:structuredClone(p.pets),toxic46:p.toxic46||0,shield:(p.shield||0)+(p.toxic46||0)+wardLeft44(p,r.battleMs),ward:p.ward,hp:p.hp,mp:p.mp,pos:p.pos,basicOnlyG:p.build.basicOnlyG,online:!closed&&p.until>at,chargeDiv44:p.chargeDiv44,swings:p.swings,goal56:p.fast?2:3})),
    leader:r.players[0]===me,seq:me.lastSeq,xp:me.xp,stones:me.stones,drops:me.drops}
}

// Model a single atomic save update. The authoritative caller must fetch the
// room itself, verify membership, and derive the immutable room instance ID.
export function settle(save, roomInstance, room, uid) {
  valid(save.uid===uid && /^[a-zA-Z0-9-]{8,80}$/.test(roomInstance))
  const totals=view(room,uid)
  const key='lab-'+roomInstance
  const cursor=save.receipts?.[key]??{revision:0,xp:0,stones:0,drops:0}
  if(totals.revision<=cursor.revision) return save
  const next=structuredClone(save)
  const record={revision:totals.revision}
  for(const field of ['xp','stones','drops']) {
    const delta=totals[field]-cursor[field]
    valid(Number.isSafeInteger(delta)&&delta>=0)
    next[field]+=delta
    valid(Number.isSafeInteger(next[field]))
    record[field]=totals[field]
  }
  next.receipts??={}
  next.receipts[key]=record
  return next
}

function recordDrop(p,zone,slot,n){
 const key=zone+'-'+(slot===6?2:slot?1:0)
 p.loot??={}
 p.loot[key]=(p.loot[key]||0)+n
}
function castDiv44(r,p,event,rand,mitigate){
 const c=p.build,id=c.physique,now=r.battleMs,foes=r.fight.enemies,rate=c.rates42?.[0]||{}
 const agi=Math.round(c.agility*(1+.05*gust44(p,now))*(1+giftBuff44(p,'agi',now)))
 const extra=path44(id).swift?swiftDelta44(id,agi,c.agility):0
 const hits=[],misses42=[],atk=c.attack+(c.gear?.attack||0)+extra,max=c.maxHP,mp=c.maxMP
 const ev50={}
 const name=divineTurn44(p,event.id===0,{
  id,now,foes,rng:rand,rank:c.rank,currentMP:p.mp,all47:c.all47,hp:p.hp,max,mp,atk,magic:Math.max(1,Math.round(atk*(1+(c.magic||0)/500))),def:c.guard37?.def??102+(c.root||0),
  hit:(rate.hit??1)+dexAim52(c.wisdom)+(rate.reserve44??((c.kit31?.stats.命中||0)/100))+boost29(p,'aim'),crit:rate.crit??5,mult:(rate.mult??(1.5+(path44(id).burst||0)/100))*(1+boost29(p,'critical')),
  element:el=>((c.other40||c.gear?.mods)?.['e79'+el]||0)/100,alive:e=>e.hp>0,
  defense:e=>({dodge:mitigate.evasion44(e),guard:opposed52(mitigate.guard42(e),Math.min(50,dexBreak52(c.wisdom)+(rate.cut||0)),75)}),miss:(e,guard)=>misses42.push({cell:e.cell,guard}),
  pay:n=>{p.hp-=n;low46(p)},heal:n=>clampHeal(p,Math.round(max*n)),mana:n=>p.mp=Math.min(mp,p.mp+Math.round(mp*n)),
  shield:n=>p.shield=Math.min(Math.round(max*.4),(p.shield||0)+Math.round(max*n*(1+(p.build.gear?.mods?.ward57||0)/100))),
  damage:(e,n,crit,physical,element,overflow=false)=>{
   if(c.awake89&&!overflow)n=Math.round(n*1.25)
   const a={id:1,school:physical?'拳法':'神通',divine44:true,element,sword44:id>=41&&id<=43}
   const damage=absorb(e,mitigate(e,n,p,a,hits,crit))

   e.hp-=damage;hits.push({cell:e.cell,damage,crit});mitigate.phase44()
  },
  team:(j,n)=>{
   const bad=r.fight.boss?.bad||{}
   for(const k of Object.keys(bad).filter(k=>bad[k].until>now).slice(0,[1,2,99][j]))delete bad[k]
   let over=0
   partyPets50(r.players,ev50,Math.round(n*(c.spring46?1.3:1)),pet=>{
    if(j===2)pet.shield31=Math.max(pet.shield31||0,Math.min(Math.round(pet.max*.4),(pet.shield31||0)+Math.round(pet.max*.1)))
   })
   for(const u of r.players)if(u.hp){
    over+=clampHeal(u,n,c.spring46)
    if(j===2||u===p)u.mp=Math.min(u.build.maxMP,u.mp+Math.round(u.build.maxMP*(j?.1:.05)))
    if(j===2)u.shield=Math.min(Math.round(u.build.maxHP*.4),(u.shield||0)+Math.round(u.build.maxHP*.1*(1+(u.build.gear?.mods?.ward57||0)/100)))
   }
   return over
  },
  dot:(e,k,n)=>stack(c,e,k,rand,atk,n,3,true),burning:e=>e.dots?.fire?.values.length,
  consume:e=>{const d=e.dots.fire;d.values.pop();d.bypass?.pop();d.owners44?.pop();if(!d.values.length)delete e.dots.fire},
  tick:(e,k)=>{
   const d=e.dots?.[k];if(!d)return
   const {damage,shield}=tick44(k,d,mitigate.dot44(e));e.barrier=shield;if(k==="fire")mitigate.burn44(d);e.hp-=damage;hits.push({cell:e.cell,damage});mitigate.phase44()
  }
 })
 if(name&&c.dao42?.includes(113))p.shield=divineShield45(p.shield,c.maxHP)
 if(name)return {name,divine44:true,hits,misses42,...ev50}
}

export {patrolRate207}
