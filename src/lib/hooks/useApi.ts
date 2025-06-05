import { useState, useEffect, useCallback } from 'react';
import { mockApi } from '../api/mockApi';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

interface ApiHook<T, P extends any[]> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  execute: (...params: P) => Promise<T>;
  refresh: () => void;
}

/**
 * Custom hook for API calls
 * @param apiFunction The API function to call
 * @param immediate Whether to call the API function immediately
 * @param initialParams Initial parameters for the API function
 * @returns Object with data, loading, error, execute and refresh functions
 */
export function useApi<T, P extends any[]>(
  apiFunction: (...params: P) => Promise<T>,
  immediate = true,
  initialParams?: P
): ApiHook<T, P> {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const [params, setParams] = useState<P | undefined>(initialParams);
  const [refreshFlag, setRefreshFlag] = useState<boolean>(false);

  const execute = useCallback(
    async (...executeParams: P): Promise<T> => {
      setState(prev => ({ ...prev, loading: true, error: null }));
      setParams(executeParams);

      try {
        const data = await apiFunction(...executeParams);
        setState({ data, loading: false, error: null });
        return data;
      } catch (error) {
        const errorObject = error instanceof Error ? error : new Error(String(error));
        setState({ data: null, loading: false, error: errorObject });
        throw errorObject;
      }
    },
    [apiFunction]
  );

  const refresh = useCallback(() => {
    setRefreshFlag(prev => !prev);
  }, []);

  useEffect(() => {
    if (immediate && params) {
      execute(...params).catch(() => {
        // Error is already handled in execute
      });
    }
  }, [immediate, refreshFlag]);

  return { ...state, execute, refresh };
}

// Pre-defined API hooks for common operations

export function useUsers() {
  return useApi(() => mockApi.getUsers());
}

export function useUserById(id: string) {
  return useApi(() => mockApi.getUserById(id));
}

export function useFloodRiskZones() {
  return useApi(() => mockApi.getFloodRiskZones());
}

export function useInfrastructure() {
  return useApi(() => mockApi.getInfrastructure());
}

export function useResources() {
  return useApi(() => mockApi.getResources());
}

export function useUpdateResourceStatus() {
  return useApi(
    (id: string, status: string) => mockApi.updateResourceStatus(id, status as any),
    false
  );
}

export function useAlerts() {
  return useApi(() => mockApi.getAlerts());
}

export function useMarkAlertAsRead() {
  return useApi((id: string) => mockApi.markAlertAsRead(id), false);
}

export function useWeatherForecasts() {
  return useApi(() => mockApi.getWeatherForecasts());
}

export function useReports() {
  return useApi(() => mockApi.getReports());
}

export function useCreateReport() {
  return useApi((report: any) => mockApi.createReport(report), false);
}

export function useUpdateReportStatus() {
  return useApi(
    (id: string, status: string) => mockApi.updateReportStatus(id, status as any),
    false
  );
}

export function useStatsSummary() {
  return useApi(() => mockApi.getStatsSummary());
} 