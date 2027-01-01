export function resist47(raw,loss=0,pen=0){
 return Math.max(-100,Math.min(75,(raw||0)-loss)-Math.max(0,pen))
}
export function elementHit47(amount,el,stats,e,pen=0,bonus=0){
 const r=resist47(stats?.res47?.[el]??stats?.allRes47??0,el==='木'?e.woodLoss47||0:el==='火'?e.fireLoss48||0:0,pen)
 return Math.round(amount*(1+bonus/100)*(1-r/100))
}
export function spellElement47(name){
 if(['十里紅霧','燎原血契','赤狐燃尾'].includes(name))return '火'
 if(['柳風輕剪','淨泉洗心','枯木抽芽'].includes(name))return '木'
 if(name==='群靈朝宗')return '風'
 if(name==='天鼓震魂')return '雷'
 if(/萬毒|腐朽|蛇蛻/.test(name))return '木'
 if(/焚|火|炎|烈/.test(name))return '火'
 if(/冰|寒|潮|海|瀾|月華/.test(name))return '水'
 if(/雷|天道/.test(name))return '雷'
 if(/金剛|鐘鳴|鎮宗/.test(name))return '金'
 if(/龜息|鎮界/.test(name))return '土'
 if(/狼|嘯|風/.test(name))return '風'
 return '空間'
}
export function leechHit47(s,h,max,loss,id,el,sword,crit,gear=0,blood=0){
 if(h<=0||h>=max||loss<=0)return
 const rate=Math.min(100,gear+(id>=41&&id<=43?5:0)+(id===38&&el==='雷'?10:0)+(id===43&&sword&&crit?15:0))
 const value=Math.min(max*.1,loss*rate/100+Math.min(max*.03,loss*.04*blood))
 if(value>0)(s.siphon47??=[]).push(value)
}
export function leechTime47(s,h,max,dt,id){
 if(!h||h>=max){s.siphon47=[];s.carry47=0;return 0}
 if(!s.siphon47?.length||dt<=0)return 0
 const n=max*.02*dt/1000
 let total=0
 s.siphon47=s.siphon47.map(v=>{total+=Math.min(v,n);return v-n}).filter(v=>v>1e-8)
 const count=id===38?4:id===43?5:6
 const value=(s.carry47||0)+Math.min(n*count,total)
 s.carry47=value%1
 if(h+value>=max){s.siphon47=[];s.carry47=0}
 return Math.min(max-h,Math.floor(value))
}
