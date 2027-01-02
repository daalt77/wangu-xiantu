import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {checkPhase} from './bosses.mjs'
const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8')
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const html=read('../index.html'),server=read('bosses.mjs')
test('first wins only, solo and per-character cloud, retries and migrated clears',()=>{
 const make=new Function(`
 const trail=Array.from({length:112},(_,i)=>i),data={mat:0,crowns:[],adventure25:{}},R=()=>1
 const pages28=()=>{},manualRoll33=()=>null,gainBook=()=>{},Party246={lord(){}}
 let tally=0
 const recent33=(_,x)=>tally+=x
 ${part(html,'function cloudBooks33(','function lordInfo187(')}
 return {data,reward187,cloudBooks33,tally:()=>tally}`)
 for(const cloud of [false,true]){
 const {data,reward187,cloudBooks33,tally}=make()
 let counts={}
 for(let z=0;z<112;z++){
  const amount=z<5?60:z<10?120:z<16?200:0,prior=data.mat
  if(cloud){
   counts['lord:'+z]=2
   for(let i=0;i<2;i++)cloudBooks33(data.adventure25,{books33:counts,session:'session'})
  }else{reward187(true,z);reward187(false,z)}
  assert.equal(data.mat-prior,amount)
  data.crowns.push(z)
 }
 data.adventure25={}
 cloudBooks33(data.adventure25,{books33:counts,session:'new'})
 assert.equal(data.mat,2100);assert.equal(tally(),2100)
 }
})
test('phoenix, drain and turtle scoped to target territories only',()=>{
 const apply=new Function(part(server,'function healBudget53(','function summon(')+part(server,'function effect(','function erosion(')+';return effect')()
 for(let zone=1;zone<=112;zone++){
 const e={hp:0,max:1000},p={hp:10,mp:100},q={hp:1,mp:127},dead={hp:0,mp:50},r={zone,battleMs:10,players:[p,q,dead],fight:{enemies:[e],boss:{zone48:zone,lord:true,phase:1,traits:[13]}}}
 checkPhase(r);assert.equal(e.hp,zone<=34?200:zone===64?250:400)
 apply(r,11);assert.equal(p.mp,[13,29,33].includes(zone)?90:80)
 assert.equal(q.mp,[13,29,33].includes(zone)?114:101)
 assert.equal(dead.mp,50)
 e.hp=100;for(let j=0;j<3;j++)apply(r,15)
 assert.equal(e.hp,[27,32].includes(zone)?109:zone<=34?130:190)
 }
})
