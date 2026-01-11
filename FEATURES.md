# AmazonRegret.io - Feature Overview

## Core Features

### 1. Landing Page
**Path**: `/`

**Features**:
- Eye-catching hero section with "Face your Amazon crimes in 2026 💀"
- Clear value proposition
- Feature highlights with icons:
  - Spending Breakdown
  - AI-Generated Roasts
  - Shareable Report
- "What You'll Get" section with checklist
- "Get My Report – $9" CTA button
- Fully responsive dark-mode design
- Smooth gradient background

**Technologies**: React, Tailwind CSS, Lucide Icons

---

### 2. Stripe Checkout Integration
**Path**: `/api/checkout` → External Stripe Checkout

**Features**:
- One-time $9 payment
- Secure Stripe Checkout session
- Automatic redirect on success
- Cancel handling
- Email collection
- Multiple payment methods supported

**Technologies**: Stripe API, Next.js API Routes

---

### 3. CSV Upload
**Path**: `/upload?session_id={id}`

**Features**:
- Payment verification before access
- Drag-and-drop file upload
- File type validation (.csv only)
- Visual feedback (hover states, file preview)
- File size display
- Instructions for getting Amazon order history
- Loading states during processing
- Error handling with user-friendly messages

**Technologies**: React, File API, Next.js

---

### 4. CSV Parsing & Validation
**Path**: `/api/parse-csv`

**Features**:
- Handles multiple Amazon CSV format variations
- Column name flexibility (Order Date, order date, DATE, etc.)
- Date parsing with multiple format support
- Price parsing with currency symbol handling
- Minimum order validation (5+ orders required)
- Graceful error handling for malformed rows
- Detailed error messages
- Returns structured order data

**Supported Columns**:
- Date variations: Order Date, Purchase Date, Date
- Title variations: Title, Product Name, Item
- Price variations: Item Total, Purchase Price Per Unit, Price
- Category variations: Category, Product Category

**Technologies**: Papa Parse, date-fns, TypeScript

---

### 5. Data Analytics Engine
**Path**: `/lib/analytics.ts`

**Features**:
- Total lifetime spend calculation
- Order count and validation
- Year-by-year spending breakdown
- Month-by-month spending trends (last 24 months)
- Category breakdown (top 6)
- Duplicate item detection
- Highest single purchase identification
- Average order value calculation
- Year range determination

**Insights Generated**:
- Spending patterns over time
- Category preferences
- Shopping behavior analysis
- Financial summary statistics

**Technologies**: TypeScript, date-fns

---

### 6. AI-Generated Roasts
**Path**: `/lib/openai.ts`

**Features**:
- GPT-4o-mini powered commentary
- 3 personalized roasts per report
- Context-aware humor based on:
  - Total spending amount
  - Order frequency
  - Category preferences
  - Duplicate purchases
  - Time period covered
- Fallback roasts if API fails
- Character limit (150 chars per roast)
- Friendly, non-mean tone
- Emoji usage for personality

**Example Roasts**:
- "37 phone chargers? Pick one, king 👑"
- "Someone discovered Subscribe & Save at 2 AM 😅"
- "$5,000 on kitchen gadgets you've used twice 🍳"

**Technologies**: OpenAI API, GPT-4o-mini

---

### 7. Report Display
**Path**: `/report/{reportId}`

**Features**:
- Beautiful gradient design
- Key metrics cards:
  - Total Spend (with shocking comparison)
  - Total Orders
  - Average Order Value
  - Highest Single Purchase
- Interactive charts:
  - Spending by Year (Bar Chart)
  - Monthly Spending Trend (Line Chart)
  - Top Categories (Pie Chart + Breakdown)
- AI-generated roasts section
- Duplicated items list (top 5)
- Shareable summary card
- Mobile responsive
- Direct link sharing capability

**Shocking Comparisons**:
- "Enough for a used Tesla 🚗⚡"
- "Down payment on a house 🏠"
- "Year of rent 🏢"
- Dynamic based on total spend

