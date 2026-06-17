import { useEffect, useReducer, useCallback } from 'react';
import type { FetchAction, FetchState } from '@/types/fetch';

function fetchReducer<T>(state: FetchState<T>, action: FetchAction<T>): FetchState<T> {
  switch (action.type) {
    case 'FETCH_START':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'FETCH_SUCCESS':
      return {
        loading: false,
        data: action.payload,
        error: null,
      };
    case 'FETCH_ERROR':
      return {
        loading: false,
        data: null,
        error: action.payload,
      };
    case 'FETCH_RESET':
      return {
        data: null,
        loading: false,
        error: null,
      };
    default:
      return state;
  }
}
export function useFetch<T>(url: string | null) {
  const [state, dispatch] = useReducer(fetchReducer<T>, {
    data: null,
    loading: false,
    error: null,
  } as FetchState<T>);

  const fetchData = useCallback(
    async (signal?: AbortSignal) => {
      dispatch({ type: 'FETCH_START' });

      try {
        const response = await fetch(url!, { signal });

        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const result: T = await response.json();

        dispatch({ type: 'FETCH_SUCCESS', payload: result });
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        dispatch({
          type: 'FETCH_ERROR',
          payload: err instanceof Error ? err.message : 'Unknown error',
        });
      }
    },
    [url],
  );

  const refetch = useCallback(async () => {
    if (!url) return;

    await fetchData();
  }, [fetchData, url]);

  useEffect(() => {
    if (!url) {
      dispatch({ type: 'FETCH_RESET' });
      return;
    }

    const controller = new AbortController();

    fetchData(controller.signal);

    return () => controller.abort();
  }, [fetchData, url]);

  return {
    ...state,
    refetch,
  };
}
