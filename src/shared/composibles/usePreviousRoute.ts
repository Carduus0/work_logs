import { ref, computed } from 'vue';
import { RouteLocationNormalized, Router } from 'vue-router';

const previousRoutes = ref<RouteLocationNormalized[]>([]);

const MAX_ROUTES = 10;

export const setupPreviousRouteTracking = (router: Router) => {
  router.beforeEach((_, from, next) => {
    if (from.name) {
      previousRoutes.value.push(from);

      if (previousRoutes.value.length > MAX_ROUTES) {
        previousRoutes.value.shift();
      }
    }
    next();
  });
};

export const usePreviousRoute = () => {
  return {
    previousRoutes,
    lastRoute: computed(
      () => previousRoutes.value[previousRoutes.value.length - 1] || null
    ),
  };
};
