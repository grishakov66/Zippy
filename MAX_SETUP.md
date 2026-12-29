# Zippy — registration through MAX only

- Regular site: https://grishakov66.github.io/Zippy/
- MAX mini-app URL: https://grishakov66.github.io/Zippy/max.html
- Open in MAX: https://max.ru/id540700634379_1_bot?startapp

## Registration and sign-in
New registrations are allowed only with a private reservation from the server's
verified MAX contact flow. An auth.users BEFORE INSERT trigger verifies the
short-lived reservation against the server-chosen UUID and internal email alias.
Existing phone/password accounts are not changed.

The mini-app asks for consent and uses MAX Bridge's native requestContact method.
The server independently verifies the signed launch and signed contact before
showing the next step, and again before account creation. A one-use proof and a
unique keyed phone digest prevent duplicate registration. Raw MAX phone numbers
are not stored in Supabase Auth, exposed to the regular site, or used for search.
MAX confirms the number associated with a MAX account, not physical SIM ownership.

After verification, choose a name and a password (12+ characters, max 64 characters
and 72 UTF-8 bytes). The password goes over HTTPS to Supabase Auth for hashing,
never into an ordinary application table, browser storage, or the bot chat. A
random Zippy ID (ZP- followed by 16 hexadecimal characters) is displayed. Save the
ID and return to the regular site to sign in with it and the password. Legacy
accounts continue to use their original phone and password. Automatic linking
to existing accounts is not supported. Password recovery by Zippy ID is not yet
implemented; the existing SMS recovery remains available for legacy accounts.

## Activation
The new MAX endpoint and the database registration guard are deployed. As long
as the server gate remains disabled, no new registrations can be completed.
The authorized owner must rotate any previously shared bot token and store only
the new value as MAX_BOT_TOKEN in Supabase Edge Function Secrets. Confirm the
authorized MAX provider and data-use permissions before setting the service gate
to enabled, then perform a real end-to-end test. Never copy the token to the browser
or source files.

Optional bot welcome replies require MAX_WEBHOOK_SECRET (a separate random string
of at least 32 characters) and the official webhook subscription. The deployed
max-bot endpoint is https://zxiizmvisfslosezzush.supabase.co/functions/v1/max-bot.
The connect.mjs helper registers an initial subscription using local environment
variables only and refuses to replace existing subscriptions. The native mini-app
button can open the registration page without a webhook.
