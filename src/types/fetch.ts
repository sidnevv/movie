export interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export type FetchAction<T> =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: T }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'FETCH_RESET' };
