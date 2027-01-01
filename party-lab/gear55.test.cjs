const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm')
const html=fs.readFileSync(__dirname+'/../index.html','utf8')
const old={slot:4,id:1,q:'傳說',score:192,v:9.735},a={slot:4,id:2,instanceId:'a',score:217,v:11.328},data={worn:{4:1},items:[old,a]}
const saved=data.worn
let hp=970,xp=0
const t={data,worn:i=>data.items.find(x=>x.id===data.worn[i]),equipped:x=>x===old,rank:()=>2,gearTier77:()=>2,fitsSlot:(x,i)=>x.slot===i,duplicateRelic33:()=>false,score66:x=>x?.score||0,value10:x=>x.v,special78:()=>false,path44:()=>({}),id49:()=>4,mod:()=>data.worn[4]===1?0:xp,values30:()=>[['暴擊',data.worn[4]===1?old.v:a.v,'%'],['氣血上限',data.worn[4]===1?1000:hp]]}
vm.runInNewContext(html.slice(html.indexOf('function compare63('),html.indexOf('function hide63()')),t)
let r=t.better63()[0];assert(r.offer&&!r.safe&&r.note.includes('氣血'));assert.equal(data.worn,saved)
hp=1000;assert(!t.better63()[0].safe)
old.q='稀有';assert(t.better63()[0].safe)
xp=-1;assert(!t.better63()[0].safe);xp=0
old.v=9.629;a.v=9.44;old.score=176;a.score=186;assert.equal(t.better63().length,0)
hp=1200;assert(!t.better63()[0].safe)
a.pendingRune=true;assert.equal(t.better63().length,0);assert.equal(data.worn,saved)
console.log('gear55 OK')
