import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')
for(const file of ['../index.html','bosses.mjs']){
 const src=read(file),budget=new Function(src.slice(src.indexOf('function healBudget53('),src.indexOf(file==='bosses.mjs'?'function heal(':'function restoreLord128('))+';return healBudget53')()
 test(file+' 王回血上限與直擊計數移除',()=>{
  assert.doesNotMatch(src,/gate53\(|b\.(?:hits|direct)%5/)
  assert.equal(budget({zone48:64,healed53:340},1000,80),10)
  assert.equal(budget({zone48:64,healed53:350},1000,80),0)
  assert.equal(budget({zone48:63,healed53:350},1000,80),80)
 })
}
