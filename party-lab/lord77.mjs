// Fixed unequipped HP and attack coefficients. Slot percentages are applied once below.
const lordTable77=[
 [1.132352941176,1.029411764706,0],
 [1.174757281553,1.070388349515,0],
 [1.326923076923,1.163461538462,3],
 [1.371428571429,1.204761904762,5],
 [1.474056603774,1.301886792453,5],
 [1.50462962963,1.277777777778,5],
 [1.472727272727,1.2,8],
 [1.408695652174,1.1,8],
 [1.083333333333,0.916666666667,5],
 [0.885245901639,0.774590163934,5],
 [0.782,0.64,5],
]
function lord77(rank,paired=false,gear=lordGear44(rank)){
 const [baseHp,baseAtk]=lordTable77[rank]||[1,1,0]
 const seal=gear.find(g=>g.slot==='seal'),weapon=gear.find(g=>g.slot==='weapon')
 const hp=baseHp*(1+(seal?.pct||0)/100),atk=baseAtk*(1+(weapon?.pct||0)/100)
 const pen=weapon?.pierce||0
 const [basic,skill,magic]=[[2,6,2],[3,8,3],[4,9,5],[4,11,6],[5,13,7]][Math.min(4,Math.floor((rank||0)/2))]
 const life81=rank>=2&&rank<=6?1.4:rank===10&&paired?1.2:1
 // Separate solo and paired lord attack tuning. HP, speed and gear stay independent.
 const hp82=(paired?[5,3,1.25,1.25,1.1]:[4,3,1,1,1])[rank-2]??1
 const atk82=(paired
  ? [.90,.64,.224,.204,.178,.19,.114,.135,.12]
  : [1,.70,.246,.225,.196,.21,.125,.149,.152])[rank-2]??1
 return {hp:hp*1.05*(paired?1.1:1)*life81*hp82*(rank===3&&!paired?.85:1),atk:atk*(paired?1.05:1)*atk82*(rank===3?.90:1),speed:1,basic:basic+pen,skill:skill+pen,magic:magic+pen}
}
function lordLife66(base,rank,paired,gear=lordGear44(rank)){
 const cfg=lord77(rank,paired,gear)
 if(rank!==2)return Math.round(base*cfg.hp)
 // Centre the curve at 永夜宮's 65,930 unscaled HP. Keep half the territory spread.
 const relative=base/(65930*(paired?1.65:1))
 const seal=1+(gear.find(g=>g.slot==="seal")?.pct||0)/100
 return Math.round((200000/1.04)*(1+relative)/2*seal)
}
function race77(name){
 if(/龜|鯨/.test(name))return '甲'
 if(/龍|蛟/.test(name))return '龍'
 if(/蛛|蛇|蜈|虺|蠍/.test(name))return '毒'
 if(/鳥|鷹|凰|隼|鵬/.test(name))return '羽'
 if(/狐|鹿|妖靈/.test(name))return '靈'
 if(/狼|虎|豹|貂|獅|貓/.test(name))return '迅'
 if(/猿|熊|犀|牛/.test(name))return '力'
 return '人'
}
const traits77={甲:'獲得最大氣血10%護盾一次',龍:'屬性招式傷害提高20%',毒:'中毒上限增加1層',羽:'迴避增加10個百分點',靈:'異常命中增加15個百分點',迅:'攻速提高15%',力:'物理穿透增加10個百分點',人:'練皮、健體蓄力減少1次，鍛骨起固定3次'}
function lordInterval67(b){
 const rank=b.t??b.r??2
 if(rank<2)return (b.id===10?1550:2250)/2/1.1025/1.10/1.05
 // Invert the territory rank formula to center each realm on its own midpoint.
 const first=15+Math.ceil((rank-1)*98/10),last=14+Math.ceil(rank*98/10)
 const stage=b.zone48==null?0:Math.round(150*(.5-(b.zone48-first)/(last-first)))
 const type=({甲:40,力:30,龍:20,人:0,毒:-5,靈:-10,羽:-25,迅:-30})[b.kind68]??0
 return 1500-50*(rank-2)+stage+type
}
function speed77(b){
 return b.active77==='迅'?1.15:1
}
function charge77(b){
 if((b.t??b.r)>=2)return 3
 const need=b.phase&&(b.id===10||(b.t??b.r)<4)?2:3
 return Math.max(1,need-Number(b.active77==='人'))
}
// One combat unit is ten displayed points. Apply once before target defenses.
function basicBonus206(rank,slot,id,name){
 return rank>=2&&slot>=1&&slot<=6&&id===-1&&(!name||name==='普攻')?56:0
}
function basic79(rank,name,paired=false){
 if(name&&name!=='普攻')return 1
 return rank>=2&&rank<=6?1.2*1.3:rank===10&&paired?1.15:1
}
// Lord direct damage budget per target, before defenses, traits and book modifiers.
function rite65(id,phase=0){
 const single=[0,2,3,6,8,14,17,18,19,26,29].includes(id)
 const total=single?2.5:[1,5,12,20,21,28].includes(id)?1.2:[7,13].includes(id)?2:1.5
 const hits=({2:phase?4:3,3:3,6:2,10:5,15:3,17:5,18:2})[id]||1
 return {single,total,hits,rate:total/hits}
}
function shield79(d,rank,restore=false){
 return rank>=2?Math.round(restore?d*10/13:d*13/10):d
}
function stats77(m,b){
 m.rank77=b.t??b.r
 m.active77=b.active77
 if(b.active77==='羽')m.dodge=Math.min(1,m.dodge+.1)
 if(b.active77==='靈'){
  const mind=m.mind||0
  m.status42=Math.min(.95,(m.status42??(.45+(m.kit31?.stats?.異常命中||0)/100+.1*Number(!!m.focus)+mind/(300+mind)*.35))+.15)
 }
}
function pierce77(m,name,magic,resistance){
 const cfg=lord77(m.rank77,false,m.gear)
 const extra=magic?cfg.magic:(name&&name!=='普攻'?cfg.skill:cfg.basic)+(m.active77==='力'?10:0)
 // Keep the weapon contribution independent of the realm adjustment.
 const weapon=m.gear?.find(g=>g.slot==='weapon')?.pierce||0
 return Math.min(Math.max(0,resistance||0),75,(((m.pen47||0)+extra-weapon)*(m.bossScale73||1)+weapon)*1.05)
}
export {basicBonus206,lordInterval67,lordLife66,rite65,basic79,shield79,lord77,race77,traits77,speed77,charge77,stats77,pierce77}

import {lordGear44} from './encounter.mjs'
