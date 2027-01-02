const fs=require('fs'),assert=require('node:assert/strict'),s=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8')
for(const x of s.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(x[1])
const cut=(a,b)=>{let i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j)}
let data={items:[],stash:[],worn:{},sell:['普通'],g:0,sold:0},current=3,busy=false,echo86=false,gearSaving=false,slotCheck=()=>true,saveGear=fn=>fn(),html='',show=h=>html=h,btn=t=>t,red66=x=>x,plain73=x=>x,score66=x=>x.v
eval([cut('function staffItem73','function migrateTraining'),cut('const gearSchools=', 'function rollMaterials'),cut('function keepsake','function allowsCraft'),cut('const gearUUID=', 'function backupGear'),cut('function saleHold18','function noticeGear'),cut('const qualities=', 'function weapon('),cut('function rememberRemoved','function receive('),cut('function equipped(a)','\n'),cut('function protected184','function toggleSale'),cut('const low223=', 'function tint223'),cut('function tradeable223','function detail223')].join('\n')+`
const make=()=>({name:'紫電佩',slot:3,q:'史詩',mods:[],v:5,fresh:true})
data.items=Array.from({length:280},make)
data.items.push({...make(),id:'ok'})
migrateGear(data)
assert.equal(data.items.filter(tradeable223).length,1)
const raw=JSON.stringify(data)
offer223(true)
assert.equal(saleBatch.length,0);assert(html.includes('保留清單'));assert(html.includes('納入已核對舊裝 280 件'))
bulk20(true,false)
assert.equal(saleBatch.length,281);assert.equal(JSON.stringify(data),raw)
data.items[0].lock=true
finishSale(1);assert.equal(data.items.length,281);assert.equal(data.g,0)
data.items[1].pendingRune=true
data.items[2].craftProtected=true
data.items[3].q='傳說'
data.worn[3]=data.items[4].id
data.items[5].repairPending=true;data.items[5].name='?'
data.stash.push({...data.items[6]})
data.items[7].repairPending=true
data.items[8].id='bad'
bulk20(true,false)
assert.equal(saleBatch.length,273);assert(saleBatch.includes(data.items[7]))
finishSale(1);assert.equal(data.g,273*80);assert.equal(data.items.length,8)
finishSale(1);assert.equal(data.g,273*80)
console.log('281 inventory verified, 8 held, gold',data.g)
data.items=Array.from({length:280},(_,i)=>({...make(),name:['紫電飛針','紫電甲','紫電靴','紫電佩','紫電戒','紫電法鈴'][i%6],slot:i%6,id:'same'}))
data.stash=[];data.worn={};migrateGear(data)
bulk20(true,false);assert.equal(saleBatch.length,280)
data.keepForge={bases:data.items.map(a=>a.baseId)}
bulk20(true,false);assert.equal(saleBatch.length,0)
assert(html.includes('基底、詞綴或品相保護'))
const gearCheck=[{slot:3,v:128},{slot:3,v:128},{slot:3,v:91},{slot:5,v:55},{slot:6,v:32},{slot:5,v:30}]
assert.deepEqual([...saleBest34(gearCheck)].map(a=>a.v),[128,128,55,32])
console.log('all types and base rules verified')
data.keepForge=null;data.worn={};data.g=0
data.items=Array.from({length:28},(_,i)=>({...make(),id:'batch'+i,instanceId:'batch'+i,v:i,q:i===25?'傳說':i===24?'普通':'史詩',lock:i===26}))
const stock=()=>data.items,D={querySelector:()=>({scrollTop:0})}
openBatch56()
assert.equal(batchPick56.rows.length,26)
batchMenu56('toggle',0);batchMenu56('page',1);batchMenu56('toggle',12)
batchMenu56('filter',0);batchMenu56('all')
assert.deepEqual([...batchPick56.picks],[0,12,24])
batchMenu56('review');assert.equal(saleBatch.length,3)
batchMenu56();assert.equal(saleBatch,null)
batchMenu56('clear');batchMenu56('filter',-1);batchMenu56('all')
assert.equal(batchPick56.picks.size,25)
batchMenu56('review')
assert(!saleBatch.some(a=>a.lock||a.q==='傳說'||a.v===27))
data.items[1].lock=true;finishSale(1)
assert.equal(data.g,0);assert.equal(data.items.length,28)
openBatch56();batchMenu56('toggle',0);batchMenu56('review')
finishSale(1);finishSale(1)
assert.equal(data.g,80);assert.equal(data.items.length,27)
console.log('batch selection, filters, back, protection, revalidation, single payment OK')
`)
