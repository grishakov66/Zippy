// Server-only orchestration. Not a deployed endpoint. Requires a transactional private
// account store and a real Supabase session issuer; never trust a client-supplied user ID.
import { verifyLaunch, verifyContact } from './validate-max.mjs';
const reject=()=>{throw new Error('max_auth_failed')};
function validBinding(binding,maxId){
 return binding && binding.maxUserId===maxId && typeof binding.userId==='string' && binding.userId.length>0;
}
export function createMaxAuthService({enabled=false,botToken,store,issueSession,now=Date.now}={}){
 if(!enabled || typeof botToken!=='string' || !botToken.trim() || !store || !['find','claimProof','registerNew'].every(k=>typeof store[k]==='function') || typeof issueSession!=='function')throw new Error('max_auth_disabled');
 return async function authenticate(body){
  if(!body || !['login','register'].includes(body.action))reject();
  const current=now(), launch=verifyLaunch(body.initData,botToken,{now:current});
  let binding=await store.find(launch.maxUserId);
  if(body.action==='login'&&!binding)return{status:'needs_contact'};
  let contact, displayName;
  if(body.action==='register'){
   if(body.consent!==true || typeof body.displayName!=='string')reject();
   displayName=body.displayName.trim();
   if(!displayName || displayName.length>60 || /[\u0000-\u001f\u007f]/.test(displayName))reject();
   // Only the signed provider contact proof may supply the phone number.
   contact=verifyContact(body.contact,launch,botToken,{now:current});
   // Existing bindings can log in normally, but never silently overwrite phone values.
   if(binding)return{status:'already_registered'};
  }
  // Must be an atomic insert with a UNIQUE constraint, not a read-then-write check.
  // Entries are retained at least through proof validity plus clock skew.
  if(!await store.claimProof(launch.queryId,launch.maxUserId,current+360000))reject();
  if(!binding){
   // registerNew must provision a new account with a unique external ID; if a phone
   // already belongs to a historical account, fail closed. No auto-link/merge/reset.
   binding=await store.registerNew({maxUserId:launch.maxUserId,phone:contact.phone,displayName,consentAt:new Date(current).toISOString()});
  }
  if(!validBinding(binding,launch.maxUserId))reject();
  // issueSession must use Supabase Auth server API and independently verify user ID,
  // blocked status, server-owned MAX binding and app_metadata before returning a session.
  const result=await issueSession(binding.userId,launch.maxUserId);
  if(!result || result.userId!==binding.userId || result.user?.id!==binding.userId ||
    result.user?.app_metadata?.zippy_auth_method!=='max' ||
    String(result.user?.app_metadata?.zippy_max_user_id)!==launch.maxUserId ||
    typeof result.session?.access_token!=='string' || !result.session.access_token ||
    typeof result.session?.refresh_token!=='string' || !result.session.refresh_token)reject();
  return {status:'authenticated',userId:binding.userId,session:{access_token:result.session.access_token,refresh_token:result.session.refresh_token}};
 };
}
