export type TModalProps =  {
  show?: boolean
  title?: string
  closable?: boolean
  maskClosable?: boolean
  fullscreen?: boolean
  bordered?: boolean
  style?: Record<string, string>
  contentStyle?: Record<string, string>
  bodyStyle?: Record<string, string>
  headerStyle?: Record<string, string>
  footerStyle?: Record<string, string>
  width?: string | number
  zIndex?: number
}

export type TModalType = {
  type: 'confirm' | 'default' | 'wrapped' | 'sidebar'
}
