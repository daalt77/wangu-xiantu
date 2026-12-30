import route from './route.mjs'

export const teamPeriod33=(ms,paired,slot=0)=>paired&&!slot?Math.round(ms/1.2):ms
import {teamHealth37,teamPower37 as teamAttack28} from './rules37.mjs'
export {teamAttack28}
export function realm(n) {
  if(!Number.isInteger(n)||n<1||n>route.length)throw RangeError('territory')
  return n<=14?0:1+Math.floor((n-15)*10/98)
}
export function depth(n,slot){
  const r=realm(n)
  let lo=n,hi=n
  while(lo>1&&realm(lo-1)===r)lo--
  while(hi<112&&realm(hi+1)===r)hi++
  const local=6*(n-lo)+slot-1
  return (84*r+Math.floor(84*local/(6*(hi-lo+1))))/84
}
const patrolCells=[[],[7],[6,8],[7,3,5],[6,8,3,5],[6,7,3,5,1],[6,3,5,1,7,8],[6,3,5,1,7,8,0]]
// zone is always a 1-based route number. slot 0 = patrol, 1..5 = pass, 6 = lord.
export function lordGear44(r){
 const pct=[2,3,4,5,6,8,10,15,20,22,25][r]
 return [{name:'玄武重鎧',stat:'雙防',pct},{name:'長生玉璽',stat:'氣血',pct}]
}
export function lordScale44(r){
 // Only territory lords. Realm 8 is 合道. Do not stack another party multiplier.
 const ramp=[0,0,0,0,0,.08,.25,.55,1,1,1][r]||0
 const hp=r<8?(1+5.5*ramp)*(1+[.01,.02,.03,.05,.1,.2,.4,.8][r]):[37,52,80][r-8]
 return [hp*(1+lordGear44(r)[1].pct/100),1+2*ramp]
}
export function encounter(zone,slot,rank,paired,pets,pass,size=6,special41=0){
  const r=realm(zone),[map,name,lord,minis,rite]=route[zone-1]
  if(![slot,rank,pets,pass,size].every(Number.isInteger)||slot<0||slot>6||
     rank<0||rank>10||pets<0||pets>2||pass<0||pass>5||size<1||size>7)throw RangeError('wave')
  const d=depth(zone,slot||Math.min(5,pass+1))
  const difficulty=Math.min(1,.42+.15*r+.09*(d-r))*(slot!==6&&rank>=r+2?.6:1)
  const growth=(1+.43*d+.018*d*d)*Math.sqrt(difficulty)
  const boss=slot===6
  const cells=special41?[4,7,6,8].slice(0,special41===1?3:4):boss?[4,7,6,8,1]:slot?(slot>=4?[7,6,8]:[7,6]):patrolCells[size]
  const enemies=cells.map((cell,k)=>{
    const chief=!!(slot||special41)&&k===0,elite=!special41&&!slot&&size>=5&&k===1
    let base,title
    if(special41){
      base=k?245:special41===1?920:1100
      title=[special41===1?'守境長老':['霜牙妖王','夜魘妖王','赤藤妖王','碧鱗妖王','石心妖王','逐日妖王','玄焰妖王'][map>>4],'護衛','弓手','咒師'][k]
    }else if(boss){
      base=k?245:1720+Math.min(120,6*(zone-1))
      title=[lord,'護衛','弓手','咒師','近衛'][k]
    }else if(slot){
      base=k?(210+20*k)*Math.sqrt(6/5):740+Math.min(700,Math.round(d*84)*45)+d*62
      title=[minis[slot-1],'隨行護衛','隨行弓手'][k]
    }else{
      base=(elite?(210+20*(size-1))*1.3:210+20*k)*(size>=5?1.15+.15*pets:1)*Math.sqrt(6/Math.max(5,size))
      title=name.slice(0,2)+['狼','影衛','狐','巡使','虎','鷹','蛇','靈猿'][(k+map)%8]
    }
    let max=Math.round(base*growth*teamHealth37(paired,slot||special41)*(r>=1?1.25:1))
    const early=Math.min(1,d)
    if(chief||elite){
      const pressure=elite?1.05+.10*early:boss?1.15+.30*early:1.10+.20*early
      max=Math.round(max*pressure*(chief&&boss?lordScale44(r)[0]*1.25*1.033**(zone-1):1))
    }
    const scale=boss||special41?(k?.54:.94):slot?(k?.62:1.08):.51*6/Math.max(5,size)
    const force=(chief&&boss?lordScale44(r)[1]:1)*(chief?1:difficulty)*scale*(1+.27*d)*(elite?1.2:1)
    const basic=2*Math.round((15+k*3+(boss?12+depth(zone,1)*1.5:0))*force)
    return {title,cell,max,hp:max,force,basic:teamAttack28(basic,paired,slot||special41)}
  })
  const units=(boss?17:cells.length)+(special41?5:0)+r
  return {...(special41?{special41}:{}),map,name,slot,rite,enemies,realm:r,xp:7+zone+pass+Math.max(0,Math.min(6,units)-2),stones:6*units}
}
