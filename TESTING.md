# Testing Guide

## Local Testing

### Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env.local`:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
OPENAI_API_KEY=sk-...
KV_URL=redis://localhost:6379
KV_REST_API_URL=https://...
KV_REST_API_TOKEN=...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Start the development server:
```bash
npm run dev
```

4. Open http://localhost:3000

### Testing Without Real Services

For initial testing without Stripe, OpenAI, or Vercel KV:

1. **Mock Stripe**: Comment out the actual API calls in `/lib/stripe.ts` and return mock data
2. **Mock OpenAI**: Comment out the API calls in `/lib/openai.ts` and return sample roasts
3. **Mock KV**: Use local storage or in-memory storage instead of Vercel KV

### Testing the Landing Page

1. Visit http://localhost:3000
2. Verify:
   - Hero section displays correctly
   - "Get My Report – $9" button is visible
   - Feature cards are displayed
   - "What You'll Get" section is present
   - Page is responsive on mobile

### Testing Stripe Checkout

1. Click "Get My Report – $9"
2. You should be redirected to Stripe Checkout
3. Use test card: `4242 4242 4242 4242`
   - Any future expiry date
   - Any 3-digit CVC
   - Any billing ZIP code
4. Complete payment
5. You should be redirected to `/upload?session_id=...`

### Testing CSV Upload

1. After successful payment, you'll be on the upload page
2. Use the provided `sample-amazon-orders.csv` file
3. Drag and drop or click to select the file
4. Click "Generate My Report"
5. Wait for processing (may take 10-30 seconds)
6. You should be redirected to `/report/{reportId}`

### Testing Report Display

1. Verify the report shows:
   - Total spend amount
   - Number of orders
   - Average order value
   - Highest purchase
   - Spending by year (bar chart)
   - Monthly spending trend (line chart)
   - Top categories (pie chart + breakdown)
   - AI-generated roasts (3 funny messages)
   - Duplicated items section
   - Share card preview

### Testing Image Export

1. On the report page, scroll to "Share Your Results"
2. Click "Download Image"
3. Verify a PNG is downloaded with:
   - Total spend
   - Funniest roast
   - "AmazonRegret.io" branding

### Testing Copy Link

1. Click "Copy Link"
2. Verify "Link copied to clipboard!" alert appears
3. Paste the link in a new browser tab
4. Verify the report loads correctly

### Testing Admin Dashboard

1. Visit http://localhost:3000/admin
2. Verify:
   - Dashboard displays (even if empty)
   - Stats cards show counts
   - "No reports yet" message if database is empty

## Stripe Test Cards

### Successful Payments
- `4242 4242 4242 4242` - Succeeds immediately
- `5555 5555 5555 4444` - Mastercard
- `3782 822463 10005` - American Express

### Failed Payments
- `4000 0000 0000 0002` - Card declined
- `4000 0000 0000 9995` - Insufficient funds

### 3D Secure
- `4000 0025 0000 3155` - Requires authentication

## CSV Testing Scenarios

### Valid CSV
Use `sample-amazon-orders.csv` - should process successfully

### Invalid CSV Scenarios

1. **Missing Required Columns**
```csv
Date,Product
01/01/2023,Test Product
```
Expected: Error message about missing columns

2. **Too Few Orders**
```csv
Order Date,Title,Item Total
01/01/2023,Test Product,$10.00
01/02/2023,Test Product 2,$20.00
```
Expected: Error about minimum 5 orders required

3. **Invalid Date Format**
```csv
Order Date,Title,Item Total
invalid-date,Test Product,$10.00
```
Expected: Order skipped, continues with valid orders

4. **Non-CSV File**
Upload a .txt or .pdf file
Expected: Error "File must be a CSV"

## API Endpoint Testing

### POST /api/checkout
```bash
curl -X POST http://localhost:3000/api/checkout
```
Expected: JSON with `sessionId` and `url`

### POST /api/parse-csv
```bash
curl -X POST http://localhost:3000/api/parse-csv \
  -F "file=@sample-amazon-orders.csv"
```
Expected: JSON with parsed orders

### POST /api/generate-report
```bash
curl -X POST http://localhost:3000/api/generate-report \
  -H "Content-Type: application/json" \
  -d '{
    "orders": [...],
    "sessionId": "cs_test_..."
  }'
```
Expected: JSON with `reportId`

## Error Handling Tests

### Network Errors
1. Disconnect internet
2. Try to generate report
3. Verify error message displays

### Invalid Session
1. Manually edit session_id in URL
2. Try to upload CSV
3. Verify "Invalid or unpaid session" error

### OpenAI API Failure
1. Use invalid OpenAI API key
2. Generate report
3. Verify fallback roasts are used

## Performance Testing

### Large CSV Files
1. Create CSV with 10,000+ orders
2. Upload and verify:
   - Processing completes within 60 seconds
   - Report displays correctly
   - All charts render properly

### Concurrent Users
1. Use tools like Apache Bench or k6
2. Test multiple simultaneous checkouts
3. Verify no race conditions or data corruption

## Accessibility Testing

1. Use keyboard navigation only
2. Test with screen reader (NVDA, JAWS, VoiceOver)
3. Verify all interactive elements are accessible
4. Check color contrast ratios

## Mobile Testing

Test on:
- iPhone (Safari)
- Android (Chrome)
- Tablet devices

Verify:
- Responsive design works
- Touch interactions work
- File upload works on mobile
- Charts are readable

## Browser Compatibility

Test on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Common Issues & Solutions

### Issue: Stripe checkout doesn't load
**Solution**: Verify `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is set and correct

### Issue: CSV parsing fails
**Solution**: Check CSV has required columns (Date, Title, Price)

### Issue: AI roasts not generating
**Solution**: Check OpenAI API key is valid and has credits

### Issue: Report not saving
**Solution**: Verify Vercel KV credentials are correct

### Issue: Build fails
**Solution**: Run `npm run build` and check TypeScript errors

## Pre-Deployment Checklist

- [ ] All tests pass locally
- [ ] Build completes without errors (`npm run build`)
- [ ] Stripe test mode works
- [ ] CSV upload and parsing works
- [ ] Report generation works
- [ ] Image export works
- [ ] Admin dashboard loads
- [ ] Mobile responsive design verified
- [ ] All environment variables documented
- [ ] Error handling tested
- [ ] Performance is acceptable (< 10s report generation)

## Production Testing

After deployment:
1. Test with real Stripe keys (small amount)
2. Verify webhooks are received
3. Check Vercel logs for errors
4. Monitor OpenAI API usage
5. Test from multiple devices/locations
6. Verify SSL certificate is valid
7. Test custom domain (if applicable)

## Monitoring

Set up monitoring for:
- Vercel deployment status
- Stripe payment success rate
- OpenAI API errors
- Database connection issues
- Page load times
- Error rates

## Recommended Tools

- **Testing**: Playwright, Cypress
- **API Testing**: Postman, Insomnia
- **Load Testing**: k6, Apache Bench
- **Monitoring**: Sentry, LogRocket
- **Analytics**: Vercel Analytics, Plausible
