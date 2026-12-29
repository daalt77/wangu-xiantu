"""Run only against the demo-party loopback emulators. See docs/party-sync.md."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from uuid import uuid4
from urllib.request import Request, urlopen
import time
import json, os, re
RUN=uuid4().hex[:10]
SDK=Path(os.environ.get('PARTY_SDK','/tmp/p0/bridge.bundle.js')).read_text()
html=Path('index.html').read_text()
html=re.sub(r'const mod=await waitFor\(.*firebasejs.*','const mod=window.testModules',html)
assert 'const mod=window.testModules' in html
html=html.replace("return {summary:label,", """return {
 test:{cursor,verifyPersonal,verifyRoom,noRollback,evolve,get:()=>({rid,rev,connected,liveReady,ready,dirty,written,fault,warning,leader:leader(),peer:peer(),running:!!running,was,paused,session,ui:diagnostic(),xp:data.xp,team:team[0]?.state?.data?.name,hero:data.name,items:data.items.length,g:data.g,mat:data.mat,seq:data.claim248?.seq}),
 pump,apply,collect,checkpoint,progress,local:()=>clone(data),setPaused:v=>paused=v},summary:label,""")
html=html.replace('Party246.boot()','window.gameLoaded=true')
html=html.replace('function pulse89(){','function pulse89(){if(window.freezeFight)return')

fixture=Path('tests/party-character.json')
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
class Game(BaseHTTPRequestHandler):
 def log_message(self,*args): pass
 def do_GET(self):
  path=self.path.split('?')[0]
  if path=='/':content,kind=html.encode(),'text/html; charset=utf-8'
  elif path in ['/wangu.woff','/release.json']:content,kind=Path(path[1:]).read_bytes(),'font/woff' if path.endswith('woff') else 'application/json'
  else:self.send_response(204);self.end_headers();return
  self.send_response(200);self.send_header('Content-Type',kind);self.send_header('Content-Length',str(len(content)));self.end_headers();self.wfile.write(content)
webserver=ThreadingHTTPServer(('127.0.0.1',0),Game)
Thread(target=webserver.serve_forever,daemon=True).start()
s=sync_playwright().start()
browser=s.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-background-timer-throttling'])
errors=[]
def state(page):
 return page.evaluate('Party246.test.get()')
def wait(page,expr,timeout=20000):
 try:page.wait_for_function('()=>{const v=Party246.test.get();return '+expr+'}',timeout=timeout)
 except:
  print('TIMEOUT',expr,state(page),page.evaluate("document.getElementById('auth248')?.innerText"))
  raise
def load(id,initial=None):
 p=browser.new_page(viewport={'width':390,'height':844})
 def error(e):
  print(id,'ERR',str(e)[:300]);errors.append(str(e))
 p.on('pageerror',error)
 p.on('console',lambda msg:print(id,msg.text[:650]) if msg.type in ['error','warning'] and 'WebGL' not in msg.text else None)
 p.on('dialog',lambda d:(print('dialog',d.message[:80]),d.dismiss()))
 p.add_init_script('window.freezeFight=true;window.testID='+json.dumps(id)+';sessionStorage.setItem("cloud248",window.testID)')
 if initial:p.add_init_script("if(!localStorage.length)localStorage.setItem('wangu_xiantu_v2.g248.'+window.testID+'.ink2',JSON.stringify("+json.dumps(initial)+"))")
 p.goto('http://127.0.0.1:'+str(webserver.server_port)+'/',wait_until='domcontentloaded')
 p.add_script_tag(content=SDK)
 return p
def fixture_for(name,xp):
 a=json.loads(fixture.read_text())
 a.update(name=name,xp=xp,base248=1,dirty248=False,room248='',realmIndex=0)
 return a
def boot(p):
 p.evaluate('Party246.boot()')
 wait(p,'v.ready || !!v.fault || !!document.getElementById("retry248")')
def player(id,name,xp):
 a=fixture_for(name,xp)
 p=load(id,a)
 p.evaluate("""async a=>{await q.seed(a);localStorage.setItem('wangu_xiantu_v2.g248.'+window.testID+'.ink2',JSON.stringify(a))}""",a)
 boot(p)
 return p
def reload(p):
 p.reload(wait_until='domcontentloaded')
 p.add_script_tag(content=SDK)
 boot(p)
def sync(p):
 p.evaluate('Party246.test.pump()')
 wait(p,'!v.running')
def report(title,*pages):
 print(title, [state(p) for p in pages])
def check(cond,title):
 assert cond,title
 print('PASS',title)
A='A'+RUN;B='B'+RUN
a=player(A,'道友甲',606)
print('a',state(a))
a.evaluate("Party246.open('create')")
wait(a,'v.liveReady && v.leader')
room=state(a)['rid']
print('room created',room)
b=player(B,'道友乙',96)
# Simulate a committed join whose response never reached the guest's UI.
b.evaluate("id=>q.reserve(id)",room)
before_retry=a.evaluate("id=>q.read(id)",room)
b.evaluate("""async id=>{partnerMenu();document.querySelector('#room246').value=id;await Party246.open('join')}""",room)
wait(b,'v.liveReady && v.team==="道友甲"')
wait(a,'v.team==="道友乙"')
report('joined',a,b)
after_retry=b.evaluate("id=>q.read(id)",room)
check(all(after_retry[k]==before_retry[k] for k in ['owner','guest','joined','key']) and after_retry['guest']==B,
      'lost join response recovers without replacing either member or joined timestamp')
checks=a.evaluate("""async id=>{
 const r=await q.read(id),p=Party246.test,x=p.local(),b=structuredClone(x)
 const codes=[]
 function expect(code,fn){try{fn()}catch(e){if(e.code===code){codes.push(code);return}throw e}throw Error('expected '+code)}
 b.xp=96;expect('progress-regression',()=>p.noRollback(b,x))
 b.xp=x.xp;expect('progress-regression',()=>p.noRollback(b,{...x,crowns:[0]}))
 const low={...x,xp:96}
 expect('snapshot-ahead',()=>p.verifyPersonal(r,testID,low))
 const key=r.key,c={key,xp:8,g:3,n:0,sand:0,seq:1}
 const l={bank:{[testID]:{...c,seq:2}}}
 expect('item-gap',()=>p.cursor(l,r,testID,{claim248:c}))
 expect('ack-conflict',()=>p.cursor(l,{...r,acks:{[testID]:2}},testID,{claim248:c}))
 expect('receipt-ahead',()=>p.cursor({...l,receipts:{[testID]:{...c,xp:9}}},r,testID,{claim248:c}))
 const ctx={ids:[r.owner,r.guest],t:r.live.at+1000,rows:[{no:1,to:r.guest,xp:11,g:3,sand:1,ms:9000,item:{name:'甲'}}],final:false,sendOnly:true,actor:r.owner,sid:'test',spans:[]}
 const once=p.evolve(r.live,ctx),twice=p.evolve(once,ctx)
 if(JSON.stringify(once)!==JSON.stringify(twice))throw Error('duplicate outbox')
 return codes
}""",room)
check(len(checks)==6,'old save, lower stage, newer snapshot, missing item, ack/receipt conflicts and outbox replay')
check(state(a)['leader']!=state(b)['leader'],'single leader and both characters')
def victory(p):
 p.evaluate("""()=>{if(!Party246.leader())throw Error('no leader')
  battle=0;clock89.ms=36000;end=false;en.forEach(x=>x.v=0);h=hpMax()
  const item={id:'sim-'+crypto.randomUUID(),name:'試煉劍',slot:0,v:5,q:'普通',mods:[]}
  receive(item);data.xp+=9;data.g+=8;data.mat+=2;data.wins++
  const mats=[1,0,1,0,1,0]
  grantMaterials(mats);Party246.win(item,9,{coins:8,sand:2},mats);save()
 }""")
 sync(p)
def values(p):
 v=state(p);return [v[k] for k in ['xp','g','mat','items']]
if os.getenv('EXIT_TESTS'):
 def leave(p,dissolve=False):
  return p.evaluate('d=>{window.confirm=()=>true;return Party246.leave(d)}',dissolve)
 def server(p):return p.evaluate('q.get().then(x=>x.state)')
 def joined():
  a.evaluate("Party246.open('create')")
  wait(a,'v.liveReady && v.leader')
  rid=state(a)['rid']
  b.evaluate("""async id=>{partnerMenu();document.querySelector('#room246').value=id;await Party246.open('join')}""",rid)
  wait(b,'v.liveReady && !!v.team')
  wait(a,'!!v.team')
  return rid
 def cleared(p):
  wait(p,'!v.rid&&!v.team&&!v.fault&&!data.pendingSettlement?.length&&!data.dirty248',40000)
 def testExit():
  check(not leave(b,True),'guest cannot dissolve in UI')
  check(b.evaluate("id=>q.write(id,'closed',true).then(()=>false,()=>true)",room),'RTDB denies guest close')
  check(leave(b),'online guest left')
  cleared(a);cleared(b)
  # Craft on the detached player's save, check the Firestore record and simulate a failed transaction.
  peer_before=server(a)
  crafted=b.evaluate('''async ()=>{
    const base=gearBases[0]
    const item=bindBase(tagGear({name:base.baseName,slot:0,v:0,q:'普通',weaponSchool:base.weaponSchool}),base)
    receive(item);data.forgeMaterials=[5,4,0,0,0,0];save()
    await Party246.test.checkpoint()
    panel(3);sel=item.id;forgeMenu()
    const rev=(await q.get()).revision,serial=craftSerial
    document.querySelector('#craftSteps').value='5'
    const first=applyCraft(0,serial),next=applyCraft(0,serial)
    const result=await first
    const after=await q.get()
    D.close();panel(0)
    return result&&!next&&after.revision===rev+1&&after.state.items.some(x=>x.id===item.id&&x.craftProtected)&&
      after.state.forgeMaterials[0]===data.forgeMaterials[0]&&after.state.forgeMaterials[0]<5
  }''')
  check(crafted and server(a)['items']==peer_before['items'],'one batch one revision, no peer inventory writes')
  check(not server(a)['room248'] and not server(b)['room248'],'both solo without deleting either character')
  r=a.evaluate("id=>q.read(id)",room)
  check('closed' not in r and len(r['exits'])==2,'exit is independent of dissolution')
  rid=joined()
  b.evaluate('q.offline()')
  wait(b,'!v.connected')
  old=server(b)
  victory(a)
  check(leave(a),'owner leaves with guest offline')
  wait(a,'!v.rid && data.pendingSettlement?.[0]?.confirmed',35000)
  check(server(b)==old,'offline peer permanent save untouched')
  b.evaluate('q.online()')
  cleared(b);cleared(a)
  after=server(b)
  check(after['xp']>=old['xp']+9 and after['g']>=old['g']+8 and len(after['items'])==len(old['items'])+1,'offline rewards settled')
  check(after['forgeMaterials'][0]==old['forgeMaterials'][0]+1,'offline material delivery')
  reload(b)
  check(not state(b)['rid'] and len(server(b)['items'])==len(after['items']),'reload solo without duplicate')
  rid=joined()
  b.evaluate("""()=>{const f=testModules[2];window.orig=f.runTransaction;f.runTransaction=async()=>{throw {code:'permission-denied'}}}""")
  victory(a)
  wait(b,'!!v.fault')
  b.evaluate('q.offline();busy=true')
  check(leave(b),'can exit during fault, offline and busy')
  b.evaluate('busy=false;Party246.afterAction()')
  check(b.evaluate("!Party246.bound()&&!Party246.blocked()&&!!data.pendingSettlement.length&&!team[0]?.friend"),'solo battle resumed with pending settlement')
  reload(b)
  cleared(a);cleared(b)
  check(len(server(b)['items'])==len(after['items'])+1,'failure then login credits item once')
  check(server(b)['forgeMaterials'][0]==after['forgeMaterials'][0]+1,'failed transaction then login credits materials once')
  rid=joined()
  check(leave(a,True),'owner dissolves')
  cleared(a);cleared(b)
  check(a.evaluate("id=>q.read(id).then(r=>!!r.closed)",rid),'owner close committed')
  rolled=b.evaluate('''async ()=>{
   panel(3)
   const a=data.items.find(x=>x.craftProtected)
   sel=a.id;data.forgeMaterials[5]=2;save()
   await Party246.test.checkpoint()
   const before=JSON.stringify([a,data.forgeMaterials]),old=await q.get()
   const f=testModules[2],original=f.runTransaction
   f.runTransaction=async()=>{throw {code:'permission-denied'}}
   forgeMenu(5)
   try{
    const result=await applyCraft(5,craftSerial)
    return !result&&JSON.stringify([selected(),data.forgeMaterials])===before&&(await q.get()).revision===old.revision
   }finally{f.runTransaction=original}
  }''')
  check(rolled,'denied craft restores equipment and materials')
  wait(b,'!v.fault && v.ready',35000)
  check(not state(b)['rid'],'transient write failure auto recovers without rejoining')
  check(not errors,'no uncaught exit errors')
 testExit()
 browser.close();s.stop();webserver.shutdown()
 raise SystemExit()
def diff(x,y):
 return [i-j for i,j in zip(x,y)]
def roomdata(p):
 return p.evaluate('id=>q.read(id)',room)
def server(p):
 return p.evaluate('q.get()')['state']
firstA=values(a);firstB=values(b)
victory(a)
wait(b,'v.seq===1 && !v.running')
sync(b)
check(diff(values(a),firstA)==diff(values(b),firstB)==[9,8,2,1],'two online players each receive 100%')
check(server(b)['forgeMaterials']==server(a)['forgeMaterials']==[1,0,1,0,1,0],'independent material grants')
check(server(b)['claim248']['seq']==roomdata(a)['acks'][B]==1,'durable save before ack')
b.evaluate('Party246.pause()')
wait(a,"v.ui.includes('道友離線') && !!v.team")
victory(a)
victory(a)
r=roomdata(a)
check(r['live']['bank'][B]['seq']==3 and len(r['live']['bank'][B]['items'])==2,'offline member and two pending drops retained')
b.evaluate('Party246.resume()')
wait(b,'v.liveReady && v.seq===3 && !v.running')
sync(b)
check(diff(values(b),firstB)==[27,24,6,3],'background return gets each pending item once')
a.evaluate('Party246.pause()')
wait(b,'v.leader && !v.running')
check(not state(a)['leader'],'leader handoff')
victory(b)
a.evaluate('Party246.resume()')
wait(a,'v.liveReady && v.seq===1 && !v.running')
check(diff(values(a),firstA)==[36,32,8,4],'former leader collects after handoff')
b.evaluate('q.offline()')
wait(b,'!v.connected')
check(not state(b)['leader'] and state(a)['team']=='道友乙','network partition keeps last valid member')
b.evaluate('q.online()')
wait(b,'v.liveReady && !v.running')
sync(b)
check(state(a)['leader']!=state(b)['leader'],'reconnect no dual leader')
report('state',a,b)
# Both offline. Move only the emulator's last paused timestamp back one minute.
for p in (a,b):p.evaluate('Party246.pause()')
snap=roomdata(a)
check(snap['live']['paused'],'both paused')
beforeA=values(a);beforeB=values(b)
old_claims={player:page.evaluate('Party246.test.local().claim248') for page,player in [(a,A),(b,B)]}
old_bank=snap['live']['bank']
# Backdate the fixture using only the local emulator's admin endpoint.
# All gameplay writes below still use the two regular Google test identities.
stamp=int(time.time()*1000)
url='http://127.0.0.1:9900/rooms/'+room+'.json?ns=demo-party-default-rtdb'
patch={'joined':stamp-90000,'live/at':stamp-60000}
with urlopen(Request(url,method='PATCH',headers={'Authorization':'Bearer owner'},data=json.dumps(patch).encode()),timeout=5) as response:
 assert response.status==200
a.evaluate('Party246.resume()')
wait(a,'v.liveReady && v.leader && !v.running')
snap=roomdata(a)
bank=snap['live']['bank']
print('bank',bank[A]['xp'],bank[B]['xp'],state(a)['ui'])
# Preserve fractional earnings from previous short interruptions and actual emulator latency.
delta=lambda player,k:bank[player][k]-old_bank[player][k]
check(all(4.8<=delta(i,'xp')<6 and 8<=delta(i,'g')<10 for i in (A,B)) and
      abs(delta(A,'xp')-delta(B,'xp'))<1e-6,'first reconnect settles two offline balances')
b.evaluate('Party246.resume()')
wait(b,'v.liveReady && !v.running')
sync(a);sync(b)
due=lambda i:[int(bank[i][k])-old_claims[i][k] for k in ('xp','g')]
check(diff(values(a),beforeA)[:2]==due(A) and diff(values(b),beforeB)[:2]==due(B),'second player collects once')
stable=values(b)
sync(b);sync(b)
check(values(b)==stable,'heartbeat replay has no extra reward')
# Fail only the RTDB step after Firestore committed a win. The old leader
# must replay its durable outbox after a different player took over.
before_cut=roomdata(a)
old_seq=before_cut['live']['bank'][B]['seq']
old_sent=before_cut['live']['sent'][A]
old_items=state(b)['items']
a.evaluate("""()=>{const m=testModules[3],original=m.runTransaction;
 m.runTransaction=(path,...args)=>{
  if(path.key==='live')throw Object.assign(Error('test interruption'),{code:'PERMISSION_DENIED'})
  return original(path,...args)
 }}""")
victory(a)
wait(a,'!!v.fault')
check(len(server(a)['dispatch248']['rows'])==1 and roomdata(b)['live']['sent'][A]==old_sent,
      'RTDB failure after Firestore commit preserves unsent victory')
wait(b,'v.leader && !v.running',30000)
reload(a)
wait(a,'v.liveReady && !v.running')
sync(b)
wait(a,'v.leader && !v.running',26000)
wait(b,'v.seq==='+str(old_seq+1)+' && !v.running')
sync(a);sync(b)
after_cut=roomdata(b)
check(after_cut['live']['sent'][A]==old_sent+1 and state(b)['items']==old_items+1
      and after_cut['live']['bank'][B]['seq']==old_seq+1 and not server(a)['dispatch248']['rows'],
      'interrupted leader hands off and delivers one saved win exactly once')
# The leader alone finishes the current territory. The follower never runs the battle.
a.evaluate('''()=>{data.passes74??={};data.passes74[data.zone]=5;data.crowns.push(data.zone);save()}''')
sync(a)
wait(b,"v.liveReady && done186() && !v.running")
b.evaluate('Party246.requestNext()')
wait(a,'data.zone===trail[1] && !v.running')
wait(b,'data.zone===trail[1] && !v.running')
check(all(p.evaluate('cleared74(trail[0])===5 && data.crowns.includes(trail[0])') for p in (a,b)), 'one clear unlocks next territory and follower can advance both')
valid=roomdata(a)['builds'][B]
b.evaluate("id=>q.write(id,'builds/'+testID,'broken-json')",room)
wait(a,'!!v.warning')
check(state(a)['team']=='道友乙' and state(a)['peer']==B,'malformed snapshot retains member')
b.evaluate("([id,s])=>q.write(id,'builds/'+testID,s)",[room,valid])
b.evaluate('Party246.pause()')
saved=server(b)
b.close()
a.evaluate('window.freezeFight=false')
b=load(B)
with b.expect_navigation(wait_until='domcontentloaded',timeout=28000):
 b.evaluate('()=>{void Party246.boot()}')
b.add_script_tag(content=SDK)
boot(b)
wait(b,'v.liveReady && !!v.team && !v.running')
a.evaluate('window.freezeFight=true')
wait(a,'!busy')
sync(a);sync(b)
bank=roomdata(a)['live']['bank'][B]
growth=int(bank['xp'])-saved['claim248']['xp']
print('live join',stable,values(b),'bank xp delta',growth)
check(state(b)['rid']==room and state(b)['xp']==saved['xp']+growth and state(b)['seq']==bank['seq'] and state(b)['items']>=len(saved['items']),'new browser restores same room without invitation')
check(b.evaluate('data.zone===trail[1] && routeOpen(data.zone) && document.querySelector("#peer93").hidden===false'),'relogin during active leadership retains map and peer')
# Another device with the same account takes over using Firestore's latest revision.
new=load(B,server(b))
boot(new)
wait(new,'v.liveReady && !v.running')
wait(b,'!!v.fault')
check('session-replaced' in state(b)['fault'] and not state(b)['leader'],'older online session fenced')
b.close();b=new
# Permanent-save failure after collection must not advance the acknowledgement.
sync(b)
old=server(b);before=roomdata(a)['acks'][B]
b.evaluate("""()=>{const f=testModules[2];f.runTransaction=async()=>{throw Object.assign(Error('PRIVATE_TOKEN_DO_NOT_LOG'),{code:'permission-denied'})}}""")
victory(a)
wait(b,'!!v.fault')
raw=roomdata(a)
check(raw['acks'][B]==before and 'i'+str(before+1) in raw['live']['bank'][B]['items'] and server(b)['xp']==old['xp'],'failed checkpoint leaves item in bank and old save untouched')
check('permission-denied' in state(b)['ui'] and 'checkpoint' in state(b)['ui'] and 'PRIVATE_TOKEN' not in state(b)['ui'],'actionable redacted error')
reload(b)
wait(b,'v.liveReady && !v.running')
sync(b)
check(server(b)['xp']==old['xp']+9 and state(b)['seq']==before+1 and state(b)['items']==len(old['items'])+1,'reload reconciles dirty cache once')
sync(a);sync(b)
# A stale Firestore writer is rejected even before the room reports a new session.
future=server(b)
future.update(base248=future['base248']+1,xp=future['xp']+7,commit248='newer')
b.evaluate('a=>q.seed(a)',future)
b.evaluate('()=>{data.xp++;save()}')
sync(b)
check('revision-conflict' in state(b)['fault'] and server(b)['xp']==future['xp'],'stale transaction cannot overwrite permanent save')
reload(b)
check('revision-conflict' in state(b)['fault'] and server(b)['xp']==future['xp'],'stale dirty login preserved for recovery')
check(server(b)['items']==future['items'],'rejected device never removes equipment')
a.evaluate('Party246.pause()')
a.evaluate("()=>{testModules[2].getDocFromServer=()=>new Promise(()=>{});Party246.resume()}")
wait(a,"v.fault.includes('deadline-exceeded')",32000)
check(not state(a)['leader'] and state(a)['team']=='道友乙','timeout suspends writes and retains teammate')
check(not errors,'no uncaught script errors')
browser.close();s.stop();webserver.shutdown()
