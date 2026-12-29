import {pets,effects} from './catalog.mjs'
const mod=(c,k)=>c.gear?.mods?.[k]??0
const petTuning21=[[2640,27],[2000,9],[2440,20],[1880,7],[2200,14],[2760,29],[2080,13],[1960,11],[2120,16],[2600,26],[2480,21],[2160,17],[2040,10],[1840,6],[2320,18],[2400,23],[2280,19],[2520,25],[1920,8],[2240,12],[2360,15],[2560,24],[2680,22],[2720,28]]
export function petTempo21(id){return petTuning21[id]??[2300,18]}
const active=(p,id)=>p.pets?.find(u=>u.id===id&&u.hp>0)
const clampHeal=(p,v)=>{if(p.hp)p.hp=Math.min(p.build.maxHP,p.hp+v)}
const mana=(p,v)=>{p.mp=Math.min(p.build.maxMP,p.mp+v)}
const proc=(c,rng)=>rng()<Math.min(.95,.45+.1*Number(!!c.focus)+(c.mind||0)/(300+(c.mind||0))*.35)
export function startPets(p){
 const c=p.build,wis=42+(c.wisdom||0)
 p.pets=(c.companions||[]).map((id,slot)=>{
   const scale=(1+(c.study?.[id]||0)*.05)*(c.petBoost?1.5:1)
   const max=Math.round((360+Math.round(mod(c,'petLife79')+(102+(c.root||0))*.8+wis))*scale)
   return {slot,id,name:pets[id][0],scale,max,hp:max,charge:0,wait:petTempo21(id)[0],
    atk:Math.round(mod(c,'petAtk79')+(151+(c.strength||0)+(c.magic||0))*.06+wis*.18),
    heal:Math.round(mod(c,'petHeal79')+(58+(c.mind||0))*.08+wis*.2)}
 })
 p.shield=active(p,14)?60:0
 p.ward=false
}
export function factor(p,a,e){
 const c=p.build,b=c.physique,i=a.id,el=effects[i][0]
 const keys=[i?'art79':'basic79']
 if([6,7,8].includes(i))keys.push('blood79')
 if(i>=147&&i<219||i>=22&&i<30)keys.push('bone79')
 if(el)keys.push('e79'+el,'spell184')
 if(e.hp>.8*e.max)keys.push('opening79')
 if(e.weak)keys.push('weak79')
 if(e.chief)keys.push('boss79')
 const affinity=b===13&&el==='火'||b===21&&el==='水'||b===26&&el==='風'||
  [33,34].includes(b)&&el==='雷'||b===19&&['水','火'].includes(el)
 const body=b===6?1.25:b===5||b===39||b===35&&!i||affinity?1.15:1
 const pet=active(p,({空間:12,雷:15,水:21})[el])?1.1:1
 return body*pet*(active(p,8)&&a.school==='劍法'?1.1:1)*(1+keys.reduce((v,k)=>v+mod(c,k),0)/100)*(e.weak?1.2:1)
}
export function stack(c,e,key,rng,base=0,count=1,left=3){
 if(!e.hp||!proc(c,rng))return
 const cap=({fire:4+Number(c.physique===14),bleed:8+(c.bleedStyle||0),poison:5+Math.floor(mod(c,'venom184'))})[key]+(c.extraCap?.[key]||0)
 const d=(e.dots??={})[key]??={values:[],left:0,cap}
 d.left=Math.max(left,d.left)
 d.cap=Math.max(d.cap,cap)
 const value=key==='bleed'?1:Math.max(1,Math.round((key==='fire'?base*.2*(1+mod(c,'e79火')/100)*(1+(c.fireRune||0)/100):30+15*c.rank)*(c.strongDot?1.15:1)))
 while(count-->0&&d.values.length<d.cap)d.values.push(value)
}
export function onHit(c,a,e,v,rng){
 if(!e.hp)return
 const type=effects[a.id][1],n=c.strongDot?2:1
 if(type==='燃燒')stack(c,e,'fire',rng,v,n)
 else if(type==='中毒')stack(c,e,'poison',rng,0,n*(a.id===132?3:1))
 else if(type&&proc(c,rng)){
   const k=({麻痺:'paralysis',失神:'daze',冰凍:'ice',衰弱:'frail',禁錮:'bind'})[type]
   if(k)e[k]=['ice','daze'].includes(k)?1:2
 }
}
const petHeal=(u,v)=>Math.round((v+u.heal)*u.scale)
export function after(p,a,foes,hits,rng){
 const c=p.build,b=c.physique,i=a.id,el=effects[i][0]
 if(i===48||effects[i][1]==='護盾')p.shield=Math.max(p.shield,Math.min(Math.round(c.maxHP*.4),p.shield+Math.round(c.maxHP*.12)))
 if(i&&[25,47,48].includes(b)){mana(p,10);if(b===48)clampHeal(p,10)}
 if(![3,8,133].includes(i)){
   if(b===9)clampHeal(p,Math.ceil(c.maxHP*.03))
   for(const e of foes)if(e.hp){
    if(b===15&&el==='火')stack(c,e,'fire',rng,c.attack+(c.gear?.attack||0))
    if(!hits.some(h=>h.cell===e.cell))continue
    if(b===7&&i)stack(c,e,['bleed','fire','poison'][Math.floor(3*rng())],rng,c.attack+(c.gear?.attack||0))
    if(b===18&&el==='火'&&proc(c,rng))e.ice=1
    if(b===24&&el==='水')stack(c,e,'poison',rng)
    if(b===31&&i)stack(c,e,'bleed',rng)
   }
 }
 if(active(p,0))mana(p,3)
 if(active(p,2))clampHeal(p,petHeal(active(p,2),12))
 if(active(p,6)&&p.mp<c.maxMP/2)mana(p,6)
 for(const u of p.pets)if(u.hp){
   if(active(p,10)&&[9,10].includes(u.id))u.hp=Math.min(u.max,u.hp+petHeal(active(p,10),20))
   if(active(p,20))u.hp=Math.min(u.max,u.hp+petHeal(active(p,20),10))
 }
}
export function petAct(p,u,enemies,rng,mitigate){
 const live=enemies.filter(e=>e.hp).sort((a,b)=>a.hp-b.hp)
 if(!u.hp||!live.length)return null
 const c=p.build,id=u.id,e=live[0],ready=u.charge===4
 u.charge=ready?0:u.charge+1
 let v=ready?pets[id][2]:petTempo21(id)[1]
 const event={pet:id,slot:u.slot,name:ready?pets[id][1]:'普攻',hits:[]}
 const power=(x,d,primary=false)=>{
   const boost=id===1&&x.hp<=x.max/2?1.2:id===4&&x.dots?.fire?1.25:id===7&&x.weak?1.3:id===13&&primary?1.5:id===16&&x.paralysis?1.4:id===19&&x.dots?.poison?1.35:1
   return Math.round((d+u.atk)*boost*u.scale*(1+.08*(c.petStyle||0)+(c.rank>=5?.1:0))*(c.petPower?1.09:1)*(1+(c.petRune||0)/100))
 }
 const hit=(x,d,primary=false)=>{
   const raw=power(x,d,primary)
   const damage=absorb(x,mitigate?mitigate(x,raw,null,null,event.hits):raw)
   x.hp-=damage
   event.hits.push({cell:x.cell,damage})
 }
 if(ready){
   if(id===0){v=19;event.name='浪擊'}
   if(id===1&&e.hp<=e.max/2)v=90
   if([2,10,20].includes(id)){
    const heal=petHeal(u,id===2?32:id===10?48:40)
    clampHeal(p,heal)
    if(id!==10)for(const x of p.pets)if(x.hp)x.hp=Math.min(x.max,x.hp+heal)
   }
   if(id===3){for(const x of live.slice(1,3))hit(x,28);if(rng()<.2)e.paralysis=Math.max(1,e.paralysis||0)}
   if(id===4)for(const x of live)stack(c,x,'bleed',rng,0,1,2)
   if(id===5)p.ward=true
   if(id===6)mana(p,14)
   if(id===7)e.weak=2
   if(id===9)p.shield+=petHeal(u,45)
   if(id===11)e.daze=Math.max(1,e.daze||0)
   if(id===12)e.frail=2
   if(id===13&&live[1])hit(live[1],35)
   if(id===14)for(const x of live.slice(1))hit(x,26)
   if(id===15)e.paralysis=2
   if(id===16)for(const x of live.slice(1))if(x.cell%3===e.cell%3)hit(x,35)
   if(id===17)e.bind=2
   if(id===18){stack(c,e,'bleed',rng);if(rng()<.25)stack(c,e,'bleed',rng,0,1,2)}
   if(id===19)stack(c,e,'poison',rng)
   if(id===21)e.ice=1
   if(id===22)for(const x of live)stack(c,x,'fire',rng,power(x,v))
   if(id===23)for(const x of live.slice(1))if(Math.max(Math.abs(x.cell%3-e.cell%3),Math.abs(Math.floor(x.cell/3)-Math.floor(e.cell/3)))===1)hit(x,30)
 }
 hit(e,v,ready)
 return event
}
export function absorb(e,amount){
 const lost=Math.min(amount,e.barrier||0)
 if(lost)e.barrier-=lost
 return Math.min(e.hp,amount-lost)
}
export function enemyTurn(e,p,rng,emit,chief=null,casting=false){
 if(!casting)
 for(const key of ['fire','poison','bleed']){
   const d=e.dots?.[key]
   if(!d||!e.hp)continue
   const loss=key==='bleed'?d.values.length*Math.max(1,Math.round(e.max*(e.chief?.0035:.01)*(e.weak?1.2:1))):d.values.reduce((v,x)=>v+x,0)
   const damage=key==="poison"?Math.min(e.hp,loss):absorb(e,loss)
   e.hp-=damage
   emit({dot:key,hits:[{cell:e.cell,damage}]})
   if(!--d.left)delete e.dots[key]
 }
 if(!e.hp)return
 const blocked=e.daze||e.ice||e.paralysis&&rng()<.5
 let d=Math.round(e.basic*(e.frail?.7:1))
 const bound=!!e.bind,scale=e.frail?.7:1
 if(!casting)for(const k of ['daze','ice','paralysis','bind','frail','weak'])if(e[k])e[k]--
 if(chief)return chief(blocked,bound,scale)
 if(!blocked)receive(e,p,d,emit)
}
export function receive(e,p,d,emit){
 if(p.ward){
  p.ward=false
  const damage=Math.min(e.hp,d)
  e.hp-=damage
  emit({counter:true,hits:[{cell:e.cell,damage}]})
  return
 }
 const absorbed=Math.min(d,p.shield)
 p.shield-=absorbed;d-=absorbed
 for(const id of [9,5]){
   const u=active(p,id)
   if(!u)continue
   const share=Math.min(u.hp,Math.round(d*(id===9?.30:.20)))
   u.hp-=share;d-=share
 }
 p.hp=Math.max(0,p.hp-d)
}
