import {bossWeapon51} from './rules37.mjs'
import {addVolt44,charged44} from './control44.mjs'
import {cap44,value44,add44,tick44,schedulePoison47,pulsePoison47} from './dot44.mjs'
export {foeKind74,foeApply74,foeDue74,foeTick74,foeList74}
function foeKind74(title='',name=''){
 // Weapon users retain the actual move's effect, including neutral moves.
 if(name==='燎原血契')return 'bleed'
 if(name==='十里紅霧'||name==='赤狐燃尾'||name==='狐火燎原')return 'fire'
 if(name==='紫霄雷落'||name==='天鼓震魂')return 'volt'
 if(bossWeapon51(title)||/術士|祭司|都尉|神將|侍女|長老|守門人|道人|戰士|狼騎|凰衛/.test(title))return ''
 if(/蛛|蛇|虺|蜈|蠍|蟒|毒龍|毒蟲/.test(title))return 'poison'
 if(/雷|電|霆/.test(title))return 'volt'
 if(/火|焰|炎|燼|熔岩/.test(title))return 'fire'
 if(/震波|衝擊波|萬岳崩/.test(name)||/龜|夔牛|犀|鯨|山豬|魔猿|巨猿|岩獸|石獸|傀儡|巨人|巨牛|巨象|石人|神像|石俑|甲獸|骨獸|野牛|山牛|巨獸/.test(title))return 'daze'
 if(/狼|虎|豹|獅|凰|鳳|鵬|鷹|隼|雀|鶴|雁$|鴞|鴉|雕|鷲|鳥|鷺|鴛|鷗|燕$/.test(title)||/羽襲|飛翎|裂喉/.test(name))return 'bleed'
 return ''
}
function foeApply74(unit,title,name,base,now,rng,resist,immune,stats,drain){
 const key=foeKind74(title,name)
 if(!key||immune)return
 const mind=stats?.mind||0
 const rate=Math.min(.95,stats?.status42??(.45+(stats?.kit31?.stats?.異常命中||0)/100+.1*Number(!!stats?.focus)+mind/(300+mind)*.35))
 if(key==='daze'&&rng()>=rate*(1-Math.max(0,resist||0)/100))return
 const s=unit.foe74??={}
 if(key==='volt'){addVolt44(s,now,/紫霄雷落|天鼓震魂/.test(name)?2:1);return}
 if(key==='daze'){if(!s.daze)drain?.();s.daze=3;return}
 const d=s[key]??={values:[],next:now+1000}
 add44(d,key,cap44(key,key==='poison'&&stats?.active77==='毒'?1:0,-1),1,value44(key,base,0,false,0,0),-1)
 if(key==='poison')schedulePoison47(d,now,0)
}
function foeDue74(s){
 return Math.min(s?.fire?.next??Infinity,s?.bleed?.next??Infinity,...(s?.poison?.next47||[]))
}
function foeTick74(s,now,x,send){
 if(!s)return
 x.shred=0;x.now=now;x.volt=charged44(s,now)
 for(const key of ['poison','fire','bleed']){
  const d=s[key]
  if(!x.hp||!d)continue
  const shield=x.shield
  let loss
  if(key==='poison')loss=pulsePoison47(d,now,x)
  else{
   if(d.next>now)continue
   const hit=tick44(key,d,x)
   loss=hit.damage;x.shield=hit.shield
   d.next+=1000;d.left--
  }
  if(!d.left)delete s[key]
  x.hp-=loss
  if(loss||shield>x.shield)send(key,loss,shield-x.shield)
 }
}
function foeList74(s,now){
 const list=[]
 if(!s)return list
 for(const [k,label] of [['poison','中毒'],['fire','燃燒'],['bleed','流血']]){
  const d=s[k]
  if(!d)continue
  const until=k==='poison'?Math.max(...d.next47.map((t,i)=>t+1000*(d.ttl47[i]-1))):d.next+1000*(d.left-1)
  list.push([label,d.values.length,Math.ceil((until-now)/1000)+'秒'])
 }
 if(charged44(s,now))list.push(['感電',s.volt44,Math.ceil((s.voltEnd44-now)/1000)+'秒'])
 if(s.daze)list.push(['失神',0,s.daze+'回合'])
 return list
}
