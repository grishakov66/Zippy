import {createHandler} from './handler.mjs';
// No token is written to client assets or logs, and unsigned requests are denied.
Deno.serve(createHandler({
 botToken:Deno.env.get('MAX_BOT_TOKEN'),
 webhookSecret:Deno.env.get('MAX_WEBHOOK_SECRET')
}));
