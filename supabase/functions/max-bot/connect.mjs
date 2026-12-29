// Run only by the authorized owner, locally, with rotated secrets in the environment.
// No tokens in command line arguments, source code, URLs, or logs.
const token=process.env.MAX_BOT_TOKEN;
const secret=process.env.MAX_WEBHOOK_SECRET;
const expected='id540700634379_1_bot';
const endpoint='https://zxiizmvisfslosezzush.supabase.co/functions/v1/max-bot';
if(!token||!secret||!/^[-_A-Za-z0-9]{32,256}$/.test(secret)){
 console.error('Set MAX_BOT_TOKEN and MAX_WEBHOOK_SECRET in your local environment.');process.exit(1);
}
async function request(path,method='GET',body){
 const r=await fetch('https://platform-api2.max.ru'+path,{method,headers:{Authorization:token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),redirect:'error',signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error('MAX returned HTTP '+r.status);
 return r.json();
}
try{
 const me=await request('/me');
 if(me.username!==expected)throw Error('Credential belongs to a different bot.');
 const subscriptions=await request('/subscriptions');
 if(!Array.isArray(subscriptions.subscriptions))throw Error('Unexpected subscriptions response.');
 if(subscriptions.subscriptions.some(s=>s.url!==endpoint))throw Error('Existing webhook: review it manually; no changes were made.');
 if(subscriptions.subscriptions.some(s=>s.url===endpoint))throw Error('Webhook already exists: review its event types and secret in the authorized account before replacing it.');
 const check=await fetch(endpoint,{method:'POST',headers:{'X-Max-Bot-Api-Secret':secret,'Content-Type':'application/json'},body:JSON.stringify({update_type:'zippy_setup_probe'}),signal:AbortSignal.timeout(10000)});
 const checkResult=await check.json();
 if(!check.ok||checkResult.status!=='ignored')throw Error('Set matching secrets in the Supabase project first.');
 const result=await request('/subscriptions','POST',{url:endpoint,update_types:['bot_started','message_created'],secret});
 if(result.success!==true)throw Error('MAX did not confirm the subscription.');
 console.log('Webhook connected.');
}catch(err){console.error(err.message);process.exit(1)}
