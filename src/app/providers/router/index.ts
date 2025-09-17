import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import { useUserStore } from '@/stores/authStore'
import { setupPreviousRouteTracking } from '@/shared/composibles'

export const router = createRouter({
  history: createWebHistory(),
  routes
})

// --- БЛОК ДЛЯ МЕТРИКИ ---
router.afterEach((to, from) => {
  if (typeof ym === 'function') {
    const counterId = 100881214;

    // Отправляем хит. Используем to.fullPath, чтобы включить query-параметры и хеш
    ym(counterId, 'hit', to.fullPath, {
       // Можно передать дополнительные параметры, если нужно
        title: document.title, // актуальный заголовок страницы
       // referer: from.fullPath // URL предыдущей страницы внутри SPA
    });

    // Опционально: Логирование для отладки в консоли браузера
    // console.log(`YM hit sent for: ${to.fullPath} (from: ${from.fullPath})`);
  } else {
    // Опционально: Предупреждение, если Метрика еще не загрузилась
    console.warn('Yandex Metrika (ym) is not available to send hit.');
  }
});
// --- КОНЕЦ БЛОКА ДЛЯ МЕТРИКИ ---

setupPreviousRouteTracking(router)

export const defaultRedirect = () => {
  const authStore = useUserStore()
  if (!authStore.isAuthenticated) return 'login'
  return 'home'
}
