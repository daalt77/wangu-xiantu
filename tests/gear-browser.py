"""Offline full game tests. Set WEBKIT_BIN and CHROMIUM_BIN to use custom binaries."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse, unquote
import json,os
html=Path('index.html').read_text().replace('Party246.boot()', 'Party246.trial()').replace('setInterval(()=>{pulse89()},60)','')
seed=json.loads(Path('tests/party-character.json').read_text())
def old(slot,name):
 return dict(id='same',q='精良',name=name,slot=slot,v=8,mods=[['crit',3]])
seed.update(name='道友甲',xp=606,seed=True,items=[old(3,'碧泉佩'),old(0,'古琴'),old(5,'法鈴')],worn={'0':'same','3':'same','5':'same','6':'same'},stash=[old(4,'玉戒')])
def intercept(r):
 if r.request.url=='https://game.test/':return r.fulfill(body=html,content_type='text/html')
 if r.request.url.startswith('https://game.test/'):
  path=Path(unquote(urlparse(r.request.url).path).lstrip('/'))
  if path.is_file():return r.fulfill(path=path)
 return r.abort()
with sync_playwright() as s:
 for browser in [s.chromium,s.webkit]:
  if os.getenv('ONLY') and os.getenv('ONLY')!=browser.name:continue
  engine=browser.launch(executable_path=os.getenv(browser.name.upper()+'_BIN'),args=['--no-sandbox'] if browser==s.chromium else [])
  p=engine.new_page(viewport={'width':390,'height':844},is_mobile=True)
  errors=[]
  p.on('pageerror',lambda e: (errors.append(str(e)[:130]),print(e.stack[:350])))
  p.on('console',lambda m:print(m.text[:180]) if m.type=='log' else None)
  p.add_init_script("if(!localStorage.length)localStorage.setItem('wangu_xiantu_v2.ink2',JSON.stringify("+json.dumps(seed)+"))")
  p.route('**/*',intercept)
  p.goto('https://game.test/',wait_until='domcontentloaded')
  assert not errors
  p.evaluate('loginSlot(1)')
  if os.getenv('DUMP'):
   Path('/tmp/catalog.json').write_text(json.dumps(p.evaluate('''()=>({leg:Array.from({length:6},(_,g)=>Array.from({length:g?10:weapons97},(_,j)=>legendSpec(g,j))),traits,innate184,vaults,echoes,relicArts,gearLabels188})'''),ensure_ascii=False))
  print(browser.name,p.evaluate(Path('tests/gear.js').read_text()))
  p.wait_for_function("document.querySelector('#arena199 .sum')?.textContent!=='0'",timeout=16000)
  assert p.locator('#arena199 .sum').inner_text()!='0'
  p.evaluate("D.close();document.querySelector('#arena199 .leave').click()")
  if Path('tests/forge.js').exists():
   print(browser.name,p.evaluate(Path('tests/forge.js').read_text()))
  ids=p.evaluate('()=>{save();return data.items.map(x=>x.id)}')
  p.reload(wait_until='domcontentloaded')
  assert p.evaluate('data.items.map(x=>x.id)')==ids
  assert not errors,errors
  engine.close()
