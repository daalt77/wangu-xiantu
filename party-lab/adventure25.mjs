const artZone48=[1,2,3,22,29,30,43,44,57,58,71,72,85,86,99,100,4,5,6,23,31,32,45,46,59,60,73,74,87,88,101,102,7,8,9,24,33,34,47,48,61,62,75,76,89,90,103,104,10,11,12,25,35,36,49,50,63,64,77,78,91,92,105,106,13,14,15,26,37,38,51,52,65,66,79,80,93,94,107,108,16,17,18,27,39,40,53,54,67,68,81,82,95,96,109,110,19,20,21,28,41,42,55,56,69,70,83,84,97,98,111,112]
import rites50 from './rites.mjs'
import {divine44} from './divine44.mjs'
import {defenses44,evade44} from './control44.mjs'
import {css} from './online21.mjs?v=25'
import {arts} from './hero.mjs?restore=58'
const layout=`
body main #battleB #live25.play26 .hero21 article>.castGauge56{display:block!important;position:relative!important;flex:none!important;height:14px!important;width:100%!important;font:700 11px/14px system-ui!important;text-align:center;color:#fff6ca!important;text-shadow:0 1px 2px black,0 0 3px black;border-radius:6px;pointer-events:none;background:linear-gradient(90deg,#ab6717,#e7a12b var(--power56),#261d13 var(--power56))!important}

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
body main #battleB #live25.play26 .hero21.solo47 article{grid-column:1/-1!important;justify-self:center;width:56%;max-width:320px}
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
body main #battleB #live25.play26 .hero21 article>.paintingB{margin-left:23px!important;max-width:calc(100% - 23px)!important}
#live25.play26 .hero21 article>.effects43{position:absolute!important;left:2px!important;bottom:auto!important;z-index:20;flex-direction:column!important;width:21px!important;height:max-content!important;padding:0!important;background:transparent!important}
#live25.play26 .foes26:not(.boss36):has(.effects43){min-height:204px}
#live25.play26 .boss36 .enemy26{grid-auto-rows:17px}
:is(.effects43,.flags196,#bad201,dialog) .chip49{display:inline-flex!important;flex:none;align-items:center;justify-content:center;gap:1px;white-space:nowrap;font:700 11px/16px system-ui!important;letter-spacing:0;color:var(--ink49)!important;background:#101726!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink49) 50%,transparent);border-radius:4px;padding:0 2px!important;height:17px!important}
.chip49.icon49{position:relative!important;width:17px!important;height:17px!important;padding:0!important;box-sizing:border-box!important;overflow:visible!important;background:linear-gradient(150deg,color-mix(in srgb,var(--ink49) 28%,#101521),#0c1020 75%)!important}
.chip49.icon49:after{content:attr(data-stack);position:absolute;bottom:0;right:-1px;color:white;font:900 10px/10px Arial;text-shadow:0 1px 1px black,0 -1px 1px black,-1px 0 1px black,1px 0 1px black}
.chip49.icon49 svg{width:14px!important;height:14px!important}
.chip49.icon49[data-stack] svg{margin:-3px 3px 0 0;width:12px!important;height:12px!important}
.chip49 svg{position:static!important;width:13px!important;height:13px!important;flex:none}
.more49{font:700 9px/17px Arial!important;background:#202b40;color:#ffe6ab;border-radius:4px;padding:0 2px}
@media(prefers-reduced-motion:no-preference){
 .chip49.enter49{animation:statusIn49 .55s ease-out}
 .chip49.enter49 svg{animation:spark49 .52s ease-out}
}
@keyframes statusIn49{0%{box-shadow:inset 0 0 15px var(--ink49);filter:brightness(1.65)}100%{filter:none}}
@keyframes spark49{from{transform:rotate(-25deg) scale(.55)}55%{transform:scale(1.2)}}
#live25.play26 .enemy26[data-status49]{border-color:var(--edge49)!important}
#live25.play26 .effects43{gap:1px!important;box-sizing:border-box}
#live25.play26 .foes26:not(.boss36) .enemy26 em{background:#162233!important;color:#cbdaf0!important}
`
const glyph49={
 燃燒:'M10 1Q21 11 16 16Q10 22 4 16Q1 12 5 7L7 11Q11 6 10 1ZM10 12L8 16L11 18L13 15Z',
 流血:'M10 1C8 6 3 10 4 13A6 6 0 0 0 16 13C17 10 12 6 10 1ZM7 12Q6 15 10 16',
 中毒:'M6 2H14M8 2V8L3 16Q3 18 5 18H15Q17 18 17 16L12 8V2M6 12H14M9 15H10',
 嘲諷:'M2 6L10 10L18 6M2 12L10 16L18 12M10 1V5',
 重傷:'M10 17L3 10C-1 4 6 1 10 6C14 1 21 4 17 10ZM12 5L8 10H12L9 15',
 感電:'M12 1L3 12H9L8 19L17 8H11Z',寒氣:'M10 1V19M2 5L18 15M2 15L18 5M7 3L10 6L13 3M7 17L10 14L13 17',
 破甲:'M8 2L2 5L5 13L8 16L6 10L10 8ZM13 3L18 5L16 13L11 18L14 10L11 9Z',
 失神:'M2 10Q10 1 18 10Q10 19 2 10ZM3 18L17 2',
 混亂:'M2 5H5L15 15H18L15 12M2 15H5L15 5H18L15 8',
 護盾:'M10 2L18 5Q17 14 10 18Q3 14 2 5ZM10 6V14M6 10H14',
 禁療:'M10 3V17M3 10H17M3 3L17 17',易傷:'M10 2L18 10L10 18L2 10ZM10 6V11M10 14V14.3',
 禁錮:'M4 9H16V18H4ZM6 9V6A4 4 0 0 1 14 6V9M10 12V15',
 棋局:'M3 3H17V17H3ZM3 10H17M10 3V17M5 6H7M13 14H15',
 緩速:'M3 3H17M3 17H17M5 3Q5 8 10 10Q15 8 15 3M5 17Q5 12 10 10Q15 12 15 17',
 暈眩:'M10 1L12 7L19 8L14 12L16 18L10 14L4 18L6 12L1 8L8 7Z'}
