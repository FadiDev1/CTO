# AmazonRegret.io 💀

A production-ready Next.js 14+ web app where users can upload their Amazon order history CSV, pay $9 via Stripe, and receive a beautiful personalized "Amazon Wrapped"-style report with spending breakdowns, AI-generated roasts, and actionable insights.

## Features

- 🎨 **Beautiful Landing Page** with catchy copy and clear CTA
- 💳 **Stripe Integration** for one-time $9 payments
- 📊 **CSV Parsing** with intelligent handling of Amazon order history variations
- 🤖 **AI-Generated Roasts** using OpenAI GPT-4o-mini
- 📈 **Interactive Charts** with Recharts (spending trends, categories)
- 🎯 **Spending Insights** including duplicated items, highest purchases, and shocking comparisons
- 🖼️ **Shareable PNG Export** using html2canvas
- 💰 **Refund System** for invalid CSVs
- 👨‍💼 **Admin Dashboard** to track reports and manage refunds
- 📱 **Fully Responsive** dark-mode design with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS
- **Payments**: Stripe
- **AI**: OpenAI API (GPT-4o-mini)
- **CSV Parsing**: Papa Parse + date-fns
- **Charts**: Recharts
- **Export**: html2canvas
- **Database**: Vercel KV (Redis)
- **Hosting**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Stripe account
- OpenAI API key
- Vercel KV database (optional for local development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd amazon-regret
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Copy `.env.example` to `.env.local` and fill in your credentials:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
OPENAI_API_KEY=sk-...
KV_URL=redis://...
KV_REST_API_URL=https://...
KV_REST_API_TOKEN=...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## User Flow

1. **Landing Page**: User sees hero with "Get My Report – $9" CTA
2. **Stripe Checkout**: User pays $9 via Stripe Checkout
3. **Upload Page**: After successful payment, user uploads Amazon order history CSV
4. **Processing**: Server parses CSV, analyzes data, generates AI roasts
5. **Report Page**: User sees beautiful report with:
   - Total spending + shocking comparisons
   - Yearly/monthly trends (charts)
   - Top categories (pie chart)
   - Duplicated items
   - AI-generated roasts
   - Shareable PNG export
6. **Refund**: If CSV is invalid, user can request refund

## Getting Amazon Order History

1. Go to [Amazon Order Reports](https://www.amazon.com/gp/b2b/reports)
2. Click "Request Report" and select "Items" report type
3. Wait for email (usually a few minutes)
4. Download the CSV file
5. Upload to AmazonRegret.io

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy with one click
5. Set up Stripe webhook URL in Stripe dashboard:
   - URL: `https://your-domain.vercel.app/api/webhook`
   - Events: `checkout.session.completed`, `charge.refunded`

### Environment Variables for Production

Make sure to set all environment variables in your Vercel project settings:

- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `OPENAI_API_KEY`
- `KV_URL`
- `KV_REST_API_URL`
- `KV_REST_API_TOKEN`
- `NEXT_PUBLIC_APP_URL`

## Project Structure

```
amazon-regret/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (landing page)
│   ├── upload/page.tsx
│   ├── report/[reportId]/page.tsx
│   ├── admin/page.tsx
│   └── api/
│       ├── checkout/route.ts
│       ├── webhook/route.ts
│       ├── parse-csv/route.ts
│       ├── generate-report/route.ts
│       └── refund/route.ts
├── components/
│   ├── LandingHero.tsx
│   ├── CsvUpload.tsx
│   ├── ReportDisplay.tsx
│   ├── Charts.tsx
│   ├── ShareButton.tsx
│   └── RefundButton.tsx
├── lib/
│   ├── stripe.ts
│   ├── openai.ts
│   ├── csv-parser.ts
│   ├── analytics.ts
│   └── db.ts
└── utils/
    ├── constants.ts
    └── helpers.ts
```

## API Routes

- `POST /api/checkout` - Create Stripe checkout session
- `POST /api/webhook` - Handle Stripe webhooks
- `POST /api/parse-csv` - Parse and validate Amazon CSV
- `POST /api/generate-report` - Generate report with AI analysis
- `POST /api/refund` - Process refund

## Admin Dashboard

Access the admin dashboard at `/admin` to:
- View all reports
- See revenue and refund statistics
- Manually trigger refunds

## Features in Detail

### CSV Parsing
- Handles multiple Amazon CSV column name variations
- Validates required columns before processing
- Extracts date, title, price, category, and return status
- Skips incomplete or invalid rows gracefully
- Returns structured data with error messages

### AI Analysis
- Uses GPT-4o-mini for cost efficiency
- Generates 2-3 funny, non-mean roasts
- Based on total spend, categories, duplicates, and patterns
- Keeps tone light and relatable

### Report Insights
- Total lifetime spend with shocking comparisons
- Yearly and monthly spending trends (charts)
- Top 6 categories breakdown
- Top 5 duplicated items
- Highest single purchase
- Average order value

### Shareable Export
- Generates PNG using html2canvas
- Includes total spend and funniest roast
- Downloadable and shareable

## Security & Privacy

- Order history CSVs are processed in memory and never stored permanently
- Reports are cached in Vercel KV with 30-day TTL
- Payment processing handled securely by Stripe
- No user accounts required - access via Stripe session ID

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js, Stripe, OpenAI, and Vercel.
