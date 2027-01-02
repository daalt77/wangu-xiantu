const test=require('node:test'), assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(__dirname+'/../index.html','utf8')
const grade=Function(src.slice(src.indexOf('const rates33='),src.indexOf('function manualRoll33('))+';return manualGrade33')()
for(const [kind,expected] of Object.entries({
 normal:[500,100,0,0],elite:[800,250,5,0],elder:[1400,800,30,0],
 stage:[2000,1400,100,0],king:[2000,1600,200,0],lord:[4500,3500,1900,100]
}))test('功法掉落萬分比 '+kind,()=>{
 const counts=[0,0,0,0,0]
 for(let i=0;i<10000;i++)counts[grade(kind,(i+.5)/10000)+1]++
 assert.deepEqual(counts,[10000-expected.reduce((a,b)=>a+b),...expected])
})
test('上次過關結算保留入口並放大文字與點擊區',()=>{
 assert.match(src,/<button onclick="showClear50\(\)">上次過關結算<\/button>/)
 assert.match(src,/#dropRows33>button\{[^}]*min-height:44px[^}]*background:#38271c;color:#fff1bf[^}]*font-size:16px/)
})
