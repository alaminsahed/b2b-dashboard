# B2B Dashboard

## Tech Stack

- **Framework**: Next.js
- **UI Library**: React
- **Data Fetching**: TanStack Query (React Query)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Mock API**: JSON Server

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

**Note:** The API URL defaults to `http://localhost:3001` if not set, but it's recommended to use the environment variable for production.

### Running the Application

You need to run **two servers** simultaneously:

#### Option 1: Run in separate terminals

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

#### Option 2: Run both servers in one terminal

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

b2b/

- app/
  - \_components/ (Dashboard components)
    - items-to-review-section.tsx
    - metrics-grid.tsx
    - overview-header.tsx
    - revenue-trend-chart.tsx
    - tab-navigation.tsx
  - globals.css
  - layout.tsx
  - page.tsx (Main dashboard page)
- components/
  - ui/ (Reusable UI components)
  - revenue-chart.tsx
- db.json (Mock API data)
- package.json

## Testing

The project includes comprehensive testing setup with both unit tests and end-to-end tests.

### Unit Tests (Jest + React Testing Library)

Unit tests are written using Jest and React Testing Library to test component behavior and rendering.

**Run unit tests:**

```bash
npm test
```

**Run tests in watch mode:**

```bash
npm run test:watch
```

**Test files location:**

- `app/__test__/` - Component unit tests

### End-to-End Tests (Cypress)

E2E tests use Cypress to test the full user workflow and interactions.

**Open Cypress Test Runner:**

```bash
npm run cypress:open
```

**E2E test files location:**

- `cypress/e2e/` - End-to-end test suites
  - `metrics.cy.ts` - Tests for metrics display
  - `navigation.cy.ts` - Tests for navigation functionality
  - `navigate.cy.ts` - Tests for page navigation

**Note:** Make sure both the API server (`npm run api`) and Next.js dev server (`npm run dev`) are running before executing Cypress tests.

### Test Coverage

The test suite covers:

- Component rendering and loading states
- Dashboard metrics display
- Navigation and tab switching
- Data fetching and error handling
- User interactions and workflows

## Improvements

- Application is not fully responsive (desktop only)
- Not all functions have test coverage

## Available Scripts

- `npm run dev` - Start Next.js development server
- `npm run api` - Start JSON Server (mock API)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run cypress:open` - Open Cypress test runner

[Video] (https://drive.google.com/file/d/1gQ1e61KRy8nn8w10KOHP5N6_oym9oBHO/view?usp=sharing)
