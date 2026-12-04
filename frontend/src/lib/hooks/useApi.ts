import { useState, useEffect, useCallback } from 'react';
import { get, post, put, del } from '../api/apiClient';
import { mockApi } from '../api/mockApi';

import { USE_MOCK_API } from '../utils/dataMode';
import {
  User,
  FloodRiskZone,
  CriticalInfrastructure,
  Resource,
  ResourceStatus,
  Alert,
  WeatherForecast,
  Report,
  ReportStatus,
  StatsSummary,
} from '../../types';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

interface ApiHook<T, P extends unknown[]> {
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
export function useApi<T, P extends unknown[]>(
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
      let lastError: Error | null = null;
      const maxRetries = 3;
      const retryDelays = [1000, 2000, 4000]; // ms

      for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
          setState(prev => ({ ...prev, loading: true, error: null }));
          setParams(executeParams);
          const data = await apiFunction(...executeParams);
          setState({ data, loading: false, error: null });
          return data;
        } catch (error) {
          lastError = error instanceof Error ? error : new Error(String(error));
          if (attempt < maxRetries) {
            await new Promise(resolve => setTimeout(resolve, retryDelays[attempt]));
          }
        }
      }
      setState({ data: null, loading: false, error: lastError });
      throw lastError;
    },
    [apiFunction]
  );

  const refresh = useCallback(() => {
    setRefreshFlag(prev => !prev);
  }, []);

  useEffect(() => {
    if (immediate) {
      execute(...((params ?? []) as P)).catch(() => {
        // Error is already handled in execute
      });
    }
  }, [execute, immediate, params, refreshFlag]);

  return { ...state, execute, refresh };
}

// Pre-defined API hooks for common operations

export function useUsers() {
  return useApi(() => {
    if (USE_MOCK_API) {
      return mockApi.getUsers();
    }
    return get<User[]>('/users');
  });
}

export function useUserById(id: string) {
  return useApi(() => {
    if (USE_MOCK_API) {
      return mockApi.getUserById(id);
    }
    return get<User>(`/users/${id}`);
  });
}

export function useFloodRiskZones() {
  return useApi(() => {
    if (USE_MOCK_API) {
      return mockApi.getFloodRiskZones();
    }
    return get<FloodRiskZone[]>('/flood-zones');
  });
}

export function useInfrastructure() {
  return useApi(() => {
    if (USE_MOCK_API) {
      return mockApi.getInfrastructure();
    }
    return get<CriticalInfrastructure[]>('/infrastructure');
  });
}

export function useResources() {
  return useApi(() => {
    if (USE_MOCK_API) {
      return mockApi.getResources();
    }
    return get<Resource[]>('/resources');
  });
}

export function useUpdateResourceStatus() {
  return useApi((id: string, status: ResourceStatus): Promise<Resource | undefined> => {
    if (USE_MOCK_API) {
      return mockApi.updateResourceStatus(id, status);
    }
    return put<Resource>(`/resources/${id}/status`, { status });
  }, false);
}

export function useAlerts() {
  return useApi(() => {
    if (USE_MOCK_API) {
      return mockApi.getAlerts();
    }
    return get<Alert[]>('/alerts');
  });
}

export function useMarkAlertAsRead() {
  return useApi((id: string): Promise<Alert> => {
    if (USE_MOCK_API) {
      return mockApi.markAlertAsRead(id).then(() => ({ id } as Alert));
    }
    return put<Alert>(`/alerts/${id}/read`, {});
  }, false);
}

export function useAcknowledgeAlert() {
  return useApi((id: string): Promise<Alert> => {
    if (USE_MOCK_API) {
      return mockApi.acknowledgeAlert(id).then(() => ({ id } as Alert));
    }
    return put<Alert>(`/alerts/${id}/acknowledge`, {});
  }, false);
}

export function useDeleteAlert() {
  return useApi((id: string): Promise<{ id: string }> => {
    if (USE_MOCK_API) {
      return mockApi.deleteAlert(id).then(() => ({ id }));
    }
    return del<{ id: string }>(`/alerts/${id}`);
  }, false);
}

export function useWeatherForecasts() {
  return useApi(() => {
    if (USE_MOCK_API) {
      return mockApi.getWeatherForecasts();
    }
    return get<WeatherForecast[]>('/weather');
  });
}

export function useReports() {
  return useApi(() => {
    if (USE_MOCK_API) {
      return mockApi.getReports();
    }
    return get<Report[]>('/reports');
  });
}

export function useCreateReport() {
  return useApi((report: Omit<Report, 'id' | 'timestamp' | 'status'>) => {
    if (USE_MOCK_API) {
      return mockApi.createReport(report);
    }
    return post<Report>('/reports', report);
  }, false);
}

export function useUpdateReportStatus() {
  return useApi((id: string, status: ReportStatus): Promise<Report | undefined> => {
    if (USE_MOCK_API) {
      return mockApi.updateReportStatus(id, status);
    }
    return put<Report>(`/reports/${id}/status`, { status });
  }, false);
}

export function useStatsSummary() {
  return useApi(() => {
    if (USE_MOCK_API) {
      return mockApi.getStatsSummary();
    }
    return get<StatsSummary>('/stats');
  });
}
