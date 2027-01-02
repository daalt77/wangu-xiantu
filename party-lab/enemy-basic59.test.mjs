import test from 'node:test'
import assert from 'node:assert/strict'
import {enemyBasic59} from './control44.mjs'
import {realm,encounter} from './encounter.mjs'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const solo=vm.runInNewContext('('+html.slice(html.indexOf('function enemyBasic59('),html.indexOf('function foePower44('))+')')
test('第25領地起僅強化敵方普攻，包含小關王與領地王',()=>{
 assert.equal(realm(24),1);assert.equal(realm(25),2)
 for(let zone=1;zone<=112;zone++)for(let slot=0;slot<=6;slot++)for(const duo of [false,true]){
  const wave=encounter(zone,slot,realm(zone),duo,0,0)
  for(const {basic} of wave.enemies){
   const expected=zone>=25?Math.round(basic*1.1):basic
   assert.equal(solo(basic,wave.realm,''),expected)
   assert.equal(enemyBasic59(basic,wave.realm,slot?'普攻':undefined),expected)
   for(const name of ['領域震盪','瀾甲迴潮','重擊'])assert.equal(enemyBasic59(basic,wave.realm,name),basic)
  }
 }
})
