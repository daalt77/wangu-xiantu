const spiritSteps=[0,100,500,2000,8000,30000],spirits=['沉睡','初醒','通靈','化形','覺醒','歸真']
function soul31(a){
 const n=Math.max(0,Math.floor(Number(a?.soul)||0))
 if(a?.spirit31)return Math.min(30000,n)
 const old=[0,10,40,100,250,600],i=old.filter(t=>n>=t).length-1
 return i>=5?30000:spiritSteps[i]+Math.floor((n-old[i])*(spiritSteps[i+1]-spiritSteps[i])/(old[i+1]-old[i]))
}
const spiritLevel=a=>Math.max(0,spiritSteps.filter(n=>soul31(a)>=n).length-1)
const book31=new Map(`雷獄神劍 暴擊 8/10/12 暴20落雷 暴20感電 暴20連鎖
血河長刀 吸血 3/4/5 攻30流血 血回春 血護盾
定海神針 水 14/17/20 水寒氣 寒冰凍 寒冰爆
裂雲長弓 高血增傷 15/20/25 首暴擊 首穿透 殺重置
鎮獄重鎚 普攻 16/21/26 普15暈眩 暈重擊 普4重擊
九曜琴 治療 15/20/25 招回春 招護盾 招淨化
凝霜槍 單體 12/16/20 普寒氣 寒穿透 寒龍擊
鳳翎弓 易傷增傷 18/23/28 普20易傷 弱延長 弱火箭
翠竹扇 普攻回靈 9/12/15 普援護 普加速 普6全復
碎星鎚 群攻 12/16/20 群15震波 群易傷 群聚力
幽月飛針 暴擊回靈 10/15/20 普中毒 毒增層 暴毒爆
佛怒金蓮 全體普攻 0/8/15 普20流血 血蓮爆 普5蓮華
流光仙劍 身法 15/22/30 閃反擊 閃暴擊 閃殘影
太虛道劍 空間 13/16/20 攻15穿透 空斬擊 空虛空
斷岳狂刀 暴傷 16/22/30 暴破防 弱蓄勢 暴15斬擊
赤霄魔刀 殘血增傷 17/22/28 危蓄勢 危斬擊 死狂化
通天神木棍 木 14/17/20 木中毒 毒擴散 毒回春
乾坤伏魔棍 火 14/17/20 火點燃 燃增層 滿炎爆
撼地神鎚 土 14/17/20 攻10地震 震破防 震群暈
忘川古琴 節靈 10/13/16 招15免耗 免回靈 招4免耗
鳴凰仙琴 靈獸攻擊 13/17/22 獸加速 獸回春 獸20追擊
破軍龍槍 力量 10/15/20 攻15破防 弱龍擊 普貫穿
逐電銀槍 雷 14/17/20 普15追刺 刺感電 招三刺
流霞羽扇 風 14/17/20 風加速 風殘影 閃風刃
玄冰折扇 蓄力 12/16/20 招寒氣 寒冰緩 招3群緩
千影飛針 招式 8/12/16 普飛針 針暴擊 普3六針
鳴雷甲 格擋 4/6/8 格落雷 格感電 格連鎖
血焰衣 氣血 8/12/16 受20點燃 燃虛弱 危護盾
寒潮鎧 全抗 12/16/20 受寒氣 寒冰緩 受4護盾
孤雲袍 閃避 4/6/8 閃回春 閃回靈 閃2淨化
山岳甲 物防 12/18/25 格護盾 盾減傷 格反擊
夜星衣 異抗 10/15/20 受淨化 受蓄勢 受5護體
玄冰鎧 減傷 4/6/8 受15冰刺 冰冰緩 冰冰凍
燃羽甲 受治 10/15/20 危回春 危護盾 死復活
竹隱袍 行動回血 1/2/3 招淨化 招援護 招全復
紫宸衣 反傷 5/8/12 受易傷 受虛弱 受震波
掣電靴 身法 12/18/25 攻10蓄力 攻加速 首雙蓄
燼行履 火 8/12/16 普點燃 燃致盲 閃炎爆
渡水靴 水 8/12/16 受解寒 受回春 受加速
踏風履 攻速 5/8/12 閃加速 閃疾行 閃3追擊
碎岩靴 破擋 5/8/12 普穿透 普破防 弱暴擊
摘星履 命中 5/8/12 首穿透 普15追擊 攻4暴擊
雪行靴 閃避 4/6/8 閃回靈 閃寒氣 閃冰刺
逐日履 普攻 8/12/16 普3流血 血冰緩 血蓄力
聽竹靴 治療 8/12/16 招援護 招加速 招全速
星河履 空間 8/12/16 招15殘影 閃蓄力 死保命
雷鳴佩 雷 10/15/20 雷感電 雷強電 雷落雷
丹霞佩 火 10/15/20 火助燃 燃增層 暴炎爆
澄心玉 靈力 15/20/25 普回靈 盈蓄勢 盈護盾
流風佩 風 10/15/20 風致盲 風加速 風25風刃
崑山玉 土 10/15/20 土護盾 盾蓄勢 受地震
星魂佩 空間 10/15/20 空穿透 空失神 空虛空
寒月佩 水 10/15/20 水寒氣 寒冰凍 寒易傷
丹鳳墜 吸血 2/3/4 火回春 火蓄勢 受火箭
碧篁玉 木 10/15/20 木中毒 毒增層 毒毒爆
天衡儀 屬性 5/8/12 換蓄勢 換聚力 換3追擊
霹靂戒 暴擊 5/8/10 暴落雷 暴感電 暴3連鎖
赤鱗戒 暴傷 15/20/30 暴點燃 燃蓄勢 燃炎爆
滄海戒 節靈 5/8/12 招回靈 盈蓄勢 招5免耗
飛羽戒 攻速 5/8/12 普10追擊 追蓄力 追三刺
龍骨戒 物攻 8/12/16 普穿透 普破防 弱追擊
星塵戒 全元素 8/12/16 暴回靈 暴易傷 暴星爆
冰魄戒 水 10/15/20 暴寒氣 寒蓄勢 暴冰爆
焚心戒 流血增傷 15/25/35 暴流血 血增層 血斬擊
青藤戒 回復 10/15/20 招護盾 盾減傷 危援護
星芒戒 首領 8/12/16 王20星擊 王穿透 斬星爆
引雷幡 雷 10/15/20 普5落雷 幡感電 幡雷海
紅蓮燈 火 10/15/20 招3點燃 燈傳火 燃殺爆
歸潮珠 治療 10/15/20 招4群療 珠群靈 珠淨化
天風鈴 身法 12/18/25 首全速 首全閃 普6蓄力
玄山印 物防 10/15/20 首護盾 首群盾 受6群盾
照夜鏡 異常命中 10/15/20 異延長 異蓄勢 咒咒爆
寒山鐘 水 10/15/20 普6群緩 鐘虛弱 普18群凍
朱雀扇 火 10/15/20 招15朱雀 雀點燃 雀傳火
春泉葫蘆 氣血 10/15/20 半回春 半淨化 半援護
紫微星珠 招式 8/12/16 招3星擊 星三星 星暴擊
寒潭逆鱗 格擋 5/8/12 格冰刺 格寒氣 格反擊
焚星神弓 首領 12/16/20 攻5星隕 隕破防 隕三星
天闕定星珠 暴擊 9/12/15 暴聚力 暴5星隕 隕雙蓄
`.trim().split('\n').map(line=>{
 const [name,key,values,...moves]=line.split(' ')
 return [name,{name,key,values:values.split('/').map(Number),moves}]
}))
function kit31(items){
 const levels={},stats={},list=[]
 for(const a of items){
  if(!a||a.q!=='傳說'||a.repairPending||a.slot===7)continue
  const name=a.name==='幽月飛鏢'?'幽月飛針':a.name
  if(book31.has(name))levels[name]=Math.max(levels[name]||0,spiritLevel(a))
 }
 for(const [name,n] of Object.entries(levels)){
  const {moves}=book31.get(name)
  moves.slice(0,Math.max(0,n-2)).forEach(move=>list.push([name,move]))
 }
 return {levels,stats,list}
}
const when31={暴:'暴擊',普:'普攻',攻:'攻擊',水:'水招',火:'火招',雷:'雷招',土:'土招',木:'木招',風:'風招',空:'空間招式',血:'對流血敵人',寒:'寒氣達三層',首:'首次行動',殺:'擊殺',暈:'對暈眩敵人',招:'施招',弱:'對易傷敵人',群:'群攻',毒:'對中毒敵人',閃:'閃避',危:'半血以下行動',死:'致命時一次',燃:'對燃燒敵人',滿:'燃燒滿層',震:'地震時',免:'免耗時',獸:'靈獸出招',刺:'追刺時',針:'飛針時',格:'格擋',受:'受傷',盾:'持盾行動',冰:'冰刺時',盈:'滿靈行動',換:'切換屬性',追:'追擊時',王:'攻擊首領',斬:'首領低於三成血',幡:'引雷幡落雷時',燈:'紅蓮燈點燃時',珠:'歸潮珠群療時',異:'敵人有異常',咒:'敵人有三種異常',鐘:'鐘響時',雀:'朱雀出現時',半:'首次跌至半血',星:'星擊時',隕:'星隕時'}
const parse31=m=>{const [,key,num,effect]=m.match(/^(.)(\d*)(.+)$/u);return {key,n:+num,effect}}
function label31(m){
 const {key,n,effect}=parse31(m)
 if(effect==='增層')return ({毒:'中毒',血:'流血',燃:'燃燒'})[key]+'上限 +'+(key==='血'?3:2)
 return (n&&n<10||n===18?'每 '+n+' 次':'')+when31[key]+'・'+(n>=10&&n!==18?n+'% ':'')+effect
}
function cap31(k,key){
 const l=k.levels
 return key==='fire'?2*(+(l.乾坤伏魔棍>=4)+ +(l.丹霞佩>=4)):key==='bleed'?3*+(l.焚心戒>=4):2*(+(l.幽月飛針>=4)+ +(l.碧篁玉>=4))
}
function bonus31(k,s,x){
 const v=t=>k.stats[t]||0
 return 1+Math.min(45,.7*((x.basic?v('普攻')+v('全體普攻'):v('招式'))+(x.el?v(x.el)+v('屬性'):v('物攻')+v('力量'))+
 v(x.group?'群攻':'單體')+(x.hp>.8?v('高血增傷'):x.hp<.5?v('殘血增傷'):0)+(x.boss?v('首領'):0)+(x.weak?v('易傷增傷'):0)+(x.bleed?v('流血增傷'):0)+(x.crit?v('暴傷'):0)+
 (s.power||0)+(s.pierce||0)+v('破擋')))/100
}
// A single pass per owner event. Secondary hits never create another action.
function pulse31(k,s,x,rng){
 const v=t=>k.stats[t]||0,hit=x.type==='act',hurt=x.type==='hurt',tags=new Set(),out={one:0,all:0,hp:0,mp:0,shield:0,charge:0,status:[]}
 const add=t=>tags.add(t)
 if(hit){
  if(!s.started){add('首');s.started=1}
  s.power=0;s.pierce=0;s.crit=0
  if(s.fast)s.fast--;if(s.dodge)s.dodge--;if(s.guard)s.guard--
  if(x.attack)add('攻')
  if(x.basic){add('普');out.mp+=v('普攻回靈')}else add('招')
  if(x.crit&&x.attack){add('暴');out.mp+=v('暴擊回靈')}
  if(x.group)add('群')
  if(x.el){add(x.el[0]);if(s.el&&s.el!==x.el)add('換');s.el=x.el}
  if(x.kill)add('殺')
  if(x.boss){add('王');if(x.hp<.3)add('斬')}
  if(x.low)add('危')
  if(x.full)add('盈')
  if(x.shield)add('盾')
  if(x.stun)add('暈')
  if(x.weak)add('弱')
  if(x.fire)add('燃')
  if(x.bleed)add('血')
  if(x.poison)add('毒')
  if(x.fire>=4+cap31(k,'fire'))add('滿')
  const count=[x.stun,x.weak,x.fire,x.bleed,x.poison].filter(Boolean).length
  if(count)add('異');if(count>=3)add('咒')
  out.hp+=v('行動回血');out.leech=v('吸血')
  if(x.basic&&v('蓄力')&&rng()*100<v('蓄力')&&!(s.ready47蓄力>x.now)){out.charge++;if(x.now!=null)s.ready47蓄力=x.now+2000}
 }else if(hurt){
  add('受');if(x.low&&!s.half){s.half=true;add('半')}
  if(x.dead&&!s.saved)add('死')
  out.reflect=v('反傷')
 }else add(x.type)
 for(const [name,m] of k.list){
  const {key,n,effect:e}=parse31(m)
  if(e==='增層'||!(tags.has(key)||tags.has(name+key)))continue
  if(n>=10&&n!==18){if(rng()*100>=n)continue}
  else if(n){const id=name+m;s[id]=(s[id]||0)+1;if(s[id]%n)continue}
  if(e==='殺爆'&&!x.kill)continue
  if(x.now!=null&&(e==='加速'||e==='穿透'||e==='蓄力')){
   const cd='ready47'+e
   if(s[cd]>x.now)continue
   s[cd]=x.now+(e==='加速'?5000:e==='穿透'?3000:2000)
  }
  const next={地震:'震',免耗:'免',追刺:'刺',飛針:'針',冰刺:'冰',追擊:'追',落雷:'幡',點燃:'燈',群療:'珠',群緩:'鐘',朱雀:'雀',星擊:'星',星隕:'隕'}[e]
  if(next)tags.add(name+next)
  const visual=/雷/.test(e)?'雷':/炎|火|朱雀|殺爆/.test(e)?'火':/冰/.test(e)?'冰':/風/.test(e)?'風':/毒/.test(e)?'毒':/震/.test(e)?'土':/星|虛空|咒/.test(e)?'星':'金'
  switch(e){
   case '重置':s.started=0;break
   case '暴擊':s.crit=1;break
   case '穿透':s.pierce=30;break
   case '聚力':s.power=Math.min(50,(s.power||0)+5*(x.count||1));break
   case '蓄勢':s.power=20;break
   case '減傷':case '護體':s.guard=3;break
   case '殘影':s.dodge=3;break
   case '疾行':case '加速':s.fast=3;break
   case '全速':out.speed=true;break
   case '全閃':out.evade=true;break
   case '護盾':out.shield+=8;break
   case '群盾':out.groupShield=8;break
   case '狂化':case '復活':case '保命':if(!s.saved){s.saved=true;out.revive=e==='復活'?30:10;if(e==='狂化')s.power=50}break
   case '回春':out.hp+=3;break
   case '回靈':out.mp+=10;break
   case '免耗':out.refund=true;break
   case '淨化':case '解寒':out.clean=true;break
   case '蓄力':out.charge++;break
   case '雙蓄':out.charge+=2;break
   case '援護':out.ally=5;break
   case '全復':out.groupMP=10;out.groupHP=5;break
   case '群療':out.groupHP=6;break
   case '群靈':out.groupMP=12;break
   case '寒氣':s.cold=(s.cold||0)+1;if(s.cold>=3){s.cold=0;add('寒')}break
   case '流血':case '中毒':case '點燃':case '助燃':case '傳火':case '擴散':case '易傷':case '破防':case '延長':case '冰緩':case '群緩':case '群暈':case '群凍':case '冰凍':case '感電':case '強電':case '失神':case '暈眩':case '致盲':case '虛弱':out.status.push(e);break
   case '連鎖':case '雷海':case '虛空':case '蓮華':case '地震':case '震波':case '貫穿':case '殺爆':case '冰爆':out.all+=40;out.area31=visual;break
   default:out.single31=visual;out.one+=({飛針:20,三刺:90,六針:120,三星:100,重擊:80,毒爆:70,咒爆:100,星隕:90,風刃:75,龍擊:80,炎爆:70})[e]||50
  }
 }
 if(out.shield&&x.now!=null){
  if(s.shieldReady31>x.now)out.shield=0
  else s.shieldReady31=x.now+3000
 }
 for(const key of ['hp','leech','shield','groupShield','ally','groupHP','revive'])if(out[key])out[key]*=.9
 return out
}
function effects31(out,foes,first,amount,damage,dot,clock,dazeTurns=3){
 const live=foes.filter(e=>(e.hp??e.v)>0)
 const main=live.includes(first)?first:live[0]
 if(!main)return
 for(const key of out.status){
  const all=['群緩','群暈','群凍','傳火','擴散'].includes(key)
  for(const e of all?live:[main]){
   const kind=({傳火:'fire',助燃:'fire',點燃:'fire',流血:'bleed',擴散:'poison',中毒:'poison'})[key]
   if(kind)dot(e,kind)
   else if(['破防','易傷','延長'].includes(key))e.weak=Math.max(2,(e.weak||0)+(key==='延長'?1:0))
   else if(['虛弱','冰緩','群緩'].includes(key))e.frail=e.frail55=2
   else if(key==='致盲')e.blind29=clock+3000
   else if(['強電','感電'].includes(key))addVolt44(e,clock,key==='強電'?2:1)
   else if(key==='失神')daze44(e,dazeTurns)
   else e.ice29=clock+1200
  }
 }
 for(const e of live){
  const value=Math.round(.7*.85*amount*(out.all+(e===main?out.one:0))/100)
  if(value>0)damage(e,value,(e===main&&out.single31)||out.area31||"金")
 }
}

export {kit31,cap31,bonus31,pulse31,effects31,book31,spiritLevel,label31}

import {addVolt44,daze44} from './control44.mjs'
