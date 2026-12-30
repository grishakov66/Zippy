// Server-only verification. Never ship this module or BOT_TOKEN in the public mini-app.
// This verifies the proof, not account ownership, replay state or authority to issue a session.
import { createHmac, timingSafeEqual } from 'node:crypto';
const HEX = /^[0-9a-f]{64}$/i;
const PHONE = /^[1-9]\d{7,14}$/;
const USER_ID = /^[1-9]\d{0,19}$/;
const MAX_INPUT = 32000;
const fail = (code = 'proof_invalid') => { throw new Error(code); };
function hmac(key, value) { return createHmac('sha256', key).update(value, 'utf8').digest(); }
function equalHash(given, expected) {
  if (typeof given !== 'string' || !HEX.test(given)) return false;
  // Use standard typed arrays: Deno does not guarantee a global Node Buffer.
  const bytes = new Uint8Array(32);
  for (let i=0;i<32;i++) bytes[i]=Number.parseInt(given.slice(2*i,2*i+2),16);
  return timingSafeEqual(bytes, expected);
}
function fresh(timestamp, now, maxAge, code='proof_expired') {
  if (typeof timestamp !== 'string' || !/^\d{10}(?:\d{3})?$/.test(timestamp)) fail('proof_format');
  const ms = Number(timestamp) * (timestamp.length === 10 ? 1000 : 1);
  if (!Number.isSafeInteger(ms) || now - ms > maxAge || ms - now > 15000) fail(code);
}
function params(raw) {
  if (typeof raw !== 'string' || !raw || raw.length > MAX_INPUT || /%(?![0-9A-Fa-f]{2})/.test(raw)) fail('launch_format');
  // Some clients deliver the entire inner query with one extra layer of URL encoding.
  // Only unwrap when there are no literal pair separators; never rebuild a signed query.
  if (!raw.includes('=') && !raw.includes('&') && /%3[dD]/.test(raw)) {
    try { raw = decodeURIComponent(raw); } catch { fail('launch_format'); }
  }
  if (/%(?![0-9A-Fa-f]{2})/.test(raw)) fail('launch_format');
  const values = new Map();
  for (const [k,v] of new URLSearchParams(raw)) {
    if (values.has(k) || !/^[a-zA-Z0-9_]+$/.test(k)) fail('launch_format');
    // Reject line breaks to avoid ambiguity in newline-separated signature input.
    if (/[\r\n]/.test(v)) fail('launch_format');
    values.set(k,v);
  }
  return values;
}
function tokenGuard(botToken) {
  if (typeof botToken !== 'string' || !botToken.trim()) throw new Error('max_auth_disabled');
}
export function verifyLaunch(raw, botToken, { now = Date.now(), maxAge = 300000 } = {}) {
  tokenGuard(botToken);
  let fields = params(raw);
  const signature = fields.get('hash');
  fields.delete('hash');
  const secret = hmac('WebAppData', botToken);
  const matches = candidate => equalHash(signature, hmac(secret,[...candidate.keys()].sort().map(k=>k+'='+candidate.get(k)).join('\n')));
  if (!matches(fields)) {
    // Bridge versions can leave individual values URL-escaped after removing the outer layer.
    // The candidate that is actually signed is the ONLY source of identity and timestamp.
    let decoded;
    try {
      decoded=new Map([...fields].map(([key,value])=>[key,decodeURIComponent(value)]));
    }catch{fail('launch_signature')}
    if ([...decoded.values()].some(v=>/[\r\n]/.test(v)) || !matches(decoded)) fail('launch_signature');
    fields=decoded;
  }
  const authDate = fields.get('auth_date');
  if (typeof authDate !== 'string' || !/^\d{10}$/.test(authDate)) fail('launch_format');
  fresh(authDate, now, maxAge,'launch_expired');
  let u;
  try { u = JSON.parse(fields.get('user')); } catch { fail('launch_user'); }
  // MAX documents numeric IDs. Reject lossy JS integers instead of misbinding users.
  if (!u || typeof u.id !== 'number' || !Number.isSafeInteger(u.id) || !USER_ID.test(String(u.id))) fail('launch_user');
  const queryId = fields.get('query_id');
  if (typeof queryId !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(queryId)) fail('launch_query');
  // Do not return or retain profile name, image, chat, IP, or other unnecessary MAX data.
  return Object.freeze({ maxUserId: String(u.id), queryId, authDate });
}
export function verifyContact(contact, launch, botToken, { now = Date.now(), maxAge = 300000 } = {}) {
  tokenGuard(botToken);
  if (!launch || !USER_ID.test(launch.maxUserId) || !contact || typeof contact.phone !== 'string') fail();
  const phone = contact.phone.replace(/^\+/, '');
  if (!PHONE.test(phone)) fail();
  fresh(contact.authDate, now, maxAge,'contact_expired');
  const message = 'authDate=' + contact.authDate + '\nphone=' + phone + '\nuserId=' + launch.maxUserId;
  if (!equalHash(contact.hash, hmac(botToken,message))) fail('contact_signature');
  return Object.freeze({ maxUserId: launch.maxUserId, phone: '+' + phone, proofTime: contact.authDate });
}

// Fixed synthetic, non-production vector; never touches Auth, real MAX identities or the stored token.
// Run in the deployed runtime to catch missing globals and crypto compatibility errors.
export function verificationSelfTest(){
  const token='zippy-self-test-only-not-production',now=1800000000000;
  const raw='auth_date=1800000000&query_id=self-test&user=%7B%22id%22%3A42%7D&hash=80ea8fcf0d1b32b571edd548047a582c689d593d6fe7500d90668b8cdc8f1245';
  const launch=verifyLaunch(raw,token,{now});
  const contact=verifyContact({phone:'+79000000000',authDate:'1800000000',hash:'e4474560c0d87a02de77d1368466fd19512dfd3bfc5622759dcda2e797968e17'},launch,token,{now});
  if(launch.maxUserId!=='42'||contact.maxUserId!=='42'||contact.phone!=='+79000000000')throw Error('selftest');
  let rejected=false;
  try{verifyLaunch(raw.replace('self-test','self-fail'),token,{now})}catch(e){rejected=e?.message==='launch_signature'}
  if(!rejected)throw Error('selftest');
  return true;
}
