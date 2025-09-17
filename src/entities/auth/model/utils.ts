import { inject } from 'vue'

import { TAuthModel } from './main'
import { AUTH_TOKEN_NAMES, MODEL_NAME } from './consts'
import { IAuthData } from './types'

export const injectAuth = (name = MODEL_NAME) => {
  const auth = inject<TAuthModel>(name)

  if (!auth) {
    throw new Error('Auth model isnt injected!')
  }

  return auth
}

export const setAuthTokensInStorage = ({ accessToken, refreshToken }: IAuthData) => {
  localStorage.setItem(AUTH_TOKEN_NAMES.ACCESS_TOKEN, accessToken)
  localStorage.setItem(AUTH_TOKEN_NAMES.REFRESH_TOKEN, refreshToken)
}

export const removeAuthTokensFromStorage = () => {
  localStorage.removeItem(AUTH_TOKEN_NAMES.ACCESS_TOKEN)
  localStorage.removeItem(AUTH_TOKEN_NAMES.REFRESH_TOKEN)
}
