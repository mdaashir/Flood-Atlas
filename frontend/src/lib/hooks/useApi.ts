import { useState, useEffect, useCallback } from 'react';
import { get, post, put } from '../api/apiClient';
import { mockApi } from '../api/mockApi';

import { USE_MOCK_API } from '../utils/dataMode';
import {
  User,
  FloodRiskZone,
  CriticalInfrastructure,
  Resource,
  Alert,
  WeatherForecast,
  Report,
  StatsSummary,
} from '../../types';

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
  }, [execute, immediate, params, refreshFlag]);

  return { ...state, execute, refresh };
}

// Pre-defined API hooks for common operations

export function useUsers() {
  return USE_MOCK_API 
    ? useApi(() => mockApi.getUsers())
    : useApi(() => get<User[]>('/users'));
}

export function useUserById(id: string) {
  return USE_MOCK_API
    ? useApi(() => mockApi.getUserById(id))
    : useApi(() => get<User>(`/users/${id}`));
}

export function useFloodRiskZones() {
  return USE_MOCK_API
    ? useApi(() => mockApi.getFloodRiskZones())
    : useApi(() => get<FloodRiskZone[]>('/flood-zones'));
}

export function useInfrastructure() {
  return USE_MOCK_API
    ? useApi(() => mockApi.getInfrastructure())
    : useApi(() => get<CriticalInfrastructure[]>('/infrastructure'));
}

export function useResources() {
  return USE_MOCK_API
    ? useApi(() => mockApi.getResources())
    : useApi(() => get<Resource[]>('/resources'));
}

export function useUpdateResourceStatus() {
  return USE_MOCK_API
    ? useApi((id: string, status: string) => mockApi.updateResourceStatus(id, status as any), false)
    : useApi((id: string, status: string) => put<Resource>(`/resources/${id}/status`, { status }), false);
}

export function useAlerts() {
  return USE_MOCK_API
    ? useApi(() => mockApi.getAlerts())
    : useApi(() => get<Alert[]>('/alerts'));
}

export function useMarkAlertAsRead() {
  return USE_MOCK_API
    ? useApi((id: string) => mockApi.markAlertAsRead(id), false)
    : useApi((id: string) => put<Alert>(`/alerts/${id}/read`, {}), false);
}

export function useWeatherForecasts() {
  return USE_MOCK_API
    ? useApi(() => mockApi.getWeatherForecasts())
    : useApi(() => get<WeatherForecast[]>('/weather'));
}

export function useReports() {
  return USE_MOCK_API
    ? useApi(() => mockApi.getReports())
    : useApi(() => get<Report[]>('/reports'));
}

export function useCreateReport() {
  return USE_MOCK_API
    ? useApi((report: any) => mockApi.createReport(report), false)
    : useApi((report: Omit<Report, 'id' | 'timestamp' | 'status'>) => post<Report>('/reports', report), false);
}

export function useUpdateReportStatus() {
  return USE_MOCK_API
    ? useApi((id: string, status: string) => mockApi.updateReportStatus(id, status as any), false)
    : useApi((id: string, status: string) => put<Report>(`/reports/${id}/status`, { status }), false);
}

export function useStatsSummary() {
  return USE_MOCK_API
    ? useApi(() => mockApi.getStatsSummary())
    : useApi(() => get<StatsSummary>('/stats'));
} 