<template>
  <div class="wrapper" :class="{ collapsed }">
    <div class="content" :class="[{ collapsed }, sidebarClass]">
      <div class="sidebar-left__logo">
        <UiLogo @click.stop="onLogoClick" />
      </div>
      <div class="sidebar-left__menu">
        <div>
          <div
            v-for="item in menuList"
            :key="item.id"
            class="menu-item__container"
            @click="handleMenuItemClick(item)"
          >
            <component :is="item.icon" class="menu-icon" />
            <span :id="item.id" class="label">{{ t(item.label) || item.label }}</span>
          </div>
        </div>
      </div>
      <button class="toggle-btn" @click="collapsed = !collapsed">
        <img
          src="@/assets/icons/caret-right.png"
          alt="Toggle Icon"
          class="toggle-icon"
          :class="{ rotated: !collapsed }"
        />
      </button>
    </div>
    <div v-show="!collapsed" class="backdrop" @click="collapsed = true"></div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { UiLogo } from '@/shared/ui/logo'
import { useI18n } from 'vue-i18n'
import { menuList } from '@/shared/config/menu-list'
import { useTreeViewModel } from '@/feature/tree-view/model'
import { TMenuList } from '@/shared/config/menu-list/types'
//import { useTreeNavigation } from '@/composables/useTreeNavigation'// устарел(стора больше нет), удалить или изменить

const router = useRouter()
const { t } = useI18n()
const treeViewModel = useTreeViewModel()

withDefaults(
  defineProps<{
    sidebarClass: string
  }>(),
  {
    sidebarClass: ''
  }
)

const collapsed = ref<boolean>(true)

const onLogoClick = () => {
  collapsed.value = false
  router.push('/')
}

const handleMenuItemClick = (item: TMenuList[number]) => {
  if (item?.name === 'building') {
    // Обрабатываем клик по "structure"
    const currentProjectId = computed(() => treeViewModel.getProjectId().value)
    if (currentProjectId.value) {
      router.push({ name: 'project', params: { projectId: currentProjectId.value } }) // Переходим на роут 'project'
    } else {
      console.error('Cannot navigate to project page: projectId is not defined.')
      router.push({ name: 'projects' }) // Переход на страницу со списком всех проектов как запасной вариант
    }
  } else if (item?.name) {
    router.push({ name: item.name })
  }
}
</script>

<style scoped lang="scss">
@use 'styles';
</style>
