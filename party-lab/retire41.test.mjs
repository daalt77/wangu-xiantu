import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import fs from 'node:fs'
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8')
function load(name,ctx){
 const start=html.indexOf('function '+name+'(')
 assert.ok(start>=0)
 return vm.runInNewContext('('+html.slice(start,html.indexOf('\n}',start)+2)+')',ctx)
}
test('old collections survive wins and vaults without extra rewards',()=>{
 const old={bones:[3],boneLevels:[2],codex:[1],crowns:[1],gear:[22]}
 const data={...structuredClone(old),vaultLog:[],vaultWins:[0]}
 const rolls=[]
 const ctx={drops41:Array(7).fill([]),type41:()=>0,data,active49:()=>true,activeVolumes45:()=>[],manualRoll33:k=>rolls.push(k),rollPet29:()=>null,trainSpirits217:()=>{},R:()=>.11,vaultId:0,vaults:[[]],en:[{n:'王'}],rates181:{vault:.1}}
 ctx.trainLibrary=load('trainLibrary',ctx)
 const win=load('trainWin',ctx)
 for(let m=0;m<=6;m++){
 ctx.battle=m
 for(let i=0;i<6;i++)assert.equal(win(m,0,!!(i%2),false,false).length,0)
 if(m>=4)assert.equal(load('vaultPrize',ctx)(),null)
 }
 assert.equal(rolls.length,18)
 assert.equal(data.vaultLog.length,3)
 for(const key in old)assert.deepEqual(data[key],old[key])
 assert.doesNotMatch(html,/function (boneRoll|boneGain|fieldManual)\(/)
})
