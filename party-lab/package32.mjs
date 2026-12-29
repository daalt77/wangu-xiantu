import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {join} from 'node:path'
// Build the entry page only into a fresh staging directory. Keep other site assets unchanged.
const dir=process.argv[2]
if(!dir) throw Error('Specify a new staging directory')
const src=readFileSync(new URL('../index.html',import.meta.url))
mkdirSync(dir)
const files=[]
for(let i=0;i<src.length;i+=1048576){
 const chunk=src.subarray(i,i+1048576)
 const file=createHash('sha256').update(chunk).digest('hex')+'.bin'
 writeFileSync(join(dir,file),chunk)
 files.push(file)
}
writeFileSync(join(dir,'index.html'),readFileSync(new URL('./start32.html',import.meta.url),'utf8').replace('/*files*/[]',JSON.stringify(files)))
