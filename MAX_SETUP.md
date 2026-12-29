# Zippy mini-app for MAX
Public mini-app URL after Pages deployment: https://grishakov66.github.io/Zippy/max.html
Bot public username: @id540700634379_1_bot

## Staged, disabled deployment
The standalone website is unchanged. The edge function max-auth and additive schema
are deployed but registration is disabled in zippy_max_settings. The public page
checks availability without transmitting MAX identity or phone details.
No bot credentials are committed. Do not copy tokens into source or chat.

## Before activation
The authorized owner must rotate any previously shared bot token and save only
the new value as MAX_BOT_TOKEN using Supabase Edge Function Secrets. The MAX
mini-app URL must be configured through the authorized verified MAX profile.
Confirm data protection requirements and provider permission, and complete a
real end-to-end test before public use. The database gate remains off until the
deployment has been reviewed and the authorized owner requests activation.

The MAX mini-app confirms the number using MAX's signed requestContact response.
Its private table retains only a keyed phone digest for MAX deduplication, not
the original phone, and never automatically links or overwrites an existing
standalone account. A random non-deliverable internal email alias is used solely
to obtain a real Supabase session. MAX profiles cannot be found by raw phone
through the standalone site's existing phone search, and the old sign-in flow
remains independent. The public mini-app does not persist Auth sessions across
launches; a fresh signed MAX launch allows automatic sign-in after registration.

## MAX launch and chat bot (updated)
The mini-app address is still https://grishakov66.github.io/Zippy/max.html.
Open it from a MAX chat using https://max.ru/id540700634379_1_bot?startapp.
The website now opens this deep link from an external browser, shows the exact
connection state inside MAX, and lets the user retry; real sign-in stays
unavailable until the server confirms readiness.

The new max-bot Edge Function at
https://zxiizmvisfslosezzush.supabase.co/functions/v1/max-bot replies only to
bot_started and private /start or /help using a native mini-app button.
It rejects requests without a matching webhook secret and requires
MAX_BOT_TOKEN and MAX_WEBHOOK_SECRET as server-only Edge Function secrets.
It is deployed but is not yet configured or subscribed to MAX updates.
The authorized owner should rotate the disclosed token, add the new token and
a separate random 32+ character webhook secret to Supabase Edge Function Secrets,
and register the webhook with the official API. The included
supabase/functions/max-bot/connect.mjs script can register a new subscription
from a trusted local machine, using environment variables and no printed tokens.
It refuses to modify existing subscriptions. The auth database gate must remain
disabled until the authorized owner confirms the new credential, provider
permissions, and requests activation and real end-to-end testing.
