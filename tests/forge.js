async ()=>{
 const ok=(v,msg)=>{if(!v)throw Error(msg)}
 const json=JSON.stringify
 ok(gearBases.length===210&&new Set(gearBases.map(b=>b.baseName)).size===210&&baseIndex.size===210,'unique catalog')
 ok(gearBases.filter(b=>!b.equipmentType).length===135,'weapon count')
 const fresh=(b,tier=0)=>{
  const x=bindBase(tagGear({slot:b.equipmentType,q:'普通',name:b.baseName,v:0,weaponSchool:b.weaponSchool,mods:[]}),b)
  assignTier77(x,tier);inscribe(x)
  return x
 }
 const oldItems=data.items
 data.items=[];data.worn={}
 for(const b of gearBases){
  const a=fresh(b)
  ok(b.allowedSlots.every(i=>gearFits(a,i))&&a.baseRoll>=b.baseStatMin&&a.baseRoll<=b.baseStatMax,b.baseName)
  data.items=[a];data.worn={[a.slot]:a.id}
  const key=b.implicitAffixes[0].key
  ok(mod(key)===a.implicitRolls[0],'implicit '+key)
  a.displayName='靈琴'
  if(a.slot===0)ok(resolveAttackSchool(data,0,true)===b.weaponSchool,'rename')
 }
 data.worn={}
 ok(legendBases.length===79,'legend count')
 for(const l of legendBases){
  const b=baseIndex.get(l.requiredBaseId)
  ok(b&&l.uniqueEffect&&l.weaponSchool===b.weaponSchool,'mapping')
  if(l.legendaryId.startsWith('vault-'))continue
  const [,g,n]=l.legendaryId.split('-'),src=legendSpec(+g,+n)
  ok(l.name===src.name&&l.boundSkill===src.skill&&l.proc==src.proc&&b.equipmentType===+g,'legend source '+l.name)
  const x=fresh(b),id=x.id
  ok(craftBatch(x,[99,99],0,100,()=>.9999)===1&&x.q==='傳說'&&x.legendaryId===l.legendaryId,'batch legend')
  x.displayName='化名'
  forgeOne(x,2);forgeOne(x,3);forgeOne(x,5)
  ok(!allowsCraft(x,1)&&x.instanceId===id&&x.uniqueEffect===l.uniqueEffect&&x.skill===l.boundSkill&&x.explicitAffixes.length===3,'legend affixes')
 }
 const draws=[0,0,0,0,0]
 let seed=10346
 for(let n=0;n<1000000;n++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  draws[forgeQuality(seed/4294967296,true)]++
 }
 ok(draws.every((v,i)=>Math.abs(v-[0,749000,200000,50000,1000][i])<(i===4?130:1800)),'probabilities '+draws)
 ok(forgeQuality(.749,true)===2&&forgeQuality(.949,true)===3&&forgeQuality(.999,false)===3,'boundaries')
 for(let tier=0;tier<11;tier++){
  const a=fresh(gearBases[tier],tier)
  a.feed77=48
  const stable=()=>json([a.id,a.baseId,a.gearRealm,a.gearExp,a.baseRoll,a.implicitRolls,a.realmAffixes])
  const before=stable()
  forgeOne(a,0,()=>.8)
  const pair=json(a.explicitAffixes)
  forgeOne(a,4)
  ok(a.q==='史詩'&&json(a.explicitAffixes.slice(0,2))===pair,'ascend')
  for(let i=0;i<15;i++){
   forgeOne(a,2)
   const kinds=json(a.explicitAffixes.map(x=>x[0]))
   forgeOne(a,3)
   ok(kinds===json(a.explicitAffixes.map(x=>x[0]))&&a.explicitAffixes.length===3,'wash')
   for(const x of a.explicitAffixes){const [l,h]=affixRange(x);ok(x[1]>=l&&x[1]<=h,'range')}
  }
  forgeOne(a,1)
  ok(before===stable()&&a.quality==='普通'&&!a.explicitAffixes.length,'reset')
  const {min,max}=a.implicitAffixes[0]
  forgeOne(a,5);ok(a.implicitRolls[0]>=min&&a.implicitRolls[0]<=max,'innate')
 }
 const x=fresh(gearBases[0])
 ok(craftBatch(x,[1,0],0,100,()=>0)===1,'short supply')
 ok(craftBatch(x,[100,100],1,100,()=>0)===100,'batch cap')
 ok(craftBatch(x,[3,3],1,4,()=>.99)===2&&x.q==='史詩','stop epic')
 data.keepForge={bases:[x.baseId]}
 data.sell=qualities.slice()
 ok(!canSell(x)&&!tradeable223(x)&&!edible77(oldItems[0],x),'base protection')
 data.keepForge={keys:[x.mods[0][0]]}
 ok(protectGear(x),'affix protection')
 data.keepForge={legends:true}
 ok(protectGear(x),'legend protection')
 data.keepForge={high:90};x.roll184[0]=x.roll184[2]
 ok(protectGear(x),'high roll protection')
 data.keepForge={};data.sell=[]
 const sizes=()=>new TextEncoder().encode(json(data)).length
 data.items=Array.from({length:500},()=>{const a=weapon(false,data.zone,1);a.gearTier77=10;inscribe(a);return a})
 const maxSample=sizes()
 ok(maxSample<900000,'cloud size')
 data.items=oldItems
 const removed=fresh(gearBases[1]),food=fresh(gearBases[2]),target=fresh(gearBases[3])
 D.close();panel(3)
 data.items.splice(0,3,removed,food,target)
 sel=removed.id;saleBatch=[removed]
 const replay=structuredCloneSafe(removed)
 ok(await finishSale(2),'sell')
 receive(replay)
 ok(!data.items.some(x=>x.id===removed.id),'sale replay')
 sel=target.id
 ok(await feedCommit(target,[food],10),'feed')
 receive(structuredCloneSafe(food))
 ok(!data.items.some(x=>x.id===food.id),'feed replay')
 data.items.push(fresh(gearBases[10]),fresh(gearBases[11]))
 const a=fresh(gearBases[0])
 data.items[0]=a;data.forgeMaterials=[6,7,8,9,10,11]
 D.close();panel(3);bagFilter223(2,-1)
 const fits=el=>el&&el.scrollWidth<=el.clientWidth+2&&el.getBoundingClientRect().right<=innerWidth+1
 ok([...document.querySelectorAll('.forgeGrid button')].every(x=>x.offsetHeight>=80&&x.scrollHeight<=x.clientHeight+1),'material dimensions')
 ok(fits($('bag223'))&&document.querySelectorAll('.forgeGrid svg').length===6,'materials layout')
 bagFilter223(0,-1);sel=a.id;inspectGear()
 ok(fits(D)&&D.querySelector('#detail223')&&getComputedStyle(D.querySelector('.forgePanel')).display==='block','detail')
 forgeMenu()
 ok(fits(D)&&!!$('craftSteps'),'craft layout')
 const orig=save,old=json([a,data.forgeMaterials])
 save=()=>false
 try{ok(!await applyCraft(0,craftSerial)&&json([selected(),data.forgeMaterials])===old,'atomic rollback')}finally{save=orig}
 forgeMenu()
 const serial=craftSerial,first=applyCraft(0,serial),second=applyCraft(0,serial)
 ok(await first&&!await second&&data.forgeMaterials[0]===5&&selected().q!=='普通'&&selected().craftProtected&&selected().instanceId===a.id,'double tap')
 ok(rollMaterials(5,()=>0).every(v=>v===5)&&rollMaterials(5,()=>1).every(v=>!v),'independent drops')
 return {draws,maxSample,width:innerWidth}
}
