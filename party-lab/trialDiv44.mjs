// CHROMIUM=/tmp/chromium node party-lab/peak44.cjs > /tmp/peak.json
// node party-lab/trialDiv44.mjs /tmp/peak.json 30
import {readFileSync} from 'node:fs'
import {advance,step,nextWave} from './room.mjs'
import {sample,profile} from './hero.mjs'
import {divine44} from './divine44.mjs'
const partner=Number(process.env.PARTNER||0),basicOnlyG=process.env.BASIC==='1'
const kits=JSON.parse(readFileSync(process.argv[2])),rounds=Number(process.argv[3]||30)
function fight(k,n,z,seed){
 const make=v=>profile({...sample(0),...v,basicOnlyG,weapon:'拳法',companions:[],moves:[2],unlocked:[2]})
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
  const list=[...players,...r.fight.enemies.filter(e=>e.hp)]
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
for(const z of (process.argv[4]||'50,84,93').split(',').map(Number))for(const n of partner?[2]:[1,2]){
 for(const id of [4,7,12,17,20,25,30,33,38,43,48]){
 if(process.argv[5]&&id!==+process.argv[5])continue
 const runs=Array.from({length:rounds},(_,j)=>fight(kits[id],n,z,j+1))
 const sum=(i,r=runs)=>r.reduce((s,a)=>s+a[i],0),wins=runs.filter(a=>a[0])
 console.log([z,n,id,divine44[id].name,wins.length,+(sum(1,wins)/wins.length||0).toFixed(2),Math.round(sum(2)/sum(1)),Math.round(sum(4)/sum(3)||0),sum(3),Math.round(sum(5,wins)/wins.length||0)].join(' '))
 }
}
