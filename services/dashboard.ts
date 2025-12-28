import API_ENDPOINTS from '@/lib/const/api-endpoints'
import { apiClient } from '../lib/config'
import type { DashboardData } from '../lib/types/dashboard'

export async function fetchDashboardData(): Promise<DashboardData> {
  try {
    const response = await apiClient.get<DashboardData>(API_ENDPOINTS.DASHBOARD)
    return response.data
  } catch (error) {
    throw new Error(`Failed to fetch dashboard data: ${error}`)
  }
}
