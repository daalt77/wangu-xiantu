import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import {encounter} from './encounter.mjs'
import {step,view} from './room.mjs'
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8')
test('112 maps × solo/duo • stage curve and lord remain independent',()=>{
 const s=html.slice(html.indexOf('function early48('),html.indexOf('function lordGear44('))
 const [hp,stage]=new Function(s+';return [hp47,stageHP50]')()
 for(const paired of [true,false])for(let z=1;z<=112;z++){
  const row=Array.from({length:6},(_,j)=>encounter(z,j+1,0,paired,2,j).enemies[0].max)
  assert.equal(row[5],hp(z,paired?1.65:1))
  for(let j=0;j<5;j++){
   assert.ok(row[j]>=stage(0,j+1,hp(z,1)*(paired?1.65:1)))
   assert.ok(row[j]<=row[j+1],JSON.stringify([z,row]))
  }
 }
})
function room(paired,pass){
 let r=step(null,'a',{action:'create',seq:1},0,true)
 if(paired)r=step(r,'b',{action:'join',seq:1},0,true)
 r.zone=27;r.pass=pass
 return step(r,'a',{action:'push',zone:r.zone,wave:r.wave,seq:2},0,true)
}
test('boss attacks record full absorption, hits, named cast',()=>{
 let r=room(true,5)
 for(const p of r.players){p.shield=50000;p.wait=15000;p.pets=[];p.build.physique=0}
 r=step(r,'a',{action:'sync',seq:3},r.fight.enemies[0].period+1,true)
 const first=r.events.find(x=>x.name==='普攻').incoming[0]
 assert.ok(first.absorbed50>0);assert.equal(first.damage,0)
 assert.equal(r.score50.blocked,r.events.flatMap(x=>x.incoming||[]).reduce((total,hit)=>total+(hit.absorbed50||0),0))
 r=step(r,'a',{action:'sync',seq:4},3*r.fight.enemies[0].period+1,true)
 assert.ok(r.events.some(x=>x.cast!=null&&x.name&&x.delay))
})
for(const paired of [false,true])for(const pass of [4,5])test('clear survives next wave and reload '+paired+'/'+pass,()=>{
 let r=room(paired,pass)
 for(const e of r.fight.enemies){e.hp=e.max=10;e.wait=6000}
 for(const p of r.players){p.build.attack=100000;p.build.maxHP=p.hp=1000000}
 const wave=r.wave
 for(let seq=3;seq<35&&!r.players[0].clear50;seq++)r=step(r,'a',{action:'sync',seq},(seq-2)*500,true)
 const v=view(r,'a'),s=v.clear50
 assert.equal(s.wave,wave);assert.equal(s.slot,pass+1)
 assert.ok(s.damage>0&&s.xp>0&&s.stones>0)
 assert.deepEqual(view(JSON.parse(JSON.stringify(r)),paired?'b':'a').clear50,s)
 assert.ok(v.wave>wave)
})
test('settlement values and meter use displayed HP without granting anything',()=>{
 const lines=html.slice(html.indexOf('function bossCue50('),html.indexOf('function healPop50('))
 const nodes=[],ctx={document:{hidden:false,body:{append:n=>nodes.push(n)},createElement:()=>({style:{},append(n){this.textContent=(this.textContent||"")+n.textContent},showModal(){}})},current:0,atGate:false,D:{open:false},offline45:false,$:()=>null,points10:n=>10*n,setTimeout(){},clearTimeout(){},matchMedia:()=>({matches:true})}
 vm.runInNewContext(lines,ctx)
 const n={isConnected:true,offsetWidth:100,getBoundingClientRect:()=>({left:0,top:20,width:100,height:40}),style:{setProperty(k,v){this[k]=v}},classList:{toggle(){}}}
 ctx.shieldBar50(n,25,100);assert.equal(n.style['--ward50'],'25%')
 assert.equal(n.style['--hp63'],'80%');assert.equal(n.style['--end63'],'100%')
 ctx.shieldBar50(n,25,100,40)
 assert.equal(n.style['--hp63'],'40%');assert.equal(n.style['--end63'],'65%')
 n.removeAttribute=()=>{};n.classList.toggle=(k,v)=>assert.equal(v,false)
 ctx.shieldBar50(n,0,100,40)
 ctx.shieldHit50(n,25);assert.equal(nodes.at(-1).textContent,'護盾 −250')
 ctx.bossCue50(n,'普攻');assert.match(nodes.at(-1).textContent,/普攻/)
 ctx.bossCue50(n,'萬劍歸宗',1500,2700,true);assert.match(nodes.at(-1).textContent,/萬劍歸宗.*1.5/)
 assert.equal(JSON.stringify(ctx.lootDiff50({甲:1},{甲:2,乙:1})),'[["甲",1],["乙",1]]')
})
test('王招式與蓄力金字放在立繪下段，透明且不遮本人臉部',()=>{
 const tag={style:{},offsetWidth:120,append(x){this.textContent+=x.textContent}}
 const ctx={document:{hidden:false,documentElement:{clientWidth:390},createElement:()=>({})},current:0,atGate:false,D:{open:false},offline45:false,$:()=>tag,setTimeout(){},clearTimeout(){},matchMedia:()=>({matches:true})}
 vm.runInNewContext(html.slice(html.indexOf('function bossCue50('),html.indexOf('function shieldBar50(')),ctx)
 for(const height of [120,190,270])for(const cast of [false,true]){
  ctx.bossCue50({isConnected:true,getBoundingClientRect:()=>({left:0,top:180,width:390,height})},'龜息回天',1200,2500,cast)
  assert.equal(tag.style.left,'195px')
  assert.equal(parseFloat(tag.style.top),180+height*.78)
  assert.equal(tag.textContent,cast?'龜息回天　蓄力 1.2 秒':'龜息回天')
  assert.ok(!tag.style.background)
 }
 assert.match(html,/#bossCue50\{[^}]*background:transparent;[^}]*color:#ffdd79/)
})
test('單人及雲端共用領地，狀態或小關變動不重載，轉圖忽略舊圖回呼',()=>{
 const requests=[],host={dataset:{},children:[],append(p){this.children.push(p)}}
 const dom={style:{setProperty(){}},append(){}}
 const nodes={battleB:{closest:()=>dom},land202:host}
 class Image{set src(url){this.url=url;requests.push(this)} get currentSrc(){return this.url} naturalWidth=10;naturalHeight=10}
 const ctx={Image,document:{createElement:()=>({...dom,style:{setProperty(){}}})},window:{},$:k=>nodes[k],data:{zone:70},battle:0,trail:[70,5],fullScenes211:new Set(['忘川驛','青石村']),scenes202:new Map([[70,{territory:'青石村',art214:'青石村',normal:{},boss:{}}],[5,{territory:'忘川驛',art214:'忘川驛',normal:{},boss:{}}]])}
 vm.runInNewContext(html.slice(html.indexOf('function battleArt211('),html.indexOf('const scenes202='))+html.slice(html.indexOf('let active202='),html.indexOf('load(0)\n}',html.indexOf('let active202='))+9),ctx)
 ctx.backdrop202();assert.equal(requests[0].url,'./領地場景/青石村.webp')
 nodes.live25={classList:{contains:()=>true}}
 ctx.backdrop202({zone:2,fight:{slot:1}});ctx.backdrop202({zone:2,fight:{slot:2}});ctx.backdrop202()
 assert.equal(requests.length,2);assert.equal(requests[1].url,'./領地場景/忘川驛.webp')
 requests[1].onload();requests[0].onload()
 assert.equal(host.dataset.scene,'忘川驛');assert.equal(host.children.length,1)
})
test('王施招名稱優先於普攻和下一次蓄力，連續施放仍顯示招名',()=>{
 const tag={style:{},offsetWidth:150,append(x){this.textContent+=x.textContent}}
 let now=100
 const ctx={Date:{now:()=>now},document:{hidden:false,documentElement:{clientWidth:390},createElement:()=>({})},current:0,atGate:false,D:{open:false},offline45:false,$:()=>tag,setTimeout(){},clearTimeout(){},matchMedia:()=>({matches:true})}
 vm.runInNewContext(html.slice(html.indexOf('function bossCue50('),html.indexOf('function shieldBar50(')),ctx)
 const src={isConnected:true,getBoundingClientRect:()=>({left:0,top:180,width:390,height:190})}
 ctx.bossCue50(src,'龜息回天',800,1600,true)
 ctx.bossCue50(src,'龜息回天')
 now+=900
 ctx.bossCue50(src,'普攻')
 ctx.bossCue50(src,'下一招',200,500,true)
 assert.equal(tag.textContent,'龜息回天')
 now+=850
 ctx.bossCue50(src,'下一招',0,0,true,true)
 assert.equal(tag.textContent,'下一招　連續施放')
})
test('火雷飛行特效不繼承物品圖示的方框與底色',()=>{
 const css=html.split('body .fx226>svg{')[1].split('}')[0]
 for(const key of ['width:100%','height:100%','border:none','border-radius:0','background:transparent','box-shadow:none'])assert.ok(css.includes(key+'!important'))
})
for(const paired of [false,true])for(const pass of [4,5])test('保留最近一次王招式供掉幀顯示 '+paired+'/'+pass,()=>{
 let r=room(paired,pass)
 for(const p of r.players){p.shield=500000;p.wait=30000;p.pets=[];p.build.physique=0}
 for(let i=1;i<=40&&!r.fight.boss?.cue69;i++)r=step(r,'a',{action:'sync',seq:i+2},i*500,true)
 const cue=r.fight.boss?.cue69
 assert.ok(cue?.name&&cue.name!=='普攻')
 assert.equal(r.events.find(e=>e.serial===cue.serial).name,cue.name)
 r.events=[]
 assert.deepEqual(view(r,'a').fight.boss.cue69,cue)
 if(paired)assert.deepEqual(view(r,'b').fight.boss.cue69,cue)
})
