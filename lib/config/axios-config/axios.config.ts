import axios from 'axios'
import { toast } from 'sonner'

// In production, use the API_BASE_URL from the environment variables and not use hardcoded url

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, 
  headers: {
    'Content-Type': 'application/json',
  },
})


apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)


apiClient.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // Unauthorized - redirect to login
          // window.location.href = '/login'
          break
        case 403:
          // Forbidden
          toast.error('Access forbidden, please contact support')
          break
        case 404:
          toast.error('Resource not found, please contact support')
          
          break
        case 500:
          // Server error
          toast.error('Server error, please contact support')
          break
        default:
          toast.error('API Error, please contact support')
      }
    } else if (error.request) {
      // Request made but no response received
      toast.error('Network error, please contact support')
    } else {
      // Something else happened
      toast.error('Error, please contact support')
    }
    return Promise.reject(error)
  }
)

