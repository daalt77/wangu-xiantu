const fs=require('node:fs'),assert=require('node:assert/strict'),test=require('node:test')
const src=fs.readFileSync(__dirname+'/../index.html','utf8')
const clean=Function(src.slice(src.indexOf(' function retireRooms55('),src.indexOf(' function active25()'))+';return retireRooms55')()
test('移除舊房資料不改新版同行、角色、好友、已領收益，重跑無副作用',()=>{
 const active={room248:'',adventure25:{session:'keep',xp:150},friends:['abc'],xp:240,g:10,items:[{id:'a'}],wildShard41:10}
 for(const confirmed of [true,false]){
  const save={...structuredClone(active),room248:'867861',pendingSettlement:[{confirmed}],field25:{},dispatch248:{},claim248:{},inflightExit248:'old',roomKey248:'legacy'}
  assert.equal(clean(save),true);assert.deepEqual(save,active);assert.equal(clean(save),false)
 }
})
test('專屬碎片滿百才提示，手動進化可補萬用',()=>{
 const a={pets:{0:true},evo29:{0:0},shards29:{0:99},wildShard41:80}
 const extract=name=>src.slice(src.indexOf('function '+name+'('),src.indexOf('\n}',src.indexOf('function '+name+'('))+2)
 const lv=src.split('\n').find(x=>x.startsWith('function level29('))
 const run=Function('data','rank','routes29',lv+'\n'+extract('upgrades41')+'\n'+extract('evolve29')+';return {upgrades41,evolve29}')
 let realm=2
 const api=run(a,()=>realm,[['甲','乙','丙']])
 const ready=()=>api.upgrades41().some(x=>x[0]==='pet')
 assert(!ready());a.shards29[0]=100;assert(ready());realm=1;assert(!ready())
 a.shards29[0]=99;assert(api.evolve29(a,0,2));assert.equal(a.wildShard41,79)
 realm=3;a.shards29[0]=100;assert(!ready());realm=4;assert(ready());a.evo29[0]=2;assert(!ready())
})
