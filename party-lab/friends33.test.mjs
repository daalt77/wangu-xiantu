import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {tables} from './cloud-core.mjs'
import {friendTables,friends33,friendJoin33} from './friends33.mjs'
function fixture(){
 const db=new DatabaseSync(':memory:')
 const sql={exec(q,...args){const a=db.prepare(q).all(...args);return {toArray:()=>a}}}
 tables(sql);friendTables(sql)
 let now=10000
 const run=(u,op='sync',extra={})=>friends33(sql,u,{op,profile:{name:'同名',map:2,rank:1,power:300},...extra},now,()=>u.repeat(16))
 const a=run('a'),b=run('b'),c=run('c')
 const host=()=>{sql.exec("INSERT INTO active VALUES('a','room')");sql.exec("INSERT INTO battles VALUES('room',?,0)",JSON.stringify({players:[{uid:'a'}]}))}
 return {sql,a,b,c,run,host,tick:n=>now+=n,join:u=>friendJoin33(sql,u,a.tag,now)}
}
test('legacy same-room reconciliation, no name matching, removal survives resync',()=>{
 const {run,b}=fixture()
 const visit=(u,id,key)=>run(u,'sync',{history:[{id,key}]})
 assert.equal(visit('a','b','old1').list.length,0)
 assert.equal(visit('b','a','old2').list.length,0)
 assert.equal(visit('c','a','old1').list.length,0)
 assert.equal(visit('b','a','old1').list[0].state,'friend')
 assert.equal(run('a').list[0].tag,b.tag)
 run('a','remove',{tag:b.tag})
 assert.equal(visit('a','b','old1').list.length,0)
 assert.equal(visit('b','a','old1').list.length,0)
})
test('only accepted friends can see status and accept active invitations, exit preserves roster',()=>{
 const {run,sql,a,b,host,join,tick}=fixture()
 const toB={tag:b.tag},toA={tag:a.tag}
 assert.equal(run('a','add',toB).list[0].map,undefined)
 assert.equal(run('a','accept',toB).error,'changed')
 assert.equal(run('b','accept',toA).list[0].power,300)
 host();run('a','invite',toB)
 assert.throws(()=>join('c'))
 assert.equal(join('b'),'room')
 tick(86400001);assert.throws(()=>join('b'))
 assert.equal(run('a','invite',toB).error,'offline')
 run('b','trust',{...toA,allow:true});tick(95000)
 assert.equal(run('a','invite',toB).list[0].sent,true)
 run('b','decline',toA);assert.throws(()=>join('b'))
 run('a','invite',toB)
 sql.exec('DELETE FROM active')
 assert.throws(()=>join('b'))
 assert.equal(run('b').list[0].state,'friend')
})
