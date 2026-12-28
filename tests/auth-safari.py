"""Offline login-gate tests. Serve the actual Party246 closure with fake Firebase ES modules."""
import asyncio
import os
from pathlib import Path
from playwright.async_api import async_playwright

source = Path('index.html').read_text()
party = source[source.index('const Party246='):source.index('const cloudMode=')]
assert 'signInWithRedirect' not in party and 'getRedirectResult' not in party
assert 'signInWithPopup' in party
p0 = 'function verifyPersonal(' in party
page_html = """<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<section id=gate></section><script>
let data={},atGate=false,echo86=false,busy=false,expectedSave=null
const FIREBASE_CONFIG={projectId:'demo-test'},$=id=>document.getElementById(id)
const gateTitle220=()=>'<div>',btn=(t,fn)=>'<button onclick="'+fn+'">'+t+'</button>'
const parseSlot=()=>null,loginSlot=async()=>{window.entered++},openGate=()=>{window.local=true}
window.calls=[];window.entered=0
window.user={uid:'demo',providerData:[{providerId:'google.com'}]}
window.mode=location.hash.slice(1)
window.respond=(stage,result)=>{
 calls.push(stage)
 if(mode===stage||(mode==='restore-save'&&stage==='save'))return new Promise(resolve=>{window.finish=()=>resolve(result)})
 if(mode==='restore-error'&&stage==='ready')throw {code:'auth/network-request-failed',message:'DO_NOT_LOG'}
 if(mode==='invalid'&&stage==='save')return {data:()=>({state:'bad'})}
 if(mode==='denied'&&stage==='save')throw {code:'permission-denied',message:'DO_NOT_LOG'}
 return result
}
if(mode==='blocked-storage')Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('DO_NOT_LOG','SecurityError')}})
else sessionStorage.setItem('cloud248','demo')
</script><script>""" + party + """Party246.boot()</script>"""
modules = {
    'app': "if(mode==='sdk')await new Promise(()=>{});export const initializeApp=()=>({})",
    'auth': """
      const auth={currentUser:['restored','restore-save'].includes(mode)?user:null,authStateReady:()=>respond('ready')}
      export const browserLocalPersistence={type:'LOCAL'},getAuth=()=>auth
      export function setPersistence(a,p){
        if(a!==auth||p!==browserLocalPersistence)throw Error('persistence')
        return respond('persistence')
      }
      export class GoogleAuthProvider{setCustomParameters(){}}
      export function signInWithPopup(){
        calls.push(navigator.userActivation.isActive?'gesture':'no-gesture')
        if(mode.startsWith('auth/'))throw {code:mode,message:'DO_NOT_LOG'}
        auth.currentUser=user
        return respond('popup',{user})
      }""",
    'firestore': """
      export const getFirestore=()=>({}),doc=(db,path,id)=>{calls.push(path+'/'+id);return {}}
      export const getDocFromServer=()=>respond('save',{data:()=>undefined})
      export const setDoc=()=>calls.push('write'),runTransaction=setDoc
    """,
    'database': "export const getDatabase=()=>({}),set=()=>calls.push('room-write')",
}
async def test(browser,case):
    p=await browser.new_page(viewport={'width':390,'height':844})
    errors=[]
    p.on('pageerror',lambda error:errors.append(str(error)))
    async def route(r):
        url=r.request.url
        if url.startswith('https://game.test/'):
            return await r.fulfill(body=page_html,content_type='text/html')
        if 'firebasejs/' in url:
            key=url.rsplit('firebase-',1)[1][:-3]
            return await r.fulfill(body=modules[key],headers={'Access-Control-Allow-Origin':'*'},content_type='text/javascript')
        await r.abort()
    await p.route('**/*',route)
    await p.goto('https://game.test/#'+case,wait_until='domcontentloaded')
    button=p.locator('#login248')
    await p.wait_for_function("entered || !document.querySelector('#login248').disabled",timeout=14000)
    if case=='restored':
        assert await p.evaluate("entered===1 && calls.join(',')==='persistence,ready,players/demo,save'")
    else:
        if case not in ['sdk','ready','persistence','blocked-storage','restore-error','restore-save']:
            await button.click()
            await p.wait_for_function("!document.querySelector('#login248').disabled",timeout=14000)
        text=await p.locator('#auth248').inner_text()
        expected={'invalid':'save/invalid','restore-error':'auth/network-request-failed','denied':'permission-denied','blocked-storage':'auth/web-storage-unsupported'}.get(case,case if case.startswith('auth/') else 'auth/timeout')
        assert expected in text and 'DO_NOT_LOG' not in text,(case,text)
        assert await button.inner_text()=='重試登入'
        assert await button.get_attribute('aria-busy') is None
        assert await p.get_by_text('本機單機試玩',exact=True).is_visible()
        if case in ['ready','persistence','popup','save','restore-save']:
            await p.evaluate('finish()')
            await p.wait_for_timeout(150)
        assert await p.evaluate("!entered && !calls.some(x=>['write','room-write','no-gesture'].includes(x))"),(case,await p.evaluate('calls'))
        if case in ['popup','ready','persistence']:
            assert not await p.evaluate("calls.includes('save')")
        if case in ['auth/popup-blocked','auth/popup-closed-by-user','popup','denied','save','invalid','restore-save']:
            await p.evaluate("mode='success'")
            await button.click()
            await p.wait_for_function("entered===1",timeout=2500)
            if case=='restore-save':
                assert await p.evaluate("calls.filter(x=>x==='save').length===2 && !calls.includes('popup')")
            else:
                assert await p.evaluate("calls.includes('gesture') && !calls.includes('no-gesture')")
    assert not errors,(case,errors)
    await p.close()
    print('PASS',browser.browser_type.name,case,flush=True)

