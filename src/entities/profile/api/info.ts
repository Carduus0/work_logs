import { injectApiService, TApiService } from '@/shared/utils/api'
import { TProfile } from '../model/types'
import { API, PROFILE_INFO_REQUEST_ID } from '../model/consts'

export class ProfileInfoEndpoints {
  private _apiService: TApiService

  public constructor() {
    this._apiService = injectApiService()
  }

  public async fetchProfileInfo(): Promise<TProfile | null> {
    const { data: profileInfo } = await this._apiService.get(API.INFO, {
      id: PROFILE_INFO_REQUEST_ID
    })

    return profileInfo || null
  }
}
