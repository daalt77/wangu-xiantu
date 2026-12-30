// CHROMIUM=/tmp/chromium node party-lab/builds44.cjs > /tmp/peak.json
// node party-lab/lordTrial44.mjs /tmp/peak.json 20 93,103,112 party-lab/chosen44.json
import {readFileSync} from 'node:fs'
import {advance,step,nextWave} from './room.mjs'
import {divine44} from './divine44.mjs'
const partner=Number(process.env.PARTNER||0)
const kits=JSON.parse(readFileSync(process.argv[2])),rounds=Number(process.argv[3]||30)
function fight(k,n,z,seed){
 const make=v=>structuredClone(v)
 const kit=make(k),other=partner?make(kits[partner]):kit
 const cmd=action=>({action,seq:1})
 let r=step(null,'a',cmd('create'),0,kit)
 if(n===2)r=step(r,'b',cmd('join'),0,other)
 r.zone=z;r.push=true;r.pass=5;r.seed=seed*91771
 for(const [index,p] of r.players.entries()){p.build=index?other:kit;p.until=1e7}
 nextWave(r)
 const wave=r.wave,players=r.players,foes=r.fight.enemies
 const endHP=players.map(p=>p.hp)
 for(const [i,p] of players.entries()){
  let hp=p.hp
  Object.defineProperty(p,'hp',{configurable:true,get(){return hp},set(v){hp=v;if(r.wave===wave)endHP[i]=v}})
 }
 let last=r.serial,out=0,casts=0,dd=0,left=0
 while(r.wave===wave&&r.at<240000){
  const list=[...players,...players.flatMap(p=>p.pets.filter(u=>u.hp)),...r.fight.enemies.filter(e=>e.hp)]
  if(r.bodyStrike44)list.push(r.bodyStrike44)
  if(r.grove44)list.push(r.grove44)
  if(r.fight.boss?.lord)list.push(r.fight.boss)
  const dt=Math.min(240000-r.at,...list.map(x=>x.wait))
  advance(r,r.at+dt)
  for(const ev of r.events)if(ev.serial>last&&ev.wave===wave&&ev.divine44){
   casts++;dd+=ev.hits.reduce((s,h)=>s+h.damage,0)
  }
  last=r.serial
  left=endHP.reduce((s,h,i)=>s+h/players[i].build.maxHP,0)/n
 }
 out=foes[0].max-foes[0].hp
 return [r.cleared?1:0,r.at/750,out*10/n,casts,dd*10,left*100]
}
const selected=process.argv[5]?JSON.parse(readFileSync(process.argv[5])):null
const modes=(process.env.MODES||'1,2').split(',').map(Number)
for(const z of (process.argv[4]||'93,103,112').split(',').map(Number))for(const n of modes){
 for(const {id,variant,kit} of kits){
 if(variant<Number(process.env.MIN||0))continue
 if(selected&&selected[id]!==variant||process.env.FIRST&&variant!==0)continue
 const runs=Array.from({length:rounds},(_,j)=>fight(kit,n,z,j+1+(selected?400:0)))
 const sum=(i,r=runs)=>r.reduce((s,a)=>s+a[i],0),wins=runs.filter(a=>a[0])
 console.log([z,n,id,variant,wins.length,+(sum(1,wins)/wins.length||0).toFixed(2),Math.round(sum(2)/sum(1)),Math.round(sum(4)/sum(3)||0),sum(3),Math.round(sum(5,wins)/wins.length||0)].join(' '))
 }
}
