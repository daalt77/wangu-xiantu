// Offline comparison against a trusted checkout. Never shipped to the Worker.
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
export function reference(file) {
 const s=readFileSync(file,'utf8')
 function part(a,b='\n'){
   const start=s.indexOf(a),end=s.indexOf(b,start+a.length)
   if(start<0||end<0) throw Error(a)
   return s.slice(start,end)
 }
 const src=[
 part('function teamPower37('),part('function teamHealth37('),part('const REALMS=Object.freeze('),part('const miniNamesD='),
 part('const route206=[','\n// IDs follow'),
 part('const TERRITORY_BOSSES=','function vulnerable201'),
 part('function miniBossD(', 'function paintMiniD('),
 part('function guardian74()', 'function request74'),
 part('function make74()', 'function clear74()'),
 part('function king177(', 'function companionPet177('),
 part('function routeIndex101(', 'function pathInfo()'),
 part('function formation()', 'function bossMove()'),
 part('const lordTable77=', 'function race77('),
 part('const oldMaps48='),part('function youngWolf48(', 'function rename84()'),
 part('function sandRoll41(','function onlineRewards41('),part('function sand30(','\n}')+'}', 'const R=()=>1,creditLog28=()=>{},recent33=()=>{};',part('function victory28('),part('function units()'),part('function mapXP73('),
 part('function battleXP(', 'function xpSplit('),
 'const replay73=false;',part('function tempoReward39(', 'function strikeKeys79('),
 part('function idleRate()', 'function yields84()'),
 `
 const originalRealm=getStageRealm,lookup=Array.from({length:113},(_,n)=>originalRealm(n))
 getStageRealm=n=>lookup[n]
 const trail=route206.map(x=>x[0]),areas=[], Party246={bound:()=>false}
 const catalog=TERRITORY_BOSSES.map(({zone,territory,name,rite},i)=>{
   areas[zone]=[0,territory,0,0,name]
   return [zone,territory,name,miniNamesD.slice(i*5,i*5+5),rite]
 })
   let data,mod,rank,battle,team,duo68,teamStage80,cleared74,lord128,pool49,cost49,en
 function check(n,slot,rankIndex,paired,pets,pass){
   data={zone:trail[n-1],mat:0,g:0},mod=()=>0,rank=()=>rankIndex
   battle=slot===6?2:0,team=[{friend:paired},{hp:pets>=1},{hp:pets===2}]
   duo68=null,teamStage80=()=>pass,cleared74=()=>pass,lord128=()=>battle===2
   pool49=()=>0,cost49=()=>50
   en=Array.from({length:6},()=>({max:200}))
   if(battle)formation()
   else if(slot)make74()
   const foes=en.map((a,k)=>[health101(a,k),force101(k),teamPower37(2*Math.round(plan(k)[1]*force101(k)),paired,slot)])
   const xp=battleXP(units())
   return {foes,xp,paidXP:tempoReward39(data,xp,"xpThird39"),stones:payout79(units()).coins,idle:idleRate(),realm:tier(data.zone)}
 }
 return {catalog,check}
 `].join('\n')
 return vm.runInNewContext('(function(){'+src+'})()',{}, {timeout:2000})
}
