// Percent values are percentage points. HP and damage are stored in tenths
// of the displayed number. MP is already in display units.
export const paths44=[
 {guard:5},{guard:8,def:15,dr:5},{guard:10,def:20,dr:8,shock:15},{guard:12,def:25,dr:10,shock:30},{guard:15,def:80,dr:15,dualShock:1},
 {noGuard:1,hp:30,all:20},{noGuard:1,hp:50,all:30,mpHit:10},{noGuard:1,hp:75,all:35,mpHit:30,mixed:1},
 {hp:15},{hp:25,regen:2},{hp:50,regen:3},{hp:75,regen:3,save:1},{hp:150,regen:4,save:30,hpHit:4},
 {火:15},{火:20,cap:1},{火:25,cap:2,ignite:1},{火:30,cap:3,ignite:1,burnBack:1},{火:40,cap:4,ignite:1,burnBack:1,trueFire:1,regen:2},
 {火:15,水:15,cross:1},{火:25,水:25,cross:1,blast:100},{火:35,水:35,cross:1,blast:350,reflect:15,attributes:25,twin:1},
 {水:15,heal:10},{水:20,heal:20,fast:1},{水:25,heal:25,fast:1,over:100},{水:30,heal:30,fast:1,over:120,toxin:1},{水:40,heal:40,fast:1,over:1000,toxin:1,mana:10},
 {風:15,speed:5},{風:20,agi:15,speed:8},{風:25,agi:20,speed:10,gust:1},{風:30,agi:25,speed:12,gust:1,swift:1},{風:35,agi:30,speed:15,gust:1,swift:1,repeat:20},
 {agi:10,雷:15,cut:1},{agi:20,雷:25,cut:1,pierce:60},{agi:30,雷:35,cut:1,shatter:1,short:1,purple:1},
 {雷:15},{雷:20,basic:15,volt:20},{雷:25,basic:20,volt:25,bolt:20,zap:100},{雷:30,basic:25,volt:30,bolt:25,zap:130,charge:1},{雷:40,str:50,convert:1,bolt:30,zap:160,charge:2,detonate:1},
 {sword:15},{sword:20,crit:15},{sword:20,crit:20,pierce:30},{sword:20,crit:20,burst:20,pierce:40},{sword:20,crit:20,burst:25,pierce:50}
]
export function path44(id){return paths44[id]||{}}
export function pathFactor44(id,i,el,sword){
 const a=path44(id)
 return 1+((a.all||0)+(a[el]||0)+(i&&a.twin?(el==='火'?a.水:el==='水'?a.火:0):0)+(!i?a.basic||0:0)+(sword?a.sword||0:0))/100
}
export function weaponEl44(w){
 const e=w?.element??w?.element188
 return typeof e==='number'?['空間','風','雷','金','木','水','火','土'][e]:typeof e==='string'?e:''
}
export function weakHit44(weak,element,sword){
 return !!weak&&(weak===element||weak==='劍'&&sword)
}
export const petEl44='空間 風 木 雷 火 土 風 空間 劍 土 空間 空間 空間 風 木 雷 雷 金 金 木 水 水 火 土 土 風'.split(' ')
export function late44(rank){return Math.max(0,Math.min(1,((rank||0)-3)/5))**2}
export function petScale44(id,rank){
 return 1+late44(rank)*([3,8,15,16,22].includes(id)?23:[1,2,5,6,9,10,11,14,20,23].includes(id)?10:21)
}
export function divineScale44(id,rank){
 const factor=({4:6,7:4,12:7,17:18,20:11,25:9,30:2.6,33:5,38:3,43:1,48:20})[id]||1
 return 1+(factor-1)*late44(rank)
}
export function grove44(hp,max,rank,wood=0,state,fire=0){
 const cost=Math.ceil(max*.02)
 if(state?.grovePaused44&&hp<Math.ceil(max*.45))return null
 const pause=hp-cost<Math.ceil(max*.35)
 if(state)state.grovePaused44=pause
 if(pause)return null
 return {cost,damage:Math.round(max*1.625*(.06+.42*late44(rank))*(1+(Math.max(0,wood)+Math.max(0,fire))/100))}
}
export function bodyStrike44(def,mdef){return Math.round(Math.max(0,def)+Math.max(0,mdef))}
export function thorns44(def,mdef){
 // Ratings are displayed as-is, damage uses ten displayed points per internal unit.
 return Math.round((Math.max(0,def)+Math.max(0,mdef))*100/10)
}
export function confuseTaiji44(id,e,now,boss){
 if(id!==20||e.taijiReady44>now)return
 e.confuse188=Math.max(e.confuse188||0,now+(boss?2000:4000))
 e.taijiReady44=now+8000
}
export function frostHit44(id,e,now){return id===25&&e?.cold29>0&&e.coldEnd29>now?1.25:1}
export function thunderWard44(x,max,now){
 x.thunder44=Math.round(max*.1)
 x.thunderEnd44=now+4000
}
export function manualPen45(has,school,element,hp,dazed,shock){
 const phys=(school==='槍法'&&hp>.5&&has(137)?20:0)+(school==='弓法'&&hp<=.3&&has(153)?35:0)
 const magic=(dazed&&has(116)?20:0)+(shock&&element==='雷'&&has(160)?15:0)
 return {phys,magic}
}
export function manualEcho45(has,e,school,crit,now,boss){
 if(school==='琴法'&&crit&&has(117)&&!(e.songReady45>now)){
  e.songReady45=now+10000
  e.confuse188=Math.max(e.confuse188||0,now+(boss?2000:4000))
 }
 if(school==='鎚法'&&has(149)&&!(e.hammerReady45>now)){
  e.hammerReady45=now+6000
  e.volt44=Math.min(5,(e.voltEnd44>now?e.volt44||0:0)+1)
  e.voltEnd44=now+8000
 }
}
export function divineShield45(old,max){
 return Math.max(old||0,Math.min(Math.floor(max*.2),(old||0)+Math.floor(max*.06)))
}
export function goldGuard45(x,max){
 const cap=Math.floor(max*.2)
 x.gold45=Math.min(cap,(x.gold45||0)+Math.ceil(max*.05))
 if(x.gold45<cap)return 0
 x.gold45=0
 return cap
}
export function goldAbsorb45(x,d){
 const n=Math.min(x.gold45||0,d)
 if(n)x.gold45-=n
 return d-n
}
export function wind44(x,max,now,hp=0){
 x.windHP44=Math.min(Math.floor(max*.25),(x.windEnd44>now?x.windHP44:0)+Math.round(max*.05))
 x.windEnd44=now+5000
 return hp>0?Math.min(max,hp+Math.round(max*.02)):0
}
export function fireHeal44(x,now,damage,hp,max){
 if(!hp||hp>=max||!damage)return 0
 const log=x.burnLog44=(x.burnLog44||[]).filter(([t])=>now-t<1000)
 const n=Math.max(0,Math.min(max-hp,Math.round(damage*.04),Math.floor(max*.06)-log.reduce((s,v)=>s+v[1],0)))
 if(n)log.push([now,n])
 return n
}
export function harmony76(state,element,max){
 if(!element||element!=='水'&&element!=='火'){
  delete state.lastElement76
  return 0
 }
 const previous=state.lastElement76
 state.lastElement76=element
 return previous&&previous!==element?Math.ceil(max*.03):0
}
export function directGuard47(id,d,max,mp,pay,hp=max,ward=false){
 if(d<=0)return d
 if(id>=41&&id<=43)return Math.min(d,Math.floor(max*.9))
 if(id!==7)return d
 const absorb=Math.min(Math.floor(Math.max(0,mp))*20,Math.floor(d*.40))
 if(absorb)pay(Math.ceil(absorb/20))
 return d-absorb
}
export function wardLeft44(x,now){return (x?.gold45||0)+(x?.thunderEnd44>now?x.thunder44:0)+(x?.windEnd44>now?x.windHP44:0)}
export function wardAbsorb44(x,d,now){
 const w=x.windEnd44>now?Math.min(d,x.windHP44):0
 if(w){x.windHP44-=w;d-=w}
 const n=Math.min(d,x.thunderEnd44>now?x.thunder44:0)
 if(n)x.thunder44-=n
 return d-n
}
export function pathDescription44(id){
 const a=path44(id),v=[]
 const pct=(k,label)=>{if(a[k])v.push(label+' +'+a[k]+'%')}
 if(id===4)v.push('每100根骨增加100攻擊力及10%土系增傷，保留5%無元素物理直擊增傷')
 if(id===7)v.push('全元素抗性 +15 點')
 if(id===20)v.push('卸力：單次直擊結算抗性與格擋後，超過最大氣血 20% 的部分減少 30%')
 if(id===25)v.push('招式命中每招每敵消減毒抗 5 點，至多 20 點，本戰有效')
 if(id===33)v.push('氣血35%以下直擊抗性增加15點')
 if(id===38)v.push('雷盾施放後4秒直擊抗性增加8點')
 if(a.noGuard)v.push('格擋率歸零')
 if(id===7)v.push('混元護身：普攻與招式實傷5%轉靈力，靈力抵銷40%直擊傷害，每1靈力最多抵200氣血，不足時部分抵銷')
 if(id===33)v.push('直擊超過最大氣血25%的部分，抗性增加30點')
 if(id>=41&&id<=43)v.push('普攻與招式直擊吸血5%，單次直擊最多扣除最大氣血90%，超出部分免疫')
 pct('guard','格擋');pct('def','防禦');pct('dr','直擊抗性')
 if(a.shock)v.push((id===4?'全體':'')+'格擋反震 '+a.shock+'%')
 pct('hp','氣血');pct('all','傷害')
 if(a.dualShock)v.push('直擊抗性上限20%，全體格擋反震（物防 ×2）×10000%，體擊術每5戰鬥秒對全體造成物防2000%傷害')
 if(a.mpHit)v.push(id===7?'命中附加目前靈力 ×30 傷害，再乘以（1＋八系增傷總和）':'命中附加最大靈力 '+a.mpHit+'% 傷害')
 if(a.mixed)v.push('攻擊招式隨機附一層燃燒、中毒或流血')
 if(id===30)v.push('風影脫身，一般迴避上限75%，神通中85%。成功迴避回復2%氣血並獲得5%氣血護盾，上限25%，刷新5秒，20%機率以身法200%反擊')
 if(a.regen)v.push('燃燒實傷回復4%，每秒至多6%最大氣血','命中回復最大氣血 '+a.regen+'%')
 if(a.save)v.push('每場免死一次，保留 '+a.save+'% 氣血')
 if(id===12)v.push('腐木生息・中毒基礎加最大氣血 5%，焚生每敵每秒有 50% 機率施毒，每層中毒使焚生增傷 2%，最多 30%')
 if(a.hpHit)v.push('命中附加最大氣血4%至62%，焚生每秒耗血2%傷全敵9.75%至78%最大氣血，木傷與火傷加成相加，萬木歸元每秒消減全敵木抗 2 點，最多 30 點，焚生每次另削火抗 1 點，最多 10 點，戰鬥結束清除，扣血後將低於35%時暫停，回到45%重啟')
 for(const key of ['火','水','風','雷'])pct(key,key+'傷')
 if(a.cap)v.push('燃燒上限 +'+a.cap)
 if(a.ignite)v.push('火招命中全敵燃燒 +1')
 if(a.burnBack)v.push('受擊反燒')
 if(a.trueFire)v.push('燃燒真傷，保留王轉階保護')
 if(a.twin)v.push('水火招式合計水傷與火傷加成')
 if(a.cross)v.push('火攻附寒氣、水攻附燃燒')
 if(a.blast)v.push('冰火爆裂 '+a.blast+'%')
 if(id===48)v.push('虛實轉生：每次成功閃避回復最大氣血2%')
 if(id===20)v.push('陰陽調和：水、火招式交替施放時回復最大氣血3%，普攻不打斷，其他招式中斷')
 if(id===20)v.push('冰火爆裂使敵混亂4秒，首領2秒，同目標冷卻8秒')
 if(a.attributes)v.push('六項基本能力 +'+a.attributes+'%')
 if(a.reflect)v.push('15% 抵消並反彈')
 pct('heal','主動治療')
 if(a.fast)v.push('治療後下次蓄力 −1')
 if(a.over)v.push('自身主動治療及神通全隊溢療轉傷 '+a.over+'%')
 if(a.toxin)v.push(id===25?'水系招式附毒3層、中毒傷害 +300%、中毒上限額外10層（最高40層）':'水攻附毒')
 if(a.mana)v.push('施招回靈 10')
 pct('agi','身法');pct('speed','攻速')
 if(a.gust)v.push('風招疾風 +5% 身法，10 秒至多 5 層')
 if(a.swift)v.push('物理攻擊與風系招式額外加上面板身法，疾風與神行百變生效')
 if(a.repeat)v.push('20% 追加下一招一次')
 if(a.cut)v.push('攻擊招式流血 +1')
 if(a.shatter)v.push('攻擊招式破甲 40% 六秒')
 if(a.short)v.push('緩速與封招減半')
 if(a.purple)v.push('流血兼感電觸發紫金渾雷 102%，刷新流血、感電 +1')
 pct('basic','普攻');pct('str','力量')
 if(id===43)v.push('劍系暴擊額外吸血15%（合計20%），每秒最多 10% 氣血')
 if(a.convert)v.push('雷系術法沿用物攻，雷系直擊與受擊落雷吸血 10%，每秒最多 8% 氣血')
 if(a.volt)v.push('普攻 '+a.volt+'% 感電')
 if(a.bolt)v.push('受擊 '+a.bolt+'% 落雷，威力 '+a.zap+'%'+(a.charge?'，感電 +'+a.charge:''))
 if(id===25)v.push('對寒氣目標直接攻擊傷害 +25%')
 if(a.detonate)v.push('落雷滿層引爆、施放雷招獲氣血上限10%護盾4秒，刷新不疊加')
 pct('sword','劍法傷害');pct('crit','招式暴擊率');pct('burst','暴擊倍率')
 if(a.pierce)v.push('物理護甲穿透 '+a.pierce+'%')
 return v.join('、')
}
export function pathBonus44(id,hp,mp,rank=0,all47=0){
 if(id===7)return Math.round(Math.max(0,mp)*3*(1+Math.max(0,all47)/100))
 if(id===12)return Math.round(hp*(.04+.58*late44(rank)))
 const a=path44(id)
 return Math.round(hp*(a.hpHit||0)/100+mp*(a.mpHit||0)/1000)
}
export function swiftDelta44(id,agi,base){
 if(!path44(id).swift)return 0
 return agi-base+Math.round((Math.max(0,agi-382.5)-Math.max(0,base-382.5))*.25)
}
export function gust44(x,now,add=false){
 const n=x.gustEnd44>now?x.gust44||0:0
 if(!add)return n
 x.gustEnd44=now+10000
 return x.gust44=Math.min(5,n+1)
}
export function bodyHit44(id,i,el,e,now,rng,io){
 const a=path44(id)
 if(i&&a.mixed)io.dot(['fire','poison','bleed'][Math.floor(rng()*3)])
 if(i&&a.cut)io.dot('bleed')
 if(i&&a.shatter)e.break29=now+6000
 if(a.toxin&&el==='水')io.dot('poison',id===25&&i?3:1)
 if(!i&&a.volt&&rng()<a.volt/100)io.volt(1)
 if(a.cross){
  if(el==='火'){
   e.cold29=(e.coldEnd29>now?e.cold29:0)+1;e.coldEnd29=now+8000
   if(e.cold29>=5){e.cold29=0;e.ice29=now+2000}
  }
  if(el==='水')io.dot('fire')
  if(a.blast&&!e.blast44&&e.coldEnd29>now&&e.cold29&&io.layers('fire')){
   confuseTaiji44(id,e,now,io.boss??e.chief);e.blast44=true;e.cold29--;io.consume();io.hit(a.blast,'冰火爆裂')
  }
 }
 if(a.purple&&!e.purple44&&io.layers('bleed')&&e.voltEnd44>now&&e.volt44){
  e.purple44=true;io.refresh();io.volt(1);io.hit(102,'紫金渾雷')
 }
}
export function bodyDefense44(id,e,now,rng,d,io){
 const a=path44(id)
 if(d<=0)return 0

 if(a.reflect&&rng()<a.reflect/100){io.hit(d,'太極反彈');return 0}
 if(a.burnBack)io.burn()
 if(a.bolt&&rng()<a.bolt/100){
  io.hit(Math.round(io.atk*a.zap/100),'落雷')
  if(a.charge)io.volt(a.charge)
  if(a.detonate&&e.voltEnd44>now&&e.volt44>=5)io.hit(io.discharge(),'雷霆引爆')
 }
 return d
}

