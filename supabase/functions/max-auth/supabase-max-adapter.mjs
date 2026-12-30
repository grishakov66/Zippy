// Service-only storage and real Supabase Auth session exchange. No token, raw phone,
// service_role key or internal email magic-link is exposed to the client or logged.
import {createHash,createHmac,randomBytes,randomUUID} from 'node:crypto';
const fail=()=>{throw new Error('max_auth_failed')};
function validUser(u,id,maxId,email){
 return u && u.id===id && u.email===email && u.email_confirmed_at &&
 u.app_metadata?.zippy_auth_method==='max' &&
 String(u.app_metadata?.zippy_max_user_id)===maxId &&
 /^zippy-(?:[0-9a-f]{16}|[0-9a-f-]{36})@zippy\.invalid$/.test(email);
}
export function createSupabaseMaxAdapters({admin,createPublicClient,phoneHashKey}){
 if(!admin||typeof createPublicClient!=='function'||typeof phoneHashKey!=='string'||phoneHashKey.length<64)fail();
 const hashPhone=phone=>createHmac('sha256',phoneHashKey).update(phone).digest('hex');
 async function find(maxId){
  const {data,error}=await admin.from('zippy_max_accounts').select('max_user_id,account_id,email_alias').eq('max_user_id',maxId).maybeSingle();
  if(error)throw new Error('lookup_failed');
  if(!data)return null;
  if(!data.account_id)fail(); // Pending reservation is intentionally not an account.
  return {maxUserId:data.max_user_id,userId:data.account_id,email:data.email_alias};
 }
 const store={
  find,
  async phoneExists(phone){
   const {data,error}=await admin.rpc('zippy_max_phone_exists',{p_hash:hashPhone(phone)});
   if(error||typeof data!=='boolean')fail();
   return data;
  },
  async claimProof(queryId,maxId){
   const proofHash=createHash('sha256').update(queryId).digest('hex');
   const {data,error}=await admin.rpc('zippy_max_claim_proof',{p_hash:proofHash,p_max_id:maxId});
   if(error)fail();
   return data===true;
  },
  async registerNew({maxUserId,phone,displayName,password,consentAt}){
   // Phone is checked once and kept as a keyed digest only. No raw phone in Auth,
   // search, or an external website. Never attach a MAX proof to an old account.
   const email='zippy-'+randomBytes(8).toString('hex')+'@zippy.invalid';
   const pendingId=randomUUID();
   const reservation=await admin.from('zippy_max_accounts').insert({max_user_id:maxUserId,pending_user_id:pendingId,email_alias:email,phone_hash:hashPhone(phone),consent_at:consentAt});
   if(reservation.error){
    if(reservation.error.code==='23505'&&await store.phoneExists(phone))throw new Error('phone_registered');
    fail();
   }
   const created=await admin.auth.admin.createUser({id:pendingId,email,password,email_confirm:true,
    user_metadata:{display_name:displayName},
    app_metadata:{zippy_auth_method:'max',zippy_max_user_id:maxUserId}});
   const u=created.data?.user;
   if(created.error||!u||!validUser(u,pendingId,maxUserId,email))fail();
   const linked=await admin.from('zippy_max_accounts').update({account_id:u.id})
     .eq('max_user_id',maxUserId).eq('email_alias',email).eq('pending_user_id',pendingId).is('account_id',null).select('account_id').single();
   if(linked.error||linked.data?.account_id!==u.id)fail();
   return {maxUserId,userId:u.id,email};
  }
 };
 async function issueSession(id,maxId){
  const binding=await find(maxId);
  if(!binding||binding.userId!==id)fail();
  const [userResult,role]=await Promise.all([
   admin.auth.admin.getUserById(id),
   admin.from('zippy_roles').select('blocked').eq('user_id',id).single()
  ]);
  if(userResult.error||role.error||role.data?.blocked!==false||!validUser(userResult.data?.user,id,maxId,binding.email))fail();
  // Only for the already-bound, confirmed, random, non-deliverable alias.
  // Generate a genuine one-time Supabase token exclusively on the server.
  const link=await admin.auth.admin.generateLink({type:'magiclink',email:binding.email});
  const tokenHash=link.data?.properties?.hashed_token;
  if(link.error||link.data?.user?.id!==id||typeof tokenHash!=='string'||!tokenHash)fail();
  const c=createPublicClient();
  const result=await c.auth.verifyOtp({token_hash:tokenHash,type:'email'});
  const session=result.data?.session;
  if(result.error||!session||!validUser(result.data?.user,id,maxId,binding.email))fail();
  const verified=await c.auth.getUser(session.access_token);
  if(verified.error||!validUser(verified.data?.user,id,maxId,binding.email)){
   await c.auth.signOut({scope:'local'}).catch(()=>{});
   fail();
  }
  return {userId:id,user:verified.data.user,session};
 }
 return {store,issueSession};
}
