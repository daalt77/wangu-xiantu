async ()=>{
 const ok=(v,msg)=>{if(!v)throw Error(msg)}
 ok(worn(0)?.name==='古琴'&&worn(3)?.name==='碧泉佩'&&worn(5)&&!worn(6),'migration')
 const backup=JSON.parse(localStorage[Object.keys(localStorage).find(k=>k.includes('.beforeGear.'))])
 ok(backup.items.length===3&&backup.items.every(a=>a.id==='same')&&backup.stash.length===1,'raw backup')
 const raw=JSON.stringify(data)
 migrateGear(data)
 ok(raw===JSON.stringify(data)&&worn(0).mods[0][1]===3,'idempotence')
 const bad={items:[...backup.items,{...backup.items[1]},{name:'?',v:3}],worn:backup.worn}
 migrateGear(bad)
 ok(!bad.worn[0]&&bad.items.length===5&&protectGear(bad.items[1])&&protectGear(bad.items[4]),'ambiguity')
 const swapped={items:[{id:'p',name:'碧泉佩',slot:0,v:2,q:'普通'}],worn:{0:'p'}}
 migrateGear(swapped)
 ok(!swapped.worn[0]&&gearFits(swapped.items[0],3)&&!gearFits(swapped.items[0],0),'misplaced pendant')
 const clone=clean242(public242())
 migrateGear(clone)
 ok(arm227(clone)===5&&clone.items[0]!==data.items[0],'mirror')
 ok(arm227()===5&&school226(219,5)==='拳法'&&school226(1,5)==='劍法'&&arm227({})===9,'school')
 gearSchools.forEach((s,k)=>ok(arm227({weaponSchool:s})===k&&resolveAttackSchool(data,{weaponSchool:s},false)===s&&combat98.timing(k).n>0,s))
 const high=rollGear77(false);high.gearTier77=rank()+1
 data.items.push(high)
 ok(!better63(high).length,'realm check')
 data.items.pop()
 const now=Date.now
 Date.now=()=>123456
 const items=Array.from({length:1000},()=>rollGear77(false))
 Date.now=now
 ok(new Set(items.map(x=>x.instanceId)).size===1000&&items.every(x=>gearUUID.test(x.id)&&!x.repairPending),'1000 ids')
 data.items=[];data.stash=[];data.worn={};data.sell=[]
 for(const x of items.slice(0,500))receive(x)
 receive(structuredCloneSafe(items[0]))
 ok(data.items.length===500&&!data.stash.length,'replay')
 const size=new TextEncoder().encode(JSON.stringify(data)).length
 console.log('bytes '+size)
 D.close()
 for(let n=0;n<(window.shortTest?1:100);n++){
  data.worn={}
  open63()
  const rows=plan63.slice()
  ok(rows.length===7,'plan '+n+' '+rows.length)
  ok(await apply63(),'apply '+n)
  ok(rows.every(row=>worn(row.i)?.id===row.id)&&new Set(Object.values(data.worn)).size===7,'slots')
 }
 const before=JSON.stringify(data.worn),store=save
 save=()=>false
 try{ok(!await commitWear([{i:0,id:null,oldId:worn(0).id}])&&JSON.stringify(data.worn)===before,'rollback')}finally{save=store;D.close()}
 ok(!await commitWear([{i:0,id:worn(3).id,oldId:worn(0).id}]),'invalid')
 data.worn={};data.windLearned=true;data.moves=[219,-1,-1,-1];data.slots=[-1,-1,-1];data.basicOnlyG=false
 end=false;h=hpMax();m=mpMax();charge84=0;pos84=0
 const attacks=[]
 const first=en[0]
 t=0;first.v=first.max=500000
 reset89()
 // Exercise hit and miss separately. Random 93% accuracy must not make the test flaky.
 const waitOld=wait,oldHit=hitRate188,oldGuard=enemyGuard
 hitRate188=()=>1;enemyGuard=()=>0
 wait=()=>Promise.resolve()
 try{
  await advanceTime89(actors89(true).u3+1,true)
  ok(first.v<500000&&charge84===1&&clock89.due.u3>clock89.ms,'attack damage and cooldown')
  const hp=first.v
  clock89.cast119={u3:{next:clock89.due.u3+2000}}
  data.basicOnlyG=true
  await advanceTime89(clock89.due.u3,true)
  ok(first.v<hp&&charge84===2,'interrupted chant')
  const after=first.v
  hitRate188=()=>0
  await advanceTime89(clock89.due.u3,true)
  ok(first.v===after&&charge84===3&&clock89.swingsG===3,'miss advances charge')
  data.basicOnlyG=false;hitRate188=()=>1
  await advanceTime89(clock89.due.u3,true)
  if(clock89.cast119?.u3)await advanceTime89(clock89.due.u3,true)
  ok(clock89.move===219&&charge84===0&&first.v<after,'fourth action casts')
 }finally{wait=waitOld;hitRate188=oldHit;enemyGuard=oldGuard;data.basicOnlyG=false;charge84=0}
 for(let j=0;j<4;j++){const i=choose();attacks.push(i);count84(i)}
 ok(attacks.join()==='0,0,0,219','sequence '+attacks)
 arena199()
 const box=$('arena199')
 box.querySelector('.auto').click();box.querySelector('.arm').value='5'
 box.querySelector('.hit').click();box.querySelector('.cast').click()
 return {size,attacks}
}
