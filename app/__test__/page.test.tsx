import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import DashboardPage from '../page'
import { fetchDashboardData } from '../../services/dashboard'

global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}))

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(() => ({
    push: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
    prefetch: jest.fn(),
  })),
  usePathname: jest.fn(() => '/'),
  useSearchParams: jest.fn(() => new URLSearchParams()),
}))

jest.mock('../../services/dashboard', () => ({
  fetchDashboardData: jest.fn(),
}))

const mockFetchDashboardData = fetchDashboardData as jest.MockedFunction<
  typeof fetchDashboardData
>

describe('DashboardPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockFetchDashboardData.mockResolvedValue({
      metrics: [],
      revenueTrend: [],
      itemsToReview: { lastUpdated: '', items: [] },
    } as any)
  })

  const createQueryClient = () => {
    return new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    })
  }

  it('renders the page without crashing', () => {
    const queryClient = createQueryClient()

    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <DashboardPage />
      </QueryClientProvider>
    )

    expect(container.firstChild).toBeInTheDocument()
  })

  it('shows loading state initially', () => {
    const queryClient = createQueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <DashboardPage />
      </QueryClientProvider>
    )

    const loadingElement = screen.getByText('Loading...')
    expect(loadingElement).toBeInTheDocument()
  })

  it('renders Items to Review section after data loads', async () => {
    const mockData = {
      metrics: [],
      revenueTrend: [],
      itemsToReview: { lastUpdated: 'January 1, 2024', items: [] },
    }

    mockFetchDashboardData.mockResolvedValue(mockData as any)

    const queryClient = createQueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <DashboardPage />
      </QueryClientProvider>
    )

    const itemsToReview = await screen.findByText(
      'Items to Review',
      {},
      { timeout: 3000 }
    )

    expect(itemsToReview).toBeInTheDocument()
  })
})
