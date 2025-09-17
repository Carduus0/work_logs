<template>
  <div class="login-form-container">
    <div class="login-form-card">
      <h1 class="login-title">Вход в аккаунт</h1>
      <h2 class="login-subtitle">Добро пожаловать в Provision.</h2>
      <n-form class="login-form-card__form" ref="formRef" :model="model" :rules="rules">
        <n-form-item path="email" label="Почта">
          <ui-input
            v-model:value="model.email"
            size="large"
            :disabled="loading"
            :loading="loading"
            @keydown.enter.prevent
          />
        </n-form-item>
        <n-form-item path="password" label="Пароль">
          <ui-input
            v-model:value="model.password"
            :disabled="loading"
            :loading="loading"
            size="large"
            type="password"
            show-password-on="click"
            placeholder="Введите пароль"
            @keydown.enter.prevent
          >
            <template #password-visible-icon>
              <n-icon :size="16" :component="EyeOutline" />
            </template>
            <template #password-invisible-icon>
              <n-icon :size="16" :component="EyeOffOutline" />
            </template>
          </ui-input>
        </n-form-item>
        <div class="button-container">
          <ui-btn
            size="large"
            :disabled="loading"
            :loading="loading"
            @click="handleValidateButtonClick"
          >
            Войти
          </ui-btn>
        </div>
      </n-form>
      <!-- <Form /> -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { EyeOutline, EyeOffOutline } from '@vicons/ionicons5'
import { useMessage } from 'naive-ui'
import { LoginFormProps } from './types'
import { useI18n } from 'vue-i18n'
import './styles.scss'

import { UiBtn } from '@/shared/ui/ui-btn'
import { UiInput } from '@/shared/ui/ui-input'

withDefaults(defineProps<LoginFormProps>(), {
  loading: false
})

const { t } = useI18n()
const message = useMessage()
const emits = defineEmits(['submit'])

const formRef = ref(null)

const model = ref({
  email: '',
  password: ''
})

const rules = {
  email: [
    {
      required: true,
      message: t('login.emailRequired'),
      trigger: ['blur', 'input']
    },
    {
      validator: (_, value: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value.trim())) {
          return new Error(t('login.invalidEmail'))
        }
        return true
      },
      trigger: ['blur', 'change']
    }
  ],
  password: [
    {
      required: true,
      message: t('login.passwordRequired'),
      trigger: ['blur', 'input']
    },
    {
      validator: (_, value: string) => {
        // Проверка минимальной длины
        if (value.length < 3) {
          return new Error(t('login.passwordTooShort'))
        }

        // Проверка на пробелы
        if (value.trim() !== value) {
          return new Error(t('login.passwordSpaceError'))
        }

        return true
      },
      trigger: ['blur', 'change']
    }
  ]
} as const

const handleValidateButtonClick = e => {
  // e.preventDefault()
  formRef.value?.validate(errors => {
    if (!errors) {
      emits('submit', { ...model.value })
    } else {
      message.error(t('login.formError'))
    }
  })
}
</script>
