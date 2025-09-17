<template>
  <tr>
    <slot name="checkbox">
      <td @click="() => emit('check')">
        <ui-field-checkbox :checked="checked" />
      </td>
    </slot>
    <td>
      <div class="name">
        <span @click="() => emit('view')">{{ role.name }}</span>
      </div>
    </td>
    <td>
      <UiBtn
        type="default"
        ghost
        style="border: 1px solid #ebeff5; height: 24px; width: 36px; padding: 0px"
        @click="() => emit('edit')"
      >
        <IconEdit width="12" height="12" />
      </UiBtn>
    </td>
  </tr>
</template>
<script setup lang="ts">
import { UiFieldCheckbox } from '@/shared/ui/ui-field-checkbox'
import { UiBtn } from '@/shared/ui/ui-btn'
import IconEdit from '@/shared/icons/components/IconEdit.vue'
import { TRole } from '@/entities/roles/model'
// ======================= //
//          Props          //
// ======================= //
const props = defineProps<{
  checked: boolean
  role: TRole
}>()

const emit = defineEmits<{
  check: []
  edit: []
  view: []
}>()
</script>
<style scoped lang="scss">
.name {
  color: #409eff;
  cursor: pointer;
}
</style>
