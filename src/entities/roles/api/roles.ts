import { injectApiService, TApiService } from '@/shared/utils/api'

import type { TRole } from '../model/'
import { API } from '../model'

export class RolesApi {
  private _apiService: TApiService

  public constructor() {
    this._apiService = injectApiService()
  }

  public async createRole(role: TRole): Promise<TRole> {
    const { data } = await this._apiService.post(API.CREATE_ROLE, role)
    return data
  }

  public async updateRole(role: TRole): Promise<TRole> {
    const { data } = await this._apiService.put(API.UPDATE_ROLE(role.roleId), role)
    return data
  }

  public async deleteRole(role: TRole): Promise<TRole> {
    const { data } = await this._apiService.delete(API.DELETE_ROLE(role.roleId))
    return data
  }

  public async deleteRoles(roles: Array<TRole>): Promise<TRole> {
    const { data } = await this._apiService.delete(API.DELETE_ROLE_LIST(), {
      data: {
        roleIds: roles.map(item => item.roleId)
      }
    })
    return data
  }

  public async fetchRoles(projectId: number): Promise<Array<TRole> | null> {
    const { data } = await this._apiService.get(API.ROLES_LIST(projectId), {
      // id:
    })
    return data
  }
}
