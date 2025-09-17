import { bindRequestToRef } from '@/shared/utils/api'
import { UsersApi } from '../api'

import { IUsersRefs, TUser } from './types'

const fetchUsers = ({ users }: IUsersRefs) => {
  const usersApi = new UsersApi()

  return bindRequestToRef((projectId: number) => {
    return usersApi.fetchUsers(projectId)
  }, users)
}

const createUser = ({}: IUsersRefs) => {
  const usersApi = new UsersApi()

  return (user: TUser) => usersApi.createUser(user)
}

const updateUser = ({}: IUsersRefs) => {
  const usersApi = new UsersApi()

  return (user: TUser) => usersApi.updateUser(user)
}

const deleteUser = ({}: IUsersRefs) => {
  const usersApi = new UsersApi()

  return (user: TUser) => usersApi.deleteUser(user)
}

const deleteUsers = ({}: IUsersRefs) => {
  const usersApi = new UsersApi()

  return (users: Array<TUser>, projectId: number) =>
    usersApi.deleteUsers(users, projectId)
}

export const createMethods = (refs: IUsersRefs) => ({
  fetchUsers: fetchUsers(refs),
  createUser: createUser(refs),
  updateUser: updateUser(refs),
  deleteUser: deleteUser(refs),
  deleteUsers: deleteUsers(refs)
})
