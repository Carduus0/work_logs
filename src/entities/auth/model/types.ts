import { TApiRef } from '@/shared/utils/api';

export interface IAuthRefs {
  auth: TApiRef<boolean>;
}

export interface IAuthData {
  refreshToken: string;
  accessToken: string;
}

export interface ILoginPayload {
  email: string;
  password: string;
}
