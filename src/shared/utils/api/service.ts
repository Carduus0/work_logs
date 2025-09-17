import { App } from 'vue'
import axios, { AxiosError, CreateAxiosDefaults, CanceledError } from 'axios'
import { TApiService } from './types'
import { API_SERVICE_PROVIDER_NAME } from './consts'
import {
  AbortException,
  ApiException,
  IApiExceptionData,
  UnauthorizedException
} from './exceptions'
import { AbortRegistry } from './abortRegistry'

const createApiServiceInstance = (config?: CreateAxiosDefaults) => {
  const instance: TApiService = axios.create(config)
  const abortRegistry = AbortRegistry.getRegistry()

  instance.interceptors.request.use(axiosConfig => {
    if (axiosConfig.id) {
      abortRegistry.runController(axiosConfig.id)

      const abortController = abortRegistry.registerController(axiosConfig.id)

      axiosConfig.signal = abortController.signal
    }

    instance.onRequest?.(axiosConfig)

    return axiosConfig
  })

  instance.interceptors.response.use(
    axiosResponse => {
      if (axiosResponse.config.id) {
        abortRegistry.clearController(axiosResponse.config.id)
      }

      return instance.onResponse?.(axiosResponse) || axiosResponse
    },
    (axiosError: AxiosError<IApiExceptionData>) => {
      axiosError = instance.onFailure?.(axiosError) || axiosError

      if (axiosError instanceof CanceledError) {
        throw new AbortException()
      }

      if (axiosError.response?.status === 401) {
        if (instance.onAuthFailure) {
          instance.onAuthFailure(axiosError)
        }

        throw new UnauthorizedException(axiosError.message, {
          data: axiosError.response?.data
        })
      }

      throw new ApiException(axiosError.message, {
        status: axiosError.response?.status,
        data: axiosError.response?.data
      })
    }
  )

  return instance
}

const createApiServicePlugin = (config?: CreateAxiosDefaults) => {
  const apiService = createApiServiceInstance(config)

  return {
    install(app: App) {
      app.provide(API_SERVICE_PROVIDER_NAME, apiService)
    }
  }
}

export const createApiService = createApiServicePlugin
