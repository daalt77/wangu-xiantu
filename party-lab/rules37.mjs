const spellHits188=new Set([
 '踏隙斬','十里紅霧','柳風輕剪','群靈朝宗','淨泉洗心','萬象歸墟','枯木抽芽','燎原血契','赤狐燃尾','天鼓震魂','紫霄雷落',
 '焚心咒','幽火雙擊','瀾甲迴潮','噬元印','攝靈嘯','鎮界雷','烈焰咒','鎮宗法印','試心訣',
 '冰刺','裂冰潮','流火','七曜焚身','碎空','星海崩落','狐火燎原','月華回天','萬毒噬心',
 '蛇蛻重生','幻影狼群','玄海迴旋','深海吞噬','震魂鐘鳴','天火滅世','金剛法印','龜息回天',
 '五行逆轉','極寒領域','腐朽詛咒','血祭','招魂幡','時光倒流','陰陽輪轉','遁入虛空','天道反噬','封靈咒'
])
function dexAim52(dex=0){return Math.max(0,dex)*.0005}
function dexBreak52(dex=0){return Math.max(0,dex)*.06}
function opposed52(raw,cut,limit){return Math.min(limit,Math.max(0,raw-cut))}
function guardRate37(g,magic,bonus=0,cut=0){
 return g.disabled?0:opposed52(g.base+(g.spell||0)+bonus,cut,g.limit)
}
function guardedDamage42(d){return Math.round(d/5)}
function counter37(power,def,maxHP,strong,boost){
 // HP and damage use tenths of the displayed amounts. DEF is already displayed.
 return Math.round((50*power+10*def+(strong?3*maxHP:0))*(100+(strong?50:0)+(boost?50:0))/10000)
}
function qi59(s,now,shield,max,pct){
 if(!pct)return shield
 const n=Math.floor(now/8000),ticks=n-(s.qi59||0)
 s.qi59=n
 return ticks>0?Math.max(shield,Math.min(Math.floor(max*.09),shield+ticks*Math.round(max*pct/100))):shield
}
function armor59(s,now,hp,max,loss,block,get,rng){
 let heal=0
 if(loss>=hp&&hp>0&&get('fate59')&&!s.fate59&&rng()*100<get('fate59')){
  loss=hp-1;s.fate59=true
 }
 if(loss>0&&hp-loss>0&&hp-loss<max*.3&&!s.last59&&get('last59')){
  s.last59=true;heal=Math.round(max*get('last59')/100)
 }
 return {loss,heal,shield:block&&hp>loss?Math.round(max*get('rock59')/100):0,thorn:Math.round(Math.min(hp,loss)*get('thorn59')/100)}
}
function unload59(id,d,max){return id===20?Math.round(d-Math.max(0,d-max*.2)*.3):d}
function foeDefense37(d,realm,shred=0,pierce=0){
 return d<=0?0:Math.max(1,Math.round(d*(1-Math.max(-100,Math.min(75,realm-shred*100)-Math.max(0,pierce))/100)))
}
function shock37(id,power,root){
 return id>=2&&id<=3?Math.round((power+root)*[.15,.30][id-2]):0
}
function bossWeapon51(title=''){
 if(/劍/.test(title)&&!/劍羽鷹|萬劍龍蛟王/.test(title))return '劍法'
 if(/刀|盲刃|旋刃|浪刃/.test(title))return '刀法'
 if(/槍|矛|戟/.test(title))return '槍法'
 if(/弓|弩|射手/.test(title))return '弓法'
 if(/斧|鎚|錘/.test(title))return '鎚法'
 if(/琴|簫/.test(title))return '琴法'
 if(/扇/.test(title))return '扇法'
 if(/刺客|暗器|飛針/.test(title))return '暗器'
 if(/棍|法師|巫師/.test(title))return '棍法'
 return ''
}
function bossMove51(title,old){
 if(!['追風雙擊','獵魂三噬','破山爪','裂石重擊'].includes(old))return null
 const school=bossWeapon51(title)||(/雷|電/.test(title)?'雷系':/焰|火|炎|燼/.test(title)?'火系':'拳法')
 const wide=old==='追風雙擊'||old==='獵魂三噬'
 const [id,name,power,fx]=({"劍法": [[147, "踏隙斬", 106, "劍法"], [92, "千山照雪", 96, "劍法"]], "刀法": [[34, "秋風斬", 118, "刀法"], [247, "霸天三刀", 112, "刀法"]], "槍法": [[280, "一點寒星", 110, "槍法"], [283, "萬騎踏銀河", 197, "槍法"]], "扇法": [[284, "柳風輕剪", 110, "扇法"], [110, "十里紅霧", 96, "扇法"]], "弓法": [[296, "逐葉矢", 110, "弓法"], [223, "穿雲箭雨", 113, "弓法"]], "琴法": [[77, "淨泉洗心", 113, "琴法"], [146, "群靈朝宗", 132, "琴法"]], "鎚法": [[292, "崩石震", 110, "鎚法"], [21, "玄岩震地", 100, "鎚法"]], "棍法": [[51, "枯木抽芽", 103, "棍法"], [155, "萬象歸墟", 141, "棍法"]], "暗器": [[88, "借燈藏身", 118, "暗器"], [109, "群蠱噬髓", 117, "暗器"]], "火系": [[201, "赤狐燃尾", 106, "火系"], [28, "燎原血契", 94, "火系"]], "雷系": [[2, "紫霄雷落", 138, "雷系"], [24, "天鼓震魂", 106, "雷系"]], "拳法": [[38, "撞山", 123, "拳法"], [21, "玄岩震地", 100, "鎚法"]]})[school][Number(wide)]
 return {id,name,power:power/100,fx,wide}
}
// Total evasion offset for bosses. Never add foeEvade44's DEX a second time.
function bossAim51(slot,m={}){
 if(!slot)return dexAim52(m.dex)
 const lord=slot===6
 const pts=(lord?3+(m.gear?.find(g=>g.slot==='ring')?.aim||0):1)+Math.max(0,(m.level51||1)-1)*(lord?.007:.005)+dexAim52(m.dex)*100+(m.agi||0)*.015
 const extra79=lord&&m.rank77>=2?(m.rank77<=3?10:m.rank77<=6?15:5):0
 return (Math.min(lord?16:10,pts*(m.bossScale73||1))+extra79)/100
}
function bossPierce62(slot,name,magic,physical,existing=0,scale=1){
 // Only bypass positive physical protection on this hit. Preserve existing late lord penetration.
 if(!slot||magic)return existing
 const skill=!!name&&name!=='普攻'
 const extra=slot===6?(skill?7:3):(skill?4:2)
 return existing+Math.min(extra*scale,Math.max(0,(physical||0)-existing))
}
function bossBreak51(slot,m={}){
 if(!slot)return dexBreak52(m.dex)
 const lord=slot===6
 const force=Math.max(0,(m.str||0)+(m.int||0)-200)*.008
 const armor=(m.def||0)*.00015+(m.allRes47||0)*.025
 return Math.min(lord?23:14,(m.bossScale73||1)*((lord?5+(m.gear?.find(g=>g.slot==='ring')?.guardBreak||0):2)+Math.max(0,(m.level51||1)-1)*(lord?.008:.007)+dexBreak52(m.dex)+force+armor))
}
function guardCheck37(g,magic,bonus,forced,dodge,rng,slot=0,m){
 if(forced&&!g.disabled)return '格擋'
 if(dodge>0&&rng()<dodge)return '完全閃避'
 const rate=guardRate37(g,magic,bonus,bossBreak51(slot,m))
 return rate>0&&rng()*100<rate?'格擋':''
}
function teamPower37(raw,paired,boss){return paired?Math.round(raw*(boss?1.05:1.26)):raw}
function teamHealth37(paired,boss){return paired?(boss?1.65:2.376):1}
export {bossPierce62,qi59,armor59,unload59,dexAim52,dexBreak52,opposed52,bossMove51,bossWeapon51,bossAim51,bossBreak51,guardedDamage42,foeDefense37,shock37,guardCheck37,spellHits188,guardRate37,counter37,teamPower37,teamHealth37}
