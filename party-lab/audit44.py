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
  if file.name=='room.mjs':
   s=s.replace('e.hp-=damage;hits.push({cell:e.cell,damage,grove44:true})',"globalThis.record44(e,damage,'長青焚生');e.hp-=damage;hits.push({cell:e.cell,damage,grove44:true})")
   s=s.replace('damage:(e,n,crit,physical,element)=>{','damage:(e,n,crit,physical,element,overflow=false)=>{').replace('e.hp-=damage;hits.push({cell:e.cell,damage,crit})',"globalThis.record44(e,damage,overflow?'神通溢療':'神通');e.hp-=damage;hits.push({cell:e.cell,damage,crit})").replace('e.hp-=damage;hits.push({cell:e.cell,damage});mitigate.phase44()', "globalThis.record44(e,damage,k==='poison'?'中毒':'異常');e.hp-=damage;hits.push({cell:e.cell,damage});mitigate.phase44()")
  if file.name=='lordTrial44.mjs':
   s=s.replace('const endHP=',"globalThis.record44=(e,n,key)=>{if(e===foes[0]&&n)tot[key]=(tot[key]||0)+n};const endHP=").replace('const runs=', 'tot={};const runs=').replace('const selected=', 'let tot;const selected=')
   s=s[:s.index(' console.log([z,n,id')]+" console.log(JSON.stringify([z,id,wins.length,+(sum(1,wins)/wins.length||0).toFixed(2),Math.round(sum(2)/sum(1)),tot,sum(2)*n/10]))\n }}\n"
  (Path(tmp)/file.name).write_text(s)
 subprocess.run(['node',tmp+'/lordTrial44.mjs',*sys.argv[1:]],check=True)
