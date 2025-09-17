import { UploadFileInfo } from 'naive-ui'

export type TUploadProps = {
  fileList?: UploadFileInfo[] | string | null
  accept?: string
  max?: number
  disabled?: boolean
}

export type TUploadEvents = {
  (event: 'update:fileList', value: UploadFileInfo[] | string | null): void
}
