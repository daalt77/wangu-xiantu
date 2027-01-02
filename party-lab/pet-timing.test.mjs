import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {petTempo21} from './battle-effects.mjs'
import {step} from './room.mjs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
function code(a,b){
 const i=html.indexOf(a),j=html.indexOf(b,i)
 assert.ok(i>=0&&j>i)
 return html.slice(i,j)
}
const clock=code('const petTuning21=', 'async function hero89()')
test('24 distinct profiles match both slots on both devices',()=>{
 const c=vm.createContext({id49:()=>-1,lord128:()=>null,firstWolf194:()=>false,speed84:()=>1,en:[{v:10}],battle:0,clock89:{ms:0}})
 vm.runInContext(clock,c)
 const intervals=new Set(),powers=new Set()
 for(let i=0;i<24;i++){
  const [ms,d]=petTempo21(i)
  intervals.add(ms);powers.add(d)
  assert.deepEqual([...c.petTempo21(i)],[ms,d])
  const u={hp:100,pet:i}
  c.team=[{friend:true,hp:100,state:{team:[null,u,u]}},u,u]
  for(const key of ['u1','u2','f1','f2'])assert.equal(c.actors89(false)[key],ms)
 }
 assert.equal(intervals.size,24);assert.equal(powers.size,24)
})
test('a late companion never rewinds the battle or catches up attacks',()=>{
 const c=vm.createContext({clock89:{ms:14000,due:{f1:2000}},actors89:()=>({f1:2080,f2:2440}),duo68:null,partyAlive:()=>true,t:0,current:1})
 vm.runInContext(code('async function advanceTime89(', ' let changed=false\n while(partyAlive()')+'}',c)
 return c.advanceTime89(14100).then(()=>assert.deepEqual(c.clock89.due,{f1:16080,f2:16440}))
})
test('pet numbers are smaller and fade faster than player attacks',()=>{
 const nodes=[],host={querySelectorAll:()=>[],append:n=>nodes.push(n)}
 const c=vm.createContext({current:0,atGate:false,offline45:false,reduced:{matches:false},innerWidth:390,setTimeout(){},document:{body:host,createElement:()=>({style:{setProperty(k,v){this[k]=v}},setAttribute(){},offsetWidth:50,offsetHeight:16,animate(_,o){this.duration=o.duration;return {}}})}})
 vm.runInContext(code('function number212(', '</script>'),c)
 for(const pet of [false,true])c.number212({width:116,left:2,top:150,height:88},'−450','#fff',false,host,pet)
 assert.match(nodes[0].style.cssText,/font-size:19px/)
 assert.match(nodes[1].style.cssText,/font-size:13px/)
 assert.ok(nodes[1].duration<nodes[0].duration)
})
test('third basic releases a skill immediately without extra reward',()=>{
 let r=step(null,'a',{action:'create',seq:1},0,true)
 for(const e of r.fight.enemies){e.hp=e.max=100000;e.basic=1}
 const hits=[] // The rolling log retains only 20 events including monster DoT ticks.
 for(let turn=1;turn<=3;turn++){r.events=[];r=step(r,'a',{action:'sync',seq:turn+1},turn*petTempo21(3)[0]);hits.push(...r.events.filter(e=>e.pet===3))}
 assert.deepEqual(hits.map(e=>e.name),['普攻','普攻','普攻','紫電穿梭'])
 assert.equal(r.players[0].xp,0)
})
