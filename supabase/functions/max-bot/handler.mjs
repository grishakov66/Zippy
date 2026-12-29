// Webhook endpoint for the Zippy login bot. No credentials in source.
import { timingSafeEqual } from 'node:crypto';
const botUsername='id540700634379_1_bot';
const api='https://platform-api2.max.ru/messages';
const json=(status,body)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
const id=(value)=>typeof value==='number'&&Number.isSafeInteger(value)&&value>0?String(value):null;
function authorized(actual,expected){
 if(typeof actual!=='string'||typeof expected!=='string'||!/^[-_A-Za-z0-9]{32,256}$/.test(expected)||actual.length!==expected.length||!/^[-_A-Za-z0-9]{32,256}$/.test(actual))return false;
 return timingSafeEqual(Buffer.from(actual),Buffer.from(expected));
}
async function readJson(req){
 const reader=req.body?.getReader();if(!reader)throw Error('body');
 const chunks=[];let total=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>65536){await reader.cancel();throw Error('size')}chunks.push(value)}}
 finally{reader.releaseLock()}
 const bytes=new Uint8Array(total);let offset=0;
 for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}
export function welcomeTarget(event){
 if(!event||typeof event!=='object')return null;
 if(event.update_type==='bot_started'&&event.user?.is_bot===false)return id(event.user.user_id);
 if(event.update_type==='message_created'){
  const m=event.message, text=m?.body?.text;
  if(m?.sender?.is_bot!==false||m.recipient?.chat_type!=='dialog'||typeof text!=='string'||!/^\/(?:start|help)(?:\s|$)/i.test(text.trim()))return null;
  return id(m.sender.user_id);
 }
 return null;
}
export function createHandler({botToken,webhookSecret,fetchImpl=fetch}){
 return async req=>{
  if(req.method!=='POST')return json(405,{status:'method_not_allowed'});
  if(typeof botToken!=='string'||!botToken.trim()||typeof webhookSecret!=='string'||!/^[-_A-Za-z0-9]{32,256}$/.test(webhookSecret))return json(503,{status:'not_configured'});
  if(!authorized(req.headers.get('X-Max-Bot-Api-Secret'),webhookSecret))return json(403,{status:'forbidden'});
  let event;try{event=await readJson(req)}catch{return json(400,{status:'invalid_event'})}
  const target=welcomeTarget(event);if(!target)return json(200,{status:'ignored'});
  try{
   const url=new URL(api);url.searchParams.set('user_id',target);
   const payload={text:'Привет! Открой мини-приложение Zippy, подтверди свой номер через MAX и создай пароль. Никогда не отправляй пароль в чат.',attachments:[{type:'inline_keyboard',payload:{buttons:[[{type:'open_app',web_app:botUsername,text:'Регистрация Zippy'}]]}}]};
   const result=await fetchImpl(url,{method:'POST',headers:{Authorization:botToken,'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(8000),redirect:'error'});
   if(!result.ok)return json(502,{status:'upstream_error'});
   const reply=await result.json();
   if(!reply?.message)return json(502,{status:'upstream_error'});
   return json(200,{status:'ok'});
  }catch{return json(502,{status:'upstream_error'})}
 };
}
