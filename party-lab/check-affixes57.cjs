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
 function ok(b,msg){if(!b)throw Error(msg)}
 for(let t=1;t<=6;t++)ok(range184("chaos57",t)[1]<range184("resAll47",t)[0],"chaos57 "+t)
 for(let t=1;t<=6;t++)for(const e of atlasElements)for(const [a,b] of [['ele47','e79'],['resAll47','res47']])ok(range184(a,t)[1]<range184(b+e,t)[0],a+t+e)
 const seen=new Set()
 for(let j=0;j<7000;j++){
 const a={slot:j%7,mods:[],gearTier77:6,q:'傳說',roll184:[1]}
 for(let i=0;i<6;i++){const x=roll184(a,i);a.mods.push(x);seen.add(family57[x[0]]||x[0]);ok(traits[x[0]]&&mark184(x)&&x[0]!=='spellGuard',x[0])}
 const rares=a.mods.filter(x=>armorPool59.includes(x[0]))
 ok(rares.length<=1&&(!rares.length||a.slot===1),'armor-only')
 ok(new Set(a.mods.map(x=>family57[x[0]]||x[0])).size===6,'duplicate')}
 for(const k in extra57)ok(seen.has(k),k)
 for(const k of armorPool59)ok(seen.has(k),k)
 ok(unload59(20,600,1000)===480,'taiji')
 const old=worn
 const item={q:'史詩',slot:1,mods:[['spellGuard',5],['guard',2],['dualRes57雷火',7],['chaos57',3],['triDmg57風木火',6],['e79火',8]]}
 worn=i=>i===1?item:null
 for(const [k,v] of Object.entries({guard:7,spellGuard:0,res47雷:7,res47火:7,resAll47:3,toxinRes47:3,e79火:14,e79木:6,e79水:0}))ok(mod(k)===v,k+' '+mod(k))
 worn=old
 console.log('OK',seen.size,atlasElements);process.exit()
})