**Technologies**: React, Recharts, Tailwind CSS

---

### 8. Interactive Charts
**Component**: `Charts.tsx`

**Chart Types**:

**Bar Chart - Spending by Year**:
- X-axis: Years
- Y-axis: Dollar amount
- Color: Purple gradient
- Rounded corners
- Tooltip with formatted values

**Line Chart - Monthly Trends**:
- X-axis: Months (last 24)
- Y-axis: Dollar amount
- Color: Pink
- Smooth line
- Data points visible
- Rotated labels for readability

**Pie Chart - Categories**:
- Top 6 categories
- Percentage labels
- Color-coded segments
- Side panel with:
  - Category names
  - Dollar amounts
  - Progress bars
  - Count of items

**Technologies**: Recharts, React, TypeScript

---

### 9. Shareable Image Export
**Component**: `ShareButton.tsx`

**Features**:
- One-click PNG download
- Summary card includes:
  - "My Amazon Regret 2026 💀" title
  - Total spend (large, prominent)
  - Funniest roast
  - "AmazonRegret.io" branding
- High-resolution export (2x scale)
- Custom gradient background
- Copy link to clipboard functionality
- Social media ready dimensions

**Technologies**: html2canvas, Canvas API

---

### 10. Refund System
**Path**: `/api/refund`

**Features**:
- Automatic eligibility detection
- Triggered for:
  - Invalid CSV format
  - Less than 5 valid orders
  - Parsing failures
- Manual refund option (admin)
- Full refund via Stripe API
- Status update in database
- Confirmation messaging
- Audit trail

**Technologies**: Stripe Refunds API, Vercel KV

---

### 11. Admin Dashboard
**Path**: `/admin`

**Features**:
- Overview statistics:
  - Total successful reports
  - Total refunds
  - Total revenue (reports × $9)
- Reports table with:
  - Date created
  - Customer email
  - Total spend analyzed
  - Status (success/refunded/failed)
  - Actions (manual refund)
- Filter and sorting capabilities
- Refresh button
- Manual refund trigger
- No authentication (MVP)

**Technologies**: React, Tailwind CSS

---

### 12. Database Layer
**Path**: `/lib/db.ts`

**Features**:
- Vercel KV (Redis) integration
- Report data storage:
  - Report ID
  - Email
  - Session ID
  - Payment Intent ID
  - Analytics data
  - AI roasts
  - Created timestamp
  - Status
- 30-day TTL (automatic cleanup)
- Session to Report mapping
- Status updates
- Batch retrieval for admin

**Technologies**: Vercel KV, Redis, TypeScript

---

### 13. Payment Processing
**Path**: `/lib/stripe.ts`, `/api/webhook`

**Features**:
- Stripe Checkout session creation
- Webhook handling:
  - `checkout.session.completed`
  - `charge.refunded`
- Session verification
- Payment intent tracking
- Refund processing
- Secure webhook signature verification
- Error handling and logging

**Technologies**: Stripe API, Webhooks

---

## Security Features

1. **Environment Variables**: All sensitive keys in env vars
2. **Webhook Verification**: Stripe signature validation
3. **Session Validation**: Payment verification before processing
4. **Data Cleanup**: Automatic 30-day TTL
5. **No Permanent Storage**: CSVs processed in memory only
6. **HTTPS Only**: Enforced in production
7. **Input Validation**: CSV format and content validation

---

## Performance Features

1. **Efficient CSV Parsing**: Streams large files
2. **Optimized AI Calls**: Batch where possible, GPT-4o-mini for cost
3. **Chart Rendering**: Lazy loading and optimization
4. **Image Generation**: Client-side canvas rendering
5. **Database Queries**: Indexed by report ID and session ID
6. **Static Generation**: Landing page pre-rendered
7. **API Route Optimization**: 60s max duration for long processes

---

## User Experience Features

