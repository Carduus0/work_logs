import { injectApiService, TApiService } from '@/shared/utils/api'

import {
  IAuthData,
  API,
  REFRESH_TOKEN_REQUEST_ID,
  ILoginPayload,
  LOGIN_REQUEST_ID
} from '../model'

export class AuthEndpoints {
  private _apiService: TApiService

  public constructor() {
    this._apiService = injectApiService()
  }

  public async refreshTokens(oldRefreshToken: string) {
    const { data } = await this._apiService.post<IAuthData>(
      API.REFRESH,
      {
        refreshToken: oldRefreshToken
      },
      {
        id: REFRESH_TOKEN_REQUEST_ID
      }
    )

    return data
  }

  public async login(loginPayload: ILoginPayload) {
    const { data } = await this._apiService.post<IAuthData>(API.LOGIN, loginPayload, {
      id: LOGIN_REQUEST_ID
    })

    return data
  }

  public async logout(): Promise<void> {
    await this._apiService.get(API.LOGOUT)
  }
}
