import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
test('金身鎮岳 uses one bell per caster and retains enemy hit timing',()=>{
 const layers=[],ctx={document:{body:{},createElement:()=>({style:{},remove(){this.removed=true}})},current:0,offline45:false,atGate:false,D:{open:false},reduced:{matches:false},contact28:{skill:1100},pose226:(...p)=>({p}),layer226:(...a)=>{layers.push(a);a[8].motion28=a;return a[8]},point226:()=>[200,100],banner226(){},schoolBase40:()=> '拳法',school226:()=> '拳法',element41:()=>'',moveElement:()=> '土',range226:()=> '單體',palette226:{},pictures226:new Map(),schools226:['拳法'],setTimeout:()=>{}}
 vm.runInNewContext(html.slice(html.indexOf('function legacyFx72('),html.indexOf('function schoolBase40('))+html.slice(html.indexOf('const motifs64='),html.indexOf('function signal226(')),ctx)
 const cards=[0,180].map(left=>({offsetWidth:150,getBoundingClientRect:()=>({width:150,height:260,left,top:300})}))
 for(const [i,src] of cards.entries()){
  const f={}
  ctx.cast226(129,src,[{},{}],'金身鎮岳',1,ctx.document.body,'',f,i?'拳法':null)
  const bells=layers.filter(a=>a[1]==='bell68')
  assert.equal(bells.length,i+1)
  const b=bells[i]
  assert.equal(b[2],75+i*180);assert.equal(b[3],427.4)
  assert.equal(b[5][3].offset*b[6]+b[7],1100)
  assert.equal(f.animation[2],200)
  assert.ok(!cards[0].bell68.removed)
 }
 ctx.reduced.matches=true
 const n=layers.length
 ctx.cast226(129,cards[0],[{}],'金身鎮岳',1)
 assert.equal(n,layers.length)
})
