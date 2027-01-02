import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {idle,advance,step,patrolRate207} from './room.mjs'
import {delta} from './adventure25.mjs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const part=(a,b)=>html.slice(html.indexOf('function '+a+'('),html.indexOf('function '+b+'('))
const sample=Function(part('patrolSample207','idleLoot41')+';return patrolSample207')()
const blank=()=>({session:'s',zone:33,xp:0,stones:0,drops:0,xpDust:0,goldDust:0,lootDust:0})
const hour=3600000
test('雙人各自按五分鐘平均，8小時與24小時上限、首通排除',()=>{
 const a=blank(),b=blank()
 for(const p of [a,b]){
  sample(p,33,45000,5000,8000,3,6)
  for(let i=0;i<5;i++)sample(p,33,45000,p===a?56:40,512,3,6)
  sample(p,33,45000,999,999,2,5)
  sample(p,33,45000,999,999,1,3)
 }
 idle({players:[a,b],zone:33},8*hour)
 assert.deepEqual([a.xp,b.xp,a.stones,b.stones],[26880,19200,245760,245760])
 assert.equal(a.online41[3],480)
 assert.deepEqual(delta(structuredClone(a),a),{xp:0,stones:0,items:[]})
 idle({players:[b],zone:33},30*hour)
 assert.equal(b.xp,40*60*32)
})
test('敗場佔時間，新領地不沿用，分段結算保留零頭',()=>{
 const p=blank()
 sample(p,33,45000,25,51,0,3);sample(p,33,45000,null,0,0,3)
 assert.equal(patrolRate207(p,34),null)
 for(let i=0;i<4;i++)idle({players:[p],zone:33},30000)
 assert.deepEqual([p.xp,p.stones,p.online41[0]],[25,51,1])
})
test('單人8小時，自動售價只加一次，相同時間重試不重領',()=>{
 const data={...blank(),g:0,lastTickAt:0,created:true,found:[],mat:0}
 sample(data,33,45000,56,500,3,6)
 const tick=Function('data',part('patrolSample207','settle221')+
 `const rank=()=>2,Party246={active25:()=>false,bound:()=>false},cloudMode=false,duo68=false,
 grantMaterials=()=>{},rollMaterials=()=>{},manualRoll33=()=>{},rollPet29=()=>{},sandRoll41=()=>0,mod=()=>0,R=()=>0,
 drops41={3:[.15,0,0,.04]},gear41=()=>({}),inscribe=()=>{},receive=()=>{data.g+=12},creditLog28=()=>{},savedRealm=rank,advance188=()=>{},idleRate=()=>patrolRate207(data,33)
 return tick242`)(data)
 tick(true,8*hour);tick(true,8*hour)
 assert.deepEqual([data.xp,data.g],[26880,245760])
})
test('一人在線時不補發離線收益，最後一人離線才結算',()=>{
 let r=step(null,'a',{action:'create',seq:1},0,true)
 r=step(r,'b',{action:'join',seq:1},0,true)
 for(const [i,p] of r.players.entries()){
  p.session='p'+i;p.until=i?100:0
  sample(p,r.zone,45000,60,120,0,3)
 }
 advance(r,100);assert.equal(r.players[0].xp,0)
 advance(r,60100);advance(r,60100)
 assert.deepEqual(r.players.map(p=>p.xp),[60,60])
})
