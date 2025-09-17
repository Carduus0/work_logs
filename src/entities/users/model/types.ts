import { TApiRef } from '@/shared/utils/api'

export type TUser = {
  userId: number
  email: string
  name: string
  organization: {
    id: number
    name: string
  }
  role: {
    id: number
    name: string
  }
}

export interface IUsersRefs {
  users: TApiRef<Array<TUser>>
}
