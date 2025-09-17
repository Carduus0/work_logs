import { ref, Ref } from 'vue'
import { Router, RouteLocationRaw, NavigationGuardNext } from 'vue-router'

import { TProfileModel } from '@/entities/profile/model'
import { AuthMeta } from './types'

const defaultUnauthorizedRoute: RouteLocationRaw = {
  name: 'login'
}

const defaultAuthorizedRoute: RouteLocationRaw = {
  name: 'projects'
}

const handleAuthorizedOnlyRoute = (profile: TProfileModel, next: NavigationGuardNext) => {
  const profileInfo = profile.getProfile().value

  if (!profileInfo) {
    return next(defaultUnauthorizedRoute)
  }

  return next()
}

const handleUnauthorizedOnlyRoute = (
  profile: TProfileModel,
  next: NavigationGuardNext
) => {
  const profileInfo = profile.getProfile().value

  if (profileInfo) {
    return next(defaultAuthorizedRoute)
  }

  return next()
}

export const useAuthGuard = ({
  router,
  profile,
  authInProgress
}: {
  router: Router
  profile: TProfileModel
  authInProgress: Ref<boolean>
}) => {
  const routeResolver = ref<() => void>(() => {})

  router.beforeResolve(async (to, _, next) => {
    if (authInProgress.value) {
      await new Promise(resolve => {
        routeResolver.value = resolve as () => void
      })
    }

    const authMeta = to.meta.auth as AuthMeta | undefined

    if (!authMeta) {
      return next()
    }

    if (authMeta.authorizedOnly) {
      return handleAuthorizedOnlyRoute(profile, next)
    }

    if (authMeta.unauthorizedOnly) {
      return handleUnauthorizedOnlyRoute(profile, next)
    }

    next()
  })

  return routeResolver
}
