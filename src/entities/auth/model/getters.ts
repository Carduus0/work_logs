import { computed } from 'vue'

import { AUTH_TOKEN_NAMES } from './consts'
import { IAuthData, IAuthRefs } from './types'

const getAuthLoading =
  ({ auth }: IAuthRefs) =>
  () =>
    computed(() => auth.loading || !auth.initialized)

const getIsAuth =
  ({ auth }: IAuthRefs) =>
  () =>
    computed(() => auth.data)

const getAuthError =
  ({ auth }: IAuthRefs) =>
  () =>
    computed(() => auth.error && auth.error.data?.detail)

const getTokens = (): IAuthData => {
  return {
    accessToken: localStorage.getItem(AUTH_TOKEN_NAMES.ACCESS_TOKEN) || '',
    refreshToken: localStorage.getItem(AUTH_TOKEN_NAMES.REFRESH_TOKEN) || ''
  }
}

export const createAuthGetters = (refs: IAuthRefs) => ({
  getAuthLoading: getAuthLoading(refs),
  getIsAuth: getIsAuth(refs),
  getAuthError: getAuthError(refs),
  getTokens
})
