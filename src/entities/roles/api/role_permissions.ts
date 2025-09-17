import { injectApiService, TApiService } from '@/shared/utils/api'

import type { TRole, TRolePermission } from '../model/'
import { API } from '../model/'

export class RolePermissionsApi {
  private _apiService: TApiService

  public constructor() {
    this._apiService = injectApiService()
  }

  /*
  public async createRolePermission (role: TRolePermission): Promise<TRolePermission> {
    const { data } = await this._apiService.post(API.CREATE_ROLE, role)
    return data
  }
  */

  public async updateRolePermissions(
    role: TRole,
    permissions: TRolePermission[]
  ): Promise<TRolePermission> {
    const { data } = await this._apiService.put(
      API.UPDATE_ROLE_PERMISSIONS(role.roleId),
      {
        functionalityIds: permissions.map(item => item.functionalityId)
      }
    )
    return data
  }

  /*
  public async deleteRolePermission (role: TRolePermission): Promise<TRolePermission> {
    const { data } = await this._apiService.delete(API.DELETE_ROLE(role.functionalityId))
    return data
  }
  */

  public async fetchRolePermissions(
    functionalityId: number
  ): Promise<Array<TRolePermission> | null> {
    const { data } = await this._apiService.get(
      API.ROLE_PERMISSION_LIST(functionalityId),
      {
        // id:
      }
    )
    return data
  }
}
