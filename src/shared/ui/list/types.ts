import { ComponentItem } from '@/shared/types/component'

export interface ListProps<T = Record<string, unknown>> {
  items: Record<string, string | ComponentItem>
  modelValue: T
  /**
   * Убирает внутренние отступы контейнера
   */
  noContainerPadding?: boolean
  /**
   * Убирает отступы у элементов списка
   */
  noItemPadding?: boolean
  /**
   * Расстояние между title и value (в px)
   * @default 200
   */
  titleGap?: number
  /**
   * Расстояние между элементами списка (в px)
   * @default 4
   */
  itemSpacing?: number
}
