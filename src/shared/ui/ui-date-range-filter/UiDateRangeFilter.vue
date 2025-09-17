<template>
  <n-popconfirm v-model:show="showPopover" :show-icon="false" class="ui-date-filter">
    <template #trigger>
      <ui-btn
        size="small"
        class="ui-date-filter__trigger-button"
        @click="showPopover = !showPopover"
      >
        <div class="ui-date-filter__trigger-button__content">
          <div><slot /></div>
          <div class="ui-date-filter__trigger-button__content__button-wrapper">
            <ArrowDownIcon class="ui-date-filter__trigger-button__icon" />
          </div>
        </div>
      </ui-btn>
    </template>
    <template #default>
      <div class="ui-date-filter__items">
        <div>
          <div>От</div>
          <n-date-picker
            v-model:value="date.from"
            type="date"
            :format="format"
            class="ui-date-filter__items__date"
          >
            <template #date-icon> </template>
          </n-date-picker>
        </div>
        <div>
          <div>До</div>
          <n-date-picker
            v-model:value="date.to"
            type="date"
            :format="format"
            class="ui-date-filter__items__date"
          />
        </div>
      </div>
    </template>
    <template #action>
      <div class="ui-date-filter__actions">
        <button
          class="ui-date-filter__actions__button ui-date-filter__actions__button--accept"
          @click="apply"
        >
          Принять
        </button>
        <div class="ui-date-filter__actions__separator" />
        <button class="ui-date-filter__actions__button" @click="clear">Сбросить</button>
      </div>
    </template>
  </n-popconfirm>
</template>
<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { UiBtn } from '@/shared/ui/ui-btn'
import ArrowDownIcon from '@/shared/icons/components/IconArrowDown.vue'
type DateOption = { from: Date | null; to: Date | null }

const props = withDefaults(
  defineProps<{
    value: DateOption
    format?: string
  }>(),
  {
    format: 'dd-MM-yyyy'
  }
)

const emit = defineEmits<{
  (e: 'update:value', value: DateOption): void
}>()

const showPopover = ref(false)
const date = ref<DateOption>({ from: null, to: null })

const apply = () => {
  emit('update:value', JSON.parse(JSON.stringify(date.value)))
  showPopover.value = false
}

const clear = () => {
  date.value = { from: null, to: null }
  apply()
}

const bind = () => {
  date.value = JSON.parse(JSON.stringify(props.value))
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
