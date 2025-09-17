import { computed } from 'vue'
import { IUsersRefs } from './types'

const getUsers =
  ({ users }: IUsersRefs) =>
  () =>
    computed(() => users.data)

const getUsersError =
  ({ users }: IUsersRefs) =>
    () =>
      computed(() => users.error)

const getUsersLoading =
  ({ users }: IUsersRefs) =>
  () =>
    computed(() => users.loading || !users.initialized)

export const createGetters = (refs: IUsersRefs) => ({
  getUsers: getUsers(refs),
  getUsersError: getUsersError(refs),
  getUsersLoading: getUsersLoading(refs)
})
