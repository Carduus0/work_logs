import { inject } from 'vue'

import { MODEL_NAME } from './consts'
import { TUsersModel } from './main'

export const injectUsers = (name = MODEL_NAME) => {
  const injected = inject<TUsersModel>(name)

  if (!injected) {
    throw new Error("Panoramas model isn't injected!")
  }

  return injected
}
