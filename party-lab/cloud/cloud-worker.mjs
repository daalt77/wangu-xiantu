import {friendTables,friends33,friendJoin33} from '../friends33.mjs'
import {DurableObject} from 'cloudflare:workers'
import {jwtVerify,createRemoteJWKSet} from 'jose'
import {buildFromRecord,command,tables,official} from '../cloud-core.mjs'
const keys=createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'))
const project='immortal-path-7e7e8',origin='https://daalt77.github.io'
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type','Cache-Control':'no-store'}
const reply=(data,status=200)=>Response.json(data,{status,headers})
async function user(token){
 const {payload:p}=await jwtVerify(token,keys,{algorithms:['RS256'],issuer:'https://securetoken.google.com/'+project,audience:project,requiredClaims:['exp','iat','sub','auth_time']})
 if(p.firebase?.sign_in_provider!=='google.com'||!/^[-_a-zA-Z0-9]{1,128}$/.test(p.sub)||p.iat>Date.now()/1000+30||p.auth_time>Date.now()/1000+30)throw Error('auth')
 return p.sub
}
async function saved(uid,token,c){
 const url='https://firestore.googleapis.com/v1/projects/'+project+'/databases/(default)/documents/players/'+uid
 const res=await fetch(url,{headers:{Authorization:'Bearer '+token},redirect:'manual'})
 if(!res.ok)throw Error('save')
 const f=(await res.json()).fields
 return buildFromRecord(uid,{schema:Number(f.schema.integerValue),revision:Number(f.revision.integerValue),roomId:f.roomId.stringValue,state:f.state.stringValue},c)
}
export default {async fetch(req,env){
 const path=new URL(req.url).pathname
 if(path==='/health'&&req.method==='GET')return reply({service:'wangu-beta',version:25,adventure:26,release:"2.0.58-team1"})
 const social=path==='/friends',live=social||path==='/adventure'
 if(!live&&path!=='/battle'||req.headers.get('Origin')!==origin)return reply({error:'origin'},403)
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
 if(req.method!=='POST'||!req.headers.get('Content-Type')?.startsWith('application/json')||!(Number(req.headers.get('Content-Length'))>0&&Number(req.headers.get('Content-Length'))<=16384))return reply({error:'invalid'},400)
 const token=/^Bearer (\S+)$/.exec(req.headers.get('Authorization')||'')?.[1]
 let uid
 try{uid=await user(token)}catch{return reply({error:'auth'},401)}
 try{
  const body=await req.json()
  if(social)return reply(await env.ARENA.getByName('adventure25').social(uid,body))
  const kit=(['create','join'].includes(body.action)||live&&body.refresh===true)?await saved(uid,token,body.calculated):null
  return reply(await env.ARENA.getByName(live?'adventure25':'beta23').handle(uid,body,kit,live))
 }catch(e){return reply({error:['changed','save'].includes(e.message)?e.message:'unavailable'},503)}
}}
export class Arena extends DurableObject{
 constructor(ctx,env){super(ctx,env);tables(ctx.storage.sql);friendTables(ctx.storage.sql)}
 social(uid,input){
  const store=this.ctx.storage
  return store.transactionSync(()=>friends33(store.sql,uid,input,Date.now(),()=>crypto.randomUUID().replaceAll('-','')))
 }
 handle(uid,input,kit,live){
  const store=this.ctx.storage
  try{
   if(live&&input.action==='join'&&input.friendTag)input.code=friendJoin33(store.sql,uid,input.friendTag,Date.now())
   return store.transactionSync(()=>(live?official:command)(store.sql,uid,input,kit,Date.now(),()=>crypto.randomUUID().replaceAll('-','').slice(0,24)))}
  catch(e){return {error:['invite','reopen'].includes(e.message)?e.message:'invalid'}}
 }
}
