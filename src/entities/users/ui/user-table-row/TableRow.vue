<template>
  <tr>
    <td @click="() => emit('check')">
      <ui-field-checkbox :checked="checked" />
    </td>
    <td>{{ user.name }}</td>
    <td>{{ user.organization?.name }}</td>
    <td>{{ user.role?.name }}</td>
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
import { TUser } from '../../model'

// ======================= //
//          Props          //
// ======================= //
const props = defineProps<{
  checked: boolean
  user: TUser
}>()

const emit = defineEmits<{
  check: []
  edit: []
}>()
</script>
