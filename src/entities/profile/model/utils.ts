import { inject } from 'vue'

import { MODEL_NAME } from './consts'
import { TProfileModel } from './main'

export const injectProfile = (name = MODEL_NAME) => {
  const profile = inject<TProfileModel>(name)

  if (!profile) {
    throw new Error("Profile model isn't injected!")
  }

  return profile
}
