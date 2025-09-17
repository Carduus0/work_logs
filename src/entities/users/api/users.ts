import { injectApiService, TApiService } from '@/shared/utils/api'

import type { TUser } from '../model/'
import { API } from '../model/consts'

export class UsersApi {
  private _apiService: TApiService

  public constructor() {
    this._apiService = injectApiService()
  }

  public async createUser(user: TUser): Promise<TUser> {
    const { data } = await this._apiService.post(API.USER_CREATE, user)
    return data
  }

  public async updateUser(user: TUser): Promise<TUser> {
    const { data } = await this._apiService.put(API.USER_UPDATE, user)
    return data
  }

  public async deleteUser(user: TUser): Promise<TUser> {
    const { data } = await this._apiService.delete(API.USER_DELETE)
    return data
  }

  public async deleteUsers(users: Array<TUser>, projectId: number): Promise<TUser> {
    const { data } = await this._apiService.delete(API.USERS_DELETE, {
      data: {
        projectId,
        userIds: users.map(item => item.userId)
      }
    })
    return data
  }

  public async fetchUsers(projectId: number): Promise<Array<TUser> | null> {
    const { data } = await this._apiService.get(API.USERS_LIST(projectId), {
      // id:
    })
    return data
  }
}
