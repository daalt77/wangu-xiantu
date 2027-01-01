import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
test('transparent skill labels preserve actor and golden title on both sides',()=>{
 const ctx={document:{body:{},createElement:()=>({style:{setProperty(k,v){this[k]=v}},scrollWidth:85})},reduced:{matches:false},pose226:()=>({}),layer226:()=>({style:{cssText:''},append(...children){this.children=children}})}
 vm.runInNewContext(html.slice(html.indexOf('function banner226('),html.indexOf('function artImageFX(')),ctx)
 for(const [name,title] of [['天邊','燎原血契'],['屏東大蟒蛇','空鏡裂隙']]){
  const src={getBoundingClientRect:()=>({width:165,height:266,left:0,top:0}),querySelector:()=>({textContent:name})}
  ctx.banner226(src,title,[],'gold',ctx.document.body)
  const bar=src.castBanner28
  assert.match(bar.style.cssText,/background:transparent!important;border:none!important;box-shadow:none!important/)
  assert.deepEqual(bar.children.map(c=>c.textContent),[name,title])
  assert.equal(bar.children[1].style.color,'#ffda79')
 }
 for(const selector of ['.fx226.name226','body .petLabel29','.fx226.weapon226']){
  const rule=html.split(selector+'{')[1].split('}')[0]
  assert.match(rule,/background:transparent!important;border:(0|none)!important/)
  if(selector.endsWith('weapon226'))assert.match(rule,/-webkit-mask-image:radial-gradient/)
 }
})