export function book46(active,stage,grade,level,i){
 return active.includes(i)&&stage(i)>=6&&grade(i)===3&&level(i)===9
}
export function title46(i){return ({24:'枯木逢春經',39:'萬毒真經',60:'天地為棋',120:'八九玄功'})[i]}
export function venomBurst46(e,d,now,ctx){
 if(!d?.cap||d.values.length<d.cap||e.nextBurst46>now)return 0
 e.nextBurst46=now+5000
 return Math.round(3*d.values.reduce((n,v,j)=>n+v*(1-Math.max(-100,Math.min(75,(ctx?.monster?.poisonRes47||0)+(ctx?.bonus47||0)-(e.poisonLoss47||0)-(d.cut47?.[j]||0)))/100),0))
}
export function board46(unit,foes,now,magic,owner,boss){
 unit.moves46=((unit.moves46||0)+1)%3
 if(unit.moves46)return
 for(const e of foes)if((e.v??e.hp)>0){
  const list=e.board46??=[]
  list.push({end:now+(boss(e)?3000:6000),raw:Math.round(3*magic),owner})
 }
}
export function boardStats46(e,stats,now){
 if(!e.board46?.some(x=>x.end>now))return stats
 return {...stats,def:stats.def*.8,res47:Object.fromEntries(Object.entries(stats.res47||{}).map(([k,v])=>[k,v-10])),dodge:Math.max(0,stats.dodge-.1)}
}
export function resolve46(e,now,hit){
 if(!e.board46?.length)return
 const due=e.board46.filter(x=>x.end<=now)
 e.board46=e.board46.filter(x=>x.end>now)
 for(const x of due)if((e.v??e.hp)>0)hit(x)
}
export function controlled46(e,t){
 return !!(e.daze||e.daze29>t||e.confuse188>t||e.ice||e.ice55||e.stun37||e.stun56||e.bind||e.bind55||e.bind29>t||e.locked||e.silence>t||e.ctrlUntil177>t)
}
export function spring46(hp,max,shield,raw,awake){
 const n=Math.round(raw*(awake?1.3:1)),over=Math.max(0,hp+n-max)
 return {hp:Math.min(max,hp+n),over,shield:awake?Math.max(shield,Math.min(Math.floor(max*.25),shield+Math.floor(over*.5))):shield}
}
export function ward46(x,max,now){
 if(x.toxic46==null||x.renew46!=null&&now>=x.renew46){
  x.toxic46=Math.ceil(max*.15);delete x.renew46
 }
 return x.toxic46
}
export function toxic46(x,max,now,d,poison){
 if(d<=0||!ward46(x,max,now))return d
 const n=Math.min(x.toxic46,d)
 x.toxic46-=n
 if(!x.toxic46)x.renew46=now+15000
 poison()
 return d-n
}
export function rescue46(x,hp,max,clean){
 if(x.saved46||hp<=0||hp>=max*.2)return hp
 x.saved46=true;clean()
 return Math.min(max,hp+Math.round(max*.4))
}
// Original low-grade manuals. The condition is evaluated once per cast per actor.
export const rules47=Object.fromEntries(`1 春霖 傷 生靈
2 迎風 初 攻
3 試鋒 初 穿
4 飛瀑 盈 攻靈
5 劍引 雙 穿
6 寒枝 健 盾
7 掃葉 群 攻
8 閉戶 裸 盾
9 餘暉 傷 攻
10 狼噬 獨 穿生
11 沉勁 常 盾
12 破岩 王 穿
13 魚躍 裸 生
14 八面 群 盾
15 分筋 健 穿
16 星閃 初 雷
17 透葉 盈 穿
18 回脈 傷 生
19 凌簷 裸 攻
20 柳蔭 雙 盾
21 鶴唳 獨 攻
22 沙障 初 盾
23 歸元 缺 靈
24 萌芽 常 生
25 湧泉 雙 靈
26 飲露 初 生靈
27 骨鎧 傷 盾
28 鐘鳴 盾 盾
29 淬皮 三 盾
30 牛角 盾 穿
31 奔霆 常 雷
32 符引 雙 雷
33 護篆 盈 盾
34 電掣 健 雷
35 心燈 缺 火
36 漲潮 三 靈
37 夜行 獨 靈
38 靜默 常 靈
39 藥引 雙 生
40 蛇吻 傷 穿生
41 花雨 群 生
42 蝕髓 缺 穿
43 噬元 獨 生靈
44 血祭 健 攻
45 赤視 獨 火
46 落日 傷 火生
47 松息 健 靈
48 濟渡 群 生靈
49 蓮座 三 生盾
50 洗心 缺 生
51 鷹眼 伴 穿
52 護主 伴 盾
53 風哨 伴 靈
54 鳥鳴 伴 攻
55 袖影 初 攻穿
56 雙燕 雙 攻
57 散金 群 靈
58 玉裂 三 穿
59 開門 初 靈
60 先手 常 控
61 燈花 雙 火
62 替身 裸 盾靈
63 結印 三 盾靈
64 絕頂 獨 攻穿
65 雪映 盾 攻
66 斬秋 群 穿
67 月飲 雙 攻生
68 山崩 王 穿盾
69 浪疊 三 攻
70 封脈 初 穿靈
71 寒髓 缺 盾
72 流影 雙 攻穿
73 雲托 裸 攻盾
74 澄心 健 生靈
75 玉液 三 生靈
76 萬象 常 生盾
77 甲固 盾 生盾
78 八荒 群 盾靈
79 天罰 三 雷攻
80 夢醒 缺 生靈
81 鏡照 盾 靈
83 瘴焰 群 火
84 血湧 傷 攻生
85 奪魄 獨 攻生
86 淨土 傷 生盾
87 月輪 雙 生盾
88 靈契 伴 生靈
89 鵬翔 伴 攻穿
90 星隕 群 攻穿
91 透骨 三 穿靈
92 偷天 王 靈
93 移星 雙 盾靈
94 潮頭 三 攻靈
95 灼砂 初 火
120 奠基 常 攻
121 雁返 三 生
122 引魂 傷 靈
123 採藥 伴 生
124 海納 缺 盾靈
125 熔鐵 常 火穿
126 月逐 盈 攻
127 攻城 王 攻穿
134 槍尖 常 穿
135 川流 雙 攻靈
138 柳舞 裸 靈
139 雪返 盾 攻靈
142 火種 常 火
143 泉眼 獨 盾靈
146 岩甲 健 盾穿
147 鼓爐 三 火攻
150 風弦 盈 穿靈
151 霜貫 王 穿靈
154 松韻 常 生靈
155 月華 盈 生盾
158 匯流 群 攻靈`.split('\n').map(row=>{
 const [id,name,when,keys]=row.split(' ')
 return [id,{id,name,when,keys}]
}))
export function signature46(id,grade){
 const r=rules47[id]
 if(!r)return {}
 const t=(grade===1?1.5:1)*(r.when==='常'?1:'初三'.includes(r.when)?2:1.5)
 const entries={生:['life',2],靈:['mana',6],盾:['shield',2],攻:['wind',2],穿:['pierce',4],火:['burn',12],雷:['shock',12],控:['control',5]}
 const effects={}
 for(const k of r.keys){const [key,v]=entries[k];effects[key]=Math.round(v*t)}
 return {...r,...effects}
}
export const conditions47={常:'每次施展',初:'每戰首次施展',雙:'每施展兩次',三:'每施展三次',傷:'自身半血以下（含）',健:'自身高於半血',缺:'靈力剩一半以下（含）',盈:'靈力高於一半',盾:'持有一般護盾',裸:'無一般護盾',群:'至少兩名敵人存活',獨:'僅一名敵人存活',王:'敵方有首領',伴:'自身靈獸存活'}
export function trigger47(s,x,h,max,m,cap,shield,pet,count,boss){
 if(!s?.id)return s||{}
 let n=0
 if('初雙三'.includes(s.when)){
  const uses=x.uses47??={}
  n=uses[s.id]=(uses[s.id]||0)+1
 }
 return ({常:true,初:n===1,雙:n%2===0,三:n%3===0,傷:h*2<=max,健:h*2>max,缺:m*2<=cap,盈:m*2>cap,盾:shield>0,裸:!shield,群:count>=2,獨:count===1,王:boss,伴:pet})[s.when]?s:{}
}
