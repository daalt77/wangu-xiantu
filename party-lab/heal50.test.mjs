import {act,sample,reset,profile} from './hero.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
for(const missing of [0,30,500])test('春雷生息 '+missing,()=>{
 const build=profile({...sample(0),moves:[12],unlocked:[12]})
 const a={build},b={build};reset(a);reset(b);b.swings=3;b.hp-=missing;a.hp-=120
 const old=a.hp,start=b.hp
 const e=act(b,[a,b],[{cell:4,hp:100000}],()=>.3)
 assert.equal(e.id,12);const extra=Math.round(build.maxHP*.08);assert.equal(a.hp,old+extra)
 assert.deepEqual(e.heals50,[{i:1,amount:Math.min(missing,Math.round(build.maxHP*.05))}])
 assert.equal(b.hp-start,Math.min(missing,Math.round(build.maxHP*.05)+extra))
})
import fs from 'node:fs'
import vm from 'node:vm'
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8')
const lines=html.split('\n')
for(const d of [0,30,500])test('單人治療浮字 '+d,()=>{
 let label
 const c={pass:0,self58:(i,max)=>max*.05,points10:eval('('+lines.find(x=>x.startsWith('function points10('))+')'),h:13160-d,i:12,clock89:{over49:0},offline45:false,hpMax:()=>13160,awake46:()=>false,boost31:()=>0,mod:()=>0,hasP:()=>false,path44:()=>({}),id49:()=>0,$:()=>({offsetWidth:100,getBoundingClientRect:()=>({top:10,left:0,width:100,height:180})}),document:{createElement:()=>({style:{}}),body:{append:e=>label=e.textContent}},setTimeout:()=>{}}
 vm.runInNewContext([html.slice(html.indexOf('function healPop50('),html.indexOf('function heal46(')),lines.find(x=>x.startsWith('const heal56=(n,self')),lines.find(x=>x.startsWith('if(i===12)h=Math.min'))].join('\n'),c)
 assert.equal(c.h,13160-d+Math.min(d,658))
 assert.equal(label,d?'✚ +'+(10*Math.min(d,658)):'✚ 已滿血')
})
import {step,view} from './room.mjs'
import {startPets} from './battle-effects.mjs'
for(const side of [0,1])test('靈泉甘霖 雙人 '+side,()=>{
 let r=null
 const send=(uid,action,now=0)=>r=step(r,uid,{action,seq:(r?.players.find(p=>p.uid===uid)?.lastSeq||0)+1,zone:r?.zone,wave:r?.wave},now)
 send('a','create');send('b','join');send('a','push')
 r.players.forEach((p,i)=>{
  p.build={...p.build,maxHP:i?1316:1858,maxMP:248,companions:i===side?[23,2]:[],evo29:{2:1}}
  p.hp=i?1316:1846;startPets(p);p.wait=1500
 })
 const u=r.players[side].pets[1];u.wait=1;u.charge=3
 send('a','sync',100)
 for(const uid of ['a','b']){
  const v=view(r,uid),e=v.events.find(x=>x.name==='靈泉甘霖')
  assert.deepEqual(v.party.map(x=>x.hp),[1858,1316])
  assert.deepEqual(e.heals50,[{i:0,amount:12},{i:1,amount:0}])
 }
})
for(const stage of [0,1,2])test('雙人靈獸 '+stage,()=>{
 let r=null
 const send=(uid,action,now=0)=>r=step(r,uid,{action,seq:(r?.players.find(p=>p.uid===uid)?.lastSeq||0)+1,zone:r?.zone,wave:r?.wave},now)
 send('a','create');send('b','join');send('a','push')
 r.players.forEach((p,i)=>{
  p.build={...p.build,maxHP:1858,maxMP:248,companions:i?[23,2]:[1,5],evo29:{2:stage}}
  p.hp=1800;startPets(p);p.wait=1500
  p.pets.forEach(u=>{u.max=1000;u.hp=100})
 })
 const [a,b]=r.players;a.pets[0].hp=0;b.pets[0].hp=999
 const u=b.pets[1];u.wait=1;u.charge=3
 send('a','sync',100)
 const gain=stage?Math.round((stage===2?30:120)+u.heal*u.scale):0
 for(const uid of ['a','b']){
  const v=view(r,uid),e=v.events.find(x=>x.pet===2)
  assert.deepEqual(v.party.flatMap(p=>p.pets.map(u=>u.hp)),[0,100+gain,stage?1000:999,100+gain])
  assert.deepEqual(e.heals50.filter(x=>x.slot!=null),stage?[{i:0,slot:1,amount:gain},{i:1,slot:0,amount:1},{i:1,slot:1,amount:gain}]:[])
 }
 if(stage===2){
  r.players.forEach(p=>p.wait=1)
  send('a','sync',200)
  assert.equal(r.players[0].pets[1].hp,125+gain)
 }
})
for(const stage of [0,1,2])test('單人靈獸 '+stage,()=>{
 const team=[{hp:0},{hp:100,max:1000,pet:2,stage29:stage},{hp:990,max:1000,pet:23}]
 const c={team,en:[{v:100}],clock89:{ms:100},h:100,hpMax:()=>1000,heal46:()=>{},petHeal57:n=>n,offline45:true,echo86:false,healPop50:()=>{},$:()=>{},titles29:{2:['春泉','靈泉甘霖','長生雨露']},report:[],combat31:()=>{},R:Math.random}
 vm.runInNewContext(html.slice(html.indexOf('function cast29(c){'),html.indexOf('function cast29(c){')+html.split('function cast29(c){')[1].indexOf('\n}')+21)+'\n'+html.slice(html.indexOf('function healDeer50('),html.indexOf('function petSlots('))+'\ncastLocal29(team[1],[0]);tickDeer50()',c)
 assert.equal(team[1].hp,[100,220,155][stage]);assert.equal(team[2].hp,stage?1000:990)
})
import {petAct} from './battle-effects.mjs'
import {petBonus50,petAbsorb50} from './beast29.mjs'
for(const [id,stage,key] of [[1,2,'wind'],[1,2,'dodge'],[6,2,'immune'],[9,2,'shield'],[9,2,'reflect'],[10,1,'heal'],[19,2,'heal'],[13,2,'crit'],[13,1,'aim'],[14,2,'dodge'],[23,2,'block'],[23,1,'armor'],[0,2,'fast'],[9,0,'self'],[10,0,'self'],[23,0,'self']] )test('隊伍 '+id+' '+key,()=>{
 const party=[0,1].map(i=>{
 const p={build:{...profile(sample(0)),companions:i?[id,5]:[2,5],evo29:{[id]:stage}}}
 reset(p);startPets(p);for(const pet of p.pets){pet.max=1000;pet.hp=250}
 return p})
 party[0].pets[0].hp=0
 const p=party[1],u=p.pets[0];u.charge=3
 const event=petAct(p,u,[{cell:0,hp:50000,max:50000}],()=>.2,null,party,100)
 for(const pet of party.flatMap(x=>x.pets)){
  if(!pet.hp||key==='self'){assert.ok(!pet.shield31&&!pet.buff29&&pet.hp<=250);continue}
  if(key==='shield'){assert.equal(petAbsorb50(pet,300),50);assert.equal(pet.shield31,0)}
  else if(key==='fast')assert.ok(pet.fast50)
  else if(key==='heal'){assert.ok(pet.hp>250);assert.equal(event.heals50.filter(x=>x.slot!=null).length,3)}
  else {assert.ok(petBonus50(pet,key,101)>0);assert.equal(petBonus50(pet,key,11000),0)}
 }
})
for(const id of [12,18,26])test('招式群療 '+id,()=>{
 const party=[0,1].map(()=>{const p={build:profile({...sample(0),moves:[id],unlocked:[id]})};reset(p);p.swings=3;p.pets=[{hp:10,max:500,slot:0,id:1},{hp:0,max:500,slot:1,id:2}];return p})
 const event=act(party[0],party,[{cell:4,hp:100000}],()=>.3)
 assert.equal(event.id,id)
 for(const p of party)assert.deepEqual(p.pets.map(x=>x.hp),[id===12?50:25,0])
})
