// Server-only verification. Never ship this module or BOT_TOKEN in the public mini-app.
// This verifies the proof, not account ownership, replay state or authority to issue a session.
import { createHmac, timingSafeEqual } from 'node:crypto';
const HEX = /^[0-9a-f]{64}$/i;
const PHONE = /^[1-9]\d{7,14}$/;
const USER_ID = /^[1-9]\d{0,19}$/;
const MAX_INPUT = 32000;
const fail = () => { throw new Error('max_proof_invalid'); };
function hmac(key, value) { return createHmac('sha256', key).update(value, 'utf8').digest(); }
function equalHash(given, expected) {
  return typeof given === 'string' && HEX.test(given) && timingSafeEqual(Buffer.from(given, 'hex'), expected);
}
function fresh(timestamp, now, maxAge) {
  if (typeof timestamp !== 'string' || !/^\d{10}(?:\d{3})?$/.test(timestamp)) fail();
  const ms = Number(timestamp) * (timestamp.length === 10 ? 1000 : 1);
  if (!Number.isSafeInteger(ms) || now - ms > maxAge || ms - now > 15000) fail();
}
function params(raw) {
  if (typeof raw !== 'string' || !raw || raw.length > MAX_INPUT || /%(?![0-9A-Fa-f]{2})/.test(raw)) fail();
  const values = new Map();
  for (const [k,v] of new URLSearchParams(raw)) {
    if (values.has(k) || !/^[a-zA-Z0-9_]+$/.test(k)) fail();
    // Reject line breaks to avoid ambiguity in newline-separated signature input.
    if (/[\r\n]/.test(v)) fail();
    values.set(k,v);
  }
  return values;
}
function tokenGuard(botToken) {
  if (typeof botToken !== 'string' || !botToken.trim()) throw new Error('max_auth_disabled');
}
export function verifyLaunch(raw, botToken, { now = Date.now(), maxAge = 300000 } = {}) {
  tokenGuard(botToken);
  const fields = params(raw), signature = fields.get('hash');
  fields.delete('hash');
  const message = [...fields.keys()].sort().map(k => k + '=' + fields.get(k)).join('\n');
  if (!equalHash(signature, hmac(hmac('WebAppData', botToken), message))) fail();
  const authDate = fields.get('auth_date');
  if (typeof authDate !== 'string' || !/^\d{10}$/.test(authDate)) fail();
  fresh(authDate, now, maxAge);
  let u;
  try { u = JSON.parse(fields.get('user')); } catch { fail(); }
  // MAX documents numeric IDs. Reject lossy JS integers instead of misbinding users.
  if (!u || typeof u.id !== 'number' || !Number.isSafeInteger(u.id) || !USER_ID.test(String(u.id))) fail();
  const queryId = fields.get('query_id');
  if (typeof queryId !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(queryId)) fail();
  // Do not return or retain profile name, image, chat, IP, or other unnecessary MAX data.
  return Object.freeze({ maxUserId: String(u.id), queryId, authDate });
}
export function verifyContact(contact, launch, botToken, { now = Date.now(), maxAge = 300000 } = {}) {
  tokenGuard(botToken);
  if (!launch || !USER_ID.test(launch.maxUserId) || !contact || typeof contact.phone !== 'string') fail();
  const phone = contact.phone.replace(/^\+/, '');
  if (!PHONE.test(phone)) fail();
  fresh(contact.authDate, now, maxAge);
  const message = 'authDate=' + contact.authDate + '\nphone=' + phone + '\nuserId=' + launch.maxUserId;
  if (!equalHash(contact.hash, hmac(botToken,message))) fail();
  return Object.freeze({ maxUserId: launch.maxUserId, phone: '+' + phone, proofTime: contact.authDate });
}
