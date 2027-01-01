import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import {delta} from './adventure25.mjs'
const html=readFileSync(new URL('./adventure25.mjs',import.meta.url),'utf8')
const connect=html.slice(html.indexOf('export function connect(api)'),html.length).replace('export function','function')
const flush=()=>new Promise(resolve=>setImmediate(resolve))

test('鎖屏後回到背包，即使報告彈窗開著也會重連入帳，重讀不重複發獎',async()=>{
 const doc={hidden:true,addEventListener(key,cb){this[key]=cb},removeEventListener(){},getElementById:id=>id==='pop'?dialog:{hidden:true}}
 const dialog={open:true},main={classList:{contains:()=>true}},note={},arena={dataset:{}},actions={dataset:{},querySelector:()=>null}
 const root={querySelector:key=>({'.notify21':note,'.screen':arena,section:actions}[key]),closest:()=>main}
 let timer,fetches=0,lock=false,actualXP=0,stones=0,receipt={session:'a',xp:0,stones:0,drops:0,loot:{}}
 const v={...receipt,xp:1260,stones:1000,code:'team',seq:2,fight:{slot:0}}
 const ctx={Date,document:doc,css:'',layout:'',performance:{now:()=>0},MutationObserver:class{observe(){}disconnect(){}},
  setTimeout:cb=>timer=cb,clearTimeout:()=>{timer=null},setInterval:()=>1,clearInterval(){},AbortSignal,delta,cadence35:()=>1000,
  fetch:async()=>{fetches++;return {ok:true,json:async()=>v}}}
 vm.runInNewContext(connect,ctx)
 const api={root,url:'https://invalid.example',load:()=>receipt,credentials:async()=>'',signature:()=>'',refresh:async()=>({}),canSync72:()=>!lock,
  apply:async(value,diff)=>{const r=diff(receipt,value);actualXP+=r.xp;stones+=r.stones;receipt=value}}
 const stop=ctx.connect(api)
 try{
  assert.equal(fetches,0)
  doc.hidden=false;doc.visibilitychange();await flush()
  assert.equal(fetches,1);assert.equal(actualXP,1260);assert.equal(stones,1000);assert.ok(root.receiptAt72)
  await timer();await flush();assert.equal(fetches,2);assert.equal(actualXP,1260)
  lock=true;await timer();await flush();assert.equal(fetches,2)
  lock=false;await timer();await flush();assert.equal(fetches,3);assert.equal(actualXP,1260)
  doc.hidden=true;doc.visibilitychange();assert.equal(timer,null)
 }finally{stop()}
})
