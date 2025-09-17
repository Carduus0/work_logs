import { createPinia, Pinia } from 'pinia'
import piniaPluginPersist from 'pinia-plugin-persist';

// export const pinia: Pinia = createPinia()
export const pinia = createPinia();
pinia.use(piniaPluginPersist);
