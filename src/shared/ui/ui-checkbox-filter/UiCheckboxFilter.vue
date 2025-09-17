<template>
  <n-popconfirm v-model:show="showPopover" :show-icon="false" class="ui-checkbox-filter">
    <template #trigger>
      <ui-btn
        size="small"
        class="ui-checkbox-filter__trigger-button"
        @click="showPopover = !showPopover"
      >
        <div class="ui-checkbox-filter__trigger-button__content">
          <div><slot /></div>
          <div class="ui-checkbox-filter__trigger-button__content__button-wrapper">
            <ArrowDownIcon class="ui-checkbox-filter__trigger-button__icon" />
          </div>
        </div>
      </ui-btn>
    </template>
    <template #default>
      <div class="ui-checkbox-filter__items">
        <n-checkbox
          v-for="(item, index) in optionsPicked"
          :key="`option-item-${index}-${item.checked}`"
          v-model:checked="item.checked"
          class="ui-checkbox-filter__items__item"
        >
          {{ item.label }}
        </n-checkbox>
      </div>
    </template>
    <template #action>
      <div class="ui-checkbox-filter__actions">
        <button
          class="ui-checkbox-filter__actions__button ui-checkbox-filter__actions__button--accept"
          @click="apply"
        >
          Принять
        </button>
        <div class="ui-checkbox-filter__actions__separator" />
        <button class="ui-checkbox-filter__actions__button" @click="clear">
          Сбросить
        </button>
      </div>
    </template>
  </n-popconfirm>
</template>
<script setup lang="ts" generic="T">
import { onMounted, ref, watch } from 'vue'
import { UiBtn } from '@/shared/ui/ui-btn'
import ArrowDownIcon from '@/shared/icons/components/IconArrowDown.vue'
type FilterOption<T> = { label: string; value: T; checked: boolean }

const props = defineProps<{
  value: T[]
  options: FilterOption<T>[]
}>()

const emit = defineEmits<{
  (e: 'update:value', value: Array<T>): void
}>()

const showPopover = ref(false)
const optionsPicked = ref<FilterOption<T>[]>([])

const apply = () => {
  emit(
    'update:value',
    optionsPicked.value.filter(v => v.checked).map(v => v.value) as T[]
  )
  showPopover.value = false
}

const clear = () => {
  optionsPicked.value = JSON.parse(JSON.stringify(props.options)).map(
    (item: FilterOption<T>) => ({ ...item, checked: false })
  )
  apply()
}

const bind = () => {
  optionsPicked.value = JSON.parse(JSON.stringify(props.options)).map(
    (item: FilterOption<T>) => ({ ...item, checked: props.value.includes(item.value) })
  )
}

onMounted(() => {
  bind()
})

watch(
  () => showPopover.value,
  v => v && bind()
)
</script>
<style lang="scss">
@use './styles';
</style>
