import { createI18n } from 'vue-i18n'
// import { keys } from '@/shared/config/i18n/keys'

import ru from './locales/ru.json'
import en from './locales/en.json'

const savedLocale = localStorage.getItem('locale') || 'ru'

const i18n = createI18n({
  legacy: false, // use Composition API
  locale: savedLocale,
  fallbackLocale: 'en',
  messages: {
    ru,
    en,
  },
})

export default i18n
