<template>
  <ion-app>
    <NConfigProvider
      :theme-overrides="themeOverrides"
      :locale="naiveLocale"
      :date-locale="dateLocale"
    >
      <NModalProvider>
        <NDialogProvider>
          <NLoadingBarProvider>
            <NMessageProvider>
              <AuthProvider>
                <ProfileProvider>
                  <LayoutBroker
                    :layouts="layouts"
                    :current="$route.meta.layout"
                  />
                </ProfileProvider>
              </AuthProvider>
            </NMessageProvider>
          </NLoadingBarProvider>
        </NDialogProvider>
      </NModalProvider>
    </NConfigProvider>
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp } from "@ionic/vue";
import { onMounted, computed, watch, ref } from "vue";
import emitter from "@/plugins/emitter";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import {
  NConfigProvider,
  ruRU,
  dateRuRU,
  enUS,
  dateEnUS,
  NMessageProvider,
  NDialogProvider,
  NLoadingBarProvider,
  NModalProvider,
} from "naive-ui";
import { themeOverrides } from "@/plugins/native-ui";
import {
  AuthProvider,
  useAuthModel,
  REFRESH_TOKEN_REQUEST_ID,
  LOGIN_REQUEST_ID,
} from "@/entities/auth/model";
import LayoutBroker from "@/layouts/LayoutBroker.vue";
import layouts from "@/layouts";
import {
  clearUnauthorizedRequests,
  injectApiService,
  runUnauthorizedRequests,
  UnauthorizedException,
} from "@/shared/utils/api";
import { ProfileProvider, useProfileModel } from "@/entities/profile/model";
import { useAuthGuard } from "@/shared/composibles/useAuthGuard";

const router = useRouter();
const { locale } = useI18n();

const naiveLocale = computed(() => (locale.value === "ru" ? ruRU : enUS));
const dateLocale = computed(() =>
  locale.value === "ru" ? dateRuRU : dateEnUS
);
const auth = useAuthModel();
const profile = useProfileModel();
const apiService = injectApiService();

const authInProgress = ref(true);
const appInitialPathname = window.location.pathname;

const handleAuthRefresh = async () => {
  const { refreshToken } = auth.getTokens();

  const toLogin = () => {
    if (!window.history.state.back && appInitialPathname !== "/login") {
      router.push({ name: "login", query: { redirect: appInitialPathname } });
    }
  };

  if (!refreshToken) {
    authInProgress.value = false;
    toLogin();
    return;
  }

  const successRefresh = await auth.sendRefreshTokens();
  if (successRefresh) {
    return runUnauthorizedRequests();
  }

  authInProgress.value = false;
  toLogin();
};

apiService.onRequest = (config) => {
  const { accessToken } = auth.getTokens();
  const { id } = config || {};
  if (accessToken) {
    if (
      typeof id === "symbol" &&
      (id === REFRESH_TOKEN_REQUEST_ID || id === LOGIN_REQUEST_ID)
    ) {
      if ("Authorization" in config.headers) {
        delete config.headers.Authorization;
      }
    } else {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
  }
};

apiService.onFailure = ({ config }) => {
  const { id } = config || {};

  if (typeof id === "symbol" && id === REFRESH_TOKEN_REQUEST_ID) {
    clearUnauthorizedRequests();
    auth.sendLogout(true);
    authInProgress.value = false;
  }
};
apiService.onAuthFailure = () => {
  handleAuthRefresh();
};

const handleAuthCheck = async () => {
  authInProgress.value = true;

  const { accessToken } = auth.getTokens();

  if (!accessToken) {
    return await handleAuthRefresh();
  }

  await profile.fetchProfile();

  authInProgress.value = false;
};

const routeResolver = useAuthGuard({
  router,
  profile,
  authInProgress,
});

watch(() => auth.getIsAuth().value, handleAuthCheck, { immediate: true });

watch(authInProgress, (inProgress) => {
  if (!inProgress) {
    routeResolver.value();
  }
});

// life hooks
onMounted(() => {
  emitter.on("error", (error) => {
    switch (error.type) {
      case "unauthorized":
        router.push({ name: "Unauthorized" });
        break;
      case "forbidden":
        router.push({ name: "Forbidden" });
        break;
      case "notFound":
        router.push({ name: "NotFound" });
        break;
      case "serverError":
        router.push({ name: "ServerError" });
        break;
      default:
        router.push({ name: "ServerError" });
    }
  });
});
</script>
