export type NSelectProps = {
  size?: 'small' | 'medium' | 'large' | 'huge'
  readonly?: boolean
  placeholder?: string
  autofocus?: boolean
  clearable?: boolean
  type?: 'text' | 'password' | 'textarea'
  status?: 'success' | 'warning' | 'error'
}

export type SelectProps = NSelectProps & {
  value?: unknown
  options: {
    label: string
    value: unknown
    disabled?: boolean
  }[]
}
