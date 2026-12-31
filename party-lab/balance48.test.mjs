import {resisted47} from './dot44.mjs'
import {elementHit47} from './elements47.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('金身道體直擊減傷上限20%，不抬低抗，不影響其餘體魄',()=>{
 for(const [id,res,out] of [[4,85,800],[4,10,900],[4,-20,1200],[3,85,250],[43,85,250]])assert.equal(resisted47(1000,res,id,1000,1000,false),out)
})
test('木火削抗分開，其他元素不受影響',()=>{
 for(const [el,out] of [['木',900],['火',700],['水',600]])assert.equal(elementHit47(1000,el,{allRes47:40},{woodLoss47:30,fireLoss48:10}),out)
})
