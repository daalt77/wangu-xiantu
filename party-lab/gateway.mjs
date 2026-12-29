// Private service binding. No body-supplied user id in authenticated mode.
export async function gateway(request,env){
 const fail=status=>new Response(null,{status})
 if(request.method!=='POST'||!env.TEST_USERS)return fail(403)
 let body
 try{body=await request.json()}catch{return fail(400)}
 const {room,command}=body??{}
 if(typeof room!=='string'||!/^\d{6}$/.test(room)||typeof command?.action!=='string')return fail(400)
 const service=env.FIREBASE_LAB
 let uid=body.uid,build=true
 if(service){
   const token=/^Bearer (\S+)$/i.exec(request.headers.get('authorization')||'')?.[1]
   if(!token||Object.hasOwn(body,'uid'))return fail(403)
   try{uid=await service.authenticate(token,room,command.action)}catch{return fail(403)}
 }else if(env.FIXTURE_ONLY!=='true')return fail(503)
 if(!uid||!env.TEST_USERS.split(',').includes(uid))return fail(403)
 const key=(service?'firebase6-':'party5-')+room
 const party=env.PARTIES.getByName(key)
 try{
   if(service&&['create','join'].includes(command.action))build=await service.getCharacter(uid)
   const result=await party.run(uid,command,build)
   if(service&&['claim','leave'].includes(command.action)){
    // A failed write cannot undo leave. A later claim retries cumulative totals.
    try{
     const checkpoint=await party.checkpoint(uid)
     await service.credit(checkpoint)
     result.receipt='confirmed'
    }catch{result.receipt='pending'}
   }
   return Response.json(result,{headers:{'Cache-Control':'no-store'}})
 }catch{return fail(503)}
}
