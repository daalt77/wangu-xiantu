import {original} from './extract.mjs'
const {effects,pets}=original(process.argv[2]||'../index.html')
console.log('export const pets='+JSON.stringify(pets,null,1)+'\nexport const effects='+JSON.stringify(effects))
