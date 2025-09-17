import { TApiRef } from '@/shared/utils/api'

export type TRole = {
  roleId: number
  name: string
  projectId: number
}

export type TRolePermission = {
  functionalityId: number
  sectionName: string
  blockName: string
  action: string
  description: string
  hasAccess: boolean
}

export interface IRolesRefs {
  roles: TApiRef<Array<TRole>>
  rolePermissions: TApiRef<Array<TRolePermission>>
}
