# Instrument isolated copies only. Count HP removed from the main target.
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess,sys
src=Path(__file__).resolve().parent
with TemporaryDirectory() as tmp:
 for file in src.glob('*.mjs'):
  s=file.read_text()
  def hook(token,k):
   global s
   assert token in s,token
   obj,n=token.split('.hp-=')
   s=s.replace(token,'globalThis.record44('+obj+','+n+','+k+');'+token)
  if file.name=='battle-effects.mjs':
   hook('e.hp-=loss',"'混亂'")
   hook('e.hp-=n','label')
   hook('x.hp-=damage',"'靈獸'")
   hook('foe.hp-=hit',"'格擋反震'")
   s=s.replace('e.hp-=damage','globalThis.record44(e,damage,"反擊");e.hp-=damage').replace('globalThis.record44(e,damage,"反擊");e.hp-=damage\n   emit({dot:key','globalThis.record44(e,damage,key==="poison"?"中毒":"異常");e.hp-=damage\n   emit({dot:key')
   s=s.replace("if(boost29(p,'reflect'))e.hp=", "if(boost29(p,'reflect'))globalThis.record44(e,Math.min(e.hp,Math.round(d*.15)),'反擊');if(boost29(p,'reflect'))e.hp=")
  if file.name=='bosses.mjs':hook('e.hp-=damage',"'反制'")
  if file.name=='hero.mjs':
   hook('foe.hp-=damage',"id?'招式':'普攻'")
   hook('foe.hp-=extra',"'追擊'")
   s=s.replace("globalThis.record44(foe,extra,'追擊');foe.hp-=extra;event.hits.push({cell:foe.cell,damage:extra,spirit31:'神行百變'","globalThis.record44(foe,extra,'招式');foe.hp-=extra;event.hits.push({cell:foe.cell,damage:extra,spirit31:'神行百變'")
   hook('target.hp-=d',"'器靈'")
  if file.name=='battle-effects.mjs':
   s=s.replace('const now=p.time29||0,g=',"p.reason17=name||'普攻';const now=p.time29||0,g=")
  if file.name=='bosses.mjs':
   s=s.replace('p.hp-=damage',"p.reason17='異常侵蝕';p.hp-=damage").replace('guard.hp-=part',"guard.reason17='分攤';guard.hp-=part").replace('actor.hp=Math.max(0,actor.hp-', "actor.reason17='反震';actor.hp=Math.max(0,actor.hp-")
  if file.name=='hero.mjs':
   s=s.replace('const event={id,school,hits:[]}',"if(p.audit17){let a=p.audit17.acts;a[id]=(a[id]||0)+1};const event={id,school,hits:[]}").replace('if(repeatDiv)p.repeatDiv44=false','if(repeatDiv){if(p.audit17)p.audit17.echo++;p.repeatDiv44=false}')
  if file.name=='room.mjs':
   s=s.replace('const extra=act(p,r.players','if(p.audit17)p.audit17.extra++;const extra=act(p,r.players').replace('e.hp-=damage;hits.push({cell:e.cell,damage,bodyStrike44:true})',"globalThis.record44(e,damage,'體擊術');e.hp-=damage;hits.push({cell:e.cell,damage,bodyStrike44:true})")

   s=s.replace('e.hp-=damage;hits.push({cell:e.cell,damage,grove44:true})',"globalThis.record44(e,damage,'長青焚生');e.hp-=damage;hits.push({cell:e.cell,damage,grove44:true})")
   s=s.replace('damage:(e,n,crit,physical,element)=>{','damage:(e,n,crit,physical,element,overflow=false)=>{').replace('e.hp-=damage;hits.push({cell:e.cell,damage,crit})',"globalThis.record44(e,damage,overflow?'神通溢療':'神通');e.hp-=damage;hits.push({cell:e.cell,damage,crit})").replace('e.hp-=damage;hits.push({cell:e.cell,damage});mitigate.phase44()', "globalThis.record44(e,damage,k==='poison'?'中毒':'異常');e.hp-=damage;hits.push({cell:e.cell,damage});mitigate.phase44()")
  if file.name=='lordTrial44.mjs':
   s=s.replace('const endHP=',"globalThis.record44=(e,n,key)=>{if(e===foes[0]&&n)tot[key]=(tot[key]||0)+n};const endHP=").replace('const runs=', 'tot={};const runs=').replace('const selected=', 'let tot;const selected=')
   s=s.replace("let hp=p.hp","let hp=p.hp;const a=p.audit17={max:hp,min:hp,taken:0,cause:'',acts:{},extra:0,echo:0}").replace("hp=v;if(r.wave===wave)endHP[i]=v","if(r.wave===wave){if(v<hp){a.min=Math.min(a.min,v);if(p.reason17){a.taken+=hp-v;if(!v)a.cause=p.reason17}}endHP[i]=v}delete p.reason17;hp=v").replace('left*100]',"left*100,players.map((p,i)=>({...p.audit17,left:endHP[i],ms:r.at,win:!!r.cleared,cause:endHP[i]?'':p.audit17.cause||'未辨識'}))]")
   s=s[:s.index(' console.log([z,n,id')]+" console.log(JSON.stringify([z,id,wins.length,+(sum(1,wins)/wins.length||0).toFixed(2),Math.round(sum(2)/sum(1)),tot,sum(2)*n/10,runs.flatMap(x=>x[6]),sum(1)*750]))\n }}\n"
  if __import__('os').getenv('TRACE44'):
   if file.name=='lordTrial44.mjs':
    s=s.replace('function fight(k,n,z,seed){','function fight(k,n,z,seed){globalThis.seed44=seed;').replace('let hp=p.hp',"""let q=p.shield||0;Object.defineProperty(p,'shield',{configurable:true,get(){return q},set(v){if(v>q&&r.wave===wave&&p.build.physique===4)console.error(JSON.stringify({source:new Error().stack.split(String.fromCharCode(10)).slice(2,4).map(l=>l.split('/').pop()),gain:v-q}));q=v}});let hp=p.hp""")
   if file.name=='battle-effects.mjs':
    s=s.replace('receive(e,p,loss44,emit)',"""const shieldBefore=p.shield||0,petBefore=p.pets.reduce((a,x)=>a+x.hp,0);receive(e,p,loss44,emit);if([4,33].includes(p.build.physique))console.error(JSON.stringify({seed:globalThis.seed44,id:p.build.physique,slot:mitigate?.slot44?.(p),now,name,magic,power,blocked,incoming,loss44,shieldBefore,absorbed:shieldBefore-(p.shield||0),pet:petBefore-p.pets.reduce((a,x)=>a+x.hp,0),before,after:p.hp,max:p.build.maxHP}))""")
  (Path(tmp)/file.name).write_text(s)
 subprocess.run(['node',tmp+'/lordTrial44.mjs',*sys.argv[1:]],check=True)
