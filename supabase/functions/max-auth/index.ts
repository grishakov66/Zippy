// MAX login endpoint. Disabled by both the database gate and the presence of a new
// server-only token. Never add a bot token to source, the public repo or frontend.
import {createClient} from 'npm:@supabase/supabase-js@2.121.0';
import {createMaxAuthService} from './max-auth-service.mjs';
import {createSupabaseMaxAdapters} from './supabase-max-adapter.mjs';
import {verificationSelfTest} from './validate-max.mjs';
let cryptoReady=false;
try{
 cryptoReady=verificationSelfTest();
 console.info('ZIPPY_MAX_SELFTEST: passed; global_buffer='+((globalThis as {Buffer?:unknown}).Buffer===undefined?'absent':'present'));
}catch{console.error('ZIPPY_MAX_SELFTEST: failed')}
const origin='https://grishakov66.github.io';
const maxBytes=48_000;
const headers={
 'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',
 'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'apikey, content-type, authorization, x-client-info',
 'Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'
};
// Diagnostics never include launch data, phone, token, password, or user identifiers.
const proofCodes=new Set(['launch_format','launch_signature','launch_expired','launch_user','launch_query','proof_invalid','proof_format','proof_expired','contact_expired','contact_signature','lookup_failed']);
const response=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers});
async function readJson(req:Request){
 if(Number(req.headers.get('content-length')||0)>maxBytes||!req.body)throw Error('body');
 const reader=req.body.getReader(), chunks:Uint8Array[]=[];let total=0;
 try{
  while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;
   if(total>maxBytes){await reader.cancel();throw Error('body')}chunks.push(value)}
 }finally{reader.releaseLock()}
 const bytes=new Uint8Array(total);let offset=0;for(const part of chunks){bytes.set(part,offset);offset+=part.length}
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}
function keyFromEnv(name:string,legacy:string){
 try {const data=JSON.parse(Deno.env.get(name)||'{}');if(typeof data.default==='string'&&data.default)return data.default}catch{}
 return Deno.env.get(legacy)||'';
}
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return response({status:'failed'},405);
 if(req.headers.get('origin')&&req.headers.get('origin')!==origin)return response({status:'failed'},403);
 let body;try{body=await readJson(req)}catch{return response({status:'failed'},400)}
 if(!body||typeof body!=='object')return response({status:'failed'},400);
 const availability=body.action==='availability';
 // An unset credential does not even query the private database.
 const botToken=Deno.env.get('MAX_BOT_TOKEN')?.trim();
 if(!botToken||!cryptoReady)return response({status:'disabled'},availability?200:503);
 let stage='settings';
 try{
  const url=Deno.env.get('SUPABASE_URL')||'';
  const secret=keyFromEnv('SUPABASE_SECRET_KEYS','SUPABASE_SERVICE_ROLE_KEY');
  const publicKey=keyFromEnv('SUPABASE_PUBLISHABLE_KEYS','SUPABASE_ANON_KEY');
  if(!url||!secret||!publicKey)return response({status:'disabled'},availability?200:503);
  const auth={persistSession:false,autoRefreshToken:false,detectSessionInUrl:false};
  const admin=createClient(url,secret,{auth});
  const settings=await admin.from('zippy_max_settings').select('enabled,phone_hash_key').eq('id',1).single();
  if(settings.error||settings.data?.enabled!==true)return response({status:'disabled'},availability?200:503);
  if(availability)return response({status:'ready'});
  // Only the configured mini-app origin can send signed initData.
  if(req.headers.get('origin')!==origin)return response({status:'failed'},403);
  stage='adapter';
  const adapters=createSupabaseMaxAdapters({admin,createPublicClient:()=>createClient(url,publicKey,{auth}),phoneHashKey:settings.data.phone_hash_key});
  const authenticate=createMaxAuthService({enabled:true,botToken,...adapters});
  stage='authenticate';
  return response(await authenticate(body));
 }catch(error){
  const code=error instanceof Error&&proofCodes.has(error.message)?error.message:'auth_failed';
  const kind=error instanceof ReferenceError?'reference':error instanceof TypeError?'type':error instanceof Error?'error':'unknown';
  console.warn('ZIPPY_MAX_AUTH: '+code+'; stage='+stage+'; kind='+kind);
  return response({status:'failed',code},400);
 }
});
