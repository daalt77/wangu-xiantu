import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {profile,reset,sample} from './hero.mjs'
import {defend37} from './battle-effects.mjs'
import {suanniScale48} from './character.mjs'
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8')
const fn=html.slice(html.indexOf('function suanni48('),html.indexOf('function flashD('))
const solo=new Function('roll','d','h','v','scale',`
 const pD=n=>n===7?scale:0,R=()=>roll,atk=()=>100,en=[{v}],giftsD={7:['狻猊雷擊']},data={name:'龍'},flashD=()=>{}
 let result=0;function deal45(k,n,name,who,meta){if(meta.element==='雷'&&!meta.physical)result=n}
 ${fn};suanni48(0,d);return result`)
function cloud(roll,shield=0,scale=1,hp=1001){
 const p={build:profile({...sample(0),physique:0,agility:0,companions:[],maxHP:1001,attack:100,suanni48:scale})}
 reset(p);p.hp=hp;p.shield=shield;p.time29=0
 const e={hp:10000,max:10000,cell:2,basic:100},events=[]
 defend37(e,p,100,()=>roll,ev=>events.push(ev),'',(foe,n,actor,art)=>{if(art)assert.equal(art.element,'雷');return n})
 return events.find(x=>x.name==='狻猊雷擊')?.hits[0].damage||0
}
test('dragon passive slots and realm gates',()=>{
 const a={race:8,passiveD:[7],xp:72000}
 assert.equal(suanniScale48(a),1)
 for(const b of [{race:0},{xp:0},{passiveD:[6,7]},{passiveD:[]}])assert.equal(suanniScale48({...a,...b}),0)
 assert.equal(suanniScale48({...a,xp:14400000}),1.45)
})
test('solo and party use 20% cutoff, no attack crit, no shield-only or lethal hits',()=>{
 assert.ok(!html.includes('chance(7,.2)'))
 for(let n=0;n<100;n++){
 const roll=(n+.5)/100
 assert.equal(solo(roll,1,1,1,1),n<20?70:0)
 assert.equal(cloud(roll),n<20?70:0)
 }
 assert.equal(cloud(.2),0)
 assert.equal(cloud(.15,999),0);assert.equal(cloud(.15,0,0),0);assert.equal(cloud(.15,0,1,1),0)
 assert.equal(solo(.15,0,1,1,1),0);assert.equal(solo(.15,1,0,1,1),0)
})
test('only selected lords in either mode takes the outgoing multiplier',()=>{
 const s=html.match(/if\(boss&&battle===2&&routeIndex101.*\n if.*$/m)[0]
 const local=new Function('boss','battle','zone','raw','basic','const k=0,data={zone},routeIndex101=z=>z-1;'+s+';return raw')
 const b=fs.readFileSync(new URL('./bosses.mjs',import.meta.url),'utf8')
 const remote=new Function('r','b','outgoing','name','return '+b.match(/teamAttack28\((b.lord&&.*?:outgoing),r.players/)[1])
 for(let z=1;z<=112;z++)for(const lord of [true,false]){
 const want=lord&&[14,21,23,25,29,31,33,34].includes(z)?(z===25?560:[14,34].includes(z)?700:z===31?750:850):1000
 if(lord&&z===31){assert.equal(local(true,2,z,1000,true),600);assert.equal(remote({zone:z},{lord},1000,'普攻'),600)}
 assert.equal(local(lord,2,z,1000),want);assert.equal(local(true,0,z,1000),1000)
 assert.equal(remote({zone:z},{lord},1000),want)
 }
})
