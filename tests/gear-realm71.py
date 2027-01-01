"""Isolated mobile gear UI regression. No real account or network requests."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse, unquote
import json,os

root=Path(__file__).resolve().parent.parent
html=(root/'index.html').read_text().replace('setInterval(()=>{pulse89()},60)','')
fixture=json.loads((root/'tests/party-character.json').read_text())
fixture.update(name='測試道友',xp=72000,realmIndex=2,realmSchema=11,seed=True)
def intercept(r):
    u=urlparse(r.request.url)
    if u.hostname!='game.test':return r.abort()
    if u.path in ['/','/index.html']:return r.fulfill(body=html,content_type='text/html')
    path=root/unquote(u.path.lstrip('/'))
    if path.is_file():return r.fulfill(path=path,content_type='text/javascript' if path.suffix=='.mjs' else None)
    return r.abort()

with sync_playwright() as s:
    engine=s.chromium.launch(executable_path=os.getenv('CHROMIUM_BIN','/usr/bin/chromium'),args=['--no-sandbox'])
    p=engine.new_page(viewport={'width':390,'height':844},is_mobile=True,device_scale_factor=2)
    errors=[]
    p.on('pageerror',lambda e: errors.append(e.message))
    p.route('**/*',intercept)
    p.add_init_script("sessionStorage.setItem('trial248','1');localStorage.setItem('wangu_xiantu_v2.ink2',JSON.stringify("+json.dumps(fixture)+"))")
    p.goto('https://game.test/',wait_until='domcontentloaded')
    p.evaluate('loginSlot(1)')
    # Use a synthetic inventory. No save calls or external connections are needed.
    result=p.evaluate("""()=>{
      const ok=(condition,message)=>{if(!condition)throw Error(message)}
      const sample=(q,name,v,n,slot=2)=>({id:crypto.randomUUID(),name,q,v,gearTier77:n,slot,mods:[],gearExp:0})
      const old=sample('史詩','紫電靴',5,0)
      const pick=sample('精良','乘風靴',6,2)
      const rare=sample('稀有','渡海履',6,2)
      const normal=sample('普通','踏雲靴',6,2)
      const legend=sample('傳說','雷霆靴',6,2)
      const set=sample('套裝','風行靴',6,2)
      data.items=[normal,pick,old,rare,set,legend].map(x=>tagGear(x))
      data.worn={2:old.id};data.slotForge30=[0,0,10,0,0,0,0]
      const raw=JSON.stringify(data.items)
      ok(value10(old,2)===59,'old +59')
      ok(value10(pick,2)===79.3,'new +79.30 '+value10(pick,2))
      ok(score66(rare)>score66(pick)&&score66(pick)>score66(normal),'quality scores')
      ok(sort188===true,'default score sort')
      current=1;tab188=1;panel(1,true)
      const panel71=document.createElement('div');panel71.innerHTML=equippedRow29(2);document.body.append(panel71)
      ok(panel71.querySelector('.gearQuality71').textContent==='史詩・紫電靴','equipped rarity')
      panel71.remove()
      findGear(2)
      const rows=[...D.querySelectorAll('.swapRow')].slice(1)
      const expected=data.items.filter(a=>!equipped(a)).sort(compare63)
      ok(rows.length===expected.length,'candidate count')
      ok(rows.every((row,i)=>row.innerText.includes(expected[i].name)),'score order')
      const colors=rows.map(row=>getComputedStyle(row.querySelector('.gearQuality71')).color)
      ok(new Set(colors).size===5,'5 rarity colors '+colors.join(','))
      ok(JSON.stringify(data.items)===raw,'read-only inventory unchanged')
      window.screenshotGear71=()=>findGear(2)
      return {colors,order:expected.map(a=>[a.q,a.name,score66(a)]),before:value10(old,2),after:value10(pick,2)}
    }""")
    print(json.dumps(result,ensure_ascii=False))
    if os.getenv('GEAR_SCREEN_DIR'):
        path=Path(os.environ['GEAR_SCREEN_DIR']);path.mkdir(parents=True,exist_ok=True)
        p.screenshot(path=str(path/'swap.png'))
    p.evaluate("""()=>{
      const row=[...D.querySelectorAll('.swapRow')].find(row=>row.textContent.includes('乘風靴'))
      row.querySelector('button').click()
      if(!D.querySelector('#detail223 h2 .gearQuality71'))throw Error('detail color')
      if(!D.textContent.includes('79.3'))throw Error('detail value')
    }""")
    if os.getenv('GEAR_SCREEN_DIR'):p.screenshot(path=str(path/'detail.png'))
    p.evaluate("""()=>{
      D.close();panel(3,true);tab=0;filter188=-1;part=0;panel(3,true)
      const scores=[...document.querySelectorAll('#bag223 .tile223>b')].map(x=>Number(x.textContent))
      if(scores.length!==5||scores.some((x,i)=>i&&x>scores[i-1]))throw Error('bag sort '+scores)
      const names=[...document.querySelectorAll('#bag223 .tile223 .gearQuality71')]
      if(names.length!==5||new Set(names.map(x=>getComputedStyle(x).color)).size!==5)throw Error('bag colors')
    }""")
    if os.getenv('GEAR_SCREEN_DIR'):p.screenshot(path=str(path/'bag.png'))
    assert not errors,errors
    print('PASS gear comparison, equipped, details and bag (390×844 Chromium)')
    engine.close()
