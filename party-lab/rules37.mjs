const spellHits188=new Set([
 '焚心咒','幽火雙擊','瀾甲迴潮','噬元印','攝靈嘯','鎮界雷','烈焰咒','鎮宗法印','試心訣',
 '冰刺','裂冰潮','流火','七曜焚身','碎空','星海崩落','狐火燎原','月華回天','萬毒噬心',
 '蛇蛻重生','幻影狼群','玄海迴旋','深海吞噬','震魂鐘鳴','天火滅世','金剛法印','龜息回天',
 '五行逆轉','極寒領域','腐朽詛咒','血祭','招魂幡','時光倒流','陰陽輪轉','遁入虛空','天道反噬','封靈咒'
])
function guardRate37(g,magic,bonus=0){
 return g.disabled?0:Math.min(g.limit,Math.max(0,g.base+(magic?g.spell:0)+bonus))
}
function guardedDamage42(d){return Math.round(d/5)}
function counter37(power,def,maxHP,strong,boost){
 // HP and damage use tenths of the displayed amounts. DEF is already displayed.
 return Math.round((50*power+10*def+(strong?3*maxHP:0))*(100+(strong?50:0)+(boost?50:0))/10000)
}
function foeDefense37(d,realm,shred=0,pierce=0){
 return d<=0?0:Math.max(1,Math.round(d*(1-Math.max(-100,Math.min(75,realm-shred*100-pierce))/100)))
}
function shock37(id,power,root){
 return id>=2&&id<=3?Math.round((power+root)*[.15,.30][id-2]):0
}
function guardCheck37(g,magic,bonus,forced,dodge,rng){
 if(forced&&!g.disabled)return '格擋'
 if(dodge>0&&rng()<dodge)return '完全閃避'
 const rate=guardRate37(g,magic,bonus)
 return rate>0&&rng()*100<rate?'格擋':''
}
function teamPower37(raw,paired,boss){return paired?Math.round(raw*(boss?1.05:1.26)):raw}
function teamHealth37(paired,boss){return paired?(boss?1.65:2.376):1}
export {guardedDamage42,foeDefense37,shock37,guardCheck37,spellHits188,guardRate37,counter37,teamPower37,teamHealth37}
