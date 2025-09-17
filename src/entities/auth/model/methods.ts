import { bindRequestToRef } from '@/shared/utils/api'
import { AuthEndpoints } from '../api'
import { IAuthRefs, ILoginPayload } from './types'
import { removeAuthTokensFromStorage, setAuthTokensInStorage } from './utils'
import { createAuthGetters } from './getters'

const sendRefreshTokens = (refs: IAuthRefs) => {
  const authEndpoints = new AuthEndpoints()
  const { getTokens } = createAuthGetters(refs)

  return bindRequestToRef(
    async () => {
      const { refreshToken: oldRefreshToken } = getTokens()
      const { accessToken, refreshToken } =
        await authEndpoints.refreshTokens(oldRefreshToken)

      setAuthTokensInStorage({
        accessToken,
        refreshToken
      })

      return true
    },
    refs.auth,
    {
      handleUnauthorizedRequest: false
    }
  )
}

const sendLogin = ({ auth }: IAuthRefs) => {
  const authEndpoints = new AuthEndpoints()
  return bindRequestToRef(
    async (loginPayload: ILoginPayload) => {
      const { accessToken, refreshToken } = await authEndpoints.login(loginPayload)

      setAuthTokensInStorage({
        accessToken,
        refreshToken
      })

      return true
    },
    auth,
    {
      handleUnauthorizedRequest: false
    }
  )
}

const sendLogout = ({ auth }: IAuthRefs) => {
  return bindRequestToRef(
    async (refresh = false) => {
      removeAuthTokensFromStorage();

      auth.data = false

      if (refresh) {
        window.location.reload();
      }

      return null;
    },
    auth,
    {
      handleUnauthorizedRequest: false
    }
  );
};




// const sendLogout = ({auth}: IAuthRefs) => {
//   const authEndpoints = new AuthEndpoints()
//   return bindRequestToRef(async (refresh = false) => {
//     await authEndpoints.logout()
//     removeAuthTokensFromStorage()
//     if (refresh) {
//       window.location.reload()
//     }
//     // return null
//   }, auth)
// }

export const createAuthMethods = (refs: IAuthRefs) => ({
  sendLogin: sendLogin(refs),
  sendRefreshTokens: sendRefreshTokens(refs),
  sendLogout: sendLogout(refs)
})