async def partial_page(browser):
    """Stop the response just after the inline boot shell, before any game code."""
    p=await browser.new_page(viewport={'width':390,'height':844})
    early=source.split('<script type="application/octet-stream"',1)[0]
    assert 'physiques-20526e.js' not in source
    await p.route('**/*',lambda r:r.fulfill(body=early,content_type='text/html'))
    await p.goto('https://game.test/')
    assert await p.locator('#startupText').is_visible()
    await p.get_by_text('重試',exact=True).wait_for(timeout=12500)
    assert 'startup/timeout' in await p.locator('#startupText').inner_text()
    await p.get_by_text('本機單機試玩',exact=True).click()
    # When the rest arrives, bypass Auth and enter only the local slot selector.
    await p.add_script_tag(content=page_html.split('<script>',1)[1].split('</script>',1)[0])
    await p.evaluate("sessionStorage.removeItem('cloud248')")
    await p.add_script_tag(content=party+';Party246.boot()')
    assert await p.evaluate("window.local && !calls.length && !document.querySelector('#startup')")
    await p.close()
    print('PASS',browser.browser_type.name,'partial-page',flush=True)

async def full_page(browser):
    """A signed-in user times out. Ignore a late server result after selecting trial."""
    p=await browser.new_page(viewport={'width':390,'height':844},is_mobile=True)
    errors=[]
    p.on('pageerror',lambda error:errors.append(str(error)[:100]))
    await p.add_init_script("""window.calls=[];window.mode='restored'
      window.user={uid:'demo',providerData:[{providerId:'google.com'}]}
      window.respond=(stage,result)=>{
        calls.push(stage)
        if(stage==='save')return new Promise(resolve=>{window.finish=()=>resolve(result)})
        return result
      }""")
    async def route(r):
        url=r.request.url
        if url=='https://game.test/':
            return await r.fulfill(body=source,content_type='text/html')
        if url.startswith('https://www.gstatic.com/firebasejs/'):
            key=url.rsplit('firebase-',1)[1][:-3]
            return await r.fulfill(body=modules[key],headers={'Access-Control-Allow-Origin':'*'},content_type='text/javascript')
        # Keep all network, including images and real Firebase endpoints, offline.
        await r.abort()
    await p.route('**/*',route)
    await p.goto('https://game.test/',wait_until='domcontentloaded',timeout=60000)
    await p.get_by_text('重試登入',exact=True).wait_for(timeout=14500)
    msg=await p.locator('#auth248').inner_text()
    assert 'Firestore' in msg and 'auth/timeout' in msg,msg
    assert await p.evaluate("!cloud245.loading && !document.querySelector('#startup')")
    await p.get_by_text('本機單機試玩',exact=True).click()
    await p.evaluate('finish()')
    await p.wait_for_timeout(250)
    assert '本機存檔' in await p.locator('#gate').inner_text()
    assert await p.evaluate("""calls.join(',')==='persistence,ready,players/demo,save'
        && !sessionStorage.getItem('cloud248') && !localStorage.getItem('wangu_xiantu_v2.g248.demo.ink2')""")
    assert not errors,errors
    await p.close()
    print('PASS',browser.browser_type.name,'full-page-late-save',flush=True)

async def main():
    async with async_playwright() as pw:
        for engine in os.environ.get('ENGINES','webkit chromium').split():
            options={'executable_path':os.environ['WEBKIT_BIN']} if engine=='webkit' and 'WEBKIT_BIN' in os.environ else {}
            if engine=='chromium':options={'executable_path':'/usr/bin/chromium','args':['--no-sandbox']}
            b=await getattr(pw,engine).launch(**options)
            try:
                await asyncio.gather(partial_page(b),full_page(b),test(b,'restore-save'),test(b,'restore-error'),test(b,'invalid'))
                for cases in [('sdk','persistence','ready','popup','save'),('auth/popup-blocked','auth/popup-closed-by-user','auth/network-request-failed','denied','blocked-storage','restored')]:
                    await asyncio.gather(*(test(b,x) for x in cases))
            finally:
                await b.close()
asyncio.run(main())
