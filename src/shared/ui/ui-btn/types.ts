export type ButtonType = 'default' | 'primary' | 'success' | 'warning' | 'error'
export type ButtonSize = 'tiny' | 'small' | 'medium' | 'large'
export type ButtonShape = 'default' | 'circle' | 'round' | 'square'

export type UiBtnProps = {
  type?: ButtonType
  size?: ButtonSize
  shape?: ButtonShape
  disabled?: boolean
  loading?: boolean
  block?: boolean
  ghost?: boolean
  dashed?: boolean
  color?: string
  textColor?: string
  icon?: HTMLElement
  round?: boolean
}
