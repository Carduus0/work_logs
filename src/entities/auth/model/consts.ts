export const MODEL_NAME = 'auth'
export const AUTH_TOKEN_NAMES = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken'
}

export const API = {
  LOGIN: '/auth/login',
  REFRESH: '/auth/token/refresh',
  LOGOUT: '/auth/logout'
}

export const REFRESH_TOKEN_REQUEST_ID = Symbol('refresh-token')

export const LOGIN_REQUEST_ID = Symbol('login-request')
