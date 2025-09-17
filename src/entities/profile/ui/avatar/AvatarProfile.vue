<template>
  <Card title="Аватар" class="avatar">
    <template #default>
      <div class="avatar__body">
        <div class="avatar__img">
          <img
            v-if="profile.getAvatarImg().value"
            :src="profile?.getAvatarImg()?.value || undefined"
            alt="avatar"
            width="60"
          />
          <AvatarImg v-else />
        </div>

        <p class="avatar__text">
          Формат: jpg, png. <br />
          Максимальный размер файла: 1Mb. <br />
          Разрешение: до 96x96px.
        </p>
        <UiBtn>Загрузить</UiBtn>
      </div>
    </template>
  </Card>
</template>
<script setup lang="ts">
import { injectProfile } from '@/entities/profile/model'
import { Card } from '@/shared/ui/card'
import { UiBtn } from '@/shared/ui/ui-btn'
import AvatarImg from '@/shared/icons/avatar.svg'

const profile = injectProfile()
</script>
<style lang="scss" scoped>
@use './styless';
</style>
