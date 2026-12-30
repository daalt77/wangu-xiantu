// Reproducible offensive trial. Run the room scheduler with one or two
// isolated actors, no companions, no loot persistence and 75% wall clock.
import {advance,step,nextWave} from './room.mjs'
import {sample,profile} from './hero.mjs'
import {realm} from './encounter.mjs'
const rounds=Number(process.argv[2]||40)
function fight(zone,slot,n,id,seed){
 const rank=realm(zone),crit=id===-2?45:0,block=id===-1
 if(id===-1||id===-2)id=215
 const kit=profile({...sample(0),weapon:'拳法',attack:Math.round((104+55*rank)*1.34**rank),agility:16+15*rank,
  guard37:block?{base:45,spell:0,limit:75,physical:0,magical:0,dodge:0,hp:0,mp:0,def:200+rank*100,strong:false,boost:true}:undefined,maxHP:100000000,maxMP:500,rank,companions:[],moves:id===-9?[9,6]:[id],unlocked:id===-9?[9,6]:[id],
  rates42:{6:{status:.65,crit,mult:1.5,hit:.95},[Math.abs(id)]:{status:.65,crit,mult:1.5,hit:.95},0:{crit,mult:1.5,hit:.95}}})
 const cmd=action=>({action,seq:1})
 let r=step(null,'a',cmd('create'),0,kit)
 if(n===2)r=step(r,'b',cmd('join'),0,kit)
 r.zone=zone;r.push=!!slot;r.pass=slot?slot-1:0;r.seed=seed*91771
 for(const p of r.players){p.build=kit;p.until=1e7}
 nextWave(r)
 const wave=r.wave
 while(r.wave===wave&&r.battleMs<240000){
  const list=[...r.players,...r.fight.enemies.filter(e=>e.hp)]
  if(r.fight.boss?.lord)list.push(r.fight.boss)
  advance(r,r.at+Math.min(...list.map(x=>x.wait)))
 }
 if(r.wave===wave||slot===6&&!r.cleared||slot===3&&r.pass!==3)return null
 return r.at/750
}
for(const rank of [0,1,2,3,4,5,6,7,8,9,10]){
 const zones=Array.from({length:112},(_,j)=>j+1).filter(z=>realm(z)===rank)
 const z=zones[Math.floor(zones.length/2)]
 for(const slot of [0,3,6])for(const n of [1,2]){
 const out=[206,188,9,-9,197,-1,-2].map(id=>{
 const times=Array.from({length:rounds},(_,i)=>fight(z,slot,n,id,i+1)).filter(Number.isFinite)
 return times.length?(times.reduce((a,b)=>a+b)/times.length).toFixed(1)+(times.length===rounds?'':'('+times.length+')'):'timeout'
 })
 console.log(rank,z,slot,n,...out)
 }
}
