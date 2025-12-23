import { apiClient } from './axios.config'
import type { DashboardData } from '../types/dashboard'

export const dashboardService = {
  /**
   * Fetches all dashboard data including metrics, revenue trends, and items to review
   * @returns Promise resolving to DashboardData
   * @throws Error if the request fails
   */
  async fetchDashboardData(): Promise<DashboardData> {
    try {
      const response = await apiClient.get<DashboardData>('/dashboard')
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch dashboard data')
    }
  },
}

// Export individual function for backward compatibility
export const fetchDashboardData = () => dashboardService.fetchDashboardData()

