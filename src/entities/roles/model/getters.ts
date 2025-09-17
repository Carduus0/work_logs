import { computed } from 'vue'
import { IRolesRefs } from './types'

const getRoles =
  ({ roles }: IRolesRefs) =>
  () =>
    computed(() => roles.data)

const getRolesLoading =
  ({ roles }: IRolesRefs) =>
  () =>
    computed(() => roles.loading || !roles.initialized)

const getRolesError =
  ({ roles }: IRolesRefs) =>
    () =>
      computed(() => roles.error)

const getRolePermissions =
  ({ rolePermissions }: IRolesRefs) =>
  () =>
    computed(() => rolePermissions.data)

const getRolePermissionsLoading =
  ({ rolePermissions }: IRolesRefs) =>
  () =>
    computed(() => rolePermissions.loading || !rolePermissions.initialized)

export const createGetters = (refs: IRolesRefs) => ({
  getRoles: getRoles(refs),
  getRolesError: getRolesError(refs),
  getRolesLoading: getRolesLoading(refs),
  getRolePermissions: getRolePermissions(refs),
  getRolePermissionsLoading: getRolePermissionsLoading(refs)
})
