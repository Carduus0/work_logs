import { bindRequestToRef } from '@/shared/utils/api'
import { RolesApi } from '../api'

import { IRolesRefs, TRole } from './types'
import { createMethods as createMethodsPermissions } from './methods/role_permissions'

const fetchRoles = ({ roles }: IRolesRefs) => {
  const rolesApi = new RolesApi()

  return bindRequestToRef((projectId: number) => {
    return rolesApi.fetchRoles(projectId)
  }, roles)
}

const createRole = ({}: IRolesRefs) => {
  const rolesApi = new RolesApi()

  return (role: TRole) => rolesApi.createRole(role)
}

const updateRole = ({}: IRolesRefs) => {
  const rolesApi = new RolesApi()

  return (role: TRole) => rolesApi.updateRole(role)
}

const deleteRole = ({}: IRolesRefs) => {
  const rolesApi = new RolesApi()

  return (role: TRole) => rolesApi.deleteRole(role)
}

const deleteRoles = ({}: IRolesRefs) => {
  const rolesApi = new RolesApi()

  return (roles: Array<TRole>) => rolesApi.deleteRoles(roles)
}

export const createMethods = (refs: IRolesRefs) => ({
  fetchRoles: fetchRoles(refs),
  createRole: createRole(refs),
  updateRole: updateRole(refs),
  deleteRole: deleteRole(refs),
  deleteRoles: deleteRoles(refs),

  ...createMethodsPermissions(refs)
})
