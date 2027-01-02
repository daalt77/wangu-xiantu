import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const html=read('../index.html')
test('release file matches page, build and Worker',()=>{
 const {version,build,workerRelease}=JSON.parse(read('../release.json'))
 assert.ok(html.includes("const gameRelease={build:"+build+",version:'"+version+"'"))
 assert.ok(html.includes(version+'</title>'))
 const worker=read('./cloud/cloud-worker.mjs')
 const expected=build===201&&version==='2.0.61'?'2.0.60-team1':build===199&&version==='2.0.59'?'2.0.58-team1':version+'-team1'
 assert.equal(workerRelease??version+'-team1',expected)
 assert.ok(worker.includes('version:25,adventure:26,release:"'+expected+'"'))
})
function setup(){
 const data={knownBooks:[],crowns:[],adventure25:{}},won=[]
 const ctx={data,trail:Array.from({length:112},(_,i)=>i),recent33(){},library:Array.from({length:162},(_,id)=>({id,grade:id<64?0:id<96?1:id<112||id===133?2:3})),gainBook(id){won.push(id);data.knownBooks.push(id)},pages28(){},won}
 vm.runInNewContext(html.slice(html.indexOf('function pool187('),html.indexOf('function lordInfo187(')),ctx)
 return ctx
}
test('one draw per win, all 10000 outcomes',()=>{
 const x=setup()
 for(const [kind,want] of Object.entries({normal:[500,100,0,0],elite:[800,250,5,0],elder:[1400,800,30,0],stage:[2000,1400,100,0],king:[2000,1600,200,0],lord:[4500,3500,1900,100]})){
  const counts=[0,0,0,0]
  for(let i=0;i<10000;i++){const g=x.manualGrade33(kind,(i+.5)/10000);if(g>=0)counts[g]++}
  assert.deepEqual(counts,want)
 }
 assert.equal(x.manualRoll33('lord',[],()=>.9901).id,161)
})
test('no extra book on dry streak or legacy pity',()=>{
 const x=setup();x.data.lord187={pity:39}
 for(let i=0;i<81;i++)x.reward187(false,0,()=>.3,true)
 assert.equal(x.won.length,81);assert.ok(x.won.every(id=>id<64))
})
test('cloud replays, fixed grant and independent rolls',()=>{
 function run(session){
  const x=setup(),v={session,books33:{'lord:18':1,'stage:1':150}}
  x.cloudBooks33({},v);assert.equal(x.won[0],133);assert.equal(x.data.mat??0,0)
  const old=x.won.slice();x.cloudBooks33(x.data.adventure25,v);assert.deepEqual(x.won,old)
  return old
 }
 assert.deepEqual(run('a'),run('a'));assert.notDeepEqual(run('a'),run('b'))
})
