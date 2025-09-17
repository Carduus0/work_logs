import { bindRequestToRef } from '@/shared/utils/api'
import { ProfileInfoEndpoints } from '../api'
import { IProfileRefs } from './types'

const fetchProfile = ({ profile }: IProfileRefs) => {
  const profileInfoEndpoints = new ProfileInfoEndpoints()

  return bindRequestToRef(() => {
    return profileInfoEndpoints.fetchProfileInfo()
  }, profile)
}

export const createProfileMethods = (refs: IProfileRefs) => ({
  fetchProfile: fetchProfile(refs)
})
