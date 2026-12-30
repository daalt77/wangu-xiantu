import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const src=readFileSync(new URL('../index.html',import.meta.url),'utf8')
function setup(){
 const data={knownBooks:[],bookRanks:[],master:0,g:500000},library=[{id:0,grade:0,name:'測試'}]
 const x={data,library,D:{open:false},current:5,busy:false,slotCheck:()=>true,petMilestones(){},finish221(){},save:()=>true,Party246:{urgent(){}},panel(){},bookInfo(){},treasure28(){}}
 for(const [a,b] of [['const grades221=','function volume221('],['function grade2(','function passive2('],['function gainBook(','function initLibrary('],['function forge221(','function finish221('],['function quote2(','</script>']]){
  const start=src.indexOf(a);vm.runInNewContext(src.slice(start,src.indexOf(b,start)),x)
 }
 return x
}
test('duplicates give one specific page until sky ten, lower grade ten can still promote',()=>{
 const x=setup(),d=x.data
 const gain=()=>x.gainBook(0,[])
 gain()
 for(let g=0;g<4;g++){
  const id=x.pageKey2(0,g),s=x.ledger221()
  for(let rank=0;rank<9;rank++){
   for(let j=0;j<50;j++)gain()
   assert.equal(d.bookRanks[0],rank);assert.equal(s.pages[id],50)
   x.forge221(0,g);assert.equal(d.bookRanks[0],rank+1);assert.equal(s.pages[id],0)
  }
  if(g!==3){
   for(let i=0;i<30+10*g;i++)gain()
   x.forge221(0,g);assert.equal(s.pages[id],30+10*g);assert.equal(d.lord187[x.key221(g)],0)
   x.promote2(0);assert.equal(x.grade2(0),g+1);assert.equal(d.bookRanks[0],0)
  }
 }
 gain();assert.equal(d.lord187.yellow,1);assert.equal(d.lord187.sky,0);assert.equal(d.bookRanks[0],9)
})
test('forge uses specific pages first, prevents overpayment and converts surplus on sky ten',()=>{
 const x=setup(),d=x.data,s=x.ledger221()
 d.lord187.yellow=5;s.pages[0]=44;x.forge221(0,0);assert.equal(d.knownBooks.length,0)
 s.pages[0]=46;x.forge221(0,0);assert.equal(d.lord187.yellow,1);assert.equal(d.bookRanks[0],0)
 d.promoted2={0:3};d.bookRanks[0]=8;s.pages['0-3']=56
 x.forge221(0,3);assert.equal(d.lord187.yellow,7);assert.equal(d.lord187.sky,0);assert.equal(s.pages['0-3'],0)
 d.lord187.sky=55;x.forge221(0,3);assert.equal(d.lord187.sky,55)
})
test('sky ten awards original grade at any proficiency, practice never changes ranks',()=>{
 for(let grade=0;grade<=3;grade++)for(const practice of [0,18000]){
  const x=setup(),d=x.data
  x.library[0].grade=grade;d.practice=[practice];d.promoted2={0:3};d.knownBooks=[0];d.bookRanks=[8]
  x.gainBook(0,[])
  assert.equal(d.bookRanks[0],8);assert.equal(d.practice[0],practice)
  const id=x.pageKey2(0,3);assert.equal(x.ledger221().pages[id],1)
  d.lord187.sky=49;x.forge221(0,3)
  assert.equal(d.bookRanks[0],9);assert.equal(d.practice[0],practice)
  x.gainBook(0,[])
  for(let k=0;k<4;k++)assert.equal(d.lord187[x.key221(k)],k===grade?1:0)
 }
})
test('idle report and seeking both count one page per duplicate',()=>{
 const x=setup(),d=x.data,log=[]
 x.treasure28=(label,count)=>log.push([label,count])
 x.gainBook(0,[]);x.gainBook(0,[])
 assert.equal(x.receive221(0),'黃品專屬殘頁 ×1')
 assert.equal(d.sutra221.pages[0],2)
 d.promoted2={0:3};d.bookRanks[0]=9
 x.gainBook(0,[])
 assert.equal(x.receive221(0),'黃品萬能殘頁 ×1')
 assert.equal(d.lord187.yellow,2)
 assert.deepEqual(log.slice(1),[['黃品・測試專屬殘頁',1],['黃品萬能殘頁',1]])
})
