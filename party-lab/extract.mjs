// Offline only. Run on a trusted game checkout. No HTML or dynamic evaluation in Workers.
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
export function original(path){
 const s=readFileSync(path,'utf8')
 const part=(a,b='\n')=>{
   const i=s.indexOf(a),j=s.indexOf(b,i+a.length)
   if(i<0||j<0)throw Error(a)
   return s.slice(i,j)
 }
 const src=[part('const rules73=', 'const icons73='),part('function art73(', 'function train73('),
 part('const skills=[[','function extraLearned('),part('const gearSchools='),
 part('const bloodArts=[','function bloodStage('),part('const boneArts=[','const boneArea='),
 part('const boneNames=[','function syncExtra('),
 part('const branches=[','const bookEffects='),
 part('const fistId=','const noviceId='),
 part('const relicArts=[','function initRelics('),
 part('function prepareVolumes()', ' passiveText[129]=')+'}',
 part('function earthBooks()', 'function tune56('),
 part('function focusBooks239()', 'function practices227('),
 part('function addBooks227()', 'function filter227('),
 part('function native123(', 'function effect55('),
 part('function bookKind('),part('const skillElements='),part('function moveElement('),part('function effect55(', 'function describe55('),
 part('const familiars=[','function seedPets('),part('const beasts57=[','const gifts57='),
 part('function schoolBase40(', 'function artAttack('),
 part('function powerForArt('),
 part('function order176(', 'function clearRelicSlots('),
 part('const paths44=[','const cards49='),part('function rotation84()', 'function gauge84('),
 part('function ready(', 'function trainsMove('),part('function trainsMove('),
 part('function lifeCost('),part('function manaCost('),part('function basicMana('),
 part('function base122(', 'function storm('),part('function move242(', 'function factor221('),
 `
 const atlasElements=['空間','風','雷','金','木','水','火','土'],passiveText={},sagas=Array.from({length:7},()=>[]),limits=[],normals=[],syncExtra=()=>{}
 let data={boneLevels:[]}
 prepareVolumes();initExtraBones()
 const all=[],effects={}
 for(let id=0;id<=346;id++){
  if([5,7].includes(id)||id>=234&&id<=246||id>=252&&id<280)continue
  const a=id>=30?combatArt(id):null,body=id>=22?boneArts[id-22]:bloodArts[id-14]
  const name=rules73[id]?.name??a?.move??a?.name??body?.[0]??skills[id]?.[0]
  const cost=rules73[id]?.cost??a?.cost??body?.[1]??skills[id]?.[1]
  const power=a?.power??body?.[4]??powerForArt(id)
  const branch=id?legacy227(id):''
  const school=id?schoolBase40(id):''
  const area=a?.area??[1,4,10,13,14,15,19,20,21,23,24,27,28].includes(id)
  const scope=!id?'普攻':a?.focus?'全體轉單體':native123(id)||(area?'全體':id===6?'前三體':'單體')
  const book=library.find(b=>b.skill===id)||library[id===2?0:bookExtras[id]?.[0]]
  if(!name||!Number.isFinite(power)||!Number.isFinite(cost))throw Error('data '+id)
  skills[id]=[name,cost]
  effects[id]=[moveElement(id)||"",effect55(id)]
  all.push([id,name,cost,power,school,scope,book?.id??null,book?.grade??0,a?.kind??-1])
 }
 function compare(actor) {
  data=actor; m=data.mp; h=data.hp;pos84=data.pos;charge84=data.swings
  const i=choose()
  const cost=manaCost(i),life=lifeCost(i)
  const power=base122(i,actor.power,0,actor.type)
  const mult=move242(i).multiplier
  count84(i)
  return [i,cost,life,power,mult,pos84,charge84,basicMana(),speed84()]
 }
 const bloodStage=()=>data.bodyStage
 let m,h,pos84,charge84
 const echo86=false,end=false,clock89={ms:0},levels=[],lord128=()=>null
 const allowed188=i=>i>0&&skills[i]&&i!==5&&i!==7,release188=()=>{},buffs188=()=>({}),R=()=>1,clan188=()=>0
 const liveFast188=()=>data.fast,stat=()=>data.agility,trait=()=>0,innate=()=>false
 const skillScope40=(i,run)=>run(),echoTimers={},value29=()=>0,boost31=()=>0,mod=k=>data[k]||0,hasP=k=>k===106&&data.blood,pD=()=>false,atk=()=>data.attack
 const mpMax=()=>data.maxMP,hpMax=()=>data.maxHP,rank=()=>data.rank,volume221=()=>data.book,grade2=()=>data.grade,bookStage=()=>data.stage
 return {all,compare,effects,pets:familiars.map(x=>[x[0][0],x[1],x[5]])}
 `].join('\n')
 return vm.runInNewContext('(function(){'+src+'})()',{}, {timeout:1500})
}
