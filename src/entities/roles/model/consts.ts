export const MODEL_NAME = 'rolesModel'

export const API = {
  ROLES_LIST: (projectId: number) => `roles/${projectId}/roles`,
  CREATE_ROLE: '/roles/create',
  UPDATE_ROLE: (roleId: number) => `/roles/${roleId}`, // PUT
  DELETE_ROLE: (roleId: number) => `/roles/${roleId}`, // DELETE
  DELETE_ROLE_LIST: () => `/roles/delete`, // DELETE
  ROLE_PERMISSION_LIST: (roleId: number) => `/roles/${roleId}/permissions`,
  UPDATE_ROLE_PERMISSIONS: (roleId: number) => `/roles/${roleId}/permissions`
}

export const ROLES_REQUEST_ID = Symbol('roles-list')
