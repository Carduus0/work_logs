export const MODEL_NAME = 'usersModel'

export const API = {
  USERS_LIST: (projectId: number) => `/projects/${projectId}/users`,
  USER_CREATE: '/projects/create-user',
  USER_UPDATE: '/projects/update-user',
  USER_DELETE: '/projects/user/delete',
  USERS_DELETE: '/projects/user/delete'
}

export const USERS_REQUEST_ID = Symbol('users-list')
