<template>
  <table>
    <thead v-if="header instanceof Array && header.length">
      <tr>
        <th v-for="(h, index) in header" :key="`table-head-row-${index}`">
          <slot :name="`header-${index}`" v-bind="{ data: h }">
            {{ h }}
          </slot>
        </th>
      </tr>
    </thead>
    <tbody>
      <slot name="default">
        <tr v-for="(row, i) in rows" :key="`table-row-${i}`">
          <slot :name="`row-${i}`" v-bind="{ data: row }">
            <td v-for="(column, j) in row" :key="`table-column-${i}-${j}`">
              <slot :name="`column-${j}`" :data="column">
                {{ column }}
              </slot>
            </td>
          </slot>
        </tr>
      </slot>
    </tbody>
  </table>
</template>
<script setup lang="ts">
const props = defineProps({
  header: {
    type: Array,
    default: () => []
  },
  rows: {
    type: Array,
    default: () => []
  }
})
</script>
<style scoped lang="scss">
@use './styles.scss';
</style>