function tone49(n){
 return n==='強力破甲'?'#ff545e':n==='麻痺'?'#ffe171':n==='嘲諷'?'#ffe069':n==='燃燒'?'#ff913d':n==='流血'?'#ff526a':/燃燒|助燃|嘲諷|破甲/.test(n)?'#ffb658':/重傷|流血|禁療|易傷/.test(n)?'#ff8999':/中毒|毒盾|衰弱/.test(n)?'#99e489':/冰|寒|霜|盾|分傷|緩速|霸體/.test(n)?'#8ddfff':'#dfbaff'
}
Object.assign(glyph49,{
 嘲諷:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M1 10H5M15 10H19M10 1V5M10 15V19M9 10H11',
 重傷:'M9 6C3 -1 -2 7 5 13L9 17L7 11L10 9ZM12 5C18 0 22 8 15 14L12 17L14 10L11 9Z',
 無敵:'M10 1L12 8L19 10L12 12L10 19L8 12L1 10L8 8Z',
 毒盾:'M10 2L18 5Q17 14 10 18Q3 14 2 5ZM7 7L13 12M13 7L7 12',
 致盲:'M2 7Q10 16 18 7M5 10L3 13M10 12V16M15 10L17 13',
 雷印:'M5 3H15L18 10L15 17H5L2 10ZM12 6L8 10H12L8 14',
 助燃:'M8 3Q19 16 9 18Q0 18 4 9L6 11ZM15 2V8M12 5H18',
 霜印:'M10 1L17 10L10 19L3 10ZM10 7V13M7 10H13',
 冰凍:'M10 1L15 7L12 17L8 19L5 7ZM5 16L1 8L4 10M15 16L19 8L16 10',
 麻痺:'M7 2L3 10H7L4 17M16 3L12 11H16L13 18',
 封招:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M4 16L16 4',
 衰弱:'M3 4L10 10L17 4M3 11L10 17L17 11',
 衰老:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M10 6V10L6 12',
 霸體:'M3 4L7 2L10 6L13 2L17 4L15 17H5ZM6 9H14M7 13H13',
 分傷:'M2 3L10 7L18 3V12L13 17L10 14L7 17L2 12ZM10 7V14',
 反制:'M8 2L2 8L8 14V10Q14 10 18 17Q18 5 8 6Z',
 沉默:'M2 8H5L10 3V17L5 12H2ZM14 7L19 13M19 7L14 13',
 詛咒:'M5 14C-7 -1 27 -1 15 14V18H5ZM6 9L8 10M14 9L12 10M10 15V18',
 物抗:'M3 3L8 4L16 14L14 16L4 8ZM10 17L17 10M15 15L18 18',
 法抗:'M10 2L18 16H2ZM10 18L18 5H2Z'
})
glyph49.強力破甲=glyph49.破甲
function chip49(name,count,time='',fresh=false,compact=false){
 if(name==='封靈')name='封招'
 const fill=['重傷','感電','燃燒','流血','無敵','反制','暈眩','破甲'].includes(name)
 const svg='<svg aria-hidden="true" viewBox="0 0 20 20" fill="'+(fill?'currentColor':'none')+'" fill-rule="evenodd" stroke="currentColor" stroke-width="'+(fill?1:2.1)+'" stroke-linejoin="round" stroke-linecap="round"><path d="'+glyph49[name]+'"/></svg>'
 return '<b class="chip49'+(fresh?' enter49':'')+(compact?' icon49':'')+'" data-state="'+name+'" aria-label="'+name+(count?' '+count+' 層':'')+'"'+(compact&&count>1?' data-stack="'+count+'"':'')+' style="--ink49:'+tone49(name)+'">'+svg+(compact?(time?'<small style="position:absolute;top:-3px;left:-2px;color:white;background:#121820de;border-radius:2px;font:700 9px/10px sans-serif">'+parseInt(time,10)+(time.endsWith('回合')?'回':'s')+'</small>':''):name+(count?'×'+count:time?' '+time:''))+'</b>'
}
function endFlash50(node,list,alive){
 const dazed=list.some(x=>(x.name||x[0])==='失神')
 if(node.dazed50&&alive&&!dazed){
  const note=document.createElement('span')
  note.textContent='失神解除'
  note.style.cssText='position:absolute!important;top:0!important;left:50%!important;transform:translateX(-50%);white-space:nowrap;z-index:35;pointer-events:none;color:#ead8ff;background:#251a37;padding:2px 5px;font:700 12px/15px system-ui;border-radius:5px'
  node.append(note)
  if(node.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)note.animate([{opacity:1},{opacity:0,top:'-5px'}],{duration:900})
  setTimeout(()=>note.remove(),900)
 }
 node.dazed50=dazed
}
function strip49(bar,items,width){
 const before=bar.names49||[]
 const list=items.slice().sort((a,b)=>Number(b.name==='嘲諷')-Number(a.name==='嘲諷'))
 const slots=Math.max(1,Math.floor(width/20))
 const n=list.length>slots?slots-1:list.length
 const key=JSON.stringify([n,list.map(x=>[x.name,x.count,x.time])])
 if(bar.render49===key)return
 bar.innerHTML=list.slice(0,n).map(x=>chip49(x.name,x.count,x.time,!before.includes(x.name),true)).join('')+(n<list.length?'<b class="more49">+'+(list.length-n)+'</b>':'')
 bar.render49=key;bar.names49=list.map(x=>x.name)
}
const legend196={
 無敵:['免','#276179','免疫直接攻擊，持續傷害仍會生效。'],
 毒盾:['毒','#24704c','受擊時使攻擊者中毒，破盾後 15 秒重生。'],棋局:['棋','#684388','物防降低 20%，全抗降低 10 點，迴避降低 10 個百分點，結束時受空間傷害。'],
 致盲:['盲','#696380','攻擊有 15% 機率落空。'],寒氣:['寒','#206985','每層減速 5%，維持 8 戰鬥秒。五層清空並冰凍 2 秒，受控制抗性影響。'],雷印:['印','#765093','供靈獸引爆。'],助燃:['焰','#b84811','燃燒傷害增加 30%。'],霜印:['霜','#3388ad','持續 6 戰鬥秒，冰凍期間受到的非真實傷害提高 30%。'],
 失神:['◎','#763ca2','命中 −40、迴避 −20 個百分點，命中懲罰與角色閃避合計最多 90%，無法暴擊，首次扣一格蓄力，持續 3 回合，重複刷新。'],
 冰凍:['❄','#176596','暫停行動。'],暈眩:['✦','#98560c','暫停行動。'],感電:['電','#773599','每層承傷 +5%，最多 5 層，8 戰鬥秒，與易傷相加，中毒除外。'],麻痺:['ϟ','#773599','每次判定有 40% 機率無法行動。'],封招:['⊘','#834027','僅能普攻，可蓄力。'],禁錮:['鎖','#32586b','打斷蓄力且期間無法蓄力。'],
 混亂:['亂','#684388','轉為攻擊自身。'],緩速:['緩','#215a85','敵方行動速度降低 30%，我方受極寒領域影響時降低 35%。'],衰弱:['衰','#606336','攻擊威力降低 25%。'],衰老:['老','#735936','攻速降低 15%，持續 3 回合。'],易傷:['傷','#aa4026','直接傷害與流血提高 20%，重複施加刷新。'],
 中毒:['毒','#477032','每層基礎傷害 30%，獨立 3 戰鬥秒，基礎 15 層，毒抗減傷，穿盾。'],流血:['滴','#aa1f36','每層基礎傷害 10%＋最大氣血 0.3%（王 0.08%），4 回合，基礎 6 層，上限 20 層。'],燃燒:['焰','#bb4516','每層造成點燃招式基礎傷害的 25%，3 回合，基礎 4 層，上限 15 層。'],
 霸體:['霸','#397065','免疫新異常。'],分傷:['援','#247273','施招者分擔隊友的直擊傷害。'],反制:['反','#77471e','抵銷下一次敵方招式並反擊。'],
 沉默:['默','#653d7e','打斷施招並沉默 2 秒。'],禁療:['禁','#8d3742','6 秒內無法回復氣血。'],重傷:['重','#953231','8 秒內治療效果減半。'],強力破甲:['破','#e9954f','防禦降低 70%，同類取最高值。'],破甲:['破','#86532d','防禦降低 40%，強力破甲降低 70%，取最高值。'],嘲諷:['嘲','#a14320','單體攻擊優先攻擊嘲諷者。'],護盾:['盾','#28638c','優先抵消傷害。'],詛咒:['咒','#5d3967','招式回血效果降低 70%。'],物抗:['物','#585436','物理直擊減傷 80%，每 8 秒切換。'],法抗:['法','#53529b','法術直擊減傷 80%，每 8 秒切換。']
}
export function statusList43(e,b,now,hero=false){
 if(!e?.hp)return []
 const list=[],seen=new Set()
 function add(name,count=0,detail=''){
  if(seen.has(name))return
  seen.add(name);list.push({name,count,detail})
 }
 const time=(name,end)=>{if(end>now)add(name,0,'剩餘 '+Math.ceil((end-now)/1000)+' 秒')}
 if(hero){
  for(const [label,n,duration] of e.foe74||[])add(label,n,'剩餘 '+duration)
  for(const [k,name] of Object.entries({burn:'燃燒',poison:'中毒',cuts:'流血',seal:'封招',curse:'詛咒',slow:'緩速'})){
   let d=b?.bad?.[k]
   if(k==='seal'&&e.clean29>now)continue
   if((k==='seal'||k==='slow')&&e.short50&&d?.start44!=null)d={...d,until:(d.start44+d.until)/2}
   if(d?.until>now)add(name,['burn','poison','cuts'].includes(k)?d.count:0,'剩餘 '+Math.ceil((d.until-now)/1000)+' 秒'+(['burn','poison'].includes(k)?'，最多 '+d.left+' 次':''))
  }
  time('霸體',Math.max(b?.protect||0,e.immune50||0));time('分傷',b?.share)
  if(e.toxic46)add('毒盾')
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
 if(Object.hasOwn(legend196,e.ctrlName177))time(e.ctrlName177,e.ctrlUntil177)
 if(e.voltEnd44>now&&e.volt44)add("感電",e.volt44,"剩餘 "+Math.ceil((e.voltEnd44-now)/1000)+" 秒")
 if(e.coldEnd29>now&&e.cold29)add('寒氣',e.cold29,'剩餘 '+Math.ceil((e.coldEnd29-now)/1000)+' 秒')
 if(e.mark29)add('雷印',e.mark29)
 if(e.barrier)add('護盾')
 time('無敵',e.invUntil)
 for(const [k,name] of Object.entries({silence:'沉默',stop:'禁療',wound:'重傷',break:'破甲',counter:'反制'}))if(k!=='break'||!((b||e).strong44>now))time(name,Math.max(e[k]||0,b?.[k]||0))
 if(e.board46?.length)time('棋局',Math.max(...e.board46.map(x=>x.end)))
 const strong=Math.max((b||e).strong44||0,e.strongDiv44||0)
 if(strong>now){
  const i=list.findIndex(x=>x.name==='破甲')
  if(i>=0)list.splice(i,1)
  time('強力破甲',strong)
 }
 time('嘲諷',Math.max(e.rage29||0,b?.taunt||0,e.taunt||0))
 if(b?.traits?.includes(25))add(Math.floor(now/8000)%2?'法抗':'物抗')
 return list
}
function badges43(node,list,title,wide=false){
 if(!node)return
 const art=node.matches('article')&&node.querySelector('.paintingB')
 const width=art?Math.max(20,art.offsetHeight-4):node.clientWidth-5,key=JSON.stringify([width,list,title,art?.offsetTop])
 if(node.key43===key)return
 node.key43=key
 let bar=node.querySelector('.effects43')
 if(!list.length){bar?.remove();delete node.dataset.status49;return}
 const accent=list.find(s=>s.name==='嘲諷')||list[0]
 if(node.dataset.status49!==accent.name){
  node.dataset.status49=accent.name
  node.style.setProperty('--edge49',tone49(accent.name))
  if(node.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   node.animate([{boxShadow:'inset 0 0 14px '+tone49(accent.name)},{boxShadow:'inset 0 0 0 transparent'}],{duration:520})
 }
 if(!bar){
  bar=document.createElement('button');bar.className='effects43';bar.type='button';node.append(bar)
  bar.onclick=event=>{
   event.stopPropagation()
   const dialog=document.createElement('dialog')
   dialog.style.cssText='background:#101927;color:#f6e6bf;border:1px solid #ccab66;border-radius:12px;padding:18px;max-height:75dvh;overflow:auto;font:16px/1.8 system-ui'
   const head=document.createElement('strong');head.textContent=node.title49+' · 戰鬥狀態';dialog.append(head)
   if(node.defense44){const line=document.createElement('p');line.textContent=node.defense44;dialog.append(line)}
   for(const s of node.states43){
    const line=document.createElement('div');line.style.cssText='margin:10px 0;color:#f4ecd9;font-size:14px'
    const hint=node.closest('.hero21')&&['燃燒','中毒','流血'].includes(s.name)?'持續扣除氣血':legend196[s.name]?.[2]||''
    line.innerHTML=chip49(s.name,s.count)
    line.append(' '+s.detail,document.createElement('br'),hint)
    dialog.append(line)
   }
   const close=document.createElement('button');close.textContent='關閉';close.onclick=()=>dialog.close();dialog.append(close)
   document.body.append(dialog);dialog.onclose=()=>dialog.remove();dialog.showModal()
  }
 }
 if(art)bar.style.setProperty('top',(art.offsetTop+2)+'px','important')
 node.title49=title;node.states43=list
 bar.title=list.map(s=>s.name+(s.count?' '+s.count+' 層':'')+' '+s.detail).join('、')
 bar.setAttribute('aria-label',bar.title)
 strip49(bar,list.map(s=>({...s,time:s.detail?.match(/^剩餘 (\d+秒|\d+回合)$/)?.[1]||(s.name==='嘲諷'?s.detail.replace(/剩餘 | /g,''):'')})),width)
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
  endFlash50(node,list,e.hp)
  api.controlFX51?.(i===0&&arena.querySelector('.boss26')||node,list,e.hp)
  const def=defenses44(v.zone,v.fight.slot,v.fight.special41,i,v.fight.enemies.length,e.title)
  node.defense44='迴避 '+Math.round(100*evade44(e,def.dodge))+'%　格擋 '+def.guard+'%'
  node.title=node.defense44
  const label=node.querySelector('em')
  const goal50=b?.lord&&b.phase&&(b.id===10||b.t<4)?2:3
  const text=b?.cast!=null?(b.pulses?'連續施放':'蓄力中'):b?'普攻 '+Math.min(goal50,b.charge)+'/'+goal50:'普攻'
  const action69=b?.cue69
  const fresh69=action69&&now-action69.at<1650
  if(b?.cast!=null){
   const left=Math.max(0,e.wait-(now-v.battleMs))
   api.bossCue50?.(arena.querySelector('.boss26')||node,rites50[b.cast]?.[0],left,rites50[b.cast]?.[1],true,!!b.pulses)
  }
  update38(label,'textContent',fresh69?action69.name:b?.cast!=null?rites50[b.cast]?.[0]||text:text)

  badges43(node,list,e.title,i===0&&!!v.fight.slot)
  if(sec){
   const actor=v.party[pet?e.tank29:(b||e).tank]
   if(actor?.hp)holders.set(actor,[sec,pet?e.shred29:0])
  }
 }
 if(v.fight.slot){
  const field=arena.children[1]
  const rows=['50px','minmax(0,1fr)']
  for(let i=1;i<v.fight.enemies.length;i+=4)rows.push('55px')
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
 order.forEach((p,j)=>{
  const card=arena.children[2].children[j],list=statusList43(p,v.fight.boss,now,true)
  const venom=v.fight.boss?.venom56?.[v.party.indexOf(p)+'_-1']?.values?.length
  if(p.hp&&venom&&!list.some(x=>x.name==='中毒'))list.push({name:'中毒',count:venom,detail:'功法附毒'})
  badges43(card,list,p.identity?.name||'角色');api.controlFX51?.(card,list,p.hp)
 })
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
  api.scene62?.(v)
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
    const img=document.createElement('img');img.className=v.fight.slot===6?'boss26':'boss26 minor55'
    img.src=v.fight.slot===6?'./領地王立繪/'+e.title+'.webp':'./關卡王立繪/'+String(artZone48[v.zone-1]).padStart(3,'0')+'-0'+v.fight.slot+'-'+e.title+'.webp'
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
  arena.children[2].classList.toggle('solo47',order.length===1)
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
 const lead=v.fight.enemies[0],wave51=JSON.stringify([v.code,v.wave])
 if(arena.wave51!==wave51){arena.wave51=wave51;arena.foes51={};arena.spawn51=0}
 if(lead?.spawn51>arena.spawn51&&serial!==Infinity)api.rune51?.(dest(chief),'召喚・'+lead.minion51+' ×'+(lead.spawn51-arena.spawn51),'#ffdf87','✦')
 arena.spawn51=lead?.spawn51||0
 if(arena.team51!==wave51){arena.team51=wave51;arena.totals51={}}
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

  api.shieldBar50?.(n.querySelector('progress'),e.barrier,e.max,e.hp)
  if(n.barrier50>e.barrier&&e.hp&&e.cell===chief&&boss)api.shieldHit50?.(boss,n.barrier50-e.barrier)
  n.barrier50=e.barrier||0
  const last51=arena.foes51[e.cell]||0
  if(serial!==Infinity&&e.regen51>last51)api.healPop50?.(dest(e.cell),e.regen51-last51,'回血')
  arena.foes51[e.cell]=e.regen51||0
  clearTimeout(n.hide28)
  const alive=e.hp>0
  if(alive||n.wave207!==wave51){n.dead207=null;n.wave207=wave51}
  if(!alive)n.dead207??=now
  const remaining=alive?0:Math.min(n.dead207+900,n.hold28||0)-now
  const hide=()=>{
   n.style.setProperty('display','none','important')
   if(boss&&e.cell===chief)boss.style.setProperty('display','none','important')
  }
  if(alive||remaining>0){
   n.style.removeProperty('display')
   n.style.setProperty('opacity',alive?'1':'.32','important')
   if(boss&&e.cell===chief)boss.style.removeProperty('display')
   if(!alive)n.hide28=setTimeout(hide,remaining)
  }else hide()
  update38(n.querySelector('progress'),'value',e.hp/e.max);update38(n.querySelector('small'),'textContent',api.points10(e.hp)+' / '+api.points10(e.max))
 }
 order.forEach((p,i)=>{
  const n=arena.children[2].children[i],labels=n.querySelectorAll(':scope > small')
  for(const [key,kind] of [['regen51','回血'],['drain51','吸血']]){
   const id51=i+key,last51=arena.totals51[id51]
   if(serial!==Infinity&&p[key]>(last51||0))api.healPop50?.(n,p[key]-(last51||0),kind)
   arena.totals51[id51]=p[key]||0
  }
  const stat=Number.isSafeInteger(p.xp32)&&api.xpStats?.(p.xp32,p.rank)
  update38(labels[0],'textContent',stat?.realm||'練皮 健體 鍛骨 練神 金丹 元嬰 大成 洞虛 合道 渡劫 至尊'.split(' ')[p.rank]+'境')
  update38(labels[1],'textContent','氣血 '+api.points10(p.hp)+'/'+api.points10(p.maxHP)+(p.shield?' 盾'+api.points10(p.shield):''))
  api.shieldBar50?.(labels[1],p.shield,p.maxHP,p.hp)
  update38(labels[2],'textContent','靈力 '+p.mp+'/'+p.maxMP)
  let gauge=n.querySelector('.castGauge56')
  if(!gauge){gauge=document.createElement('div');gauge.className='castGauge56';labels[3].after(gauge)}
  const goal=p.goal56||3,charge=p.hp&&!p.basicOnlyG?Math.min(goal,p.swings||0):0
  update38(gauge,'textContent',p.basicOnlyG?'僅普攻':'蓄力 '+charge+'/'+goal)
  gauge.style.setProperty('--power56',100*charge/goal+'%')
  update38(labels[3],'textContent',stat?.label||'同行經驗 +'+(p.earned32||0))
  ;[100*p.hp/p.maxHP,100*p.mp/p.maxMP,stat?.pct||0].forEach((pct,j)=>labels[j+1].style.setProperty('--fill',pct+'%'))
  n.querySelectorAll('.pet26').forEach((pet,j)=>{
   const u=p.pets[j],hp=pet.querySelector('.hp35'),charge=pet.querySelector('.charge35')
   const boss69=v.fight.boss
   const poisoned=!!(u.hp&&!(u.buff29?.immune?.end>v.battleMs)&&(u.foe74?.poison?.values?.length||boss69?.bad?.poison?.until>v.battleMs||boss69?.venom56?.[v.party.indexOf(p)+'_'+u.slot]?.values?.length))
   if(poisoned!==pet.hasAttribute('data-poison69'))pet.toggleAttribute('data-poison69',poisoned)
   const token51=i+'pet' +j,prev51=arena.totals51[token51]||0
   if(serial!==Infinity&&u.regen51>prev51)api.healPop50?.(pet,u.regen51-prev51,'回血')
   arena.totals51[token51]=u.regen51||0
   api.shieldBar50?.(hp,u.shield31,u.max,u.hp)
   update38(hp,'max',u.max);update38(hp,'value',u.hp);update38(hp,'title','氣血 '+api.points10(u.hp)+' / '+api.points10(u.max))
   update38(charge,'max',u.goal42||3);update38(charge,'value',u.charge);update38(charge,'title','蓄力 '+u.charge+' / '+(u.goal42||3))
   pet.style.opacity=u.hp?'1':'.45'
  })
 })
 taunt37(arena,v,api,v.battleMs)
 const missed69=v.fight.boss?.cue69
 if(missed69&&missed69.serial>serial&&v.battleMs-missed69.at<1650&&!events.some(e=>e.serial===missed69.serial))
  api.bossCue50?.(dest(chief),missed69.name)
 events.forEach((e,i)=>setTimeout(()=>{
  if(generation!==arena.generation38||!arena.isConnected||arena.dataset.match!==key||document.hidden||!arena.offsetWidth)return
  const p=v.party[e.actor],card=arena.children[2].children[order.indexOf(p)]
  if(v.fight.slot&&e.enemy===chief&&e.incoming&&e.name!=='功法中毒')
   api.bossCue50?.(dest(chief),e.name||rites50[e.rite]?.[0]||'普攻')
  if(p&&card&&e.guard37)api.pulse37?.(card,dest(e.hits.at(-1)?.cell),true,e.zero56)
  if(p&&card&&(e.reply==='嘲諷'||e.pet===5&&e.name!=='普攻'))api.pulse37?.(card)
  const name=e.name||arts.get(e.id)?.name
  if(p&&card&&e.pet!=null&&name&&name!=='普攻')api.petLabel29?.(card.querySelectorAll('.pet26')[e.slot],name,p.pets[e.slot]?.stage29)
  if(p&&card&&e.divine44)api.cast?.(card,"本命・"+name)
  if(p&&card&&name&&e.id&&e.pet==null&&!e.divine44&&!e.hits?.some(h=>h.damage)){
   if(!e.misses42?.length&&!e.guard37&&!e.dot)api.fx(card,card,p,{...e},0,name,[card])
   else api.cast?.(card,name)
  }
  const hits=(e.hits||[]).filter(h=>(h.damage||e.counter&&e.name==='狻猊雷擊')&&dest(h.cell))
  const targets=[...new Set(hits.map(h=>dest(h.cell)))]
  if(p&&card&&e.divine44)api.god66?.(card,targets[0]||dest(chief),p.physique)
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
    view.ignite57=!!hit.ignite57
    api.fx(src,dest(hit.cell),p,e.divine44||e.guard37?{...view,crit:hit.crit,shock37:hit.shock37}:view,hit.damage,name,targets,hit.spirit31)
   }
  }
  for(const heal of e.heals50||[]){
   const recipient=arena.children[2].children[order.indexOf(v.party[heal.i])]
   const target=heal.slot==null?recipient:recipient?.querySelectorAll('.pet26')[heal.slot]
   if(target)api.healPop50?.(target,heal.amount,heal.kind)
  }
  for(const hit of e.incoming||[]){
   const victim=arena.children[2].children[order.indexOf(v.party[hit.i??e.victim])]
   const source=e.enemy===v.fight.enemies[0].cell&&arena.querySelector('.boss26')||arena.querySelector('[data-cell="'+e.enemy+'"]')
   const target=victim&&(hit.slot>=0?victim.querySelectorAll('.pet26')[hit.slot]:victim)
   if(target){
    if(hit.absorbed50)api.shieldHit50?.(target,hit.absorbed50)
    const foe62=v.fight.enemies.find(x=>x.cell===e.enemy)
    api.fx(source,target,null,{...e,defense56:hit.defense56,foe62,foeName51:foe62?.title},hit.damage)
   }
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
 let generation38=0,paused35=away35(),hidden35=document.hidden,netGeneration72=0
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
  if(drops&&!drops.hidden){drops.hidden=true;document.getElementById('drops33')?.setAttribute('aria-expanded','false')}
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
  note.textContent='建房即可獨自掛機，好友可稍後加入。換裝於同步後下一場生效，取代原冒險，收益存入角色。'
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
 let failures46=0,recovering46=false
 function record46(reason,action){
  try{
   const key='battleSync46',rows=JSON.parse(sessionStorage.getItem(key)||'[]')
   sessionStorage.setItem(key,JSON.stringify([...rows.slice(-19),{at:Date.now(),reason,action,attempt:failures46,zone:room?.zone,wave:room?.wave}]))
  }catch{}
 }
 function recover46(reason,action){
  failures46++;record46(reason,action)
  recovering46=true
  const push=actions.querySelector('.push34')
  if(push)push.disabled=true
  if(failures46>=5){
   note.hidden=false;note.textContent='同步暫停，戰場進度保留。'
   const again=document.createElement('button');again.textContent='重新連線'
   again.onclick=()=>{if(!busy){failures46=0;note.textContent='連線中…';send('open')}}
   note.append(again);return
  }
  if(failures46>1||!room){note.hidden=false;note.textContent='戰場同步中 · '+failures46+'/5'}
  retry(400*2**(failures46-1))
 }
 let clock35,anchor35,elapsed35
 function tick35(){
  if(stopped||recovering46||!room||document.hidden||!actions.dataset.controls||!actions.firstChild)return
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
   button('收益明細',()=>api.detail53?api.detail53():api.report?.())
   actions.lastChild.className='report34'
  }
  actions.querySelector(".push34").disabled=!!(v.cleared&&v.zone>=(v.maxZone47??112))
  tick35()
  update38(actions.lastChild,'textContent',api.rate53?.()??'收益明細')

 }
 function retry(ms=5000){clearTimeout(timer);if(!document.hidden&&!stopped)timer=setTimeout(()=>{if(!document.hidden)send(room&&!recovering46?'sync':'open')},ms)}
 async function send(action,invite){
  if(stopped)return
  if(busy){
   if(action==='leave'||(['next','push','retreat'].includes(action)&&pending?.action!=='leave')){
    pending={action,wave:room?.wave,zone:room?.zone,pass:room?.pass}
    note.textContent='同步完成後執行…';if(actions.querySelector('.push34'))actions.querySelector('.push34').disabled=true
   }
   return
  }
  const sent35=performance.now(),generation=generation38,network=netGeneration72,requestedAt=Date.now()
  const passive=action==='open'||action==='sync'
  // Visual panels suppress animation, not receipt collection.
  const stale=()=>passive&&(network!==netGeneration72||document.hidden)
  if(passive&&(document.hidden||api.canSync72?.()===false)){retry(750);return}
  busy=true;clearTimeout(timer)
  const start=['create','join'].includes(action)
  try{
   if(start){note.textContent='正在儲存角色…';await prepare()}
   const a=load()
   if(!a)return lobby()
   const token=await credentials()
   if(stopped||load()?.session!==a.session||stale())return
   const body={action,snapshot46:action==='sync',session:a.session,code:invite||room?.code,seq:start?1:(room?.seq||0)+1,zone:room?.zone,wave:room?.wave,pass:room?.pass}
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
   if(v.empty)note.hidden=false
   if(passive&&room&&(res.status>=500||v.error==='unavailable'))return recover46('unavailable',action)
   if(v.error==='reopen')return recover46('reopen',action)
   if(!res.ok||v.error)throw Error(v.error)
   if(v.empty&&!v.closed){recovering46=false;room=null;pending=null;
    note.textContent='尚未入隊，請取消後再建立或加入。'
    delete actions.dataset.controls;actions.replaceChildren();button('取消入隊',()=>send('cancel'));return
   }
   if(v.resynced46)record46('snapshot',action)
   else if(body.calculated)lastBuild=signature
   // An inventory transaction may start while the request is in flight.
   // Reopen later and use the same cumulative receipt; never race the save.
   if(api.canSync72?.()===false){recovering46=true;retry(750);return}
   await apply(v,delta)
   root.receiptAt72=requestedAt
   if(recovering46)record46('restored',action)
   recovering46=false
   if(action!=='open'||!room)failures46=0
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
   if(passive&&room&&['TypeError','TimeoutError','AbortError','SyntaxError'].includes(e.name))return recover46(e.name,action)
   record46('error',action)
   note.hidden=false;room=null;delete actions.dataset.controls
   note.textContent=({invite:'邀請碼無效、過期或隊伍已滿。',changed:'角色版次變動，請重新確認。',auth:'請重新登入 Google。',save:'儲存暫停，請重新登入核對。'})[e.message]||'連線暫停，尚未確認的收益保留在戰場。'
   actions.replaceChildren()
   button('重新連線',()=>send('open'))
   if(load()&&!start)button('重連後退隊',()=>{if(confirm('重連後結束雙方同行並結算？')){pending={action:'leave'};send('open')}})
   if(load()&&start)button('取消入隊',()=>send('cancel'))
   if(!load())button('返回個人冒險',api.back)
   if(!start&&load()&&action!=='cancel'&&e.message!=='save')retry(10000)
  }finally{busy=false
   if(pending&&room&&!recovering46&&!stopped){
    const job=pending;pending=null
    if(job.action==='leave'||(room.zone===job.zone&&room.pass===job.pass&&(job.action==='retreat'?room.push&&room.wave===job.wave:!room.push)))return send(job.action)
   }
   if(queued&&!stopped){queued=false;clearTimeout(timer);if(!document.hidden)return send('open')}}
 }
 function visible(){
  const away=away35()
  if(stopped)return
  const changed=hidden35!==document.hidden,visualChanged=paused35!==away
  if(changed){hidden35=document.hidden;netGeneration72++;clearTimeout(timer)}
  if(paused35!==away){
   arena.generation38=++generation38
   paused35=away
   clearInterval(clock35);clock35=null
   if(away)delete arena.serial26
  }
  if(document.hidden){queued=false;return}
  if(!load())return
  // Reconnect even when the player returns to the bag or a report dialog.
  if(changed||visualChanged&&!away){
   if(busy)queued=true
   else send('open')
  }
 }
 function stop(){stopped=true;arena.generation38=++generation38;observer35.disconnect();clearInterval(clock35);clearTimeout(timer);document.removeEventListener('visibilitychange',visible)}
 document.addEventListener('visibilitychange',visible)
 if(load()){note.textContent='正在同步戰場…';if(!document.hidden)send('open')}
 else if(api.friendAction)send(api.friendAction.op==='host'?'create':'join')
 else lobby()
 return stop
}
