const fs=require('fs'),vm=require('vm')
const stub=new Proxy(function(){},{get(t,k){if(k===Symbol.toPrimitive)return ()=>'';if(k===Symbol.iterator)return function*(){};if(['getItem','closest'].includes(k))return ()=>null;if(k==='querySelectorAll')return ()=>[];if(['hidden','open','checked','length','then','complete'].includes(k))return undefined;return stub},apply(){return stub},construct(){return stub}})
Object.assign(global,{window:global,document:stub,Image:stub,addEventListener:stub,localStorage:stub,sessionStorage:stub,location:new URL('http://localhost/'),history:stub,requestAnimationFrame:stub,MutationObserver:stub,ResizeObserver:stub,setTimeout:stub,setInterval:stub,innerWidth:390,innerHeight:844,scrollTo:stub,matchMedia:stub,src221:x=>x,style221:stub,fetch:stub,bootShell:stub})
let html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8')
let i=0
for(const [,s] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){
 i++;if(i<5)continue
 try{vm.runInThisContext(s.replace('\nstart(true)\n',''),{filename:'script'+i})}catch(e){throw e}
}
global.p={evaluate:(fun,arg)=>vm.runInThisContext('('+fun+')')(arg)}
p.evaluate(()=>{
 const ok=(v,t)=>{if(!v)throw Error(t)}
 let body=''
 show=s=>body=clean188(s)
 for(const id of cycle224){
  previewBook55(id)
  ok(body.includes(library[id].name)&&body.includes(skills[library[id].skill][0])&&!body.includes('undefined'),'preview '+body.slice(-245))
 }
 for(const gender of ['男','女']){
  data.gender188=gender
  switch49()
  ok(data.gender188===gender&&body.includes('-'+gender+'.webp')&&!body.includes('-'+(gender==='男'?'女':'男')+'.webp'),'gender')
 }
 for(const l of [0,1,2]){
  data.evo29={0:l};data.pets={0:true};data.shards29={0:45}
  beastSummary29=()=>'';can57=()=>false;petStudyText=()=>'';dao42=()=>false
  petDetail(0)
  ok((body.match(/class="step29/g)||[]).length===1&&body.includes(titles29[0][l])&&!body.includes('undefined'),body.slice(-300))
 }
 console.log('8 previews, 2 genders, 3 stages OK')
})
p.evaluate(()=>{
 const check=(v,t)=>{if(!v)throw Error(t)}
 const item=(id,v,more={})=>({id,instanceId:id,name:'測試'+id,slot:1,q:'史詩',v,mods:[],...more})
 const old=item('old',100),a=item('a',60),b=item('b',35),locked=item('c',40,{lock:true}),rare=item('d',20,{q:'傳說'}),top=item('e',25,{mods:[['aim57',3,1]]})
 data.items=[old,a,b,locked,rare,top];data.worn={1:'old'};data.keep184=true;data.keepForge={};data.stash=[]
 score66=x=>x.v;value10=x=>x.v
 bulk20()
 check(saleBatch.length===1&&saleBatch[0]===b,'default protection')
 bulk20(false,true,true)
 check(saleBatch.length===2&&saleBatch.includes(a)&&saleBatch.includes(b),'only sell lower, unprotected items')
 check(data.items.length===6,'preview only')
 let t=1000
 Date.now=()=>t
 data.idleLog28={xp:0,stones:0};idleLog28=()=>data.idleLog28
 for(const paired of [false,true]){
  data.adventure25=paired?{session:'demo',zone:5}:null
  meter53={};label53();t+=12000;data.idleLog28.xp+=12
  const rate=label53()
  t+=500;let result;show=s=>result=s;detail53()
  check(rate.includes('60.0/分')&&result.includes('經驗 60 ・'),'rate drift')
 }
 console.log('sales and delayed yield detail OK')
})
