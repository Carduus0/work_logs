import { reactive } from 'vue';

import { ApiException } from './exceptions';

export interface IApiSlice<D> {
  initialized: boolean;
  loading: boolean;
  data: D | null;
  error: ApiException | null;
  finalized: boolean;
}

export const getDefaultSlice = <D>(defaultValue?: D): IApiSlice<D> => ({
  initialized: false,
  loading: false,
  data: defaultValue || null,
  error: null,
  finalized: true,
});

export const useApiRef = <D>(defaultValue?: D) => {
  return reactive(getDefaultSlice<D>(defaultValue));
};

export type TApiRef<D> = ReturnType<typeof useApiRef<D>>;
