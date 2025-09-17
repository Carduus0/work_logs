import { inject } from 'vue'

import { MODEL_NAME } from './consts'
import { TDashboardsModel } from './main'

export const injectDashboards = (name = MODEL_NAME) => {
  const dashboards = inject<TDashboardsModel>(name)

  if (!dashboards) {
    throw new Error("Dashboards model isn't injected!")
  }

  return dashboards
}
