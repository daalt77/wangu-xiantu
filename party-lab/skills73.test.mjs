import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
 const boot=readFileSync(new URL('check-affixes57.cjs',import.meta.url),'utf8').split('p.evaluate(()=>')[0]
 const ctx=vm.createContext({assert,console,require:createRequire(import.meta.url),__dirname:fileURLToPath(new URL('.',import.meta.url)),setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},URL,performance,TextEncoder,TextDecoder,structuredClone,atob,btoa,crypto})
 ctx.global=ctx
 ctx.require=((r)=>name=>name==='vm'?{runInThisContext:s=>vm.runInContext(s,ctx)}:r(name))(ctx.require)
 vm.runInContext("Math.random=()=>.45",ctx)
 vm.runInContext(boot,ctx)
vm.runInContext(`
draw=()=>{};Math.random=()=>.45
start(true)
for(const key of Object.keys(rules73)){
 const i=+key
 try{
 if(i>=14&&i<22)data.body=[forms.findIndex(a=>a[2]===atlasElements[i-14])];else data.body=[];reset89();h=hpMax();m=mpMax();t=0;end=false
 en=Array.from({length:6},(_,cell)=>({n:'木樁',v:1000000,max:1000000,cell,locked:0,bleed:0}))
 if(i>=308){assert(allowed188(i));assert(info226(i).includes(skills[i][0]));assert(sprite(i).length>800)}
 const it=castSteps86(i);while(!it.next().done){}
 assert(Number.isFinite(h+m+en.reduce((z,a)=>z+a.v,0)))
 if(i>=308){assert(clock89.count73>0,'no hits');assert(en.some(x=>x.v<1000000),'no damage')}
 }catch(e){console.error(i,e.stack.slice(0,350));throw e}
 if(i===346)console.log('solo completed')
}
`,ctx)
import {advance,step} from './room.mjs'
import {sample,profile} from './hero.mjs'
import {rules73} from './skills73.mjs'
for(const k of Object.keys(rules73)){
 const i=Number(k)
 const build=j=>profile({...sample(j),maxHP:100000,maxMP:10000,moves:[i,-1,-1,-1],unlocked:[i],companions:[],physique:-1})
 let r=step(null,'A',{action:'create',seq:1},0,build(0))
 r=step(r,'B',{action:'join',seq:1},0,build(1))
 for(const e of r.fight.enemies)e.hp=e.max=10000000
 for(const p of r.players){p.swings=3;p.wait=1}
 advance(r,100)
 for(const j of [0,1]){
  const z=r.events.find(e=>e.actor===j&&e.id===i)
  assert(z,JSON.stringify([i,j,r.events]).slice(0,450))
  if(i>=308)assert(z.hits.some(x=>x.damage>0),JSON.stringify([i,j,z]).slice(0,450))
 }
}
console.log('duo completed')
import {act,reset,select} from './hero.mjs'
import {defend37} from './battle-effects.mjs'
import {pen73,damage73,respond73,turns73} from './skills73.mjs'
function fire(i,over={},pre={},rng=()=>.15){
 const build=profile({...sample(0),physique:-1,maxHP:10000,maxMP:10000,guard37:{def:200,base:0,limit:75,physical:0},moves:[i,-1,-1,-1],unlocked:[i],companions:[],rates42:{[i]:{hit:1.5,crit:0}}})
 const p={build};reset(p);Object.assign(p,{hp:7000,swings:3,time29:1000},over)
 const e={hp:100000,max:100000,cell:4,...pre}
 const z=act(p,[p,{...p,s73:{}}],[e],rng)
 assert.equal(z.id,i)
 return {p,e,z}
}
for(let i=308;i<=346;i++){
 const {p,e,z}=fire(i)
 const a=rules73[i]
 assert.equal(p.mp,10000-a.cost*2,i+' mana')
 assert.equal(z.hits.length,a.hits,i+' hits')
 if(a.blood){
  p.hp=100*a.blood;p.swings=3
  assert.equal(select(p).id,0)
  p.hp++;assert.equal(select(p).id,i)
 }
}
for(const [i,k,n] of [[309,'slow73',2],[311,'cold29',3],[312,'volt44',1],[317,'crack73',3],[318,'stun37',1],[321,'wound73',3],[322,'daze',2],[323,'venom73',3],[327,'cold29',3],[329,'crack73',3],[330,'stun37',1],[331,'volt44',3],[343,'element73',2],[345,'venom73',2]])assert.equal(fire(i).e[k],n,i+' '+k)
for(const [i,k,n] of [[313,'fire',2],[315,'bleed',3],[323,'poison',3],[340,'bleed',3],[345,'poison',5]])assert.equal(fire(i).e.dots[k].values.length,n,i+' '+k)
assert.equal(fire(320,{},{volt44:1,voltEnd44:9000}).z.hits.length,4)
assert.equal(fire(316).p.hp,7000+Math.round(fire(316).z.hits[0].damage*.15))
assert.equal(fire(346).p.hp,4800)
assert.equal(fire(319).p.shield,1000)
assert.equal(fire(337).p.shield,1500)
for(const [i,k,t] of [[319,'riposte',2],[325,'spear',2],[333,'guard',2],[334,'monk',3],[335,'mirror',1],[336,'tai',2],[337,'blast',1],[338,'blade',2]])assert.equal(fire(i).p.s73[k],t)
for(const [i,pre,change] of [[314,{hp:20000},{}],[325,{},{s73:{evaded:2}}],[339,{},{s73:{blocked:3}}],[341,{},{hp:4000}],[344,{},{hp:4000}]])assert(fire(i,change,pre).z.hits[0].damage>fire(i).z.hits[0].damage,String(i))
for(const [i,v] of [[324,200],[332,250],[333,500],[342,900]])assert.equal(damage73(i,100,{},10000,10000,200,100,100,2000,false),v)
assert.equal(pen73(326,{},'金'),20)
assert.equal(pen73(0,fire(323).e,'毒素'),10)
for(const id of [334,335,336,337,338]){
 const {p,e}=fire(id)
 const seen=[]
 if(id===334)p.ward=true
 if(id===336||id===338)p.evadeDiv44=true,p.build.kit31={stats:{閃避:60}}
 defend37(e,p,3000,()=>id===336||id===338?.001:.6,z=>seen.push(z))
 assert(seen.some(x=>x.name===rules73[id].name),id+' '+JSON.stringify(seen))
}
console.log('new effects checked')
vm.runInContext(`
for(const [old,title] of [['霜汐法杖','定海神針'],['萬木靈杖','通天神木棍'],['焚天炎杖','乾坤伏魔棍'],['玄冰杖','玄冰棍']]){
 const x={id:'stable',name:old,slot:0,weaponSchool:'杖法',native184:[2,14],mods:[['aim57',3]],v:174}
 data.items=[x];migrateTraining();migrateTraining()
 assert.equal(x.name,title);assert.equal(x.weaponSchool,'棍法');assert.equal(x.native184[1],35)
 assert.equal(x.id,'stable');assert.equal(x.v,174);assert.equal(x.mods[0][1],3)
}
assert.equal(gearBases.filter(x=>x.weaponSchool==='棍法').length,15)
assert.equal(innate184[2][2],'staffCounter73')
assert.equal(Object.keys(icons73).length,39);assert.equal(new Set(Object.values(icons73)).size,39)
for(const icon of Object.values(icons73))assert.equal(atob(icon).slice(8,12),'WEBP')
`,ctx)
function swing(bonus){
 const {p,e}=fire(308);p.ward=true;p.build.gear={school:'棍法',mods:{staffCounter73:bonus}}
 const out=[];defend37(e,p,500,()=>.6,z=>out.push(z))
 return out.find(x=>x.name==='格擋反擊').hits.at(-1).damage
}
assert.equal(swing(35),Math.round(swing(0)*1.35))
console.log('staff migration and counter passed')
vm.runInContext(`
const stableId=crypto.randomUUID()
const oldStaff={id:stableId,instanceId:stableId,name:'玄冰杖',baseId:'staff-1',weaponSchool:'杖法',slot:0,equipmentType:0,v:6,q:'普通',native184:[2,5],mods:[],implicitRolls:[3],roll184:[6,4,9]}
const holder={items:[oldStaff],stash:[{...oldStaff,id:crypto.randomUUID(),instanceId:crypto.randomUUID()}],worn:{0:stableId}}
migrateGear(holder);migrateGear(holder)
assert.equal(holder.worn[0],stableId)
assert(!oldStaff.repairPending)
assert.equal(holder.stash[0].weaponSchool,'棍法')
assert.equal(oldStaff.native184[1],15)
`,ctx)
const scene=vm.createContext({assert,console,Set,Math,Map,document:{createElement:()=>({style:{},animate:(f,o)=>({f,o})})},reduced:{matches:false},contact28:{skill:750},element41:()=>'',legacyFx72:()=>'',range226:()=>'',palette226:{},banner226(){},impact64(){},weapon226(){},point226:x=>x,schoolBase40:i=>rules73[i].school,school226:i=>rules73[i].school,moveElement:i=>rules73[i].el,sprite:i=>String(i),rules73,icons73:rules73})
const src=readFileSync(new URL('../index.html',import.meta.url),'utf8')
vm.runInContext(src.slice(src.indexOf('function cast226('),src.indexOf('function signal226('))+`
const movies=new Set()
for(let i=308;i<=346;i++){
 const f={},host={append(x){this.x=x},querySelectorAll(){return []}}
 cast226(i,[32,200],[[70,60]],rules73[i].name,0,host,'',f)
 assert.equal(host.x.src,String(i))
 const frames=JSON.stringify(f.animation.f)
 assert(!/NaN|undefined/.test(frames))
 movies.add(frames)
}
assert.equal(movies.size,39)
`,scene)
console.log('old inventory and 39 motion dispatches passed')
