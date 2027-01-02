import {detonate57,context44} from './dot44.mjs'
import {self58,mana58,wardSplit73,discount73,artTurn73,rules73,turns73,life73,hits73,damage73,hit73,finish73,scale73,pen73} from './skills73.mjs'
import {daze44} from './control44.mjs'
import {dexBreak52,opposed52} from './rules37.mjs'
import {leechHit47} from './elements47.mjs'
import {trigger47,ward46,board46,controlled46,venomBurst46} from './path44.mjs'
import {partyPets50,clampHeal,low46} from './battle-effects.mjs?pets=1'
import {addVolt44} from './control44.mjs'
import {giftBuff44} from './divine44.mjs'
import {manualPen45,manualEcho45,path44,gust44,swiftDelta44,thunderWard44} from './path44.mjs'
import {extraBook44,beastSkill44,hitBudget44,voidTurns44,aim44,discharge44,charged44} from './control44.mjs'
import {bonus31,pulse31,effects31} from './spirits31.mjs'
import {effects} from './catalog.mjs'
import {stack} from './battle-effects.mjs?pets=1'
import {boost29,absorb,startPets,factor,onHit,after} from './battle-effects.mjs?pets=1'
import rows from './arts.mjs'
export const arts=new Map(rows.map(([id,name,cost,power,school,scope,book,grade,kind])=>
  [id,{id,name,cost,power,school,scope,book,grade,kind}]))
const schools='劍法 刀法 棍法 弓法 鎚法 琴法 暗器 槍法 扇法 拳法 掌法 指法'.split(' ')

