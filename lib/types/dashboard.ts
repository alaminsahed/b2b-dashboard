export interface Metric {
  label: string
  timePeriod?: string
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
