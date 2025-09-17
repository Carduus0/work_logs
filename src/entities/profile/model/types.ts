import { TApiRef } from '@/shared/utils/api'

export type TProfile = {
  user_id: number
  email: string
  is_admin: boolean
  created_at: string
  name: string
  surname: string
  avatar: string
  dashboard_url: string //test
}

export type TProfileUpdatePayload = {
  name: string
  surname: string
}

export interface IProfileRefs {
  profile: TApiRef<TProfile>
}
