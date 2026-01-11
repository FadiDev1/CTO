# Deployment Guide

## Vercel Deployment

### Step 1: Prepare Your Repository

1. Ensure all code is committed and pushed to GitHub:
```bash
git add .
git commit -m "Initial commit - AmazonRegret.io"
git push origin main
```

### Step 2: Set Up Vercel KV

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Create a new project or select an existing one
3. Navigate to "Storage" tab
4. Click "Create Database" → Select "KV"
5. Create your KV database
6. Copy the environment variables (KV_URL, KV_REST_API_URL, KV_REST_API_TOKEN)

### Step 3: Set Up Stripe

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Get your API keys from "Developers" → "API keys"
   - Copy **Publishable key** (starts with `pk_`)
   - Copy **Secret key** (starts with `sk_`)
3. For webhooks:
   - Go to "Developers" → "Webhooks"
   - Click "Add endpoint"
   - URL will be: `https://your-domain.vercel.app/api/webhook`
   - Select events: `checkout.session.completed`, `charge.refunded`
   - Copy the **Webhook signing secret** (starts with `whsec_`)

### Step 4: Set Up OpenAI

1. Go to [OpenAI API](https://platform.openai.com/api-keys)
2. Create a new API key
3. Copy the key (starts with `sk-`)

### Step 5: Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/new)
2. Import your GitHub repository
3. Configure your project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: .next

### Step 6: Add Environment Variables

In Vercel project settings → Environment Variables, add:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
OPENAI_API_KEY=sk-...
KV_URL=redis://...
KV_REST_API_URL=https://...
KV_REST_API_TOKEN=...
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

### Step 7: Deploy

1. Click "Deploy"
2. Wait for deployment to complete
3. Your app will be live at `https://your-project.vercel.app`

### Step 8: Update Stripe Webhook URL

1. Go back to Stripe Dashboard → Webhooks
2. Update the webhook endpoint URL to your production URL:
   `https://your-domain.vercel.app/api/webhook`

### Step 9: Test Your Deployment

1. Visit your live site
2. Click "Get My Report – $9"
3. Use Stripe test card: `4242 4242 4242 4242`
4. Complete the payment flow
5. Upload a test CSV
6. Verify the report generates successfully

## Custom Domain (Optional)

1. In Vercel project settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_APP_URL` environment variable
5. Update Stripe webhook URL

## Monitoring

- Check Vercel logs for any errors
- Monitor Vercel Analytics for traffic
- Check Stripe Dashboard for payment activity
- Monitor OpenAI usage in OpenAI Dashboard

## Troubleshooting

### Build Fails
- Check all environment variables are set correctly
- Verify Node.js version is 18+
- Check build logs in Vercel

### Payments Not Working
- Verify Stripe keys are for the correct mode (test vs live)
- Check webhook secret is correct
- Ensure webhook URL is accessible

### CSV Parsing Fails
- Check that OpenAI API key is valid
- Verify KV database is accessible
- Check API route logs in Vercel

### Reports Not Loading
- Verify KV database connection
- Check that report was saved successfully
- Verify session ID is valid

## Security Considerations

1. **Never commit `.env.local` to git** - it's in `.gitignore`
2. **Use Stripe test mode** during development
3. **Rotate API keys** if they're exposed
4. **Monitor API usage** to prevent abuse
5. **Set up rate limiting** if needed

## Cost Considerations

- **Vercel**: Free tier includes 100GB bandwidth, upgrade if needed
- **Vercel KV**: Free tier includes 256MB, upgrade if needed
- **Stripe**: 2.9% + 30¢ per transaction
- **OpenAI**: ~$0.001 per report (GPT-4o-mini)

## Scaling

For high traffic:
1. Upgrade Vercel plan for more bandwidth
2. Upgrade KV storage for more data
3. Consider caching strategies
4. Monitor API rate limits (OpenAI, Stripe)
5. Add error tracking (Sentry, Bugsnag)

## Support

For issues or questions:
- Check Vercel logs
- Review Stripe Dashboard
- Check OpenAI usage
- Open GitHub issue
