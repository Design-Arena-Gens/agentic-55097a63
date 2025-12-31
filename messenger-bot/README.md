## Overview

MD Siam Islam Messenger Bot is a bilingual Facebook Messenger automation built with Next.js (App Router) and deployable to Vercel. It greets visitors, provides a persistent menu, serves quick replies for common questions, and escalates complex or urgent queries to a human admin.

## Features

- **Welcome flow** in Bangla and English with `GET_STARTED` support.
- **Persistent menu simulation** with quick replies for View Products, Talk to Admin, and FAQ.
- **Keyword intent detection** for pricing, delivery, stock, and human-support handoff.
- **Messenger webhook** handling verification, signature validation, and Send API responses.
- **Future-ready architecture** for catalog integrations or external shop links.

## Messenger Configuration

1. Create a Meta App and connect the Facebook Page *MD Siam Islam*.
2. Add the **Messenger** product and configure the webhook callback URL:
   - Callback URL: `https://<your-domain>/api/webhook`
   - Verify Token: matches `FB_VERIFY_TOKEN` from your environment.
   - Subscriptions: `messages`, `messaging_postbacks`, `messaging_optins`.
3. Generate a **Page Access Token** and store it safely.
4. Assign page roles/testers to allow your team to interact with the bot before launch.

## Environment Variables

Create `.env.local` and populate:

```
FB_VERIFY_TOKEN=replace-with-your-verify-token
FB_PAGE_ACCESS_TOKEN=replace-with-page-access-token
FB_APP_SECRET=replace-with-app-secret
```

All three values are required for production. Signature validation is optional during local prototyping, but strongly recommended before launch.

## Local Development

```bash
npm install
npm run dev
```

The marketing preview is available on [http://localhost:3000](http://localhost:3000).

To test the webhook locally, use a tool such as `ngrok`:

```bash
ngrok http 3000
```

Update the webhook URL inside Meta Developer settings to match the secure tunnel, then send `GET_STARTED` or message events from the Page tester accounts.

## Deployment

The project is optimized for Vercel. Deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-55097a63
```

After deployment, verify the production site:

```bash
curl https://agentic-55097a63.vercel.app
```

Remember to set the environment variables on Vercel (`FB_VERIFY_TOKEN`, `FB_PAGE_ACCESS_TOKEN`, `FB_APP_SECRET`) before triggering the Messenger webhook.
