// Trusted offline reference extraction only.
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const html=readFileSync(process.argv[2]||'../index.html','utf8')
const src=html.slice(html.indexOf('const rites128=['),html.indexOf('function codex128('))
const rites=vm.runInNewContext(src+'\nrites128.map(x=>x.slice(0,4))',{}, {timeout:1000})
if(rites.length!==30||rites.some(([,ms,p,h])=>!(ms>0&&p>0&&Number.isInteger(h))))throw Error('rite data')
console.log('export default [\n'+rites.map(x=>JSON.stringify(x)).join(',\n')+'\n]')
