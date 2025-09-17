import { computed } from 'vue'
import { IProfileRefs } from './types'

const getProfileLoading =
  ({ profile }: IProfileRefs) =>
  () =>
    computed(() => profile.loading || !profile.initialized)

const getAvatarImg =
  ({ profile }: IProfileRefs) =>
  () =>
    computed(() => profile?.data?.avatar || null)

const getEmail =
  ({ profile }: IProfileRefs) =>
  () =>
    computed(() => profile?.data?.email || null)

const getIsAdmin =
  ({ profile }: IProfileRefs) =>
  () =>
    computed(() => profile?.data?.is_admin || false)

const getName =
  ({ profile }: IProfileRefs) =>
  () =>
    computed(() => profile?.data?.name || null)

const getSurname =
  ({ profile }: IProfileRefs) =>
  () =>
    computed(() => profile?.data?.surname || null)

const getProfile =
  ({ profile }: IProfileRefs) =>
  () =>
    computed(() => profile.data)

export const createProfileGetters = (refs: IProfileRefs) => ({
  getProfileLoading: getProfileLoading(refs),
  getAvatarImg: getAvatarImg(refs),
  getEmail: getEmail(refs),
  getIsAdmin: getIsAdmin(refs),
  getName: getName(refs),
  getSurname: getSurname(refs),
  getProfile: getProfile(refs)
})