1. **Clear User Flow**: Linear path from landing to report
2. **Progress Indicators**: Loading states throughout
3. **Error Messages**: User-friendly, actionable errors
4. **Mobile Responsive**: Works on all device sizes
5. **Dark Mode**: Eye-friendly design
6. **Visual Feedback**: Hover states, animations, transitions
7. **Accessibility**: Keyboard navigation, screen reader support

---

## Business Features

1. **One-Time Payment**: Simple $9 pricing
2. **No Subscriptions**: One report per payment
3. **Automatic Refunds**: For technical failures
4. **Revenue Tracking**: Admin dashboard metrics
5. **Customer Data**: Email collection via Stripe
6. **Viral Potential**: Shareable reports and images
7. **Low Operating Costs**: 
   - ~$0.001 per report (OpenAI)
   - ~$0.27 per transaction (Stripe)
   - Vercel KV free tier sufficient for MVP

---

## Future Enhancement Ideas

### MVP+
- [ ] Email delivery of report
- [ ] PDF export option
- [ ] Multiple report viewing (customer portal)
- [ ] Category recommendations
- [ ] Subscribe & Save analysis
- [ ] Price drop alerts

### V2
- [ ] User accounts
- [ ] Report history
- [ ] Comparison with other users (anonymized)
- [ ] Seasonal trends
- [ ] Carbon footprint calculation
- [ ] Budget recommendations

### Advanced
- [ ] Chrome extension for automatic analysis
- [ ] Real-time Amazon integration
- [ ] Predictive spending analysis
- [ ] Smart alerts and notifications
- [ ] Team/family plans
- [ ] Affiliate program

---

## Technical Debt & Limitations

### Current Limitations
1. No user authentication
2. Reports expire after 30 days
3. Single payment per report
4. No email notifications
5. Admin dashboard unprotected
6. No rate limiting
7. OpenAI fallback roasts only

### Known Technical Debt
1. Mock Vercel KV in development
2. TypeScript `any` types in charts
3. No automated tests
4. No error tracking service
5. No analytics integration
6. No CDN for images
7. No caching strategy

### Production Readiness Checklist
- [x] TypeScript compilation
- [x] Build succeeds
- [x] Environment variables documented
- [x] Error handling implemented
- [x] Mobile responsive
- [x] Stripe integration complete
- [x] OpenAI integration complete
- [ ] Rate limiting (TODO)
- [ ] Error tracking (TODO)
- [ ] Analytics (TODO)
- [ ] Automated tests (TODO)
- [ ] Load testing (TODO)

---

## Deployment Requirements

### Services Required
1. **Vercel**: Hosting and deployment
2. **Vercel KV**: Database
3. **Stripe**: Payment processing
4. **OpenAI**: AI roasts

### Environment Variables (8 required)
1. `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
2. `STRIPE_SECRET_KEY`
3. `STRIPE_WEBHOOK_SECRET`
4. `OPENAI_API_KEY`
5. `KV_URL`
6. `KV_REST_API_URL`
7. `KV_REST_API_TOKEN`
8. `NEXT_PUBLIC_APP_URL`

### Post-Deployment Steps
1. Configure Stripe webhook URL
2. Test payment flow
3. Verify CSV upload
4. Check report generation
5. Monitor error rates
6. Set up custom domain (optional)

---

## Support & Maintenance

### Monitoring
- Vercel deployment logs
- Stripe dashboard
- OpenAI usage dashboard
- Database size and TTL

### Common Support Issues
1. CSV format not recognized → Update parser
2. Payment failed → Check Stripe keys
3. AI roasts generic → Check OpenAI credits
4. Report not loading → Check KV connection

### Maintenance Tasks
- Monthly: Review error logs
- Quarterly: Update dependencies
- Yearly: Review and update pricing
- As needed: Scale infrastructure

---

Built with ❤️ using Next.js 14, Stripe, OpenAI, and Vercel KV
