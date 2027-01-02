import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import {divine44} from './divine44.mjs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const source=html.slice(html.indexOf('function legacyFx72('),html.indexOf('function schoolBase40('))+html.slice(html.indexOf('const motifs64='),html.indexOf('function signal226('))
const names=[...html.matchAll(/^ \["(?:legend-0-\d+|vault-1)","([^"]+)"/gm)].map(m=>m[1])
function scene(){
 const actors=[],timers=[]
 const card={offsetWidth:100}
 const context={card,actors,divine44,names,performance,assert,document:{hidden:false,body:{},createElement:()=>({style:{}})},reduced:{matches:false},contact28:{skill:1100},current:0,D:{open:false},atGate:false,offline45:false,point226:()=>[100,100],pose226:(...p)=>({p}),setTimeout:f=>timers.push(f),flush:()=>{timers.splice(0).forEach(f=>f());actors.length=0},layer226:(...args)=>{actors.push(args);return args[8]},banner226(){},weapon226:()=>({}),schoolBase40:()=> '劍法',school226:()=> '劍法',element41:()=>'',range226:()=> '全體',palette226:{},pictures226:new Map(),schools226:['劍法'],moveElement:()=> '木'}
 vm.createContext(context)
 vm.runInContext(source,context)
 return code=>vm.runInContext(code,context)
}
test('all 33 stages, all 27 legendary weapons and exclusive skill sprites',()=>{
 scene()(`
 const all=new Set()
 function check(){
  const svg=actors[0][8].innerHTML
  assert.ok(svg.includes('<svg')&&!/undefined|NaN/.test(svg))
  all.add(svg);flush()
 }
 for(const id of Object.keys(divine44)){god66(card,card,id);check()}
 assert.equal(all.size,33)
 assert.equal(names.length,27)
 for(const name of names){legend66({},card,name,100);check()}
 assert.equal(all.size,60)
 assert.equal(specials66.length,88)
 for(let id=1;id<=307;id++){
  const art=art66(id,'金')
  if(art){flash66(document.body,card,art);check()}
  else assert.ok(id<220)
 }
 `)
})
test('bounded burst, no status replay, ice release, two simultaneous actors and reduced motion',()=>{
 scene()(`
 for(const k of Object.keys(stateIcons66)){
  state66(card,[[k]],true);assert.equal(actors.length,1)
  state66(card,[{name:k}],true);assert.equal(actors.length,1)
  state66(card,[],true);assert.equal(actors.length,k==='冰凍'?2:1);flush()
 }
 const targets=Array(9).fill(card)
 for(let n=0;n<2;n++)cast226(307,card,targets,'靈海潮生',1,document.body,'',{},n?'杖法':null)
 assert.ok(actors.length>0)
 for(let n=0;n<100;n++)god66(card,card,43)
 assert.equal(running66.size,12);flush();assert.equal(running66.size,0)
 for(const field of [reduced,document]){
  field[field===document?'hidden':'matches']=true
  god66(card,card,43);legend66({},card,names[0],55)
  assert.equal(actors.length,0)
  field.matches=false
 }
 `)
})
test('solo and party cast adapters dispatch identical stage art including a missed divine',()=>{
 const online=readFileSync(new URL('adventure25.mjs',import.meta.url),'utf8')
 const solo=html.slice(html.indexOf('function showCast102('),html.indexOf('function launch102('))
 const dispatch=online.slice(online.indexOf('  const name=e.name||arts.get(e.id)?.name'),online.indexOf('  for(const miss of e.misses42'))
 assert.ok(dispatch.includes('api.god66'))
 const run=scene()
 run(solo+`
 const skills=[{}],forms=[],elements189={valid:()=>false},lesser119=()=>null,wing188=()=>({x:1,y:2})
 const $=()=>card,foe27=()=>card,chief=0,dest=foe27
 card.animate=()=>{};card.getBoundingClientRect=()=>({})
 const api={god66,cast:banner226}
 for(const [id,d] of Object.entries(divine44)){
  showCast102(['本命・'+d.name,0,[0],0,-1,-1],false)
  const sample=actors[0][8].innerHTML;flush()
  for(const hits66 of [[],[{cell:0,damage:25},{cell:0,damage:12}]]){
   const e={name:d.name,divine44:true,hits:hits66},p={physique:+id}
   ${dispatch}
   assert.equal(actors.length,1)
   assert.equal(actors[0][8].innerHTML,sample);flush()
  }
 }
 `)
})
