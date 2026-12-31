import test from 'node:test'
import assert from 'node:assert/strict'
import {character} from './character.mjs'
import {step,view} from './room.mjs'
function fixture(owner='a',override={}){
 const a={created:true,name:'雲無涯',gender188:'男',race:0,form49:31,xp:90000,realmIndex:0,realmSchema:11,
   items:[{slot:0,id:'w1',v:19,weaponSchool:'琴法'},{id:'never-export-this'}],worn:{0:'w1'},
   moves:[38,2,219,-1],slots:[-1,-1,-1],sequence:[1,0],knownBooks:[0],bookRanks:{0:2},
   promoted2:{0:2},pet:2,pet2:9,pets:{2:true,9:true},base248:4,room248:'',...override}
 return {owner,record:{schema:248,roomId:'',revision:4,state:JSON.stringify(a)},
   calculated:{revision:4,maxHP:600,maxMP:122,strength:10,root:20,agility:21,magic:10,wisdom:12,mind:14,
    attack:100,unlocked:[2,38],mods:{basic79:10},stages:{0:2}}}
}
test('private character projection reads equipped gear and filters unusable skills and pets',()=>{
 const doc=fixture(),c=character('a',doc)
 assert.equal(c.rank,2)
 assert.equal(c.physique,31)
 assert.equal(c.weapon,'琴法')
 assert.equal(c.gear.attack,19)
 assert.deepEqual(c.rotation,[2,38])
 assert.deepEqual(c.books[0],{grade:3,level:3,stage:2})
 assert.deepEqual(c.companions,[2])
 assert.equal(character('a',fixture('a',{realmIndex:7,realmSchema:8})).rank,10)
 assert.equal(character('a',fixture('a',{realmIndex:7,realmSchema:11})).rank,7)
 assert.equal(character('a',fixture('a',{worn:{}})).weapon,'拳法')
})
test('refuse mismatched revision, uid, dirty state, invalid stats or missing gear',()=>{
 const doc=fixture()
 assert.throws(()=>character('b',doc))
 for(const bad of [{base248:3},{dirty248:true},{worn:{0:'lost'}},{xp:-1},{room248:'123456'}])
   assert.throws(()=>character('a',fixture('a',bad)))
 doc.calculated.revision=5
 assert.throws(()=>character('a',doc))
 doc.calculated.revision=4;doc.calculated.maxHP=Infinity
 assert.throws(()=>character('a',doc))
})
test('two distinct profiles survive room reload without leaking unrelated item data or accepting command stats',()=>{
 const a=fixture(),b=fixture('b',{name:'道友乙',xp:450000,form49:6})
 const old=JSON.stringify([a,b])
 let r=step(null,'a',{action:'create',seq:1,attack:9000},0,character('a',a))
 r=step(r,'b',{action:'join',seq:1},0,character('b',b))
 r=step(JSON.parse(JSON.stringify(r)),'b',{action:'resume',seq:2,build:{attack:5000}},2500,true)
 assert.equal(r.players[1].build.attack,100)
 assert.deepEqual(view(r,'a').party.map(p=>[p.identity.name,p.rank]),[['雲無涯',2],['道友乙',4]])
 assert.equal(JSON.stringify(r).includes('never-export-this'),false)
 assert.equal(JSON.stringify([a,b]),old)
})
test('雲端武器欄強化上限與戰鬥取整',()=>{
 for(const [level,atk] of [[0,19],[5,21],[50,36]]){
  assert.equal(character('a',fixture('a',{slotForge30:[level]})).gear.attack,atk)
 }
 assert.throws(()=>character('a',fixture('a',{slotForge30:[51]})))
})
test('圓滿可傳承集中攻擊與九幽雙召，未圓滿不生效',()=>{
 const doc=fixture('a',{knownBooks:[0,64,133],inherit30:[64,133],pet:9,pet2:10,pets:{9:true,10:true}})
 doc.calculated.stages={64:5,133:5}
 assert.equal(character('a',doc).single30,false)
 assert.deepEqual(character('a',doc).companions,[])
 doc.calculated.stages={64:6,133:7}
 assert.equal(character('a',doc).single30,true)
 assert.deepEqual(character('a',doc).companions,[9,10])
})
test('accuracy reserve retained in new snapshots, legacy snapshots still work',()=>{
 const d=fixture(),v={hit:1,mult:1,crit:0,cut:0,status:.45}
 d.calculated.rates42={0:v}
 assert.equal(character('a',d).rates42[0].reserve44,0)
 v.reserve44=.08
 assert.equal(character('a',d).rates42[0].reserve44,.08)
 v.reserve44=.09
 assert.throws(()=>character('a',d))
})
test('a relic originally rolled for the second slot keeps its spirit in the first slot',()=>{
 const item={id:'relic-six',slot:6,equipmentType:5,name:'天風鈴',q:'傳說',v:10,spirit31:true,soul:30000}
 const k=character('a',fixture('a',{items:[item],worn:{5:item.id}}))
 assert.equal(k.kit31.levels['天風鈴'],5)
 assert.deepEqual(k.ids31,[item.id])
})
test('舊金身快照保留物防並將原法術減傷轉換八抗',()=>{
 const doc=fixture('a',{form49:4})
 const g=doc.calculated.guard37={limit:85,base:60,spell:0,physical:55,mdef:229,magical:45,dodge:0,hp:0,mp:0}
 assert.equal(character('a',doc).guard37.physical,45)
 assert.equal(character('a',doc).guard37.mdef,undefined)
 assert.deepEqual(Object.values(character('a',doc).res47),Array(8).fill(45))
 g.magical=46;assert.throws(()=>character('a',doc))
 g.magical=45;g.physical=56;assert.throws(()=>character('a',doc))
 const alt=fixture();alt.calculated.guard37={...g,physical:46};assert.throws(()=>character('a',alt))
})
test('總綱沿用 120，雲端檢查品級、十重、圓滿及啟用狀態',()=>{
 const read=(grade=3,level=9,stage=6,master=120,inherit30=[])=>{
  const d=fixture('a',{master,inherit30,knownBooks:[0,120],bookRanks:{120:level},promoted2:{120:grade}})
  d.calculated.stages[120]=stage
  return character('a',d).awake89
 }
 assert.equal(read(),true)
 assert.equal(read(2),false)
 assert.equal(read(3,8),false)
 assert.equal(read(3,9,5),false)
 assert.equal(read(3,9,7,0),false)
 assert.equal(read(3,9,7,0,[120]),false)
})
test('四本覺醒限主輔，傳承保留原被動與本書招式',()=>{
 for(const [id,key,move] of [[24,'spring46',51],[39,'toxin46',66],[60,'chess46',87],[120,'awake89',219]]){
  for(const slot of ['master','support','inherit30']){
   const doc=fixture('a',{knownBooks:[0,id],master:0,[slot]:slot==='master'?id:[id],moves:[move,-1,-1,-1],promoted2:{[id]:3},bookRanks:{[id]:9}})
   doc.calculated.stages[id]=6;doc.calculated.unlocked=[move]
   const c=character('a',doc)
   assert.equal(c[key],slot!=='inherit30')
   assert.ok(c.signatures46[move])
   if(id===39)assert.equal(c.venomChance46,.4)
   if(id===60)assert.equal(c.control46,.1)
   if(id===24)assert.equal(c.regen46,.03)
  }
 }
})
