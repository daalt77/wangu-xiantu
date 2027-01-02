import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {after,defend37} from './battle-effects.mjs'
import {sample,profile,arts,reset} from './hero.mjs'
import {directGuard47,harmony76} from './path44.mjs'
const hero=physique=>{
 const p={build:profile({...sample(0),physique,companions:[],maxHP:1000})}
 reset(p);p.hp=500;p.time29=0;return p
}
test('太極交替只結算一次，普攻保留，第三屬性與換場中斷',()=>{
 const p=hero(20),cast=i=>after(p,arts.get(i),[],[],()=>.99)
 for(const i of [9,9,0,10])cast(i)
 assert.equal(p.hp,530)
 cast(9);assert.equal(p.hp,560)
 cast(1);cast(10);assert.equal(p.hp,560)
 reset(p);p.hp=500;cast(9);assert.equal(p.hp,500)
 p.hp=999;cast(10);assert.equal(p.hp,1000)
})
test('虛空只計真閃避，不計敵人失神造成的落空',()=>{
 const p=hero(48),e={hp:10000,max:10000,cell:2,basic:100,daze:2}
 defend37(e,p,100,()=>.4,()=>{})
 assert.equal(p.hp,500)
 defend37(e,p,100,()=>.01,()=>{})
 assert.equal(p.hp,520)
})
test('單機與雲端共用交替和混元抵銷公式',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 for(const fn of [directGuard47,harmony76])assert.ok(html.includes(fn.toString()))
 assert.equal(directGuard47(7,100,1000,0,assert.fail),100)
})
