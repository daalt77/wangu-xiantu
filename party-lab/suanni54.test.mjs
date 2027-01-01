import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {defend37} from './battle-effects.mjs'
import {reset,sample,profile} from './hero.mjs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const proc=Function('pD','en','R','atk','deal45','giftsD','data','h',html.slice(html.indexOf('function suanni48('),html.indexOf('function flashD('))+';return suanni48')
test('solo trigger threshold and attacker',()=>{
 for(const [hp,d,scale,r,expected] of [[1,5,1,.199,70],[1,2,1,.2,0],[0,2,1,0,0],[1,0,1,0,0],[1,5,0,0,0]]){
 let amount=0
 proc(()=>scale,[null,{v:100}],()=>r,()=>100,(k,n,label)=>{assert.equal(k,1);assert.equal(label,'狻猊雷擊');amount=n},{7:['狻猊雷擊']},{name:'A'},hp)(1,d)
 assert.equal(amount,expected)
 }
})
test('cloud direct damage, shield, lethal and passive off',()=>{
 for(const [hp,shield,scale,r,count] of [[500,0,1,.19,1],[500,0,1,.2,0],[500,999,1,.19,0],[1,0,1,.19,0],[500,0,0,.19,0]]){
 const p={build:profile({...sample(0),attack:100,suanni48:scale,physique:-1,companions:[]})}
 reset(p);Object.assign(p,{hp,shield})
 const events=[]
 defend37({cell:4,hp:999,max:999},p,100,()=>r,e=>events.push(e))
 const fired=events.filter(e=>e.name==='狻猊雷擊')
 assert.equal(fired.length,count)
 if(count)assert.deepEqual(fired[0].hits,[{cell:4,damage:70}])
 }
})
test('both seats, no duplicate weapon trail, zero damage and hidden tab',()=>{
 const make=()=>({offsetWidth:150,children:[],querySelector(){},append(n){this.children.push(n)},getBoundingClientRect(){return {width:150}}})
 const doc={body:make(),createElement:()=>({style:{},setAttribute(){}})}
 const numbers=[]
 const fx=Function('document','window','number212','points10','setTimeout','current','D','atGate','offline45',html.slice(html.indexOf('function suanniFX54('),html.indexOf('function damage120('))+';return cloudFx26')(doc,{},(_,n)=>numbers.push(n),String,()=>{},false,{},false,false)
 const cards=[make(),make()],target=make()
 for(let i=0;i<2;i++)fx(cards[i],target,{self:!i},{counter:true,name:'狻猊雷擊'},i*70)
 doc.hidden=true;fx(cards[0],target,{}, {counter:true,name:'狻猊雷擊'},70)
 for(const card of cards)assert.deepEqual(card.children.map(x=>x.textContent),['⚡ 狻猊雷擊'])
 assert.equal(target.children.length,2);assert.deepEqual(numbers,['雷擊 −70'])
 assert.ok(html.includes('article:where(:not(#party93 article,.hero21 article))'))
})
