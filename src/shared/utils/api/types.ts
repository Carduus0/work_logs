import {
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosError,
  AxiosResponse,
} from 'axios';
import { IApiExceptionData } from '@/shared/utils/api/exceptions';

export type TApiService = AxiosInstance &
  Partial<{
    onRequest: (arg0: InternalAxiosRequestConfig) => void;
    onResponse: (arg0: AxiosResponse) => AxiosResponse;
    onFailure: (
      arg0: AxiosError<IApiExceptionData>
    ) => AxiosError<IApiExceptionData> | void;
    onAuthFailure: (arg0: AxiosError<IApiExceptionData>) => void;
  }>;

export type TRequestId = string | symbol;

export type TBaseParams = Partial<{
  page: number,
  perPage: number,
  sortBy: string,
  sortOrder: 'asc' | 'desc',
}>;

export type TPagination = {
  total: number
  page: number
  perPage: number
  totalPages: number
}
