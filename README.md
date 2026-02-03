# Pallet Control Center App

A logistics management application for tracking pallets, equipment movements, and carrier balances. Built with React, TypeScript, and Tailwind CSS.

**Original Design:** [Figma Design File](https://www.figma.com/design/4HmxJk4lZ6nScau5IIYRJ2/Pallet-Control-Center-App)

## Features

- **Cockpit Dashboard** - Role-based views for Logistics, Finance, and Analyst teams
- **Bookings Management** - Track equipment movements across multi-stop routes
- **Exchange Tracking** - Monitor equipment exchanges between companies
- **Balance Reconciliation** - Track equipment balances and financial exposure
- **Analytics** - Operational metrics and performance insights

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS, shadcn/ui components
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier available)
- Vercel account (free tier available)

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   ```

## Supabase Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your project URL and anon key from **Settings > API**

### 2. Set Up the Database

1. Go to the **SQL Editor** in your Supabase dashboard
2. Copy the contents of `supabase/schema.sql`
3. Run the SQL to create all tables, indexes, and policies

### 3. Configure Authentication (Optional)

1. Go to **Authentication > Providers**
2. Enable Email/Password or other providers as needed
3. Configure redirect URLs for your deployment

## Vercel Deployment

### 1. Connect Repository

1. Go to [vercel.com](https://vercel.com) and import your repository
2. Vercel will auto-detect the Vite framework

### 2. Configure Environment Variables

Add these environment variables in Vercel dashboard:

| Variable | Value |
|----------|-------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key |

### 3. Deploy

Click **Deploy** and Vercel will build and deploy your app automatically.

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components (shadcn/ui)
│   ├── CockpitPage.tsx # Dashboard
│   ├── BookingsPage.tsx
│   ├── BalancesNewPage.tsx
│   └── ...
├── lib/
│   ├── supabase.ts     # Supabase client
│   ├── database.types.ts
│   ├── bookingDomain.ts # Domain models
│   └── mockData*.ts    # Mock data (for development)
├── styles/
│   └── globals.css
└── App.tsx             # Main app with routing

supabase/
└── schema.sql          # Database schema

vercel.json             # Vercel configuration
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |

## License

Private - Logistikbude GmbH
