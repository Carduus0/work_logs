import { injectApiService, TApiService } from '@/shared/utils/api'
import { TDashboardsList } from '../model/types'
import { API, DASHBOARDS_LIST_REQUEST_ID } from '../model/consts'

export class DashboardsListEndpoints {
  private _apiService: TApiService

  public constructor() {
    this._apiService = injectApiService()
  }

  /**
   * Получает список дашбордов для текущего авторизованного клиента.
   * Предполагается, что userId/organizationId определяется на бэкенде из токена.
   */
  public async fetchDashboardsList(): Promise<TDashboardsList | null> {
    try {
      const { data } = await this._apiService.get(API.LIST, {
        id: DASHBOARDS_LIST_REQUEST_ID
      })
      // Опционально: если сервер возвращает не null, а пустой массив при отсутствии данных
      return data || [] // Убедитесь, что возвращается массив, если данных нет
    } catch (error) {
      console.error('Error fetching dashboards list:', error)
      // Ваша логика обработки ошибок: throw error, return null, return []
      return null
    }
  }
}
