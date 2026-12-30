// Reproducible offensive trial. Run the room scheduler with one or two
// isolated actors, no companions, no loot persistence and 75% wall clock.
import {advance,step,nextWave} from './room.mjs'
import {sample,profile} from './hero.mjs'
import {realm} from './encounter.mjs'
import {paths44} from "./path44.mjs"
function fight(zone,slot,n,id,seed){
 const rank=realm(zone),crit=id===-2?45:0,block=id===-1
 if(id===-1||id===-2)id=215
 const kit=profile({...sample(0),weapon:'拳法',attack:Math.round((104+55*rank)*1.34**rank),agility:16+15*rank,
  guard37:block?{base:45,spell:0,limit:75,physical:0,magical:0,dodge:0,hp:0,mp:0,def:200+rank*100,strong:false,boost:true}:undefined,physique:12,maxHP:Number(process.argv[2]||10000),maxMP:500,rank,companions:[],moves:id===-9?[9,6]:[id],unlocked:id===-9?[9,6]:[id],
  rates42:{6:{status:.65,crit,mult:1.5,hit:.95},[Math.abs(id)]:{status:.65,crit,mult:1.5,hit:.95},0:{crit,mult:1.5,hit:.95}}})
 const cmd=action=>({action,seq:1})
 let r=step(null,'a',cmd('create'),0,kit)
 if(n===2)r=step(r,'b',cmd('join'),0,kit)
 r.zone=zone;r.push=!!slot;r.pass=slot?slot-1:0;r.seed=seed*91771
 for(const p of r.players){p.build=kit;p.until=1e7}
 nextWave(r)
 const wave=r.wave
 let limit=1500;while(--limit&&r.wave===wave&&r.battleMs<240000){
  const list=[...r.players,...r.fight.enemies.filter(e=>e.hp)]
  if(r.fight.boss?.lord)list.push(r.fight.boss)
  advance(r,r.at+Math.min(...list.map(x=>x.wait)))
 }
 if(r.wave===wave||slot===6&&!r.cleared||slot===3&&r.pass!==3)return null
 return r.at/750
}
const old=paths44[12].hpHit
try{
 for(const n of [1,2])for(const pct of [0,2]){
  paths44[12].hpHit=pct
  const times=Array.from({length:40},(_,i)=>fight(50,6,n,2,i+1)).filter(t=>t!==null).sort((a,b)=>a-b)
  console.log(n,pct,times.length,times.length===40?(times[19]+times[20])/2:null,times.reduce((a,b)=>a+b,0)/times.length)
 }
}finally{paths44[12].hpHit=old}
