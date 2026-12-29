import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const src=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
test('舊房號同行跨層，收據更新前後同一筆經驗只算一次',()=>{
 const room={key:'party',builds:{b:JSON.stringify({xp:37060,realmIndex:1})},live:{at:0,paused:true,p:{},bank:{}}}
 const ctx={room,peer:()=> 'b',bound:()=>true,roomKey:'party',num:n=>n||0,clone:structuredClone,baseRate:()=>({xp:13/60,g:.2,d:0}),check:assert.ok}
 vm.runInNewContext([part(' const keys=[\'xp\'',' const roomId='),part(' function memberBuild(',' async function publish('),part(' let xpRaw32',' function preview19('),part(' function idleSeconds(',' function collect('),part('const gates=[','function realm242('),part('const increments179=','function converted179('),part('function floor73(','\n'),part('function progress63(','function drawXP63(')].join('\n'),ctx)
 const ctx32={t:28800000,ids:['a','b'],rows:[],actor:'a',sid:'a',joined:0,spans:[]}
 room.live=ctx.evolve(room.live,ctx32)
 const view=ctx.peerXP32()
 assert.equal(view.pending,6240)
 assert.match(ctx.progress63(1,view.xp).label,/300 \/ 6500/)
 const receipt248={key:room.key,xp:6240,g:5760,n:0,sand:0,seq:0}
 room.builds.b=JSON.stringify({xp:43300,realmIndex:1,receipt248})
 assert.equal(ctx.peerXP32().xp,view.xp)
 assert.equal(ctx.peerXP32().pending,0)
 const row={no:1,to:'b',xp:30,g:3,sand:0,ms:5000}
 for(let i=0;i<2;i++)room.live=ctx.evolve(room.live,{...ctx32,rows:[row]})
 assert.equal(ctx.peerXP32().pending,30)
 room.key='other'
 assert.equal(ctx.peerXP32(),null)
})
