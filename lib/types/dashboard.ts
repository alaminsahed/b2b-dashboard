export interface Metric {
  label: string
  timePeriod?: string // Optional time period (e.g., "6m Avg", "3m Avg")
  value: string | null
  change: string | null
  trend: 'up' | 'down'
  color?: string
  subtitle?: string
}

export interface RevenueData {
  month: string
  value: number
}

export interface ItemDetail {
  customerName: string
  daysOverdue: number
  pastDueAmount: number
  totalOpenAR: number
}

export interface ReviewItem {
  id: number
  category: string
  title: string
  details: ItemDetail[]
}

export interface ItemsToReviewData {
  lastUpdated: string
  items: ReviewItem[]
}

export interface DashboardData {
  metrics: Metric[]
  revenueTrend: RevenueData[]
  itemsToReview: ItemsToReviewData
}
