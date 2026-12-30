// Fixed hypothetical equal hits. Only damage over time differs.
// One successful application every 2 seconds per actor at t=2,4,... before the enemy acts.
import {stack,enemyTurn} from './battle-effects.mjs'
import {context44} from './dot44.mjs'
for(const n of [1,2])for(const health of [500000,1000000,5000000]){
 const times=[]
 for(const key of ['fire','poison','bleed']){
  const e={hp:health*(n===2?1.65:1),chief:true}
  e.max=e.hp
  const c={rank:4}
  let s=0
  while(e.hp>0){
   s+=2
   for(let i=0;i<n&&e.hp;i++){
    e.hp=Math.max(0,e.hp-10000)
    stack(c,e,key,()=>0,10000)
   }
   if(e.hp)enemyTurn(e,{time29:s*1000},()=>0,()=>{},()=>{},false,{dot44:e=>context44(e,{traits:[]},s*1000,0,true)})
  }
  times.push(s)
 }
 console.log(n,health,...times)
}
