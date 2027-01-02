import {book46,signature46} from './path44.mjs'
import {weaponEl44} from './path44.mjs'
import {kit31,cap31,book31} from './spirits31.mjs'
// Only called on a private service response. Never accept an HTTP body as a save.
import {arts,profile} from './hero.mjs'
const names='練皮 健體 鍛骨 練神 金丹 元嬰 大成 洞虛 合道 渡劫 至尊'.split(' ')
const gates=[0,18000,72000,198000,450000,900000,1710000,3060000,5220000,8676000,14400000]
const check=x=>{if(!x)throw Error('invalid character snapshot')}
function num(x,min=0,max=10000000){
 check(Number.isFinite(x)&&x>=min&&x<=max)
 return x
}
function integer(x,min,max){
 check(Number.isSafeInteger(x))
 return num(x,min,max)
}
function realm(a){
 const text=v=>names.indexOf(String(v).trim().replace(/境$/,''))
 const named=[a.realmName,a.realm].find(x=>text(x)>=0)
 const raw=(!a.realmSchema&&named)||(a.realmIndex??a.realmName??a.realm??a.floorRank??0)
 const n=text(raw)>=0?text(raw):Math.trunc(Number(raw)||0)
 const legacy=n===7&&text(raw)<0&&(a.realmSchema===8||!a.curve73&&!a.realmSchema)
 return Math.min(10,Math.max(legacy?10:n,gates.filter(v=>v<=a.xp).length-1))
}
import {contracts29 as studyBooks,level29} from './beast29.mjs'
export function suanniScale48(a){
 if(a.race!==8||!Array.isArray(a.passiveD))return 0
 const i=[...new Set(a.passiveD.filter(n=>Number.isInteger(n)&&n>=6&&n<=11))].slice(0,3).indexOf(7)
 const level=[[0,0,1,2,3,4,5,6,7,8,10],[0,0,0,0,0,1,2,3,5,7,10],[0,0,0,0,0,0,0,1,4,7,10]][i]?.[realm(a)]
 return level?1+.05*(level-1):0
}
export function character(uid,{owner,record,calculated:c}){
 check(owner===uid&&record?.schema===248&&record.revision===c?.revision)
 const revision=integer(record.revision,1,Number.MAX_SAFE_INTEGER)
 check(typeof record.state==='string'&&new TextEncoder().encode(record.state).length<900000)
 const a=JSON.parse(record.state)
 check(a?.created===true&&a.base248===revision&&a.room248===record.roomId&&!a.dirty248)
 check(record.roomId===''||typeof record.roomId==='string'&&/^\d{6}$/.test(record.roomId))
 check(typeof a.name==='string'&&/^[一-鿿A-Za-z0-9]{1,6}$/.test(a.name))
 integer(a.xp,0,Number.MAX_SAFE_INTEGER)
 check(Array.isArray(a.items)&&Array.isArray(a.knownBooks)&&Array.isArray(c.unlocked))
 const list=(v,limit)=>{check(Array.isArray(v)&&v.length<=limit);return v.map(x=>integer(x,-1,10000))}
 const moves=list(a.moves,4),slots=list(a.slots,3),sequence=list(a.sequence??[],7)
 check(moves.length===4)
 const unlocked=[...moves,...slots].filter(i=>arts.has(i)&&c.unlocked.includes(i))
 for(const x of a.items)if(x.slot===0&&x.weaponSchool==='杖法'){
  x.weaponSchool='棍法';x.name=({霜汐法杖:'定海神針',萬木靈杖:'通天神木棍',焚天炎杖:'乾坤伏魔棍'})[x.name]||x.name?.replaceAll('杖','棍')
 }
 const weapon=a.worn?.[0]==null?null:a.items.find(x=>x.id===a.worn[0])
 if(a.worn?.[0]!=null)check(weapon?.slot===0&&!weapon.repairPending&&(weapon.equipmentType??0)===0)
 const equippedSlots=Array.from({length:7},(_,i)=>a.items.find(x=>x.id&&x.id===a.worn?.[i]&&!x.repairPending&&x.q==='傳說'&&(x.slot===i||i>=5&&[5,6].includes(x.slot)&&(x.equipmentType??5)===5))).filter(Boolean)
 const first=equippedSlots.find(x=>x.id===a.worn?.[5])
 const equipped=equippedSlots.filter(x=>!first||x.id!==a.worn?.[6]||x.name!==first.name)
 const kit=kit31(equipped)
 const mods={}
 for(const [k,v] of Object.entries(c.mods??{}))if(/^[A-Za-z][A-Za-z0-9一-鿿]{0,35}$/.test(k)&&!Object.hasOwn(Object.prototype,k))mods[k]=num(v,0,100000)
 const other40={}
 for(const k of Object.keys(mods))other40[k]=Math.min(mods[k],num(c.other40?.[k]??mods[k],0,100000))
 const kitOther=kit31(equipped.filter(x=>x.slot!==0))
 const active=[a.master,...(a.support||[]).slice(0,2)].filter(i=>Number.isInteger(i)&&a.knownBooks.includes(i))
 const stage=i=>i==null?0:integer(c.stages?.[i]??0,0,7)
 const inherited=[...new Set(Array.isArray(a.inherit30)?a.inherit30:[])].filter(i=>Number.isInteger(i)&&a.knownBooks.includes(i)&&!active.includes(i)&&stage(i)>=6).slice(0,Math.min(6,realm(a)))
 const has=i=>(active.includes(i)||inherited.includes(i))&&stage(i)>0
 const awake=i=>book46(active,stage,j=>a.promoted2?.[j],j=>a.bookRanks?.[j],i)
 const tier=i=>has(i)?integer(a.promoted2?.[i]??0,0,3):-1
 const companions=[...new Set([a.pet,a.pet2])].filter(id=>Number.isInteger(id)&&id>=0&&id<26&&a.pets?.[id]&&(![9,10].includes(id)||active.includes(studyBooks[id])||inherited.includes(studyBooks[id])))
 const study=Object.fromEntries(companions.map(id=>[id,stage(studyBooks[id]??a.master)]))
 const books={},levels={}
 for(const i of unlocked){
   const {book,grade}=arts.get(i)
   if(book!=null&&a.knownBooks.includes(book))books[book]={level:1+integer(a.bookRanks?.[book]??0,0,9),
    grade:Math.max(grade,integer(a.promoted2?.[book]??0,0,3)),stage:stage(book)}
   const bone=i>=147&&i<219?i-139:i>=22&&i<30?i-22:-1
   const value=bone>=0?a.boneLevels?.[bone]:i>=14&&i<=21?c.bloodLevel:a.moveRanks?.[i]
   if(value!=null)levels[i]=Math.max(1,integer(value,0,10))
 }
 const stats={}
 for(const k of ['strength','magic','root','wisdom','mind','agility'])stats[k]=integer(c[k],-40,1000000)
 // Static totals follow the revision-checked character snapshot. Never persist temporary buffs.
 const g=c.guard37
 if(g?.magical!=null)num(g.magical,0,45)
 const guard37=g?{
  disabled:[5,6,7].includes(a.form49),limit:num(g.limit,75,90),base:num(g.base,-100,1000000),spell:num(g.spell,0,100000),
  physical:g.unified47?num(g.physical,-100,1000000):Math.min(45,num(g.physical,0,a.form49===4?55:45)),dodge:num(g.dodge,-1,1000),
  hp:num(g.hp,0,10000000),mp:num(g.mp,0,5),
  def:integer(g.def??Math.round((102+stats.root)*(1+(kit.stats?.物防||0)/100)),0,10000000),strong:has(115),boost:has(102)
 }:null
 const rates42={},signatures46={}
 for(const i of [0,...unlocked]){
  const art=arts.get(i)
  if(![3,4,9,10].includes(i)&&art&&art.book!=null&&art.grade<2&&has(art.book))signatures46[i]=signature46(art.book,art.grade)
  const v=c.rates42?.[i]
  if(v)rates42[i]={rune44:num(v.rune44??1,1,50),finishRune44:num(v.finishRune44??0,0,1000),...(v.training44==null?{}:{training44:num(v.training44,1,50)}),...(v.attack44==null?{}:{attack44:integer(v.attack44,0,10000000)}),dart:num(v.dart??0),cutDot:num(v.cutDot??0),expose:num(v.expose??0),linked9:i===9&&v.linked9===true,hit:num(v.hit,0,1),reserve44:num(v.reserve44??0,0,.08),cut:num(v.cut,0,80),bypass:v.bypass===true,crit:num(v.crit,0,80),mult:num(v.mult,1,1000),status:num(v.status,0,10)}
 }
 const status43={}
 for(const key of ['venom45','fireRune','dazeRune','poisonGift','fireGift'])status43[key]=num(c.status43?.[key]??0,0,200)
 return profile({...stats,...status43,...(weapon?.q==='傳說'&&typeof weapon.name==='string'?{legend66:weapon.name.slice(0,24)}:{}),awake89:awake(120),toxin46:awake(39),spring46:awake(24),chess46:awake(60),signatures46,
    regen46:[.01,.015,.02,.03][tier(24)]||0,control46:([.04,.06,.08,.1][tier(60)]||0),venomChance46:(tier(39)<0?0:.25+.05*tier(39))+.30*[40,41,42].filter(has).length,gu45:has(82),fan45:has(141),flame45:has(140),river45:has(145),extraBook44:has(100),physBase47:num(c.physBase47??c.attack??0,0,10000000),toxinRes47:Math.min(75,mods.toxinRes47||0),ele47:mods.ele47||0,leech47:mods.leech47||0,blood47:num(c.blood47??0,0,2),res47:Object.fromEntries(["空間","風","雷","金","木","水","火","土"].map(el=>[el,num(c.res47?.[el]??g?.magical??0,0,75)])),all47:num(c.all47??0,0,1000000),groveFire47:num(c.groveFire47??mods.e79火??0,0,100000),wood44:num(c.wood44??mods.e79木??0,0,100000),ignite43:has(112),sword43:has(96),long43:has(116),music43:has(117),age43:has(118),rates42,bleedStyle:integer(c.bleedStyle??0,0,9),dao42:[0,112,113,114,115,116,117,118,119,128,129,137,141,145,149,153,157,160].filter(i=>active.includes(i)&&stage(i)>0),...(weapon?{other40,kitOther,capOther40:{fire:cap31(kitOther,"fire")+ +has(83)+2*has(112),poison:cap31(kitOther,"poison")+5*has(82)+2*has(105),bleed:cap31(kitOther,"bleed")+ +has(84)+2*has(106)}}:{}),...(g?{guard37}:{}),...(Object.keys(kit.levels).length?{kit31:kit,ids31:equipped.filter(x=>book31.has(x.name)&&/^[a-z0-9-]{1,80}$/i.test(x.id)).map(x=>x.id)}:{}),revision,identity:{name:a.name,race:integer(a.race,0,15),gender:a.gender188==='女'?'女':'男'},
   suanni48:suanniScale48(a),rank:realm(a),physique:integer(a.form49??-1,-1,48),moves,slots,sequence,unlocked,levels,books,companions,study,evo29:Object.fromEntries(companions.map(i=>[i,level29(a,i)])),
   basicOnlyG:a.basicOnlyG===true,maxHP:integer(c.maxHP,1,100000000),maxMP:integer(c.maxMP,1,10000000),
   attack:integer(c.attack,0,10000000),gear:{element:weaponEl44(weapon),attack:Math.round(Math.round(num(weapon?.v??0)*(1000+18*integer(a.slotForge30?.[0]??0,0,50))*({普通:.55,精良:.7,稀有:.85,史詩:1,傳說:1.1}[weapon?.q]??1)*([1,1.25,1.6,2.05,2.6,3.3,4.15,5.2,6.5,8.1,10][weapon?.gearTier77??0]??1))/1000),school:weapon?.weaponSchool,mods},
   bow184:mods.bow184,thrift79:(mods.thrift79||0)+(kit.stats.節靈||0),haste79:mods.haste79,
   fist37:has(98),finger37:has(99),hidden37:has(109),skill37:has(114),daze37:has(80),reflect37:has(130),
   single30:has(64),blood:has(106),petBoost:has(119),petPower:has(108),strongDot:has(105),focus:has(45),
   extraCap:{fire:cap31(kit,"fire")+ +has(83)+2*has(112),poison:cap31(kit,"poison")+5*awake(39)+5*has(82)+2*has(105),bleed:cap31(kit,"bleed")+ +has(84)+2*has(106)}})
}
