# B2B Dashboard

A modern B2B analytics dashboard built with Next.js, featuring real-time metrics, revenue trends, and actionable insights.

## Features

- 📊 **Real-time Metrics**: Track ARR, Cash Balance, Cash Burn, and Open AR
- 📈 **Revenue Trends**: Visualize revenue data with interactive charts
- 📝 **Items to Review**: Manage past due accounts and actionable items
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations

## Tech Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Data Fetching**: TanStack Query (React Query)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Mock API**: JSON Server

## Getting Started

### Prerequisites

- Node.js 16 or higher
- npm or pnpm

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

### Running the Application

You need to run **two servers** simultaneously:

#### Option 1: Run in separate terminals (Recommended)

**Terminal 1 - JSON Server (API):**
```bash
npm run api
```
This starts the mock API server on `http://localhost:3001`

**Terminal 2 - Next.js Development Server:**
```bash
npm run dev
```
This starts the Next.js app on `http://localhost:3000`

#### Option 2: Run both servers in one terminal (Background)

```bash
npm run api &
npm run dev
```

### Accessing the Application

Once both servers are running:
- 📱 **Dashboard**: http://localhost:3000
- 🔌 **API**: http://localhost:3001/dashboard

## API Endpoints

The mock API provides the following endpoints:

### GET `/dashboard`
Returns all dashboard data including metrics, revenue trends, and items to review.

**Response:**
```json
{
  "metrics": [...],
  "revenueTrend": [...],
  "itemsToReview": {...}
}
```

## Project Structure

```
b2b/
├── app/
│   ├── _components/          # Dashboard components
│   │   ├── items-to-review-section.tsx
│   │   ├── metrics-grid.tsx
│   │   ├── overview-header.tsx
│   │   ├── revenue-trend-chart.tsx
│   │   └── tab-navigation.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx              # Main dashboard page
├── components/
│   ├── ui/                   # Reusable UI components
│   └── revenue-chart.tsx
├── db.json                   # Mock API data
└── package.json
```

## Customizing Data

To modify the dashboard data, edit the `db.json` file. The JSON server will automatically reload with your changes.

### Example: Adding a new metric

```json
{
  "dashboard": {
    "metrics": [
      {
        "id": 5,
        "label": "NEW METRIC",
        "value": "$1,000,000",
        "change": "Up 10% this period",
        "trend": "up",
        "color": "#14A877"
      }
    ]
  }
}
```

## Available Scripts

- `npm run dev` - Start Next.js development server
- `npm run api` - Start JSON Server (mock API)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier

## Development

The application uses:
- **TanStack Query** for data fetching with caching and automatic refetching
- **Loading states** for better UX
- **Error handling** for API failures
- **TypeScript** for type safety
- **React Query DevTools** for debugging (available in dev mode)

### TanStack Query Features

The dashboard leverages TanStack Query for:
- ✅ Automatic caching
- ✅ Background refetching
- ✅ Request deduplication
- ✅ Built-in loading/error states
- ✅ DevTools for debugging

See [TANSTACK_QUERY_SETUP.md](./TANSTACK_QUERY_SETUP.md) for detailed documentation.

## Contributing

1. Make your changes
2. Run linting: `npm run lint`
3. Format code: `npm run format`
4. Test the application
5. Submit a pull request

## License

MIT

