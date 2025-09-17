import Record from 'vite-plugin-mkcert/dist/mkcert/record'

export type TBaseFormProps = {
  data: Record<string, unknown> | null
  loading?: boolean
  submitting?: boolean
}
