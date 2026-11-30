# Bris Vile Hotel & Resort - Christmas Menu

Static site plus two small serverless functions (api/track.js, api/admin.js). No npm packages.

## Deploy
1. Upload everything in this folder to a GitHub repository.
2. In Vercel: Add New > Project > import the repository > Deploy (leave settings as they are).

## Turn on the scan database (needed to see who scanned)
1. In the Vercel project: Storage (or Marketplace) > add **Upstash Redis** (free plan is fine) and connect it to this project.
   Vercel adds the KV_REST_API_URL and KV_REST_API_TOKEN settings for you.
2. Settings > Environment Variables > add ADMIN_PASSWORD with a password only you know.
3. Deployments > Redeploy so the new settings apply.
4. Open https://YOUR-SITE/admin.html and enter the password to see scans, visitors, feedback and activity.

## Edit things (all inside index.html, near the top of the script)
- WA: your WhatsApp number with country code, like 2348012345678. The WhatsApp buttons appear once it is set.
- HH: the happy hour list, like ["Heineken", 1000], ["Smirnoff Ice, big", 1500]
- ACT: the weekly activities
- Prices: change the number next to the item name.

## QR code
Make a QR code for your Vercel link (any free QR generator) and print it for the tables.
