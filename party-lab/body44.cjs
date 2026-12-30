const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
p.on('dialog',d=>d.accept())
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='.'+decodeURIComponent(u.pathname)
if(path==='./index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(path,'utf8').replace(' function project23(){',' window.test42=()=>{rev=1;return project23()};function project23(){')});if(u.hostname==='localhost'&&fs.existsSync(path)&&fs.statSync(path).isFile())return r.fulfill({path,contentType:path.endsWith('.mjs')?'text/javascript':undefined});return r.abort()})
await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'})
const rows=await p.evaluate(()=>{
 data.created=true;current=0;data.master=6;data.support=[];data.inherit30=[];data.knownBooks=[6]
 data.body=[];data.worn={};data.slots=[-1,-1,-1];data.moves=[-1,-1,-1,-1]
 reset89();battle=0;data.zone=0;team=[]
 const check=(v,m)=>{if(!v)throw Error(m)}
 check(cards49.length===49,'catalog')
 const paths=new Set(cards49.map(a=>a.route))
 check(paths.size===11,'all routes')
 const transitions=cards49.flatMap((a,i)=>cards49.flatMap((b,j)=>b.tier===a.tier+1&&(a.route===b.route||a.tier===1&&mix49(a.route)===b.route)?[[i,j]]:[]))
 check(transitions.length===44,'all possible steps')

 const rows=cards49.map((c,id)=>{
  data.form49=id
  const statLine=[points10(hpMax()),mpMax(),stat('力量'),stat('身法'),stat('根骨'),stat('悟性'),stat('神識'),stat('靈力'),Math.round(10000*dodgeChance())/100,block188(),atk(0),Math.round(10000*hitRate188())/100]
  check(statLine.every(Number.isFinite),c.name)
  if(id>=44){
   const rate=[.1,.1,.15,.2,.25][id-44]
   check(Math.abs(dodgeChance()-Math.min(.6,projectedGuard37().dodge+rate))<.00001,c.name+' dodge')
   h=10;m=1
   after49(3,h,[])
   check(m===(id>=47?11:1)&&points10(h-10)===(id===48?points10(Math.ceil(hpMax()*.02)):0),c.name+' recovery')
   const a={v:1e4,max:1e4,cell:2}
   check(aim44(.93,a)===.93,'unchanged')
   a.dodge44=.1;daze44(a,voidTurns44(id))
   check(aim44(.93,a)===.93&&a.daze===(id===44?3:4),'daze')
  }
  return [id,c.name,...statLine]
 })
 for(const [i,j] of transitions)if(i>=44)check(rows[j][10]>=rows[i][10],'void dodge progression')
 data.form49=38;const oldStat=stat;try{for(const [s,l] of [[100,200],[200,100]]){stat=k=>k==="力量"?s:k==="靈力"?l:oldStat(k);check(offense188(0)===s&&offense188(2)===200&&offense188(220)===s,"雷招取高與普攻、劍招隔離")}}finally{stat=oldStat}
 return rows
})
console.log('ID 名稱 氣血 靈力上限 力量 身法 根骨 悟性 神識 靈力 迴避 格擋 攻擊 命中')
for(const row of rows)console.log(row.join(' '))
}finally{await b.close()}})()
