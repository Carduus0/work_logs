import { IRolesRefs, TRole, TRolePermission } from '../types'
import { RolePermissionsApi } from '../../api'
import { bindRequestToRef } from '../../../../shared/utils/api'

const fetchRolePermissions = ({ rolePermissions }: IRolesRefs) => {
  const rolePermissionsApi = new RolePermissionsApi()

  return bindRequestToRef((roleId: number) => {
    return rolePermissionsApi.fetchRolePermissions(roleId)
  }, rolePermissions)
}

const updateRolePermissions = ({}: IRolesRefs) => {
  const rolePermissionsApi = new RolePermissionsApi()

  return (role: TRole, permissions: TRolePermission[]) =>
    rolePermissionsApi.updateRolePermissions(role, permissions)
}

export const createMethods = (refs: IRolesRefs) => ({
  fetchRolePermissions: fetchRolePermissions(refs),
  updateRolePermissions: updateRolePermissions(refs)
})
