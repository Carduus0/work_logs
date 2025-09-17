<template>
  <n-dropdown :options="dropdownOptions">
    <EllipsisHorizontalCircle
      style="width: 32px"
      @click="console.log('showActionsDropdown')"
    />
  </n-dropdown>
</template>
<script setup lang="ts">
import { EllipsisHorizontalCircle } from '@vicons/ionicons5'
import { computed } from 'vue'
import { injectPlans } from '../../model'
import { keys } from '@/shared/config/i18n/keys'
import { useI18n } from 'vue-i18n'
import { useDialog, useMessage } from 'naive-ui'
import { TPlanDropDownProps } from './types'

const props = defineProps<TPlanDropDownProps>()

const { t } = useI18n()
const dialog = useDialog()
const message = useMessage()
const plansModel = injectPlans()

const dropdownOptions = computed(() => [
  {
    key: 0,
    label: t(keys.editingInfo), //
    props: {
      onClick: () => {
        message.error(t(keys.editingInfoNotAllowed))
      }
    }
  },
  {
    key: 1,
    label: t(keys.floorPage.deletePlan),
    props: {
      onClick: async () => {
        dialog.warning({
          title: t(keys.common.confirm),
          content: t(keys.common.areYouSure),
          positiveText: t(keys.common.sure),
          negativeText: t(keys.common.notSure),
          onPositiveClick: async () => {
            try {
              if (props.floorId !== null) {
                const result = await plansModel.deletePlan(props.floorId)
                message.success(result.message)
                // isPlan.value = false
              } else {
                message.error('floorId is null')
              }
            } catch (error) {
              message.error(error.message || t(keys.common.error))
            }
          },
          onNegativeClick: () => {
            message.error(t(keys.common.cancel))
          }
        })
      }
    } //(t(keys.common.deleted))
  }
])
</script>
