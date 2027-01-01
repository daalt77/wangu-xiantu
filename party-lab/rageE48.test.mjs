import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')
const html=read('../index.html'),cloud=read('bosses.mjs')
test('solo and cloud lord life including 34/35 boundary',()=>{
 for(const s of [html,read('encounter.mjs')]){
 const hp=new Function(s.slice(s.indexOf('function early48('),s.indexOf('function lordGear44(')).replaceAll('export ','')+';return [hp47,early48,baseHP48]')()
 for(let z=1;z<=112;z++)for(const m of [1,1.65]){
 const ratio=({14:.8,18:.8,26:.8,27:.8,25:.85,29:.85,31:.90,33:.85})[z]??1
 assert.equal(hp[0](z,m),Math.round(z===16?32000*m:([[35,.08],[64,.12],[74,.1],[84,.1],[94,.1]].reduce((a,[start,cut])=>z>=start&&z<start+5?1-cut*(start+5-z)/5:a,1))*hp[1](z,true)*hp[2](z,m)*ratio))
 }
 }
})
test('rage clock and bonuses for both engines',()=>{
 const get=new Function(html.match(/function ragePct48.*\nfunction rage187.*/)[0]+';return (z,t)=>ragePct48({zone48:z},rage187(t))')()
 const server=new Function('r','now',cloud.match(/const hits=\[\],rage=now.*/)[0]+';return '+cloud.match(/\(1\+\(rage&&.*?:.2\*rage\)\)/)[0])
 for(const z of [1,25,34,35,112])for(const t of [179999,180000,189999,190000,230000]){
 const n=t<180000?0:z<=34?15+10*Math.floor((t-180000)/10000):20*Math.floor((t-170000)/10000)
 assert.equal(get(z,t),n);assert.ok(Math.abs(server({zone:z},t)-1-n/100)<1e-8)
 }
})
test('wide direct pet mitigation excludes owner, basics and single casts',()=>{
 const local=new Function('wave','j','return '+html.match(/\(wave&&\(j===1.*?\.75:1\)/)[0])
 const remote=new Function('all','return '+cloud.match(/\(all\?\.75:1\)/)[0])
 for(const wide of [true,false])for(const j of [0,1,2,3]){
 const expected=wide&&[1,2].includes(j)?.75:1
 assert.equal(local(wide,j),expected)
 if(j===1||j===2)assert.equal(remote(wide),expected)
 }
})
