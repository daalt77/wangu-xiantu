import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
function part(a,b){
 const start=html.indexOf(a),end=html.indexOf(b,start)
 assert.ok(start>=0&&end>start,a)
 return html.slice(start,end)
}
function client(){
 const fight={paired:false,mode:0,hp:550,mate:0,foes:[{n:'燈影虎',v:324,max:340,cell:1}],ms:9000}
 const room={owner:'me',presence:{},live:{at:2000,session:'old',leaderId:'me',paused:true,p:{pilot:'me',fight,currentStage:4}}}
 const idle=()=>{}
 const c=vm.createContext({room,session:'a',uid:'me',rid:'123456',ready:false,connected:true,liveReady:false,paused:false,fault:'',until:0,was:false,document:{hidden:false},atGate:false,soloStart:false,actorKey:'',now:()=>3000,h:550,hpMax:()=>706,team:[{empty:true}],clock89:{ms:9000},current:0,draw:idle,renderTeam:idle,authOK:idle,importProgress:idle,collect:idle,restoreActor:()=>true,advanceShared:idle,replayFX:idle,check:assert.ok,save:()=>true,trail:[0,1,2,3],data:{},zone:3,world:0,battle:0,en:[],t:0,$:()=>null,starts:0})
 c.start=()=>{c.starts++;c.h=706}
 vm.runInContext(part(' const bound=()=>!!(uid&&rid)',' const label=')+part(' function remotePilot(',' function safeItem(')+part(' function apply(){\n  authOK()', ' // Fence every live')+';globalThis.block=blocked;globalThis.num=x=>x||0',c)
 return c
}
test('fresh solo room never replays the vacant slot or waits for guest after lease',()=>{
 const c=client()
 c.apply()
 assert.equal(c.h,550);assert.equal(c.block(),true)
 assert.doesNotMatch(c.battleLabel(),/隊友帶隊/)
 Object.assign(c,{ready:true,liveReady:true})
 Object.assign(c.room.live,{paused:false,session:'a'})
 c.until=16000
 c.apply();c.apply()
 assert.equal(c.starts,1);assert.equal(c.block(),false);assert.equal(c.battleLabel(),'')
 c.until=0;c.apply()
 assert.equal(c.h,706);assert.equal(c.block(),true);assert.doesNotMatch(c.battleLabel(),/隊友帶隊/)
})
test('guest join skips solo frames and only shows a live peer commanding a paired fight',()=>{
 const c=client(),r=c.room
 Object.assign(c,{ready:true,liveReady:true,actorKey:'peer'})
 r.guest='friend';r.presence.friend={b:true}
 c.team=[{friend:true,hp:320,max:600}]
 Object.assign(r.live,{leaderId:'friend',session:'b',paused:false})
 c.apply();assert.equal(c.h,550);assert.doesNotMatch(c.battleLabel(),/隊友帶隊/)
 r.live.p.pilot='friend';Object.assign(r.live.p.fight,{paired:true,mate:412,hp:280})
 c.apply();assert.equal(c.h,412);assert.equal(c.team[0].hp,280);assert.match(c.battleLabel(),/隊友帶隊/)
 r.presence={};assert.doesNotMatch(c.battleLabel(),/隊友帶隊/)
 r.live.p.pilot='me';c.showFight(r.live.p,true)
 assert.equal(c.h,280);assert.equal(c.team[0].hp,412)
})
