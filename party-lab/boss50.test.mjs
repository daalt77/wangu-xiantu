import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import {encounter} from './encounter.mjs'
import {step,view} from './room.mjs'
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8')
test('112 maps × solo/duo • stage curve and lord remain independent',()=>{
 const s=html.slice(html.indexOf('function early48('),html.indexOf('function lordGear44('))
 const [hp,stage]=new Function(s+';return [hp47,stageHP50]')()
 for(const paired of [true,false])for(let z=1;z<=112;z++){
  const row=Array.from({length:6},(_,j)=>encounter(z,j+1,0,paired,2,j).enemies[0].max)
  assert.equal(row[5],hp(z,paired?1.65:1))
  for(let j=0;j<5;j++){
   assert.ok(row[j]>=stage(0,j+1,hp(z,1)*(paired?1.65:1)))
   assert.ok(row[j]<=row[j+1],JSON.stringify([z,row]))
  }
 }
})
function room(paired,pass){
 let r=step(null,'a',{action:'create',seq:1},0,true)
 if(paired)r=step(r,'b',{action:'join',seq:1},0,true)
 r.zone=27;r.pass=pass
 return step(r,'a',{action:'push',zone:r.zone,wave:r.wave,seq:2},0,true)
}
test('boss attacks record full absorption, hits, named cast',()=>{
 let r=room(true,5)
 for(const p of r.players){p.shield=50000;p.wait=15000;p.pets=[];p.build.physique=0}
 r=step(r,'a',{action:'sync',seq:3},1600,true)
 const first=r.events.find(x=>x.name==='普攻').incoming[0]
 assert.ok(first.absorbed50>0);assert.equal(first.damage,0)
 assert.equal(r.score50.blocked,first.absorbed50)
 r=step(r,'a',{action:'sync',seq:4},4200,true)
 assert.ok(r.events.some(x=>x.cast!=null&&x.name&&x.delay))
})
for(const paired of [false,true])for(const pass of [4,5])test('clear survives next wave and reload '+paired+'/'+pass,()=>{
 let r=room(paired,pass)
 for(const e of r.fight.enemies){e.hp=e.max=10;e.wait=6000}
 for(const p of r.players){p.build.attack=100000;p.build.maxHP=p.hp=1000000}
 const wave=r.wave
 for(let seq=3;seq<35&&!r.players[0].clear50;seq++)r=step(r,'a',{action:'sync',seq},(seq-2)*500,true)
 const v=view(r,'a'),s=v.clear50
 assert.equal(s.wave,wave);assert.equal(s.slot,pass+1)
 assert.ok(s.damage>0&&s.xp>0&&s.stones>0)
 assert.deepEqual(view(JSON.parse(JSON.stringify(r)),paired?'b':'a').clear50,s)
 assert.ok(v.wave>wave)
})
test('settlement values and meter use displayed HP without granting anything',()=>{
 const lines=html.slice(html.indexOf('function bossCue50('),html.indexOf('function healPop50('))
 const nodes=[],ctx={document:{hidden:false,body:{append:n=>nodes.push(n)},createElement:()=>({style:{},append(){},showModal(){}})},current:0,atGate:false,D:{open:false},offline45:false,$:()=>null,points10:n=>10*n,setTimeout(){},clearTimeout(){},matchMedia:()=>({matches:true})}
 vm.runInNewContext(lines,ctx)
 const n={isConnected:true,offsetWidth:100,getBoundingClientRect:()=>({left:0,top:20,width:100,height:40}),style:{setProperty(k,v){this[k]=v}},classList:{toggle(){}}}
 ctx.shieldBar50(n,25,100);assert.equal(n.style['--ward50'],'25%')
 ctx.shieldHit50(n,25);assert.equal(nodes.at(-1).textContent,'護盾 −250')
 ctx.bossCue50(n,'普攻');assert.match(nodes.at(-1).textContent,/普攻/)
 ctx.bossCue50(n,'萬劍歸宗',1500,2700,true);assert.match(nodes.at(-1).textContent,/萬劍歸宗.*1.5/)
 assert.equal(JSON.stringify(ctx.lootDiff50({甲:1},{甲:2,乙:1})),'[["甲",1],["乙",1]]')
})
