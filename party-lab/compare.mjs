import {lord77} from './lord77.mjs'
import {reference} from './reference.mjs'
import {encounter} from './encounter.mjs'
import route from './route.mjs'
import assert from 'node:assert/strict'
const {catalog,check}=reference(process.argv[2]||'../index.html')
assert.equal(JSON.stringify(catalog),JSON.stringify(route))
let cases=0
for(let n=1;n<=112;n++) for(let slot=0;slot<=6;slot++) for(const paired of [false,true])
for(let rank=0;rank<=10;rank++) for(const pets of (slot?[0]:[0,1,2])) {
 const pass=slot?slot-1:0
 const input=[n,slot,rank,paired,pets,pass]
 const ref=check(...input), actual=encounter(...input)
 const foes=actual.enemies.map(({max,force,basic},k)=>[slot===6&&k===0?Math.round(max*lord77(actual.realm,paired).hp):max,force,basic])
 assert.deepEqual(foes,structuredClone(ref.foes),JSON.stringify(input))
 for(const field of ['realm','xp'])assert.equal(field==='xp'&&rank>=1?Math.max(1,Math.round(actual.xp*.22)):actual[field],ref[field])
 assert.equal(Math.floor(actual.stones*4/3),ref.stones)
 assert.equal(Math.floor(ref.xp*4/3),ref.paidXP)
 cases++
}
console.log(cases,'wave comparisons passed')
