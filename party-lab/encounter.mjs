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
export function novice47(z){return early48(z,false)*(z<=14?([.50,.66,.76,.77,.7176][z-1]??(.7176+.2824*(z-5)/9)):1)}
function early48(z,isHP){
 if(z<=5)return .65
 if(z<=10)return isHP?.55:.60
 if(z<=15)return isHP?.50:.60
 if(z<=25)return isHP?.65:.70
 if(z<=34)return isHP?.75:.80
 return z<=44?.85:z<=54?.9:z<=63?.95:1
}
function stageHP50(base,slot,lord){
 return Math.max(base,Math.round(lord*([0,.10,.16,.23,.31,.40][slot]||0)))
}
function entry53(z){
 // Ease the slope at the start, returning to the old curve by the next region.
 for(const [start,cut] of [[35,.08],[64,.12],[74,.10],[84,.10],[94,.10]])
  if(z>=start&&z<start+5)return 1-cut*(start+5-z)/5
 return 1
}
function hp47(z,m){return z===16?Math.round(32000*m):Math.round(entry53(z)*early48(z,true)*baseHP48(z,m)*([14,18,26,27].includes(z)?.8:[25,29,33].includes(z)?.85:z===31?.9:1))}
function baseHP48(z,m){
 if(z<=14){
  const single=[1280,2180,3060,3370,3650][z-1]??Math.round(3650*(44000/3650)**((z-5)/9))
  return Math.round(single*(m===1?1:m+[.30,.345,.39,.38,.48][Math.min(4,z-1)]*Math.min(1,(14-z)/9)))
 }
 const ends=[14,24,34,44,54,63,73,83,93,103,112],tops=[44000,76000,115000,194000,318000,560000,1020000,1920000,4800000,7100000,11000000]
 const i=ends.findIndex(n=>z<=n),lo=i?ends[i-1]+1:1,min=i?tops[i-1]*1.25:12000
 const hp=Math.round(min*(tops[i]/min)**((z-lo)/(ends[i]-lo)))
 return Math.round((i>=7&&m!==1?1.90:m)*Math.round(hp*(i>=7?1.15:1)*(i>=8?1.20:1)*(i===8?1.20:1)*(i>=7?1.10:1)))
}
export function lordGear44(r){
 const pct=[2,3,4,5,6,8,10,15,20,22,25][r]??0
 const pierce=[1,1,2,2,3,3,4,4,5,5,5][r]??0
 return [
  {slot:'armor',name:'玄武重鎧',stat:'物防與全抗',pct},
  {slot:'seal',name:'長生玉璽',stat:'氣血',pct},
  {slot:'weapon',name:'破陣神兵',stat:'攻擊',pct,pierce},
  {slot:'ring',name:'洞察靈戒',aim:5,guardBreak:5}
 ]
}
export function lordScale44(r){
 // Only territory lords. Realm 8 is 合道. Do not stack another party multiplier.
 return [1,[1.72,1.68,1.54,1.57,1.52,1.64,1.76,1.75,2.25,2.32,2.4][r]]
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
      base=k?294:1720+Math.min(120,6*(zone-1))
      title=[lord,'護衛','弓手','咒師','近衛'][k]
    }else if(slot){
      base=k?(210+20*k)*Math.sqrt(6/5):740+Math.min(700,Math.round(d*84)*45)+d*62
      title=[minis[slot-1],'隨行護衛','隨行弓手'][k]
    }else{
      base=(elite?(210+20*(size-1))*1.3:210+20*k)*(size>=5?1.15+.15*pets:1)*Math.sqrt(6/Math.max(5,size))
      title=name.slice(0,2)+['狼','影衛','狐','巡使','虎','鷹','蛇','靈猿'][(k+map)%8]
    }
    let max=Math.round(base*growth*teamHealth37(paired,slot||special41)*(r>=1?1.25:1)*(!slot&&!special41?1.05:1))
    if(boss&&!special41&&k>0)max=Math.round(max*1.75)
    const early=Math.min(1,d)
    if(chief||elite){
      const pressure=elite?1.05+.10*early:boss?1.15+.30*early:1.10+.20*early
      max=chief&&boss?hp47(zone,teamHealth37(paired,true)):Math.round(max*pressure)
    }
    if(chief&&slot&&!boss)max=stageHP50(max,slot,hp47(zone,1)*teamHealth37(paired,true))
    const normal56=!slot&&!special41&&!elite,stage56=chief&&slot&&!boss&&r>=rank
    if(normal56||stage56)max=Math.round(max*(normal56?1.10:1.12))
    const scale=boss||special41?(k?.54:.94):slot?(k?.62:1.08):.51*6/Math.max(5,size)
    const force=(chief&&boss?lordScale44(r)[1]:1)*(chief?1:difficulty)*scale*(1+.27*d)*(elite?1.2:1)*(normal56?1.05:stage56?1.06:1)
    const basic=2*Math.round((15+k*3+(boss?12+depth(zone,1)*1.5:0))*force)
    return {title,cell,max,hp:max,force,basic:teamAttack28(basic,paired,slot||special41)}
  })
  const units=(boss?17:cells.length)+(special41?5:0)+r
  return {...(special41?{special41}:{}),map,name,slot,rite,enemies,realm:r,xp:7+zone+pass+Math.max(0,Math.min(6,units)-2),stones:12*units}
}
