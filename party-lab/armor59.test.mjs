import test from 'node:test'
import assert from 'node:assert/strict'
import {armor59,qi59,unload59} from './rules37.mjs'
import {defend37} from './battle-effects.mjs'
import {path44} from './path44.mjs'
const eq=assert.equal
test('太極體只卸掉大直擊超額部分',()=>{
 eq(path44(20).twin,1);eq(unload59(20,600,1000),480);eq(unload59(20,200,1000),200);eq(unload59(19,600,1000),600)
})
test('罡氣不疊過上限也不覆蓋大盾',()=>{
 const s={};eq(qi59(s,7999,0,1000,3),0);eq(qi59(s,8000,0,1000,3),30);eq(qi59(s,8001,0,1000,3),0);eq(qi59(s,32000,30,1000,3),90);eq(qi59(s,40000,300,1000,3),300)
})
test('免死與絕境每戰一次',()=>{
 const s={},hit=(t,k,d=0)=>armor59(s,t,400,1000,d,false,key=>key===k?10:0,()=>0)
 eq(hit(0,'fate59',500).loss,399);eq(hit(0,'fate59',500).loss,500)
 eq(hit(0,'last59',150).heal,100);eq(hit(0,'last59',150).heal,0)
})
test('雲端直擊、格擋反擊與荊棘扣血',()=>{
 function run(mods,block=false,physique=-1){
 const p={build:{maxHP:1000,maxMP:10,physique,gear:{mods},guard37:{base:block?75:0,physical:0,limit:75,def:100,mp:0,hp:0,dodge:0}},time29:0,hp:1000,mp:10,shield:0,pets:[]},e={hp:2000,cell:1}
 defend37(e,p,600,()=>.4,()=>{},'普攻')
 return [p.hp,p.shield,e.hp]}
 eq(run({},false,20)[0],520);eq(run({rock59:3},true)[1],30)
 eq(run({thorn59:30})[2],1820);eq(run({},true)[2]-run({counter59:300},true)[2],30)
})
import {erosion} from './bosses.mjs'
test('百毒不侵只縮短穿戴者的三種持續傷害',()=>{
 for(const key of ['poison','burn','cuts']){
 const players=[40,0].map(short59=>({hp:1000,pets:[],build:{gear:{mods:{short59}},maxHP:1000}}))
 const r={battleMs:8000,players,fight:{boss:{t:1,bad:{[key]:{start44:0,until:12000,left:3,power:200,count:1}}},enemies:[{cell:1}]}}
 erosion(r,()=>{});eq(players[0].hp,1000);assert.ok(players[1].hp<1000)
 }
})
