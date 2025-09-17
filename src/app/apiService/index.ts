import { createApiService } from '@/shared/utils/api'

const BASE_URL = import.meta.env.VITE_APP_URL

export const apiService = createApiService({
  baseURL: BASE_URL
})
