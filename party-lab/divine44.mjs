import {confuseTaiji44,divineScale44,path44,pathFactor44,pathBonus44,gust44,thunderWard44,frostHit44} from './path44.mjs'
import {aim44,daze44,addVolt44,discharge44,voidDamage44} from './control44.mjs'
// Form IDs are authoritative. Never persist or accept a selected power.
export const divine44={}
for(const [first,names,element,scope,power,counts,details] of [
 [2,'鎮山印 金剛伏魔印 不滅金身','土','全體',[160,220,300],null,['防禦80%附傷、護盾10%、格擋+10% 6秒','防禦150%附傷、護盾15%、格擋+15%與反擊80%防禦 6秒','防禦250%附傷、護盾25%、格擋+20%與反擊150%防禦 8秒、下次必格擋']],
 [5,'霸泉崩 怒海霸拳 混元開天拳','','單體',[320,450,600],null,['靈力上限20%附傷、易傷10% 6秒','靈力上限35%附傷、易傷15% 6秒、回靈10%','靈力上限50%附傷、易傷20% 6秒、回靈15%、燃燒中毒流血各2層']],
 [10,'生命之泉 生命之河 生命長河','木','全體',[100,150,320],null,[...Array(2).fill('消耗最大氣血20%，以消耗量計傷，氣血不足保留蓄力'),'消耗最大氣血40%，以消耗量計傷']],
 [15,'烈日焚空 大日金烏 焚天滅世','火','全體',[200,280,360],null,['燃燒2層、火傷+15% 6秒','燃燒3層、立即結算1次、火傷+25% 6秒','燃燒4層、立即結算2次、火傷+30% 8秒']],
 [18,'冰火雙生 兩儀輪轉 陰陽逆轉','火','全體',[100,140,180],[2,2,2],['燃燒寒氣各1、爆裂80%','燃燒寒氣各2、爆裂150%、降攻15% 6秒','燃燒寒氣各3、爆裂250%不耗層、降攻20% 6秒、回血10%']],
 [23,'靈泉洗髓 月華聖泉 天降甘霖','水','全體',[120,170,220],null,['全隊治療150%、淨化1、自回靈5%','全隊治療220%、淨化2、自回靈10%、中毒2層','全隊治療300%、淨化、回靈10%、護盾10%、中毒8層']],
 [28,'風刃連斬 神行無影 神行百變','風','隨機',[90,90,90],[4,6,8],['身法+15%、攻速+10% 6秒','身法+20%、攻速+15% 6秒、疾風+2','身法+25%、攻速+10%、迴避+10百分點（可達70%）8秒、疾風滿層、下次一般攻擊招式追加50%']],
 [31,'破空雷刃 墮天雷獄 太初寂滅','雷','全體',[190,260,340],null,['流血2、感電1、破甲40% 6秒','流血3、感電2、破甲40% 8秒、紫金渾雷120%','流血4、感電3、破甲70% 6秒、結算流血、紫金渾雷170%']],
 [36,'萬鈞落雷 天雷鎮魔 九天鎮魔雷','雷','全體',[220,300,400],null,['感電2、雷傷+15% 6秒','感電3、滿層引爆、主目標落雷80%×2','感電5、引爆後留2層、主目標落雷100%×3']],
 [41,'劍氣化形 一劍化千 劍一','金','單體',[130,120,800],[3,5,1],['暴擊率+10%','暴擊率+15%、末擊必暴','一擊必定暴擊']],
 [46,'虛空裂隙 虛空放逐 萬界歸墟','空間','全體',[180,250,330],null,['流血2層、失神2回合','失神4回合、已失神追加150%、迴避+15% 6秒','失神4回合、已失神追加250%、迴避+20% 8秒、下次閃避反擊200%、回血8%']]
])names.split(' ').forEach((name,j)=>{
 const times=counts?.[j]||1
 divine44[first+j]={first,j,name,element,scope,power:power[j],times,text:name+'・'+(first===10&&j===2?'先回復最大氣血50%・':'')+scope+' '+power[j]+'%'+(times>1?' × '+times:'')+ '｜'+details[j]+(divineScale44(first+j,8)>1?'・隨境界主傷最高×'+divineScale44(first+j,8):'')}
})
export function giftBuff44(x,key,now){return x?.gifts44?.[key]?.end>now?x.gifts44[key].v:0}
export function giftSpeed44(x,agi,now){
 const a=1+Math.min(.85,Math.max(0,agi)/450)
 return (1+giftBuff44(x,'speed',now))*(1+Math.min(.85,Math.max(0,agi)*(1+giftBuff44(x,'agi',now))/450))/a
}
export function divineTurn44(x,basic,io){
 const {id,now,foes,rng,hp,max,mp,atk,magic,def,hit,crit,mult}=io,d=divine44[id]
 if(!d||!hp)return
 if(basic)x.chargeDiv44=Math.min(4,(x.chargeDiv44||0)+1)
 if(x.chargeDiv44!==4||!foes.some(io.alive))return
 const {first:f,j,name,element,scope,power,times}=d,cost=id===12?Math.ceil(max*.4):f===10?Math.ceil(max/5):0
 if(id===38)thunderWard44(x,max,now)
 if(id===12)io.heal(.5)
 else if(hp<=cost)return
 x.chargeDiv44=0
 if(cost)io.pay(cost)
 const buff=(k,v,s=6)=>{(x.gifts44??={})[k]={v,end:now+s*1000}}
 const phys=[2,5,28,31,41].includes(f)
 const base=cost||(id===38||f===5?Math.max(atk,magic):phys?atk:magic)
 const primary=foes.find(io.alive),struck=new Set(),cold=new Set(),fire=new Set()
 const extra=(e,n,el=element)=>{if(io.alive(e))io.damage(e,Math.round(n),false,false,el)}
 const bonus=f===2?def*[.8,1.5,2.5][j]:f===5?mp*[.02,.035,.05][j]:0
 for(let n=0;n<times;n++){
  const live=foes.filter(io.alive)
  if(!live.length)break
  const list=scope==='全體'?live:[scope==='隨機'?live[Math.floor(rng()*live.length)]:primary]
  for(const e of list){
   if(!io.alive(e))continue
   const {dodge,guard}=io.defense(e)
   if(rng()>=aim44(hit,e,dodge)){io.miss(e,false);continue}
   if(guard&&rng()*100<guard){io.miss(e,true);continue}
   const el=f===18&&n?'水':element
   const critical=id===43||id===42&&n===4||rng()*100<Math.min(80,crit+(path44(id).crit||0)+(id===41?10:id===42?15:0))
   const scale=frostHit44(id,e,now)*pathFactor44(id,1,el,f===41)*voidDamage44(id,e.daze)*(1+giftBuff44(x,el,now)+io.element(el)+(id===20&&(el==='火'||el==='水')?io.element(el==='火'?'水':'火'):0))
   const damage=Math.round(divineScale44(id,io.rank)*(base*power/100+bonus)*scale*(critical?mult:1))
   io.damage(e,damage,critical,phys,el)
   if(f===18)(n?cold:fire).add(e)
   struck.add(e)
  }
 }
 for(const e of struck){
  if(!io.alive(e))continue
  const add=f===10?0:pathBonus44(id,max,id===7?io.currentMP??mp:mp,io.rank,io.all47)
  if(add)io.damage(e,add,false,true,'')
  if(!io.alive(e))continue
  if(f===5){
   e.vulnDiv44=now+6000;e.vulnPct44=[.1,.15,.2][j]
   if(j===2)for(const k of ['fire','poison','bleed'])io.dot(e,k,2)
  }
  if(f===15){io.dot(e,'fire',2+j);for(let k=0;k<j&&io.alive(e);k++)io.tick(e,'fire')}
  if(f===18){
   if(fire.has(e))io.dot(e,'fire',1+j)
   if(cold.has(e)){e.cold29=Math.min(5,(e.coldEnd29>now?e.cold29:0)+1+j);e.coldEnd29=now+8000}
   if(e.coldEnd29>now&&e.cold29&&io.burning(e)){
    confuseTaiji44(id,e,now,io.boss?.(e)??e.chief)
    extra(e,base*[.8,1.5,2.5][j])
    if(j!==2){e.cold29--;io.consume(e)}
    if(j){e.weakenDiv44=now+6000;e.weakenPct44=j===1?.15:.2}
   }
  }
  if(f===23&&j)io.dot(e,'poison',j===2?8:j+1)
  if(f===31){
   io.dot(e,'bleed',j+2);addVolt44(e,now,j+1)
   const key=j===2?'strongDiv44':'break29'
   e[key]=Math.max(e[key]||0,now+(j===1?8000:6000))
   if(j===2)io.tick(e,'bleed')
   if(j)extra(e,base*(j===1?1.2:1.7))
  }
  if(f===36){
   addVolt44(e,now,[2,3,5][j])
   if(j&&e.volt44===5){extra(e,discharge44(e,now,base));if(j===2)addVolt44(e,now,2)}
   if(e===primary&&j)for(let k=0;k<=j;k++)extra(e,base*(j===1?.8:1))
  }
  if(f===46){
   if(j&&e.daze)extra(e,base*(j===1?1.5:2.5))
   if(!j)io.dot(e,'bleed',2)
   daze44(e,j?4:2)
  }
 }
 if(f===2){
  io.shield([.1,.15,.25][j]);buff('guard',10+5*j,j===2?8:6)
  if(j)buff('counter',Math.round(def*(j===1?.8:1.5)),j===2?8:6)
  if(j===2)x.forceDiv44=true
 }
 if(f===5&&j)io.mana(j===1?.1:.15)
 if(f===15)buff('火',[.15,.25,.30][j],j===2?8:6)
 if(id===20)io.heal(.1)
 if(f===23&&io.team){const over=io.team(j,Math.round(magic*[1.5,2.2,3][j]*(1+path44(id).heal/100)));const target=foes.find(io.alive);if(over&&target)io.damage(target,Math.round(over*path44(id).over/100),false,true,'',true)}
 if(f===28){
  buff('agi',.15+.05*j,j===2?8:6);buff('speed',j===2?.1:.1+.05*j,j===2?8:6)
  if(j===2)buff('windDodge',.1,8)
  for(let k=0;k<[0,2,5][j];k++)gust44(x,now,true)
  if(j===2)x.repeatDiv44=true
 }
 if(id===36)buff('雷',.15)
 if(f===46&&j){buff('avoid',j===1?.15:.2,j===1?6:8);if(j===2){x.evadeDiv44=true;io.heal(.08)}}
 return name
}
