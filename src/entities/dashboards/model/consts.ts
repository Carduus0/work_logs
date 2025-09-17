export const MODEL_NAME = 'dashboardsModel'

// Предполагаем, что ваш API для получения списка дашбордов для клиента будет выглядеть так:
// /api/client-dashboards?userId={userId} или /api/dashboards
// Если user_id берется из авторизации на бэкенде, то просто /api/dashboards
export const API = {
  LIST: '/api/client-dashboards' // Эндпоинт для получения списка дашбордов
}

export const DASHBOARDS_LIST_REQUEST_ID = Symbol('dashboards-list')
