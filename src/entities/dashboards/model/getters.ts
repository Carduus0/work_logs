import { computed } from 'vue'
import { IDashboardsRefs, TDashboardItem } from './types'

// Проверяет, идет ли загрузка списка дашбордов
const getDashboardsListLoading =
  ({ dashboardsList }: IDashboardsRefs) =>
  () =>
    computed(() => dashboardsList.loading || !dashboardsList.initialized)

// Возвращает список дашбордов, отсортированных по порядку (если есть)
const getOrderedDashboardsList =
  ({ dashboardsList }: IDashboardsRefs) =>
  () =>
    computed(() => {
      if (!dashboardsList.data) {
        return []
      }
      // Сортируем по 'order', если он есть, иначе по 'name' или 'id'
      return [...dashboardsList.data].sort((a, b) => {
        if (typeof a.order === 'number' && typeof b.order === 'number') {
          return a.order - b.order
        }
        return a.name.localeCompare(b.name) // Или по другому полю
      })
    })

// Возвращает конкретный дашборд по его ID
const getDashboardById =
  ({ dashboardsList }: IDashboardsRefs) =>
  (id: string) =>
    computed(() => dashboardsList.data?.find(dashboard => dashboard.id === id) || null)

export const createDashboardsGetters = (refs: IDashboardsRefs) => ({
  getDashboardsListLoading: getDashboardsListLoading(refs),
  getOrderedDashboardsList: getOrderedDashboardsList(refs),
  getDashboardById: getDashboardById(refs)
})
