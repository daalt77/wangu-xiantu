import {divine44} from './divine44.mjs'
import {defenses44,evade44} from './control44.mjs'
import {css} from './online21.mjs?v=25'
import {arts} from './hero.mjs?pets=1'
const layout=`
#live25.play26{display:flex;flex-direction:column;gap:4px;min-height:0;background-size:cover!important;background-position:center!important}
#live25.play26 h2{display:none}
#live25.play26 .notify21{font-size:13px;margin:0;background:#101925dd;border-radius:7px;padding:3px}
#live25.play26 section{display:flex;gap:5px}
#live25.play26 section button{margin:0;font-size:14px;min-width:0}
#live25.play26 .screen{display:flex;flex:1;flex-direction:column;gap:4px;min-height:445px}
#live25 .foes26{flex:1;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);gap:3px;position:relative;min-height:166px}
#live25 .enemy26,#live25 .banner26{background:#101622dc;border:1px solid #b99250;border-radius:10px;padding:4px 2px;font:700 14px/1.4 serif;color:#ffe7af;display:grid;align-content:center;z-index:1}
#live25 .enemy26{font-size:clamp(11px,3.5vw,16px)}
#live25 .boss26{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
#live25 .hero21{margin:0;grid-template-columns:repeat(2,minmax(0,1fr))}
#live25 .hero21 article{position:relative;overflow:hidden;padding:2px;box-sizing:border-box;width:100%;min-width:0}
#live25 .hero21 .paintingB{margin-top:clamp(50px,14vw,86px)!important;height:clamp(80px,17dvh,170px)!important}
#live25 .hero21 small{font-size:11px;color:#ffedc9}
#live25 progress{height:9px}
#live25 progress::-webkit-progress-value{transition:width .48s ease-out;background:#d14532}
#live25 progress.mp26::-webkit-progress-value{background:#369ade}
#live25 .pet26{position:absolute;top:0;width:48%;background:#121727dd;border:1px solid #ae8949;border-radius:6px;font-size:10px;z-index:2}
#live25 .pet26 img{display:block;width:100%;aspect-ratio:714/456;object-fit:cover}
#live25 .bank26{font:12px system-ui;background:#0f141fcc;border-radius:6px;padding:4px}
#live25.play26{padding:3px!important;gap:2px;overflow:auto}
#live25.play26 .screen{min-height:365px;gap:2px}
#live25.play26 .notify21{font-size:11px;padding:1px}
#live25.play26 .foes26{min-height:132px;grid-template-rows:repeat(3,minmax(0,1fr))}
#live25 .enemy26{position:relative;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(#0f1b2ceb,#181718df);border-radius:5px;padding:0;line-height:1.1}
#live25 .enemy26 small{font: bold 11px/1.1 system-ui;color:white}
#live25.play26 progress{appearance:none;-webkit-appearance:none;height:5px;border:none;overflow:hidden;border-radius:6px;margin:2px auto;background:#10151e}
#live25 progress::-webkit-progress-bar{background:#10151e}
#live25 .enemy26 progress::-webkit-progress-value{background:linear-gradient(#ff8971,#a00807)}
#live25 .hero21{height:54%;gap:3px;min-height:190px}
#live25 .hero21 article{display:flex;flex-direction:column;align-items:stretch;background:#0d1018e3;border-radius:5px}
#live25.play26 .hero21 article .paintingB{flex:1;min-height:0!important;height:auto!important;margin:0 auto!important;overflow:hidden}
#live25 .hero21 strong{font:700 16px/1.2 serif;color:#ffedba}
#live25 .hero21 small{font:700 11px/1.16 system-ui;color:white;text-shadow:0 1px 2px #000}
#live25 .hero21 .stat33{border:1px solid #997744;border-radius:9px;margin-top:1px;background:linear-gradient(to right,var(--ink) var(--fill),#181b27 var(--fill));white-space:nowrap}
#live25 .pets33{height:19%;display:flex;gap:2px}
#live25 .pets33:empty{display:none}
#live25 .pets33 .pet26{position:relative;flex:none;width:49%;height:100%;border-radius:3px}
#live25 .pets33 img{height:calc(100% - 11px);width:100%}
#live25 .pets33 progress{width:100%;margin:0}
#live25 .pets33 progress::-webkit-progress-value{background:#efb643}
#live25.play26 .bank26{display:none}
#live25.play26 section{order:-1;gap:3px}
#live25.play26 section button{min-height:32px;font-size:13px;padding:2px;line-height:1.1}
#live25.play26 .banner26{padding:1px;font-size:12px}
#live25.play26 .team33{position:absolute;inset:5% 4% auto;background:#101724f7;z-index:90;padding:16px;border:2px solid #ba9554;border-radius:12px;white-space:pre-line}
body main #battleB #live25.play26 :is(.hero21 article>small,.hero21 article>strong,.enemy26>small,.enemy26>span){display:block!important;position:static!important;inset:auto!important;width:auto!important;height:auto!important;min-height:0!important;flex:none!important;transform:none!important;opacity:1!important;visibility:visible!important;overflow:hidden!important;padding:0!important}
body main #battleB #live25.play26 .hero21{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:3px!important}
body main #battleB #live25.play26 .hero21 article{min-width:0!important;width:auto!important;max-width:100%!important;display:flex!important;flex-direction:column!important}
body main #battleB #live25.play26 .hero21 article>.paintingB{min-height:0!important;flex:1 1 0!important;height:0!important}
body main #battleB #live25.play26 .hero21 article>small{font:700 11px/1.12 system-ui!important;color:white!important}
body main #battleB #live25.play26 .hero21 article>.stat33{background:linear-gradient(to right,var(--ink) var(--fill),#181b27 var(--fill))!important}
body main:not(.reading):has(#live25) #battleB{overflow:hidden!important;flex:1 1 0!important;min-height:0!important}
body main:not(.reading):has(#live25) #battleB > :is(#stage,#party93){display:none!important}
body main:not(.reading):has(#live25) footer{display:none!important}
#live25.play26{overflow-x:hidden!important}
body main:not(.reading):has(#live25) #scroll{display:none!important}
#live25.play26 .hero21 article{box-sizing:border-box!important}
#live25.play26 .hero21{gap:2px!important;overflow:hidden}
#live25.play26 section[data-controls]{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;background:#121725ee;border:1px solid #806333;border-radius:7px;padding:2px;font-size:12px;color:#ffe1a3}
#live25.play26 section[data-controls] button{min-height:36px;width:auto;padding:2px 9px}
#live25.play26 section[data-controls] .push34{background:linear-gradient(#984431,#481b1b);color:#ffe18b}
#live25.play26 section[data-controls] .report34{border:0;background:transparent;font:11px/1.2 system-ui;white-space:pre-line;color:#fff5de;justify-self:end}
#live25.play26 .enemy26 .mp26::-webkit-progress-value{background:#3987cc}
#live25.play26 .enemy26 .mp26{accent-color:#3987cc;height:4px}
#live25.play26 .enemy26 em{font:700 10px/1.1 serif;white-space:nowrap;color:#f7d992}
#live25.play26 .enemy26{line-height:1.05;font-size:clamp(11px,3.2vw,15px)}
#live25.play26 .enemy26 progress{margin:1px auto}
#live25.play26 .notify21[hidden]{display:none!important}
#live25.play26 .pets33 .pet26 progress{display:block;position:static!important;height:4px;margin:0;width:100%;accent-color:#efb643}
#live25.play26 .pets33 .pet26 .hp35{height:6px;margin:0 0 1px;accent-color:#e94e42}
#live25.play26 .pets33 .pet26 .hp35::-webkit-progress-value{background:linear-gradient(#ff8572,#ba211d)}
#live25.play26 section[data-controls]{grid-template-columns:1fr auto 1fr;height:43px;flex:none;font-variant-numeric:tabular-nums}
#live25.play26 section[data-controls]>span{white-space:nowrap;font-size:clamp(10px,3vw,13px)}
#live25.play26 .banner26{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none}
body:has(#live25.play26) #next{display:none!important}

#live25.play26 .foes26.boss36{grid-template-columns:repeat(4,minmax(0,1fr));gap:2px}
#live25.play26 .boss36 .boss26{position:relative;inset:auto;grid-area:2/1/3/-1;min-width:0;min-height:0;object-fit:contain}
#live25.play26 .boss36 .enemy26{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:13px 4px 12px 4px;align-items:center;gap:0;padding:0 2px;min-width:0;min-height:0;font-size:11px}
#live25.play26 .boss36 .enemy26 em{grid-area:1/2;background:none!important;position:static!important;padding:0!important;width:auto!important;height:auto!important;font-size:10px}
#live25.play26 .boss36 .enemy26 progress{grid-column:1/-1;height:3px!important;width:100%;margin:0}
#live25.play26 .boss36 .enemy26 small{grid-column:1/-1;font-size:clamp(8px,2.4vw,11px);white-space:nowrap}
#live25.play26 .boss36 .chief36{grid-template-columns:1fr auto 1fr;grid-template-rows:17px 5px 4px;font-size:14px}
#live25.play26 .boss36 .chief36 small{grid-area:1/2;font-size:12px}
#live25.play26 .boss36 .chief36 em{grid-area:1/3;font-size:12px}
#live25.play26 .effects43{display:flex!important;align-items:center;justify-content:center;gap:3px;border:none!important;background:#101423ee!important;white-space:nowrap;grid-column:1/-1;min-width:0!important;min-height:0!important;width:100%!important;height:17px!important;line-height:16px!important;font:700 11px system-ui;color:#ffdfab;margin:0!important;padding:0!important;cursor:pointer;overflow:hidden;z-index:4}
#live25.play26 .effects43 b{font:inherit}
#live25.play26 .chief36 .effects43{font-size:12px;gap:6px}
#live25.play26 .hero21 article>.effects43{position:absolute;bottom:27%;left:0}
#live25.play26 .foes26:not(.boss36):has(.effects43){min-height:204px}
#live25.play26 .boss36 .enemy26{grid-auto-rows:17px}
`
const palette43={燃燒:'#ffaf60',中毒:'#a1ea8e',流血:'#ff8797',冰凍:'#9bdeff',感電:'#efbdff',麻痺:'#efbdff',失神:'#d2acff',嘲諷:'#ffc677'}
export function statusList43(e,b,now,hero=false){
 if(!e?.hp)return []
 const list=[],seen=new Set()
 function add(name,count=0,detail=''){
  if(seen.has(name))return
  seen.add(name);list.push({name,count,detail})
 }
 const time=(name,end)=>{if(end>now)add(name,0,'剩餘 '+Math.ceil((end-now)/1000)+' 秒')}
 if(hero){
  for(const [k,name] of Object.entries({burn:'燃燒',poison:'中毒',cuts:'流血',seal:'封靈',curse:'詛咒',slow:'緩速'})){
   const d=b?.bad?.[k]
   if(d?.until>now)add(name,['burn','poison','cuts'].includes(k)?d.count:0,'剩餘 '+Math.ceil((d.until-now)/1000)+' 秒'+(['burn','poison'].includes(k)?'，最多 '+d.left+' 次':''))
  }
  time('霸體',b?.protect);time('分傷',b?.share)
  if(e.toxic46)add('毒盾',0,'受擊使攻擊者中毒，破盾後 15 秒重生')
  if(e.shield> (e.toxic46||0))add('護盾')
  return list
 }
 for(const [k,name] of Object.entries({fire:'燃燒',poison:'中毒',bleed:'流血'})){
  const d=e.dots?.[k]
  if(d?.values?.length&&d.left)add(name,d.values.length,'剩餘 '+d.left+' 次')
 }
 for(const [k,name] of Object.entries({ice:'冰凍',daze:'失神',stun37:'暈眩',paralysis:'麻痺',locked:'封招',bind:'禁錮',frail:'衰弱',weak:'易傷',age:'衰老'}))
  if(e[k]>0)add(name,0,'剩餘 '+Number(e[k])+' 次')
 for(const [k,name] of Object.entries({ice29:'冰凍',shock29:'麻痺',daze29:'失神',bind29:'禁錮',blind29:'致盲',break29:'破甲',age29:'衰老',flame29:'助燃',frost29:'霜印',confuse188:'混亂',slow188:'緩速',frail188:'衰弱'}))time(name,e[k])
 if(e.ctrlName177)time(e.ctrlName177,e.ctrlUntil177)
 if(e.voltEnd44>now&&e.volt44)add("感電",e.volt44,"剩餘 "+Math.ceil((e.voltEnd44-now)/1000)+" 秒")
 if(e.coldEnd29>now&&e.cold29)add('寒氣',e.cold29,'剩餘 '+Math.ceil((e.coldEnd29-now)/1000)+' 秒')
 if(e.mark29)add('雷印',e.mark29)
 if(e.barrier)add('護盾')
 time('無敵',e.invUntil)
 for(const [k,name] of Object.entries({silence:'沉默',stop:'禁療',wound:'重傷',break:'破甲',counter:'反制'}))if(k!=='break'||!((b||e).strong44>now))time(name,Math.max(e[k]||0,b?.[k]||0))
 if(e.board46?.length)time('棋局',Math.max(...e.board46.map(x=>x.end)))
 time('強力破甲',(b||e).strong44)
 time('嘲諷',Math.max(e.rage29||0,b?.taunt||0,e.taunt||0))
 if(b?.traits?.includes(25))add(Math.floor(now/8000)%2?'法抗':'物抗')
 return list
}
function badges43(node,list,title,wide=false){
 if(!node)return
 const key=JSON.stringify(list)
 if(node.key43===key)return
 node.key43=key
 let bar=node.querySelector('.effects43')
 if(!list.length){bar?.remove();return}
 if(!bar){
  bar=document.createElement('button');bar.className='effects43';bar.type='button';node.append(bar)
  bar.onclick=event=>{
   event.stopPropagation()
   const dialog=document.createElement('dialog')
   dialog.style.cssText='background:#101927;color:#f6e6bf;border:1px solid #ccab66;border-radius:12px;padding:18px;max-height:75dvh;overflow:auto;font:16px/1.8 system-ui'
   const head=document.createElement('strong');head.textContent=title+' · 戰鬥狀態';dialog.append(head)
   if(node.defense44){const line=document.createElement('p');line.textContent=node.defense44;dialog.append(line)}
   for(const s of node.states43){
    const line=document.createElement('div');line.style.color=palette43[s.name]||'#badeff'
    const hint=({寒氣:'每層減速 5%，8 戰鬥秒內滿 5 層轉冰凍',霜印:'冰凍期間非真實傷害 +30%',冰凍:'延後下次行動，首領連續受控時效果遞減',失神:'命中 −40、迴避 −20 個百分點，命中懲罰與角色閃避合計最多 90%，禁暴擊，首次扣一格蓄力',感電:'每層承傷 +5%，最多五層，中毒除外',麻痺:'每回合 40% 機率停動',封招:'只能普攻，可蓄力',禁錮:'打斷並禁止蓄力',衰老:'攻速 −15%',衰弱:'傷害 −25%',易傷:'直接傷害及流血 +20%',破甲:'防禦 −40%',強力破甲:'防禦 −70%'})[s.name]
    line.textContent=s.name+(s.count?' ×'+s.count:'')+' '+s.detail+(hint?' · '+hint:'');dialog.append(line)
   }
   const close=document.createElement('button');close.textContent='關閉';close.onclick=()=>dialog.close();dialog.append(close)
   document.body.append(dialog);dialog.onclose=()=>dialog.remove();dialog.showModal()
  }
 }
 node.states43=list
 bar.title=list.map(s=>s.name+(s.count?' '+s.count+' 層':'')+' '+s.detail).join('、')
 bar.setAttribute('aria-label',bar.title)
 const limit=wide?Math.max(3,Math.floor(node.clientWidth/54)):3
 const shown=list.length>limit?limit-1:limit
 const compact=!wide&&list.length>1
 const short={強力破甲:'破',寒氣:'寒',霜印:'霜',燃燒:'燃',中毒:'毒',流血:'血',失神:'神',感電:'電',麻痺:'麻',封招:'封',禁錮:'鎖',暈眩:'暈',冰凍:'冰',衰老:'老',衰弱:'衰',易傷:'傷',重傷:'創',禁療:'禁',沉默:'默',破甲:'破',嘲諷:'怒'}
 bar.replaceChildren()
 for(const s of list.slice(0,shown)){
  const badge=document.createElement('b')
  badge.textContent=(compact?short[s.name]||s.name:s.name)+(s.count?(compact?'':'×')+s.count:'')
  badge.style.color=palette43[s.name]||'#badeff';bar.append(badge)
 }
 if(list.length>limit)bar.append('+'+(list.length-shown))
}
function taunt37(arena,v,api,now){
 const order=[...v.party].sort((a,b)=>Number(b.self)-Number(a.self)),holders=new Map()
 for(const [i,e] of v.fight.enemies.entries()){
  const b=i===0?v.fight.boss:null
  const pet=e.rage29>now,until=pet?e.rage29:(b||e).taunt
  const sec=e.hp&&until>now?Math.ceil((until-now)/1000):0
  const node=arena.children[1].querySelector('[data-cell="'+e.cell+'"]')
  if(!node)continue
  const list=statusList43(e,b,now)
  const def=defenses44(v.zone,v.fight.slot,v.fight.special41,i,v.fight.enemies.length,e.title)
  node.defense44='迴避 '+Math.round(100*evade44(e,def.dodge))+'%　格擋 '+def.guard+'%'
  node.title=node.defense44
  const label=node.querySelector('em')
  const text=sec?'怒 '+sec:b?.cast!=null?'施法中':'普攻'
  update38(label,'textContent',text)
  label.style.color=sec?'#ff9166':''
  badges43(node,list,e.title,i===0&&!!v.fight.slot)
  if(sec){
   const actor=v.party[pet?e.tank29:(b||e).tank]
   if(actor?.hp)holders.set(actor,[sec,pet?e.shred29:0])
  }
 }
 if(v.fight.slot){
  const field=arena.children[1]
  const rows=[field.querySelector('.chief36 .effects43')?'49px':'32px','minmax(0,1fr)']
  for(let i=1;i<v.fight.enemies.length;i+=4)rows.push(v.fight.enemies.slice(i,i+4).some(e=>field.querySelector('[data-cell="'+e.cell+'"] .effects43'))?'55px':'38px')
  update38(field.style,'gridTemplateRows',rows.join(' '))
 }
 order.forEach((p,j)=>{
  const card=arena.children[2].children[j]
  let bar=card.querySelector('.divineMeter44')
  if(!divine44[p.physique]){bar?.remove();return}
  if(!bar){bar=document.createElement('small');bar.className='divineMeter44';card.append(bar)}
  const n=p.chargeDiv44||0,label=divine44[p.physique].name+' '+'◆'.repeat(n)+'◇'.repeat(4-n)
  if(bar.textContent!==label)bar.textContent=label
 })
 order.forEach((p,j)=>badges43(arena.children[2].children[j],statusList43(p,v.fight.boss,now,true),p.identity?.name||'角色'))
 order.forEach((p,j)=>api.tankMark37?.(arena.children[2].children[j],...(holders.get(p)||[0,0])))
}
// Preserve text nodes and progress bars across identical snapshots.
function update38(node,key,value){
 if(node[key]!==value)node[key]=value
}
function draw26(root,arena,v,api){
 const key=[v.code,v.wave,v.fight.slot,JSON.stringify(v.fight.enemies.map(e=>[e.cell,e.title])),v.party.length,v.zone,JSON.stringify(v.party.map(p=>[p.identity,p.pets?.map(u=>[u.id,u.stage29])]))].join('/')
 const fresh=arena.dataset.match!==key
 const title=v.fight.name+' ・ '+(v.cleared?'小關全破':v.fight.slot===6?'討伐領地王':v.fight.slot?'第 '+v.fight.slot+' 關':'巡邏')+'　已破 '+v.pass+'/5'
 const order=[...v.party].sort((a,b)=>Number(b.self)-Number(a.self))
 if(fresh){
  root.classList.add('play26')
  if(arena.dataset.zone!==String(v.zone))root.style.backgroundImage='linear-gradient(#09102155,#080d1980),url("./領地場景/'+v.fight.name+'.webp")'
  arena.dataset.zone=String(v.zone)
  arena.dataset.match=key
  if(!arena.children.length)arena.innerHTML='<div class="banner26"></div><div class="foes26"></div><div class="hero21"></div><div class="bank26"></div>'
  const field=arena.children[1]
  field.replaceChildren()
  field.classList.toggle('boss36',!!v.fight.slot)
  field.style.gridTemplateRows=v.fight.slot?'32px minmax(0,1fr)'+' 38px'.repeat(Math.ceil((v.fight.enemies.length-1)/4)):''
  for(const [i,e] of v.fight.enemies.entries()){
   const n=document.createElement('div')
   n.className='enemy26';n.dataset.cell=e.cell
   n.style.gridArea=(1+Math.floor(e.cell/3))+' / '+(1+e.cell%3)
   n.innerHTML='<span></span><progress></progress><small></small><progress class="mp26" aria-label="靈力"></progress><em></em>'
   n.firstChild.textContent=e.title
   if(!i&&v.fight.slot){
    const img=document.createElement('img');img.className='boss26'
    img.src=v.fight.slot===6?'./領地王立繪/'+e.title+'.webp':'./關卡王立繪/'+String(v.zone).padStart(3,'0')+'-0'+v.fight.slot+'-'+e.title+'.webp'
    img.onerror=()=>img.remove();field.append(img)
    n.style.gridArea='1 / 1 / 2 / -1'
    n.classList.add('chief36')
   }else if(v.fight.slot){
    n.style.gridArea=(3+Math.floor((i-1)/4))+' / '+(1+(i-1)%4)
   }
   field.append(n)
  }
  const roster=JSON.stringify(order.map(p=>[p.identity,p.pets?.map(u=>[u.id,u.stage29,u.slot])]))
  if(arena.dataset.roster!==roster||!arena.children[2].childElementCount){
   arena.dataset.roster=roster
   arena.children[2].replaceChildren()
  for(const p of order){
   const card=document.createElement('article')
   card.innerHTML='<div class="pets33"></div>'+api.portrait(p.identity)+'<strong></strong><small></small>'+['#b12d21','#195eae','#997522'].map(c=>'<small class="stat33" style="--ink:'+c+'"></small>').join('')
   card.querySelector('strong').textContent=p.identity.name
   for(const u of p.pets||[]){
    const pet=document.createElement('div');pet.className='pet26';pet.style.opacity=u.hp?'1':'.45'
    const img=document.createElement('img');img.src=api.petSrc(u.id,u.stage29||0);img.alt=u.name;const hp=document.createElement('progress'),charge=document.createElement('progress')
    hp.className='hp35';charge.className='charge35'
    hp.setAttribute('aria-label',u.name+' 氣血');charge.setAttribute('aria-label',u.name+' 蓄力')
    pet.append(img,hp,charge);card.firstChild.append(pet)
   }
   arena.children[2].append(card)
  }
  if(order.length===1)arena.children[2].insertAdjacentHTML('beforeend','<article style="display:grid;place-content:center;color:#f6d99c">＋ 等待同行</article>')
  }
 }
 const generation=arena.generation38
 const serial=arena.serial26??Infinity
 arena.serial26=v.events.at(-1)?.serial??0
 const events=v.events.filter(e=>e.serial>serial&&e.wave===v.wave).slice(-20)
 const now=performance.now(),gap=Math.min(180,770/Math.max(1,events.length))
 const cells=new Map([...arena.querySelectorAll('[data-cell]')].map(n=>[+n.dataset.cell,n]))
 const boss=arena.querySelector('.boss26'),chief=v.fight.enemies[0]?.cell
 const dest=cell=>cell===chief&&boss||cells.get(cell)
 events.forEach((e,i)=>{
  for(const hit of e.hits||[]){
   const n=cells.get(hit.cell)
   if(n&&hit.damage)n.hold28=Math.max(n.hold28||0,now+i*gap+900)
  }
 })
 const rage=v.fight.boss?.lord&&v.battleMs>=180000?20*(1+Math.floor((v.battleMs-180000)/10000)):0
 update38(arena.firstChild.dataset,'raging',String(!!rage))
 update38(arena.firstChild,'textContent',title+(rage?' ・ 狂暴 +'+rage+'%':''))
 for(const e of v.fight.enemies){
  const n=cells.get(e.cell)
  const b=e.cell===chief?v.fight.boss:null,mp=n.querySelector('.mp26')
  update38(mp,'max',b?.lord?180:100)
  update38(mp,'value',b?.spirit??e.spirit??mp.max)
  update38(mp,'title','靈力 '+mp.value+' / '+mp.max)

  clearTimeout(n.hide28)
  const remaining=(n.hold28||0)-now
  n.style.visibility=e.hp||remaining>0?'visible':'hidden'
  if(!e.hp&&remaining>0)n.hide28=setTimeout(()=>n.style.visibility='hidden',remaining)
  update38(n.querySelector('progress'),'value',e.hp/e.max);update38(n.querySelector('small'),'textContent',api.points10(e.hp)+' / '+api.points10(e.max))
 }
 order.forEach((p,i)=>{
  const n=arena.children[2].children[i],labels=n.querySelectorAll(':scope > small')
  const stat=Number.isSafeInteger(p.xp32)&&api.xpStats?.(p.xp32,p.rank)
  update38(labels[0],'textContent',stat?.realm||'練皮 健體 鍛骨 練神 金丹 元嬰 大成 洞虛 合道 渡劫 至尊'.split(' ')[p.rank]+'境')
  update38(labels[1],'textContent','氣血 '+api.points10(p.hp)+'/'+api.points10(p.maxHP))
  update38(labels[2],'textContent','靈力 '+p.mp+'/'+p.maxMP)
  update38(labels[3],'textContent',stat?.label||'同行經驗 +'+(p.earned32||0))
  ;[100*p.hp/p.maxHP,100*p.mp/p.maxMP,stat?.pct||0].forEach((pct,j)=>labels[j+1].style.setProperty('--fill',pct+'%'))
  n.querySelectorAll('.pet26').forEach((pet,j)=>{
   const u=p.pets[j],hp=pet.querySelector('.hp35'),charge=pet.querySelector('.charge35')
   update38(hp,'max',u.max);update38(hp,'value',u.hp);update38(hp,'title','氣血 '+api.points10(u.hp)+' / '+api.points10(u.max))
   update38(charge,'max',u.goal42||3);update38(charge,'value',u.charge);update38(charge,'title','蓄力 '+u.charge+' / '+(u.goal42||3))
   pet.style.opacity=u.hp?'1':'.45'
  })
 })
 taunt37(arena,v,api,v.battleMs)
 events.forEach((e,i)=>setTimeout(()=>{
  if(generation!==arena.generation38||!arena.isConnected||arena.dataset.match!==key||document.hidden||!arena.offsetWidth)return
  const p=v.party[e.actor],card=arena.children[2].children[order.indexOf(p)]
  if(p&&card&&e.guard37)api.pulse37?.(card,dest(e.hits.at(-1)?.cell),true)
  if(p&&card&&(e.reply==='嘲諷'||e.pet===5&&e.name!=='普攻'))api.pulse37?.(card)
  const name=e.name||arts.get(e.id)?.name
  if(p&&card&&e.pet!=null&&name&&name!=='普攻')api.petLabel29?.(card.querySelectorAll('.pet26')[e.slot],name,p.pets[e.slot]?.stage29)
  if(p&&card&&e.divine44)api.cast?.(card,"本命・"+name)
  if(p&&card&&name&&e.id&&e.pet==null&&!e.hits?.some(h=>h.damage))api.cast?.(card,name)
  const hits=(e.hits||[]).filter(h=>h.damage&&dest(h.cell))
  const targets=[...new Set(hits.map(h=>dest(h.cell)))]
  for(const miss of e.misses42||[]){
   const target=dest(miss.cell)
   if(!target)continue
   const label=document.createElement('span')
   label.textContent=miss.guard?'格擋':'MISS'
   label.style.cssText='position:absolute;inset:25% 0 auto;text-align:center;font-weight:bold;color:#ffe29a;text-shadow:0 1px 3px black;pointer-events:none;z-index:8'
   target.append(label);setTimeout(()=>label.remove(),650)
  }
  const view={...e}
  for(const hit of hits){
   if(e.dot)api.fx(null,dest(hit.cell),null,view,hit.damage)
   else if(p&&card){
    const src=e.pet!=null?card.querySelectorAll('.pet26')[e.slot]||card:card
    api.fx(src,dest(hit.cell),p,e.divine44||e.guard37?{...view,crit:hit.crit,shock37:hit.shock37}:view,hit.damage,name,targets,hit.spirit31)
   }
  }
  for(const hit of e.incoming||[]){
   const victim=arena.children[2].children[order.indexOf(v.party[hit.i??e.victim])]
   const source=e.enemy===v.fight.enemies[0].cell&&arena.querySelector('.boss26')||arena.querySelector('[data-cell="'+e.enemy+'"]')
   if(victim)api.fx(source,(hit.slot>=0&&victim.querySelectorAll('.pet26')[hit.slot])||victim,null,e,hit.damage)
  }
 },i*gap))
}
export function delta(a,v){
 if(!a?.session||v.session!==a.session)throw Error('session')
 const diff=(x,y=0)=>{
  if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||x<y||y<0)throw Error('receipt')
  return x-y
 }
 const items=[]
 for(const key of new Set([...Object.keys(a.loot||{}),...Object.keys(v.loot||{})])){
  const [zone,type]=key.split('-').map(Number)
  if(!(zone>=1&&zone<=112&&[0,1,2,3,4,5,6].includes(type)))throw Error('loot')
  const n=diff(v.loot[key],a.loot?.[key])
  if(n)items.push({zone,type,n})
 }
 if(items.reduce((s,x)=>s+x.n,0)!==diff(v.drops,a.drops))throw Error('count')
 return {xp:diff(v.xp,a.xp),stones:diff(v.stones,a.stones),items}
}
export const cadence35=slot=>slot===6?800:1000
export function connect(api){
 const {root,portrait,url,load,credentials,project,apply,prepare}=api
 if(!api.signature){root.textContent="請重新整理至 v2.0.26，您的隊伍會保留。";return ()=>{}}
 let busy=false,timer,room,stopped=false,queued=false,pending=null,lastBuild=null
 root.innerHTML='<style>'+css.replaceAll('#trial21','#live25')+layout+'</style><h2>雲端戰場</h2><div class="notify21" role="status"></div><div class="screen"></div><section></section>'
 const note=root.querySelector('.notify21'),arena=root.querySelector('.screen'),actions=root.querySelector('section')
 const main=root.closest('main'),dialog=document.getElementById('pop'),drops=document.getElementById('dropPanel33')
 const away35=()=>document.hidden||main?.classList.contains('reading')||dialog?.open||!!(drops&&!drops.hidden)||!!root.querySelector('.team33')
// A round trip can outlive an entire visit to inventory.
 let generation38=0,paused35=away35()
 const observer35=new MutationObserver(visible)
 for(const [el,key] of [[main,'class'],[dialog,'open'],[drops,'hidden']]){
  if(el)observer35.observe(el,{attributeFilter:[key]})
 }
 observer35.observe(root,{childList:true})
 function button(label,fn){
  const b=document.createElement('button');b.textContent=label;b.onclick=fn;actions.append(b)
 }
 function exit33(){
  if(confirm('雙方將結束同行，離線好友下次登入時結算。')){root.querySelector('.team33')?.remove();send('leave')}
 }
 root.team33=()=>{
  if(!room){note.textContent=load()?'正在核對戰場，請稍候或重新連線。':'請建立隊伍或輸入邀請碼';return}
  root.querySelector('.team33')?.remove()
  const panel=document.createElement('div');panel.className='team33'
  panel.textContent='雲端同行\n'+room.party.map((p,i)=>(i?'隊員':'隊長')+' ・ '+p.identity.name+(p.self?'（你）':p.online?' ・ 在線':' ・ 離線')).join('\n')+'\n'+arena.lastChild.textContent
  panel.textContent+='\n'+note.textContent
  const copy=async()=>{const code='W-'+room.code;try{await navigator.clipboard.writeText(code);panel.firstChild.textContent+='\n已複製邀請碼'}catch{panel.firstChild.textContent+='\n'+code;panel.style.overflowWrap='anywhere'}}
  for(const [title,fn] of [...(room.party.length===1?[['複製邀請碼',copy]]:[]),['退隊並結算',exit33],['返回戰鬥',()=>panel.remove()]]){
   const b=document.createElement('button');b.textContent=title;b.onclick=fn;panel.append(b)
  }
  root.append(panel)
 }
 function lobby(){
  delete actions.dataset.controls;delete arena.dataset.match;actions.replaceChildren();arena.replaceChildren()
  note.textContent=(api.oldReceipt?'已退出舊隊伍，已領收益保留。最後對帳會在返回單人後重試。':'')+'建房即可獨自掛機，好友可稍後加入。換裝於同步後下一場生效，取代原冒險，收益存入角色。'
  button('建立雲端隊伍',()=>send('create'))
  const input=document.createElement('input')
  input.placeholder='貼上好友的 W- 邀請碼'
  input.style.cssText='width:100%;box-sizing:border-box;padding:12px;background:#111824;color:white;font-size:16px'
  actions.append(input)
  button('加入隊伍',()=>{
   const code=input.value.trim().toLowerCase().replace(/^w-/,'')
   if(!/^[a-f0-9]{24}$/.test(code)){note.textContent='邀請碼不完整';return}
   send('join',code)
  })
  button('返回個人冒險',api.back)
 }
 let clock35,anchor35,elapsed35
 function tick35(){
  if(stopped||!room||document.hidden||!actions.dataset.controls||!actions.firstChild)return
  const ms=elapsed35+.75*Math.min(1800,performance.now()-anchor35)
  if(arena.children.length&&arena.second37!==Math.floor(ms/100)){
   arena.second37=Math.floor(ms/100)
   taunt37(arena,room,api,ms)
  }
  update38(actions.firstChild,'textContent','即時戰鬥 '+(ms/1000).toFixed(1)+' 秒')
 }
 function paint(v){
  const stamp=performance.now()
  const same=room&&room.wave===v.wave&&room.code===v.code
  elapsed35=same?Math.max(v.battleMs,Math.min(v.battleMs+300,elapsed35+.75*(stamp-anchor35))):v.battleMs
  anchor35=stamp
  if(!paused35)clock35??=setInterval(tick35,100)
  room=v
  if(!note.hidden)note.textContent=v.party.length===1?'獨自掛機中 ・ 等待好友加入':v.party.some(p=>!p.self&&!p.online)?'好友離線 ・ 仍在同行':'雙方在線'
  if(!note.hidden)note.textContent+=' ・ 已同步 '+new Date().toLocaleTimeString('zh-TW',{hour12:false})
  draw26(root,arena,v,api)
  update38(arena.lastChild,'textContent',api.progress()+' ｜ 本人同行經驗 '+v.xp+' ・ 靈石 '+v.stones+' ・ 掉落 '+v.drops)
  note.hidden=true
  const controls=[v.code,v.party.length,v.push,v.cleared,v.zone,v.pass,v.maxZone47].join('/')
  if(actions.dataset.controls!==controls){
   actions.dataset.controls=controls
   actions.replaceChildren(document.createElement('span'))
   button(v.push?'撤退':v.cleared?(v.zone>=(v.maxZone47??112)&&v.zone<112?'隊伍境界上限':v.zone<112?'下一領地':'已通關'):'推圖',()=>send(v.push?'retreat':v.cleared?'next':'push'))
   actions.lastChild.className='push34'
   actions.lastChild.disabled=v.cleared&&v.zone>=(v.maxZone47??112)
   button('報告',()=>api.report?.())
   actions.lastChild.className='report34'
  }
  actions.querySelector(".push34").disabled=!!(v.cleared&&v.zone>=(v.maxZone47??112))
  tick35()
  update38(actions.lastChild,'textContent','經驗 +'+v.xp+'\n靈石 +'+v.stones)

 }
 function retry(ms=5000){clearTimeout(timer);if(!paused35&&!stopped)timer=setTimeout(()=>{if(!away35())send(room?'sync':'open')},ms)}
 async function send(action,invite){
  if(stopped)return
  if(busy){
   if(action==='leave'||(['next','push','retreat'].includes(action)&&pending?.action!=='leave')){
    pending={action,wave:room?.wave,zone:room?.zone,pass:room?.pass}
    note.textContent='同步完成後執行…';if(actions.querySelector('.push34'))actions.querySelector('.push34').disabled=true
   }
   return
  }
  const sent35=performance.now(),generation=generation38
  const passive=action==='open'||action==='sync'
  const stale=()=>passive&&(generation!==generation38||away35())
  busy=true;clearTimeout(timer)
  const start=['create','join'].includes(action)
  try{
   if(start){note.textContent='正在儲存角色…';await prepare()}
   const a=load()
   if(!a)return lobby()
   const token=await credentials()
   if(stopped||load()?.session!==a.session||stale())return
   const body={action,session:a.session,code:invite||room?.code,seq:start?1:(room?.seq||0)+1,zone:room?.zone,wave:room?.wave,pass:room?.pass}
   if(action==="join"&&!invite&&api.friendAction?.op==="join")body.friendTag=api.friendAction.tag
   let signature
   if(start||action==='sync'){
    signature=api.signature()
    if(start)body.calculated=project()
    else if(signature!==lastBuild){
     body.calculated=await api.refresh()
     body.refresh=true
    }
   }
   if(stopped||stale())return
   const res=await fetch(url+'/adventure',{method:'POST',redirect:'error',signal:AbortSignal.timeout(14000),credentials:'omit',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)})
   const v=await res.json()
   if(stopped||load()?.session!==a.session)return
   if(!v.closed&&stale())return
   if(v.error==='reopen'||v.empty)note.hidden=false
   if(v.error==='reopen'){room=null;actions.replaceChildren();delete actions.dataset.controls;note.textContent='正在重新取得戰場…';retry(350);return}
   if(!res.ok||v.error)throw Error(v.error)
   if(v.empty&&!v.closed){pending=null;
    note.textContent='尚未入隊，請取消後再建立或加入。'
    delete actions.dataset.controls;actions.replaceChildren();button('取消入隊',()=>send('cancel'));return
   }
   if(body.calculated)lastBuild=signature
   await apply(v,delta)
   api.map47?.(v)
   if(stopped)return
   if(v.closed){pending=null;stop();api.back();return}
   if(action==='open')delete arena.serial26
   // Always commit explicit actions. Only draw on the current adventure view.
   if(!away35()&&generation===generation38)paint(v)
   else room=v
   // One request at a time. Count response latency toward the foreground interval.
   retry(Math.max(150,cadence35(v.fight.slot)-(performance.now()-sent35)))
   if(action==='create'&&api.friendAction?.op==='host'){
    const tag=api.friendAction.tag;api.friendAction=null
    try{await api.invite33(tag);note.hidden=false;note.textContent='已送出好友邀請'}catch{note.hidden=false;note.textContent='已建房，邀請未送出。請在好友名單重試。'}
   }
  }catch(e){
   if(stopped||stale()&&e.message!=='save')return
   note.hidden=false;room=null;delete actions.dataset.controls
   note.textContent=({invite:'邀請碼無效、過期或隊伍已滿。',changed:'角色版次變動，請重新確認。',auth:'請重新登入 Google。',save:'儲存暫停，請重新登入核對。'})[e.message]||'連線暫停，尚未確認的收益保留在戰場。'
   actions.replaceChildren()
   button('重新連線',()=>send('open'))
   if(load()&&!start)button('重連後退隊',()=>{if(confirm('重連後結束雙方同行並結算？')){pending={action:'leave'};send('open')}})
   if(load()&&start)button('取消入隊',()=>send('cancel'))
   if(!load())button('返回個人冒險',api.back)
   if(!start&&load()&&action!=='cancel'&&e.message!=='save')retry(10000)
  }finally{busy=false
   if(pending&&room&&!stopped){
    const job=pending;pending=null
    if(job.action==='leave'||(room.zone===job.zone&&room.pass===job.pass&&(job.action==='retreat'?room.push&&room.wave===job.wave:!room.push)))return send(job.action)
   }
   if(queued&&!stopped){queued=false;clearTimeout(timer);if(!away35())return send('open')}}
 }
 function visible(){
  const away=away35()
  if(stopped||paused35===away)return
  arena.generation38=++generation38
  paused35=away
  clearTimeout(timer)
  clearInterval(clock35);clock35=null
  if(away){
   queued=false
   delete arena.serial26
   return
  }
  if(!load())return
  if(busy)queued=true
  else send('open')
 }
 function stop(){stopped=true;arena.generation38=++generation38;observer35.disconnect();clearInterval(clock35);clearTimeout(timer);document.removeEventListener('visibilitychange',visible)}
 document.addEventListener('visibilitychange',visible)
 if(load()){note.textContent='正在同步戰場…';if(!paused35)send('open')}
 else if(api.friendAction)send(api.friendAction.op==='host'?'create':'join')
 else lobby()
 return stop
}
