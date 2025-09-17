<template>
  <n-list
    class="list-container"
    :class="{ 'no-container-padding': noContainerPadding }"
    :style="contentStyle"
  >
    <n-list-item
      v-for="(value, key) in items"
      :key="key"
      class="custom-list-item"
      :class="{ 'no-padding': noItemPadding }"
      :style="itemStyle"
    >
      <div class="list-content" :style="{ gap: `${titleGap}px` }">
        <div class="list-title">{{ key }}</div>
        <div class="list-value">
          <component
            :is="value.component"
            v-if="typeof value === 'object'"
            v-bind="{ ...value.props, modelValue: model[key] }"
            @update:model-value="updateValue(key, $event)"
          >
            <template v-for="(slot, slotName) in value.slots" #[slotName]>
              <component :is="slot" />
            </template>
          </component>
          <span v-else>{{ value }}</span>
        </div>
      </div>
    </n-list-item>
  </n-list>
</template>

<script setup lang="ts">
import { NList, NListItem } from 'naive-ui'
import { defineProps, defineEmits, computed } from 'vue'
import { ListProps } from './types'

const props = withDefaults(defineProps<ListProps>(), {
  noContainerPadding: false,
  noItemPadding: false,
  titleGap: 200,
  itemSpacing: 4
})
const emit = defineEmits(['update:modelValue'])

const model = computed(() => props.modelValue)

const contentStyle = computed(() => ({
  gap: `${props.titleGap}px`
}))

const itemStyle = computed(() => ({
  marginBottom: `${props.itemSpacing}px`
}))

const updateValue = (key: string, value: any) => {
  emit('update:modelValue', { ...model.value, [key]: value })
}
</script>

<style scoped lang="scss">
@use './styles';
</style>
