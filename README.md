# Oasis Travel and Tours

Kathmandu travel house website: worldwide air-ticket requests, Nepal journeys, and trips to Thailand, Malaysia, Singapore, and Dubai. Editors sign in at `/admin` to publish news, articles, journeys, and leadership profiles.

The public site ships with a starter library so it reads as a finished house before anyone publishes. Names and portraits for the founder and chief executive are starter profiles. Replace them in **Admin → Founder and CEO**.

Contact details in the footer (`hello@oasistravelandtours.com`, Durbar Marg) are placeholders. Update them in `src/data/library.js` and redeploy, or edit the published records.

## Local preview

```bash
npm install
npm run dev
```

## Base44

```bash
npx base44 login
npx base44 create oasis-travel-and-tours --path . 
npx base44 deploy --yes --build
```

If the app already exists, deploy from this folder after `base44/.app.jsonc` is present.

## Editor desk

1. Open `/admin` on the published site.
2. Sign in with an admin account (the app owner is an admin).
3. Choose **Load starter library into the desk** once, so news, articles, journeys, and profiles can be edited.
4. New ticket, journey, and contact forms arrive under **Inquiries**.
