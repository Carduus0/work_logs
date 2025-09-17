import { TApiRef } from '@/shared/utils/api'

/**
 * Тип для одного объекта дашборда, который будет возвращаться с сервера.
 * Может включать ссылку, название, описание, ID для уникальности.
 */
export type TDashboardItem = {
  id: string // Уникальный ID дашборда (например, UUID или часть URL)
  name: string // Название дашборда для отображения в UI
  description?: string // Описание (опционально)
  url: string // URL для встраивания iframe
  order?: number // Порядок отображения (опционально)
}

/**
 * Тип для списка дашбордов.
 */
export type TDashboardsList = TDashboardItem[]

/**
 * Интерфейс для refs (состояний) Pinia Store.
 */
export interface IDashboardsRefs {
  dashboardsList: TApiRef<TDashboardsList> // Состояние для списка дашбордов
}
