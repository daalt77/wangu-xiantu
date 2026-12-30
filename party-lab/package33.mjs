// Build the optional lightweight Wi-Fi route alongside the full single-file game.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
const dir=process.argv[2]
if(!dir)throw Error('Pass a new output folder')
mkdirSync(dir)
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
const hash=b=>createHash('sha256').update(b).digest('hex')
const assets={}
mkdirSync(join(dir,'media33'))
const core=process.argv.includes('--inline')?read('../index.html'):read('../index.html').replace(/<script type="application\/octet-stream" id="file:([^"]+)" data-mime="([^"]+)" data-n="(\d+)">([^<]+)<\/script>/g,(_,key,mime,len,s)=>{
 const buf=Buffer.alloc(+len)
 let x=0,n=0,j=0
 for(let i=0;i<s.length;i+=2){
  const a=s.charCodeAt(i),b=s.charCodeAt(i+1)
  x|=(a-33-(a>60)+91*(b-33-(b>60)))<<n
  n+=13
  while(n>=8&&j<buf.length){buf[j++]=x&255;x>>>=8;n-=8}
 }
 if(j!==buf.length||!['image/webp','image/png'].includes(mime))throw Error(key+' '+mime)
 const file='media33/'+hash(buf).slice(0,24)+'.'+mime.slice(6)
 writeFileSync(join(dir,file),buf)
 assets[key]=file
 return ''
}).replace('const cache=new Map()\n function local(src)',()=> 'const cache=new Map(Object.entries('+JSON.stringify(assets)+'))\n function local(src)')
if(!process.argv.includes('--inline')&&(!core.includes('const cache=new Map(Object.entries(')||core.includes('id="file:')))throw Error('Invalid asset extraction')
const compressed=gzipSync(core,{level:9}),files=[]
for(let i=0;i<compressed.length;i+=512*1024){
 const b=compressed.subarray(i,i+512*1024),name=hash(b)+'.bin'
 writeFileSync(join(dir,name),b);files.push(name)
}
const start=read('start32.html').replace('/*files*/[]',JSON.stringify(files))
 .replace('async function start(){',`async function start(){
  if(!window.DecompressionStream){location.replace('./index.html');return}`)
 .replace('await new Blob(parts).text()', "await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))).text()")
writeFileSync(join(dir,'wifi.html'),start)
console.log(Object.keys(assets).length,new Set(Object.values(assets)).size,compressed.length,Buffer.byteLength(start))
