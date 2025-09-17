/* eslint-disable @typescript-eslint/no-explicit-any */
import { inject } from 'vue';

import { API_SERVICE_PROVIDER_NAME } from './consts';
import { TApiRef } from './slice';
import { TApiService, TRequestId } from './types';
import {
  AbortException,
  ApiException,
  UnauthorizedException,
} from './exceptions';
import { UnauthorizedRegistry } from './unauthorizedRegistry';
import { AbortRegistry } from './abortRegistry';

export type TFetcher = (...args: any[]) => Promise<any>;

export type TResponse<T extends TFetcher> = Required<Awaited<ReturnType<T>>>;

export type TUnauthorizedRequestHandler = <
  F extends TFetcher,
  S extends boolean | void = void,
>(
  arg0: F,
  arg1?: S
) => (
  ...args: Parameters<F>
) => S extends void
  ? Promise<Awaited<ReturnType<F>>>
  : Promise<Awaited<ReturnType<F>> | void>;

export interface IBindRequestToRefOptions {
  handleUnauthorizedRequest?: boolean;
}

export const handleUnauthorizedRequest: TUnauthorizedRequestHandler = <
  F extends TFetcher,
  S = boolean | void,
>(
  request: F,
  catchUnauthorizedException?: S
) => {
  return (async (...args: any[]) => {
    try {
      return await request(...args);
    } catch (error) {
      const exception = error as ApiException;

      if (exception instanceof UnauthorizedException) {
        UnauthorizedRegistry.getRegistry().addRequest(() => {
          request(...args);
        });

        if (catchUnauthorizedException) {
          return undefined as Awaited<ReturnType<F>>;
        }
      }

      throw exception;
    }
  }) as F;
};



export const bindRequestToRef = <F extends TFetcher>(
  request: F,
  ref: TApiRef<TResponse<F>>,
  {
    handleUnauthorizedRequest: handleUnauthorizedRequestFlag = true,
  }: IBindRequestToRefOptions = {}
): F => {
  const bindedRequest: F = (async (...args: any[]) => {
    ref.loading = true;
    ref.finalized = false;

    try {
      const response = await request(...args);

      ref.data = response;
      ref.error = null;
      ref.loading = false;
      ref.initialized = true;
      ref.finalized = true;

      return response;
    } catch (error) {
      const exception = error as ApiException;

      ref.error = exception;
      ref.loading = false;
      ref.initialized = true;
      ref.finalized = true;

      if (
        handleUnauthorizedRequestFlag &&
        exception instanceof UnauthorizedException
      ) {
        throw exception;
      }

      if (exception instanceof AbortException) {
        return;
      }
    }
  }) as F;

  if (handleUnauthorizedRequestFlag) {
    return handleUnauthorizedRequest(bindedRequest, true) as F;
  }

  return bindedRequest;
};


export const clearUnauthorizedRequests = () => {
  const unauthorizedRegistry = UnauthorizedRegistry.getRegistry();

  unauthorizedRegistry.clearRequests();
};

export const runUnauthorizedRequests = () => {
  const unauthorizedRegistry = UnauthorizedRegistry.getRegistry();
  const requests = unauthorizedRegistry.getRequests();

  requests.forEach((request) => request());

  clearUnauthorizedRequests();
};

export const injectApiService = () => {
  const apiService = inject<TApiService>(API_SERVICE_PROVIDER_NAME);

  if (!apiService) {
    throw new Error('Api service instance was not provided!');
  }

  return apiService;
};

export const abortRequest = (id: TRequestId) => {
  const abortRegistry = AbortRegistry.getRegistry();

  abortRegistry.runController(id);
};
