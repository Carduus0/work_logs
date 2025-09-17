import { inject } from 'vue'

import { MODEL_NAME } from './consts'
import { TRolesModel } from './main'

export const injectRoles = (name = MODEL_NAME) => {
  const injected = inject<TRolesModel>(name)

  if (!injected) {
    throw new Error("Panoramas model isn't injected!")
  }

  return injected
}
