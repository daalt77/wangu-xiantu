import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {step,view} from './room.mjs'
import vm from 'node:vm'

// Run the actual storage method against local SQLite, without Cloudflare bindings.
test('SQLite survives actor recreation and ignores retries',()=>{
  const db=new DatabaseSync(':memory:')
  const sql={exec:(q,...args)=>({toArray:(rows=>()=>rows)(db.prepare(q).all(...args))})}
  const src=readFileSync(new URL('./worker.mjs',import.meta.url),'utf8')
  let time=0
  const Party=vm.runInNewContext('('+src.slice(src.indexOf('class Party extends'))+')',
    {DurableObject:class {ctx={storage:{sql},id:'test-instance'}},step,view,JSON,Date:{now:()=>time}})
  const run=(uid,action,seq)=>new Party().run(uid,{action,seq})
  run('a','create',1)
  run('b','join',1)
  // Between the first and second clear with the new familiar cadence.
  time=8500
  const first=run('a','sync',2)
  assert.equal(first.xp,9)
  assert.equal(first.party[0].pets[0].charge,1)
  assert.deepEqual(run("b","read").party[0].pets,first.party[0].pets)
  assert.deepEqual(run('a','sync',2),first)
  assert.equal(run('b','read').xp,9)
  time=12000
  assert.equal(run('a','sync',3).xp,18)
  assert.equal(run('b','read').xp,18)
  assert.equal(run('a','sync',3).xp,18)
  assert.throws(()=>run('c','read'))
  run('b','leave',2)
  assert.equal(run('a','read').closed,true)
  const cp=new Party().checkpoint('b')
  assert.equal(cp.instance,'test-instance')
  assert.equal(cp.players.length,2)
  assert.equal(cp.players[1].xp,18)
  assert.equal(cp.players[0].build,undefined)
  assert.throws(()=>new Party().checkpoint('stranger'))
  db.close()
})
