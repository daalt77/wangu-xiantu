import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {chiefState,checkPhase} from './bosses.mjs'
import {encounter} from './encounter.mjs'
import {value44,add44,cap44,pulsePoison47,schedulePoison47} from './dot44.mjs'
import {spellElement47} from './elements47.mjs'
import {pathFactor44} from './path44.mjs'
const read=x=>fs.readFileSync(new URL(x,import.meta.url),'utf8')
const code=x=>x.slice(x.indexOf('function manual54('),x.indexOf('function build55('))+x.slice(x.indexOf('function build55('),x.indexOf('function blood55('))
const solo=code(read('../index.html')),cloud=code(read('bosses.mjs'))
test('single-player and room share the full passive and poison helpers',()=>assert.equal(solo,cloud))
const [build,hit,tick,amp]=new Function('value44','add44','cap44','pulsePoison47','schedulePoison47','spellElement47','pathFactor44',solo+';return [build55,bookHit56,bookTick56,chiefBook54]')(value44,add44,cap44,pulsePoison47,schedulePoison47,spellElement47,pathFactor44)
test('112 entries agree on books, half shield does not refresh, specials only in last three',()=>{
 for(let z=1;z<=112;z++){
  const fight=encounter(z,6,2,true,2,5),r={zone:z,fight,players:[],battleMs:100}
  const b=fight.boss=chiefState(r),e=fight.enemies[0],plan=build(z,fight.rite)
  assert.deepEqual(b.books55,plan.books55)
  assert.equal(new Set(b.books55).size,1+Number(z>=33)+Number(z>=81))
  if((z-1)%16<13)assert.deepEqual(b.traits,[])
  e.hp=Math.floor(e.max*.5);checkPhase(r)
  assert.equal(e.barrier||0,Math.min(Math.ceil(e.max*(10+2*b.t)/100),Math.ceil(e.max*b.half55)+(b.active77==='甲'?Math.ceil(e.max*.1):0)))
  e.barrier=0;e.hp=e.max;checkPhase(r);e.hp=Math.floor(e.max*.49);checkPhase(r)
  assert.equal(e.barrier,0)
 }
})
test('book poison once per cast and target, different targets, 3 ticks and cap',()=>{
 const b={books55:[82],cast56:1},rand=()=>.9
 for(const k of [1,1,2])hit(b,7,k,0,100,rand)
 for(const t of [1000,2000,3000]){
  assert.equal(tick(b,1,t,500,500,0),38)
  assert.equal(tick(b,2,t,500,500,50),19)
 }
 assert.equal(tick(b,1,4000,500,500,0),0)
 for(let i=0;i<30;i++){b.cast56++;hit(b,5,1,5000,100,rand)}
 assert.equal(b.venom56[1].values.length,20)
})
test('tier passives + conditional finish and basic apply once; no skill poison from basic',()=>{
 const b={books55:[11,66,82],cast56:1}
 assert.equal(amp(11,'普攻',50,100,b,-1),1.23)
 assert.equal(amp(11,'普攻',51,100,b,-1),1.11)
 hit(b,-1,1,1000,100,()=>0);assert.equal(b.venom56,undefined)
})
