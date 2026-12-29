// Offline extraction only. Usage: node build-arts.mjs ../index.html > arts.mjs
import {original} from './extract.mjs'
const {all}=original(process.argv[2]||'../index.html')
console.log('// id, name, cost, power, school, scope, book, base grade, kind\nexport default [\n'+all.map(x=>JSON.stringify(x)).join(',\n')+'\n]')
