import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

import { IonicVue } from "@ionic/vue";

/* Core CSS required for Ionic components to work properly */
import "@ionic/vue/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/vue/css/normalize.css";
import "@ionic/vue/css/structure.css";
import "@ionic/vue/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/vue/css/padding.css";
import "@ionic/vue/css/float-elements.css";
import "@ionic/vue/css/text-alignment.css";
import "@ionic/vue/css/text-transformation.css";
import "@ionic/vue/css/flex-utils.css";
import "@ionic/vue/css/display.css";

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* @import '@ionic/vue/css/palettes/dark.always.css'; */
/* @import '@ionic/vue/css/palettes/dark.class.css'; */
import "@ionic/vue/css/palettes/dark.system.css";

/* Theme variables */
import "./theme/variables.css";

import { pinia } from "@/shared/store";
import "@/styles/normalize.css";
import "@/styles/main.scss";
import { VueQueryPlugin } from "@tanstack/vue-query";
import { apiService } from "@/app/apiService";
import i18n from "@/shared/config/i18n";

// DayJS настройки
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import "dayjs/locale/ru";
import "dayjs/locale/en";

dayjs.extend(utc);
dayjs.extend(timezone);

// const app = createApp(App).use(IonicVue).use(router);
const app = createApp(App)
  .use(IonicVue)
  .use(pinia)
  .use(VueQueryPlugin)
  .use(router)
  .use(i18n)
  .use(apiService);

router.isReady().then(() => {
  app.mount("#app");
});
