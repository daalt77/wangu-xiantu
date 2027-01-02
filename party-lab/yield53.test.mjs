import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const sample=Function(html.slice(html.indexOf('function sampleYield53('),html.indexOf('let meter53='))+';return sampleYield53')()
for(const key of ['solo','team'])test(key+' rolling rate and resumption',()=>{
 const m={},at=(t,x=500,g=200)=>sample(m,key,x,g,t*1000)
 assert.equal(at(0).x,null)
 assert.deepEqual(at(10,510,220),{seconds:10,x:60,g:120})
 assert.equal(at(10,510,220).x,60)
 for(let i=11;i<=309;i++)at(i,510,220)
 assert.equal(at(309,510,220).x,2)
 assert.equal(at(310,510,220).x,0)
 assert.equal(at(400,800,900).x,null)
 assert.equal(at(415,800,900).g,0)
 assert.equal(sample(m,key+'2',800,900,416000).x,null)
})
test('兩種入口顯示同一組入帳速率與時薪，同行累計獨立',()=>{
 const meter=html.slice(html.indexOf('function sampleYield53('),html.indexOf("document.addEventListener('visibilitychange'",html.indexOf('function sampleYield53(')))
 const scenario=Function('data','idleLog28','show','btn','saveKey',meter+`
 label53()
 meter53.start=Date.now()-60000
 data.idleLog28.xp+=25
 data.idleLog28.stones+=35
 const label=label53()
 detail53()
 return label
 `)
 for(const party of [false,true]){
  const r={xp:20,stones:42},data={idleLog28:r,zone:1,adventure25:party?{session:'T',zone:1,xp:800,stones:900}:null}
  let body
  assert.equal(scenario(data,()=>r,s=>body=s,()=>'',1),'估算經驗 25.0/分\n靈石 35.0/分')
  assert.match(body,/1,500 ・ 靈石 2,100/)
  assert.ok(body.includes(party?'經驗 800 ・ 靈石 900':'經驗 45 ・ 靈石 77'))
 }
})

test('單人與同行右上按鈕都開啟收益明細，換圖保留五分鐘平均，鎖屏回來重新取樣',()=>{
 const team=readFileSync(new URL('./adventure25.mjs',import.meta.url),'utf8')
 const entry=html.match(/<button id="yield84"[^>]*onclick="([^"]+)"/)[1]
 const meter=html.slice(html.indexOf('function sampleYield53('),html.indexOf('setInterval(',html.indexOf('function sampleYield53(')))
 for(const paired of [false,true]){
  const r={xp:10,stones:5},data={zone:1,idleLog28:r,adventure25:paired?{session:'Q',zone:1}:null}
  const doc={addEventListener(k,f){this[k]=f},createElement(){return {}}}
  let t=0,body,button
  const api=Function('document','Date','data','saveKey','idleLog28','show','btn',meter+';return {detail53,label53}')(doc,{now:()=>t},data,1,()=>r,x=>body=x,()=>'')
  api.label53();t=60000;r.xp+=500
  assert.match(api.label53(),/取樣中/)
  t+=10000;r.xp+=10
  assert.match(api.label53(),/60\.0\/分/)
  if(paired){
   assert.match(html,/rate53:label53,detail53,/)
   Function('document','actions','api',team.slice(team.indexOf('function button(label,fn)'),team.indexOf('function exit33()'))+team.match(/button\('收益明細'.*/)[0])(doc,{append:b=>button=b},api)
   button.onclick()
  }else Function('detail53',entry)(api.detail53)
  assert.match(body,/收益明細/)
  const zone=data.adventure25||data
  zone.zone++;t+=1000;r.xp+=300
  assert.match(api.label53(),/估算經驗/)
  t+=10000;api.label53();doc.visibilitychange();r.xp+=400
  assert.match(api.label53(),/取樣中/)
 }
})
