<template>
  <header id="header" :class="[headerClass]">
    <slot name="header-logo" />
    <div id="header-before-breadcrumbs"></div>
    <TreeViewModelProvider>
      <div class="breadcrumbs-wrapper">
        <Breadcrumb>
          <BreadcrumbItem> </BreadcrumbItem>
        </Breadcrumb>
      </div>
    </TreeViewModelProvider>

    <div id="header-after-breadcrumbs"></div>

    <div class="header__actions">
      <n-select
        v-model:value="valueLanguageSelection"
        :options="languageOptions"
        :placeholder="t(keys.selectLanguage)"
        style="width: 72px; height: 32px"
      ></n-select>
      <AvatarSvg @click="router.push({ name: 'profile' })" />
    </div>
  </header>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { languageOptions } from '@/shared/config/i18n/constants'
import { keys } from '@/shared/config/i18n/keys'
import { useI18n } from 'vue-i18n'
import { Breadcrumb, BreadcrumbItem } from '@/shared/ui/header/breadcrumb'
import { useRoute, useRouter } from 'vue-router'
import { useTreeViewModel } from '@/feature/tree-view/model'
import AvatarSvg from '@/shared/icons/avatar.svg'
import { TreeViewModelProvider } from '@/feature/tree-view/model'

const { locale, t } = useI18n()
const route = useRoute()
const router = useRouter()
const treeViewModel = useTreeViewModel()

defineProps<{
  headerClass?: string
  beforeBreadcrumbsClass?: string
  breadcrumbsClass?: string
  afterBreadcrumbsClass?: string
  actionsClass?: string
}>()

const valueLanguageSelection = computed({
  get: () => locale.value,
  set: (lang: string) => {
    locale.value = lang
    localStorage.setItem('locale', lang)
  }
})
</script>
<style scoped lang="scss">
@use './styles';
</style>
