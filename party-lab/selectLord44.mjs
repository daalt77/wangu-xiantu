// node selectLord44.mjs kits.json qualifying.txt > short.json
// node selectLord44.mjs kits.json qualifying.txt finals.txt > chosen.json
import {readFileSync as read} from 'node:fs'
const kits=JSON.parse(read(process.argv[2])),load=f=>read(f,'utf8').trim().split('\n').map(s=>s.split(' ').map(Number))
const prelim=load(process.argv[3]),final=process.argv[4]?load(process.argv[4]):null
const chosen={},short=[]
for(const id of new Set(kits.map(k=>k.id))){
 const rank=prelim.filter(x=>x[2]===id).sort((a,b)=>b[4]-a[4]||b[6]-a[6])
 const keys=new Set([rank[0][3],rank.find(x=>x[3]<16)[3],rank.find(x=>x[3]>=16&&x[3]<32)[3],rank.find(x=>x[3]>=32)[3]])
 for(const x of rank){if(keys.size>=4)break;keys.add(x[3])}
 if(final){
  const scores=Array.from(keys,v=>{
   const rows=final.filter(x=>x[2]===id&&x[3]===v)
   if(rows.length!==2)throw Error('incomplete '+id)
   return [v,rows.reduce((s,x)=>s+x[4],0),rows.reduce((s,x)=>s+x[6],0)]
  })
  chosen[id]=scores.sort((a,b)=>b[1]-a[1]||b[2]-a[2])[0][0]
 }else short.push(...kits.filter(k=>k.id===id&&keys.has(k.variant)))
}
console.log(JSON.stringify(final?chosen:short))
