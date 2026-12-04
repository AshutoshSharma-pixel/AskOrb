# Deploying AskOrb: Cloudflare in front, Google Cloud Run behind

## 1. Google Cloud (one time)
```
gcloud config set project YOUR_PROJECT_ID
gcloud services enable run.googleapis.com cloudbuild.googleapis.com firestore.googleapis.com artifactregistry.googleapis.com secretmanager.googleapis.com
gcloud firestore databases create --location=nam5   # skip if a Firestore database already exists
```
Cloud Run's service account needs the `Cloud Datastore User` role (it has it by default on most projects).

## 2. Secrets
Put private values in Secret Manager, one per name: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `GEMINI_API_KEY`, `ANTHROPIC_API_KEY`, `ORB_SECRET`.
```
printf '%s' 'the-value' | gcloud secrets create ORB_SECRET --data-file=-
```

## 3. Deploy
```
gcloud run deploy askorb --source . --region us-central1 --allow-unauthenticated --timeout=300 --no-cpu-throttling \
  --set-env-vars PAYPAL_MODE=live,GEMINI_MODEL=gemini-2.5-flash,NEXT_PUBLIC_SITE_URL=https://askorbs.com \
  --set-secrets RAZORPAY_KEY_ID=RAZORPAY_KEY_ID:latest,RAZORPAY_KEY_SECRET=RAZORPAY_KEY_SECRET:latest,PAYPAL_CLIENT_ID=PAYPAL_CLIENT_ID:latest,PAYPAL_CLIENT_SECRET=PAYPAL_CLIENT_SECRET:latest,GEMINI_API_KEY=GEMINI_API_KEY:latest,ANTHROPIC_API_KEY=ANTHROPIC_API_KEY:latest,ORB_SECRET=ORB_SECRET:latest
```
The `NEXT_PUBLIC_FIREBASE_*` values are public and must exist at build time. Build with Cloud Build and pass them as build args, or keep them in a `cloudbuild.yaml`.

`--no-cpu-throttling` matters: a report keeps writing and saves itself even if the buyer's connection drops, and Cloud Run would otherwise pause the work once the request ends. `--timeout=300` gives a report up to 5 minutes.

Start with `PAYPAL_MODE=sandbox` until a test payment works.


## 3b. Payment webhooks (so a closed browser never loses a paid order)
One endpoint serves both providers: `https://askorbs.com/api/pay/webhook`.
- **Razorpay:** Dashboard, Settings, Webhooks, add a webhook with that URL and the events `payment.captured` and `order.paid`. Put its secret in `RAZORPAY_WEBHOOK_SECRET`. The same Razorpay account as Astroword is fine: AskOrb marks its own orders and ignores everything else.
- **PayPal:** Developer Dashboard, your app, Webhooks, add that URL with the events `CHECKOUT.ORDER.APPROVED` and `PAYMENT.CAPTURE.COMPLETED`. Put the webhook ID PayPal shows in `PAYPAL_WEBHOOK_ID`. Each webhook URL has its own ID, so this will not be Astroword's.
Add both as secrets next to the others and pass them with `--set-secrets`.

## 4. Cloudflare in front
1. Add `askorbs.com` to Cloudflare and switch the registrar's nameservers to Cloudflare's.
2. DNS: a proxied (orange cloud) CNAME for `@` and `www` pointing to the `*.run.app` host that Cloud Run printed.
3. Origin Rule: for hostname `askorbs.com`, override the Host header and SNI to that same `*.run.app` host (Cloud Run needs its own host name).
4. SSL/TLS: Full (strict). Turn on Always Use HTTPS.
5. Network: keep IP Geolocation on, so the `cf-ipcountry` header sets India versus rest-of-world pricing.
6. Cache Rule: cache `/guides/*`, `/blog/*`, `/astrology/*`, `/angel-numbers/*`, `/_next/static/*`. Bypass cache for `/api/*`.
7. Add the Cloudflare and Firebase authorized domain `askorbs.com` (already done).

## 5. Check
Open `https://askorbs.com/sitemap.xml`, sign in with Google, and run one sandbox PayPal payment.
