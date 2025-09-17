import { PaginationProps } from 'naive-ui'

export type TPaginationState = Required<
  Pick<PaginationProps, 'pageSize' | 'page' | 'itemCount'>
>
