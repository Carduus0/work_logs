export type NInputProps = {
  size?: 'small' | 'medium' | 'large' | 'huge'
  placeholder?: string
  autofocus?: boolean
  clearable?: boolean
  type?: 'text' | 'password' | 'textarea'
  status?: 'success' | 'warning' | 'error'
}

export type InputProps = NInputProps & {
  value?: string
}
