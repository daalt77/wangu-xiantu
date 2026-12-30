import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const html=read('../index.html')
test('release file matches page, build and Worker',()=>{
 const {version,build}=JSON.parse(read('../release.json'))
 assert.ok(html.includes("const gameRelease={build:"+build+",version:'"+version+"'"))
 assert.ok(html.includes(version+'</title>'))
 assert.ok(read('./cloud/cloud-worker.mjs').includes('release:"'+version+'-'))
})
function setup(){
 const data={knownBooks:[],crowns:[],adventure25:{}},won=[]
 const ctx={data,trail:[0,1,18],library:Array.from({length:161},(_,id)=>({id,grade:id<64?0:id<96?1:id<112||id===133?2:3})),gainBook(id){won.push(id);data.knownBooks.push(id)},pages28(){},won}
 vm.runInNewContext(html.slice(html.indexOf('function pool187('),html.indexOf('function lordInfo187(')),ctx)
 return ctx
}
test('one draw per win, all 10000 outcomes',()=>{
 const x=setup()
 for(const [kind,want] of Object.entries({normal:[300,30,0,0],elite:[500,100,5,0],elder:[1000,500,30,0],stage:[1500,1000,100,0],king:[1500,1200,200,0],lord:[2000,2000,500,10]})){
  const counts=[0,0,0,0]
  for(let i=0;i<10000;i++){const g=x.manualGrade33(kind,(i+.5)/10000);if(g>=0)counts[g]++}
  assert.deepEqual(counts,want)
 }
 assert.equal(x.manualRoll33('lord',[],()=>.4501).id,145)
})
test('40th dry victory gives fresh earth, random earth resets pity',()=>{
 const x=setup(),win=()=>x.reward187(false,0,()=>.99,true)
 for(let i=0;i<39;i++)win()
 assert.equal(x.won.length,0);win();assert.equal(x.won.length,1);assert.equal(x.data.lord187.pity,0)
 win();x.reward187(false,0,()=>.41,true);assert.equal(x.data.lord187.pity,0)
})
test('cloud replays, fixed grant and independent rolls',()=>{
 function run(session){
  const x=setup(),v={session,books33:{'lord:18':1,'stage:1':150}}
  x.cloudBooks33({},v);assert.equal(x.won[0],133)
  const old=x.won.slice();x.cloudBooks33(x.data.adventure25,v);assert.deepEqual(x.won,old)
  return old
 }
 assert.deepEqual(run('a'),run('a'));assert.notDeepEqual(run('a'),run('b'))
})