// Only trusted code supplies normalized stats and unlocked slots.
function daoFactor42(has,school,el,hp,daze,weak,shock){
 let n=0
 if(daze&&has(116))n+=18
 if(school==='刀法'&&hp<=.5&&has(129))n+=18
 if(school==='槍法'&&hp>.5&&has(137))n+=16
 if(school==='扇法'&&hp>=1&&has(141))n+=25
 if(school==='鎚法'&&shock&&has(149))n+=22
 if(school==='弓法'&&hp<=.3&&has(153))n+=25
 if(el==='雷'&&shock&&has(160))n+=18
 return 1+n/100
}
function daoShield42(old,max,value){
 return Math.max(old,Math.min(Math.floor(max*.2),old+Math.floor(value)))
}
function daoMana42(has,id,school,low){
 return id?(has(118)?5:0)+(school==='琴法'&&has(117)?8:0):low&&has(128)?12:0
}
export function profile(input) {
  const order=[0,1,2,3,6,5,4]
  const slots=[...input.moves,...input.slots]
  const rotation=[...new Set([...input.sequence.filter(i=>order.includes(i)),...order])]
    .map(i=>slots[i]).filter(i=>i>0&&arts.has(i)&&input.unlocked.includes(i))
  return {...input,rotation,weapon:schools.includes(input.gear?.school??input.weapon)?(input.gear?.school??input.weapon):'拳法'}
}
export function sample(index) {
  return profile({weapon:index?'劍法':'琴法',moves:index?[2,1,-1,-1]:[38,219,-1,-1],
    sequence:[0,1],slots:[],unlocked:[1,2,38,219],basicOnlyG:false,
    maxHP:574,maxMP:131,attack:104,agility:16,rank:0,books:{},levels:{}})
}
export function speed(c) {
  return (1+(path44(c.physique).speed||0)/100+((c.kit31?.stats.身法||0)+(c.kit31?.stats.攻速||0)+(c.gear?.mods?.speed57||0))/100)*(c.wind?1.2:1)*(c.swift?1.1:1)*(1+Math.min(.85,Math.max(0,c.agility)/450))*(1+(c.bow184||0)/100)
}
export const interval=c=>Math.max(1,Math.round(2070/speed(c)))
export function reset(p){
  delete p.lastElement76
  p.s73={};p.cooldown73={};p.regen51=p.drain51=0;p.siphon47=[];p.carry47=0;p.hp=p.build.maxHP;p.mp=p.build.maxMP;p.pos=0;p.swings=0;p.fast=false;p.aura=0
  p.stepGuard46=p.guarded46=false;p.saved46=p.purge46=false;p.moves46=0;delete p.toxic46;delete p.renew46
  if(p.build.spring46)ward46(p,p.build.maxHP,0)
  p.fan45=p.gold45=0;p.windEnd44=0;p.burnLog44=[];p.grovePaused44=false;p.thunder44=p.thunderEnd44=0;p.chargeDiv44=0;p.gifts44={};p.evadeDiv44=p.forceDiv44=p.repeatDiv44=false
  p.saved44=false;p.gust44=p.gustEnd44=0;p.spirit31={}
  startPets(p)
  p.wait=interval(p.build)
}
function school40(c,a){
 return a.id&&c.physique>=39&&c.physique<=43?'劍法':a.school
}
function forArt40(c,a){
 if(!a.id||!c.other40||school40(c,a)===c.gear?.school)return c
 const mods=c.other40,k=c.kitOther
 return {...c,other40:null,extraCap:c.capOther40||c.extraCap,gear:{...c.gear,mods},haste79:mods.haste79,
  thrift79:(mods.thrift79||0)+(k.stats.節靈||0),kit31:Object.keys(k.levels).length?k:null}
}
function cost(c,a) {
  c=forArt40(c,a)
  if(rules73[a.id]?.blood)return {life:life73(a.id,c.maxHP),mana:0}
  const life=c.river45?a.cost+(a.id===130?27:0):a.id===130?27:c.blood?a.cost:0
  const mana=life&&!c.river45?0:(c.river45?4:2)*Math.ceil(a.cost*(c.frugal?.8:1)*(1-Math.min(40,c.thrift79||0)/100))
  return {life,mana}
}
export function select(p){
  const c=p.build
  if(!c.basicOnlyG&&!p.sealed&&p.swings>=(p.fast?2:3)&&c.rotation.length){
    const a=arts.get(c.rotation[p.pos%c.rotation.length])
    const {mana,life}=cost(c,a)
    if(p.mp>=Math.ceil(mana*(1-(discount73(p.s73,a.id))))&&p.hp>life)return a
  }
  return arts.get(0)
}
export function stats(c,a){
  c=forArt40(c,a)
  const {id,scope}=a
  const book=a.book===null?null:c.books[a.book]
  const bone=(id>=147&&id<219)||(id>=22&&id<30)
  const level=Math.min(10,Math.max(1,c.levels[id]??book?.level??1))
  const power=a.power+(book&&a.power>0?(book.grade-a.grade)*(id>=280||!['全體','全體轉單體'].includes(scope)?29:18):0)+(bone?15*(level-1):0)
  const mult=id?(1+.05*c.rank)*(1+.05*(level-1))*(book?(1+.1*(book.grade-a.grade))*(1+.10*(book.level-1)+.02*book.stage):1):1
  const card=path44(c.physique),baseAtk=c.attack+(c.gear?.attack||0)
  const projected=id?c.rates42?.[id]?.attack44:null
  const attack=projected!=null?projected+(c.swiftDelta||0):(card.convert&&id&&effects[id]?.[0]==='雷'&&(bone||!/劍|刀|拳|掌|暗器|弓|鎚|槍|棍/.test(school40(c,a)))?
   baseAtk:baseAtk)
  const extra=id&&projected==null?(c.gear?.mods?.legacyArt30||0):0
  const base=!id?46+attack:id>=308?(46+attack+extra)*a.power/100:scope==='單體'?power+attack+extra:
    (46+attack+power+extra)*scale73(id,['全體','全體轉單體'].includes(scope))
  return {base,mult,school:id?school40(c,a):c.weapon,...cost(c,a)}
}
function targets(live,scope,rand) {
  const cell=live[0].cell
  if(scope==='全體')return live
  if(scope==='前三體')return live.slice(0,3)
  if(scope==='隨機五連擊')return [live[Math.floor(rand()*live.length)]]
  if(scope==='2～3體'){
    const rest=live.slice(1),out=[live[0]],limit=rand()<.5?2:3
    while(rest.length&&out.length<limit)out.push(rest.splice(Math.floor(rand()*rest.length),1)[0])
    return out
  }
  return live.filter(e=>{
    const x=Math.abs(e.cell%3-cell%3),y=Math.abs(Math.floor(e.cell/3)-Math.floor(cell/3))
    switch(scope){
      case '橫排':return !y
      case '直排':return !x
      case '十字':return x+y<=1
      case '周圍':return Math.max(x,y)<=1
      default:return e===live[0]
    }
  })
}
export const basicMana=c=>mana58(c.maxMP,8)+(c.spirit??c.gear?.mods?.spirit??0)
export function act(p,party,enemies,rand,mitigate){
  if(p.hp<=0||!enemies.some(e=>e.hp>0))return null
  const owner=p.build,a=select(p)
  try{
    p.build=forArt40(owner,a)
    const rates=owner.rates42?.[a.id]
    if(rates)p.build={...p.build,status42:rates.status}
    return act40(p,party,enemies,rand,mitigate,a)
  }finally{p.build=owner}
}
function cloudTurn73(id,st,p,c,party,enemies,event,rand,mitigate,paid,over){
 const unit=(x,pet=false)=>({state:x,pet,get hp(){return x.hp},get mp(){return x.mp},max:pet?x.max:x.build.maxHP,mpMax:x.build?.maxMP,ward:x.shield||0,
  heal(n){if(!x.hp)return;const before=x.hp;if(pet)x.hp=Math.min(x.max,x.hp+Math.round(n));else clampHeal(x,Math.round(n))},
  shield(n){const k=pet?'shield31':'shield';x[k]=Math.max(0,(x[k]||0)+Math.round(n))},
  charge(){x.charge=Math.min(3,(x.charge||0)+1)},revive(){x.hp=Math.ceil(x.max*.2)}})
 const mana=(n,x=p)=>x.mp=Math.max(0,Math.min(x.build.maxMP,x.mp+Math.round(n)))
 return artTurn73(id,st,{self:unit(p),team:party.flatMap(x=>[unit(x),...(x.pets||[]).map(u=>unit(u,true))]),foes:enemies,now:p.time29||0,mana,paid,
  def:c.guard37?.def||0,agi:c.agility||0,atk:c.attack+(c.gear?.attack||0),rand,
  ignite57(e,d){
   const state=mitigate?.dot44?.(e)??context44(e,null,p.time29||0,0,e.chief)
   const {damage,shield}=detonate57(d,state)
   e.barrier=shield;e.hp-=damage
   if(damage)event.hits.push({cell:e.cell,damage,ignite57:true})
  },
  hit(e,n){const damage=absorb(e,mitigate?mitigate(e,n,p,arts.get(id),event.hits):n);e.hp-=damage;event.hits.push({cell:e.cell,damage,extra73:true})},
  dot:(e,key,n,v)=>stack(c,e,key,rand,v,n,3,true),volt:e=>addVolt44(e,p.time29||0),daze:daze44,
  restore:n=>{const x=party.filter(x=>x.hp).sort((a,b)=>a.mp-b.mp)[0]||p;mana(mana58(x.build.maxMP,n),x)},over,haste:()=>party.forEach(x=>x.wait=Math.max(0,(x.wait||0)-165)),bar:e=>e.barrier||0,drain:(e,n)=>{e.barrier=(e.barrier||0)-n;return n}})
}
function act40(p,party,enemies,rand,mitigate,a){
  const c=p.build,{id,kind}=a
  if(id&&school40(c,a)!==a.school)a={...a,school:school40(c,a)}
  const kit=c.kit31,s=p.spirit31??={}
  const group37=id&&((c.fist37&&a.school==='拳法')||(c.hidden37&&a.school==='暗器'))
  const scope=!id&&kit?.levels.佛怒金蓮!=null?'全體':group37||a.scope==='全體'?(c.single30&&id!==307?'全體轉單體':'全體'):a.scope
  const card=path44(c.physique),gust=gust44(p,p.time29)
  const agi44=Math.round(c.agility*(1+.05*gust)*(1+giftBuff44(p,'agi',p.time29)))
  const physical44=!id||(!(id>=147&&id<219||id>=22&&id<30||id>=252&&id<280)&&/劍|刀|拳|掌|暗器|弓|鎚|槍|棍/.test(a.school))
  // Overflow is shared by every attack; only physical attacks also gain flat AGI.
  const delta=card.swift?swiftDelta44(c.physique,agi44,c.agility)-((physical44||effects[id]?.[0]==='風')?0:agi44-c.agility):0
  const powerStats=delta?{...c,attack:c.attack+delta,swiftDelta:delta}:c
  const {base,mult,life,mana:full73,school}=stats(powerStats,group37?{...a,scope}:a)
  const event={id,school,hits:[]}
  const st=p.s73??={};turns73(st)
  let count73=0,loss73=0
  const mana=Math.ceil(full73*(1-(discount73(st,id))));if(id){st.rebate=0;if(school==="琴法")st.music=false}
  const true73=st.trueBow&&school==="弓法";if(true73)st.trueBow=false
  const repeatDiv=p.repeatDiv44&&c.moves.includes(id)&&id>0&&![3,8,133].includes(id)
  if(repeatDiv)p.repeatDiv44=false
  const has42=i=>c.dao42?.includes(i),low42=p.mp<c.maxMP/2
  let over42=0
  const rates=c.rates42?.[id]
  const accuracy=((rates?.hit??1)-1)+hitBudget44(c.wisdom,(rates?.reserve44??((kit?.stats.命中||0)/100))+(c.gear?.mods?.aim57||0)/100+boost29(p,'aim'))
  let bypass=!!rates?.bypass&&rand()<.2
  const critRate=Math.min(80,(id===30&&p.hp===c.maxHP?12:id===121&&enemies.filter(e=>e.hp).length===1?15:0)+(st.critChance||0)+(id?card.crit||0:0)+(rates?.crit??kit?.stats.暴擊??0)+(p.eyesUntil37>p.time29?25:0)+(p.pets?.some(u=>u.hp&&u.id===17)?5:0)+100*boost29(p,'crit'))
  let crit=!p.foe74?.daze&&!!(st.guarantee||id===94&&st.basics>=2||id===325&&st.evaded||s.crit||(!s.started&&kit?.levels.裂雲長弓>=3)||critRate>0&&rand()*100<critRate)
  if(c.fan45&&id&&effects[id]?.[0]==='風')p.fan45=Math.min(5,(p.fan45||0)+1)
  const poisonTargets47=new Set(),guTargets45=new Set(),sig=trigger47(c.signatures46?.[id],p,p.hp,c.maxHP,p.mp,c.maxMP,p.shield,p.pets?.some(u=>u.hp>0),enemies.filter(e=>e.hp>0).length,enemies.some(e=>e.hp>0&&(e.chief||e.special45))),proc46=new Set()
  if(c.chess46&&id&&![3,5,7,8,133].includes(id))board46(p,enemies,p.time29||0,Math.max(1,Math.round((c.attack+(c.gear?.attack||0))*(1+(c.magic||0)/500))),party.indexOf(p),e=>e.chief||e.special45)
  const first=enemies.find(y=>y.hp)
  st.guarantee=false;st.critChance=0;const ctx={type:'act',attack:![3,8,133].includes(id),basic:!id,el:effects[id]?.[0],group:scope==='全體',crit,mana}
  const target31=e=>({hp:e.hp/e.max,boss:e.chief,weak:e.weak,bleed:e.dots?.bleed?.values.length,poison:e.dots?.poison?.values.length,fire:e.dots?.fire?.values.length,stun:e.ice29>p.time29})
  p.hp-=life;low46(p)
  p.mp=Math.min(c.maxMP,p.mp-mana+(!id?basicMana(c):0))
  const mpHit44=p.mp,style73=cloudTurn73(id,st,p,c,party,enemies,event,rand,mitigate,mana,()=>over42)
  if(id){
    p.pos++;p.swings=0;(p.cooldown73??={})[id]=3
    p.fast=rand()<Math.min(.95,(c.haste79||0)/100)||kind===14||id===23
  }else {for(const k in p.cooldown73)if(p.cooldown73[k]>0)p.cooldown73[k]--;p.swings+=st.charge?2:1;st.charge=false}
  const spring=c.gear?.mods?.heal||0,healRate58=(1+(c.gear?.mods?.healBonus58||0)/100)*(1+(kit?.stats.治療||0)/100)*(1+(card.heal||0)/100)
  let activeHeal=false
  const heal=(target,value)=>{
    if(target.hp>0){
     if(target===p)activeHeal=true
     const value46=Math.round((value+spring)*healRate58)
     const before50=target.hp
     const excess=clampHeal(target,value46,c.spring46,null)
     ;(event.heals50??=[]).push({i:party.indexOf(target),amount:target.hp-before50})
     if(target===p)over42+=excess
    }
  }
  p.stepGuard46=kind===4||id===4||id===13?25:id===29?35:id===21?40:id===5?70:0
  const guarded=Math.max(0,...party.map(x=>x.hp?Number(x.stepGuard46||0):0))||false
  for(const x of party)x.guarded46=guarded
  p.ward=kind===6
  if(p.guardTurns37>0)p.guardTurns37--
  if(id===129)p.guardTurns37=3
  if(id===265||id===254)p[id===265?'blockUntil37':'eyesUntil37']=(p.time29||0)+10000*(1+.05*((c.levels?.[id]||1)-1))
  if(id===8)p.aura=3
  else if(id===3)style73.cure(max=>Math.round((max*.20+spring+(c.gear?.mods?.jadeHeal30||0)+(c.gear?.mods?.jadeBonus58||0))*healRate58))
  else if(id===133)heal(p,c.maxHP*.30)
  else {
    // Mirror the independent area status roll in solo before direct damage.
    const bleedTurns=id===28?4:id===20||kind===9&&![66,67,68,69,110,132].includes(id)?3:0

    const scatter=scope==='隨機五連擊'
    const raw=scatter?Math.round(base*(id===171?.54:.48)):base
    if(bleedTurns)for(const foe of enemies)if(foe.hp)stack(c,foe,'bleed',rand,raw)
    const rankFactor=1.23**c.rank*(c.rank>=1&&!id?1.05:1)*(c.rank>=6&&id?1.1:1)*(c.rank>=7?1.12:1)
    const amount=(raw*mult*rankFactor*(scope==='全體轉單體'?1.5:1)*(p.aura?1.25:1))
    const passes=([40,83].includes(id)?2:[96,117].includes(id)?3:id>=308?hits73(id,charged44(enemies.find(e=>e.hp>0)||{},p.time29)):scatter?5:id===247?3:1)+extraBook44(id&&ctx.attack&&id!==5&&c.extraBook44,rand)
    for(let i=0;i<passes;i++){
      if(i&&(id>=308||[40,83,96,117].includes(id)))crit=!p.foe74?.daze&&critRate>0&&rand()*100<critRate
      const live=enemies.filter(e=>e.hp>0)
      if(!live.length)break
      for(const foe of targets(live,scope,rand)){
        const hitChance=true73||id===324?1:style73.accuracy+(foe.avoid73?foe.avoidPct73:0)+(id===308?.3:0)+aim44(accuracy,foe,mitigate?.evasion44?.(foe))
        const adjusted74=p.foe74?.daze&&!true73&&id!==324?Math.max(.1,hitChance-.4):hitChance
        if(adjusted74<1&&rand()>=adjusted74){(event.misses42??=[]).push({cell:foe.cell});continue}
        let weakBlock73=false
        const guard=mitigate?.guard42?.(foe)||0
        if(guard){
          const rate=bypass?0:opposed52(guard,style73.cut(foe)+(id===314?30:0)+Math.min(50,dexBreak52(c.wisdom)+(c.rates42?.[0]?.cut||0))+Math.max(0,(rates?.cut||0)-(c.rates42?.[0]?.cut||0)),75);bypass=false
          if(rand()*100<rate){if(foe.lessGuard73){weakBlock73=true;foe.lessGuard73=false}else{(event.misses42??=[]).push({cell:foe.cell,guard:true});continue}}
        }
        if(id===9||kind===13)stack(c,foe,'bleed',rand,raw)
        if(c.gear?.mods?.dotChance47>0&&rand()*100<c.gear.mods.dotChance47)stack(c,foe,'poison',rand,0,1,3,true)
        if(id&&c.physique===25&&!poisonTargets47.has(foe)){poisonTargets47.add(foe);foe.poisonLoss47=Math.min(20,(foe.poisonLoss47||0)+5)}
        if(id&&(c.gu45||c.toxin46)&&!guTargets45.has(foe)){guTargets45.add(foe);stack(c,foe,'poison',rand,raw,Number(!!c.gu45)+Number(!!c.toxin46),5,true)}
        const book45=(kind===1&&foe.hp<=foe.max/2?1.5:1)*(c.gu45&&(id===109||effects[id]?.[1]==="中毒")?1.25:1)*(id&&c.river45?1.2:1)*(id&&kind===6&&c.guard37?.strong?1.5:1)*(c.fan45&&(id===247||scatter)?1.12:1)*(c.flame45&&(foe.chief||foe.special45)?1.25:1)
        const rawHit=Math.round((1+(sig.wind||0)/100)*(c.chess46&&controlled46(foe,p.time29)?1.25:1)*(c.awake89?1.25:1)*amount*book45*((rates?.rune44??1)+(foe.hp<=foe.max/2?(rates?.finishRune44||0)/100:0))*beastSkill44(kind,p.pets?.some(u=>u.hp>0))*(rates?.training44??1)*(id?daoFactor42(has42,school,effects[id]?.[0],foe.hp/foe.max,foe.daze||foe.daze29>p.time29,foe.weak,charged44(foe,p.time29)):1)*(kit?bonus31(kit,s,{...ctx,...target31(foe)}):1)*(crit?(rates?.mult??(1.5+(card.burst||0)/100))*(1+boost29(p,'critical')):1)*factor(p,a,foe))
        const pen45=id?manualPen45(has42,school,effects[id]?.[0],foe.hp/foe.max,foe.daze||foe.daze29>p.time29,charged44(foe,p.time29)):null
        if(pen45&&sig.pierce){pen45.phys+=sig.pierce;pen45.magic+=sig.pierce}
        const bar73=foe.barrier||0
        const amount73=damage73(id,style73.power(foe,weakBlock73?rawHit*.15:rawHit,crit,i),st,p.hp,c.maxHP,c.guard37?.def||0,foe.hp,foe.max,foe.barrier,live.length===1)
        const hit44=mitigate?mitigate(foe,amount73,p,{...a,pen45,main47:true},event.hits,crit):amount73
        if(id)manualEcho45(has42,foe,school,crit,p.time29,foe.chief||foe.special45)
        const split73=wardSplit73(id,hit44,foe.barrier)
        if(split73.blocked)foe.barrier-=split73.blocked
        const damage=Math.min(foe.hp,split73.loss)
        if(c.physique===7&&p.hp>0)p.mp=Math.min(c.maxMP,p.mp+Math.floor(Math.min(foe.hp,damage)/2))
        if(id>=308){
          count73++;loss73+=Math.min(foe.hp,damage)
          if(foe.hp>damage)hit73(id,foe,p.time29||0,rand,(key,n)=>stack(c,foe,key,rand,raw,n,3,true),()=>addVolt44(foe,p.time29||0),()=>daze44(foe,2))
        }
        foe.hp-=damage
        style73.land(foe,damage,crit,bar73,i)
        if(damage>0&&c.gear?.mods?.mpLeech57)p.mp=Math.min(c.maxMP,p.mp+Math.floor(damage*c.gear.mods.mpLeech57/100))
        leechHit47(p,p.hp,c.maxHP,damage,c.physique,id?effects[id]?.[0]:c.gear?.element,(id?school:c.weapon)==='劍法',crit,c.leech47,c.blood47)

        const burst44=id===11&&foe.hp&&charged44(foe,p.time29)
        if(burst44){
          const burst=discharge44(foe,p.time29,c.attack+(c.gear?.attack||0))
          if(burst){
            const extra=absorb(foe,mitigate?mitigate(foe,burst,p,{...a,secondary44:true},event.hits):burst)
            foe.hp-=extra;event.hits.push({cell:foe.cell,damage:extra,spirit31:'雷霆引爆'})
          }
        }
        onHit(c,a,foe,raw,rand,i===0,p.time29,enemies,!!burst44)
        event.hits.push({cell:foe.cell,damage})
        if(foe.hp&&!proc46.has(foe)){
          proc46.add(foe)
          if(sig.burn&&rand()*100<sig.burn)stack(c,foe,'fire',rand,raw,1,3,true)
          if(sig.shock&&rand()*100<sig.shock)addVolt44(foe,p.time29)
          if(id===87&&rand()<Math.min(.95,.25+(c.control46||0)+(c.chess46?.2:0)+(sig.control||0)/100))foe.confuse188=Math.max(foe.confuse188||0,(p.time29||0)+(foe.chief||foe.special45?2000:4000))
        }
        if(c.toxin46&&foe.hp&&foe.full46!=null){
          delete foe.full46
          const burst=Math.min(foe.hp,venomBurst46(foe,foe.dots?.poison,p.time29||0,mitigate?.dot44?.(foe)))
          if(burst){foe.hp-=burst;event.hits.push({cell:foe.cell,damage:burst,spirit31:'毒爆'})}
        }
        if(repeatDiv&&foe.hp){
         const v=Math.round(rawHit/2),extra=absorb(foe,mitigate?mitigate(foe,v,p,a,event.hits,crit):v)
         foe.hp-=extra;event.hits.push({cell:foe.cell,damage:extra,spirit31:'神行百變'})
        }
        if(id&&damage&&foe.hp&&school==='劍法'&&has42(114)&&rand()<.15){
          const extra=absorb(foe,Math.round(damage*.5))
          foe.hp-=extra;event.hits.push({cell:foe.cell,damage:extra,spirit31:'劍外飛仙'})
        }
      }
    }
    if(p.aura)p.aura--
  }
  if(kind===5&&id!==50||id===15||id===60)p.mp=Math.min(c.maxMP,p.mp+mana58(c.maxMP,5))
  if(id===26||kind===11||id===18)for(const ally of party)if(ally.hp>0)
    heal(ally,ally.build.maxHP*.03)
  if(id===26||kind===11||id===18)partyPets50(party,event,u=>Math.round((u.max*.03+spring)*healRate58*(c.spring46?1.3:1)))
  if(kind===10&&id!==133||id===19)heal(p,self58(id,c.maxHP))
  if(id===10||id===12)heal(p,self58(id,c.maxHP)+(id===10?c.gear?.mods?.linkHeal58||0:0))
  p.mp=Math.min(c.maxMP,p.mp+daoMana42(has42,id,school,low42))
  if(id===51)clampHeal(p,Math.round(c.maxHP*.05))
  if(sig.life)clampHeal(p,Math.round(c.maxHP*sig.life/100))
  if(sig.mana)p.mp=Math.min(c.maxMP,p.mp+sig.mana)
  if(sig.shield)p.shield=daoShield42(p.shield||0,c.maxHP,c.maxHP*sig.shield/100*(1+(c.gear?.mods?.ward57||0)/100))
  if(c.regen46){clampHeal(p,Math.ceil(c.maxHP*c.regen46));p.mp=Math.min(c.maxMP,p.mp+Math.ceil(c.maxMP*c.regen46))}
  if(id&&over42&&!c.spring46&&has42(113))p.shield=daoShield42(p.shield||0,c.maxHP,over42*.5*(1+(c.gear?.mods?.ward57||0)/100))
  if(id&&school==='琴法'&&has42(157))p.shield=daoShield42(p.shield||0,c.maxHP,c.maxHP*.03*(1+(c.gear?.mods?.ward57||0)/100))
  const primary=enemies.find(e=>e.cell===event.hits.find(h=>!h.shared)?.cell)
  if(primary?.hp&&id&&ctx.attack){
    if([3,7,8].includes(kind)&&!(kind===8&&effects[id][0]==='空間')&&!['失神','感電'].includes(effects[id][1])&&rand()<Math.min(.95,(c.status42??.45)+(c.control46||0)+(sig.control||0)/100))primary.locked=1
    if(c.poisonGift&&rand()<c.poisonGift)stack(c,primary,'poison',rand,base,2,5,true)
    if(c.fireGift&&rand()<c.fireGift)stack(c,primary,'fire',rand,base,1,3,true)
  }
  style73.end()
  finish73(id,st,c.maxHP,count73,loss73,n=>p.shield=(p.shield||0)+Math.round(n),n=>clampHeal(p,Math.round(n)))
  after(p,a,enemies,event.hits,rand,mitigate,over42,activeHeal,mpHit44)
  if(kit){
   const foe=enemies.find(e=>e.cell===event.hits[0]?.cell)||first
   trigger31(p,party,enemies,rand,mitigate,event,{...ctx,...target31(foe),kill:!foe.hp,foe})
  }
  if(c.physique===38&&id&&effects[id]?.[0]==='雷')thunderWard44(p,c.maxHP,p.time29)
  return event
}
export function trigger31(p,party,enemies,rng,mitigate,event,x){
 const c=p.build,k=c.kit31
 if(!k)return
 const e=x.foe||enemies.find(y=>y.hp),s=p.spirit31??={}
 const o=pulse31(k,s,{now:p.time29,...x,low:p.hp<=c.maxHP/2,full:p.mp>=c.maxMP,shield:p.shield,dead:!p.hp,count:enemies.filter(y=>y.hp).length},rng)
 if(o.revive)p.hp=Math.ceil(c.maxHP*o.revive/100)
 const amount=c.attack+(c.gear?.attack||0)
 const damage=event.hits.reduce((sum,x)=>sum+x.damage,0)
 if(p.hp){
  const heal=(c.maxHP*o.hp+damage*(o.leech||0))/100
  clampHeal(p,Math.round(heal*(1+((k.stats.回復||0)+(k.stats.受治||0)+(k.stats.治療||0))/100)))
  p.mp=Math.min(c.maxMP,p.mp+o.mp+(o.refund?x.mana||0:0))
  p.shield=Math.max(p.shield,Math.min(Math.floor(c.maxHP*.25),p.shield+Math.round(c.maxHP*o.shield/100*(1+(c.gear?.mods?.ward57||0)/100))))
  p.swings=Math.min(3,p.swings+o.charge)
  if(o.clean){delete p.foe74;p.clean29=(p.time29||0)+3000;p.sealed=false}
 }
 if(o.groupHP||o.groupShield||o.speed||o.evade)partyPets50(party,event,u=>Math.round(u.max*(o.groupHP||0)/100),u=>{
  if(o.groupShield)u.shield31=Math.min(u.max,(u.shield31||0)+Math.round(u.max*o.groupShield/100))
  if(o.speed)(u.buff29??={}).wind={v:.15,end:(p.time29||0)+6000}
  if(o.evade)(u.buff29??={}).dodge={v:.05,end:(p.time29||0)+6000}
 })
 const alive=party.filter(y=>y.hp).sort((a,b)=>a.hp/a.build.maxHP-b.hp/b.build.maxHP)
 for(const y of alive){
  const max=y.build.maxHP
  if(o.speed)(y.spirit31??={}).fast=4
  if(o.evade)(y.spirit31??={}).dodge=4
  const old51=y.hp
  y.hp=Math.min(max,y.hp+Math.round(max*((o.groupHP||0)+(y===alive[0]?o.ally||0:0))/100))
  y.regen51=(y.regen51||0)+y.hp-old51
  y.mp=Math.min(y.build.maxMP,y.mp+(o.groupMP||0))
  y.shield=Math.max(y.shield,Math.min(Math.floor(max*.25),y.shield+Math.round(max*(o.groupShield||0)/100*(1+(y.build.gear?.mods?.ward57||0)/100))))
 }
 o.one+=(x.loss||0)*(o.reflect||0)/Math.max(1,amount)
 effects31(o,enemies,e,amount,(target,n,spirit31)=>{
  const d=absorb(target,mitigate?mitigate(target,n,p,{...arts.get(0),secondary44:true},event.hits):n)
  target.hp-=d
  const hit=event.hits.find(h=>h.cell===target.cell)
  if(!d)return
  if(hit){hit.damage+=d;hit.spirit31=spirit31}
  else event.hits.push({cell:target.cell,damage:d,spirit31})
 },(target,key)=>stack(c,target,key,()=>0,amount),p.time29||0,voidTurns44(c.physique))
}
