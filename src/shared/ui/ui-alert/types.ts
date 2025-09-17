export type AlertType = 'default' | 'primary' | 'success' | 'warning' | 'error'

export type UiAlertProps = {
  type?: AlertType
  title?: string
}
