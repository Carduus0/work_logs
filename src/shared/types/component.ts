import { DefineComponent, VNode, Component } from 'vue'

export interface ComponentItem<T = Record<string, any>> {
  component: DefineComponent | Component | string
  props: T
  slots?: Record<string, () => VNode>
}

export type TSelectOptionsProp = {
  label: string
  value: string | number
}
