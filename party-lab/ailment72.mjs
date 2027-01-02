export function ailment72(rng,bonus,...rates){
 const base=rates.reduce((sum,v)=>sum+Math.max(0,v||0),0)
 if(!base)return false
 const chance=Math.min(1,base+bonus)
 return chance>=1||rng()<chance
}
export function bonus72(c){
 const mind=c?.mind||0
 return c?.status42!=null?c.status42-.45:(c?.kit31?.stats?.異常命中||0)/100+.1*Number(!!c?.focus)+mind/(300+mind)*.35
}
