import { bindRequestToRef } from '@/shared/utils/api'
import { DashboardsListEndpoints } from '../api/list' // Убедитесь, что путь правильный
import { IDashboardsRefs } from './types'

const fetchDashboards = ({ dashboardsList }: IDashboardsRefs) => {
  const dashboardsListEndpoints = new DashboardsListEndpoints()

  return bindRequestToRef(() => {
    // Вызов без параметров, так как userId/orgId определяется на бэкенде
    return dashboardsListEndpoints.fetchDashboardsList()
  }, dashboardsList)
}

export const createDashboardsMethods = (refs: IDashboardsRefs) => ({
  fetchDashboards: fetchDashboards(refs)
})
