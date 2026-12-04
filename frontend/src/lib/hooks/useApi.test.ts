import { renderHook, act } from '@testing-library/react';
import { useUsers, useFloodRiskZones, useResources, useAlerts, useStatsSummary, useMarkAlertAsRead } from './useApi';
import { mockApi } from '../api/mockApi';

// Mock the API client so live-mode calls don't attempt real HTTP requests
jest.mock('../api/apiClient', () => ({
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  del: jest.fn(),
}));

// Mock the data-mode switch so tests control mock vs live behavior
jest.mock('../utils/dataMode', () => ({
  USE_MOCK_API: true,
}));

describe('useApi hooks (mock mode)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('useUsers returns mock users', async () => {
    const expected = await mockApi.getUsers();
    const { result } = renderHook(() => useUsers());
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
    });
    expect(result.current.data).toEqual(expected);
  });

  it('useFloodRiskZones returns mock flood risk zones', async () => {
    const expected = await mockApi.getFloodRiskZones();
    const { result } = renderHook(() => useFloodRiskZones());
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
    });
    expect(result.current.data).toEqual(expected);
  });

  it('useResources returns mock resources', async () => {
    const expected = await mockApi.getResources();
    const { result } = renderHook(() => useResources());
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
    });
    expect(result.current.data).toEqual(expected);
  });

  it('useAlerts returns mock alerts', async () => {
    const expected = await mockApi.getAlerts();
    const { result } = renderHook(() => useAlerts());
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
    });
    expect(result.current.data).toEqual(expected);
  });

  it('useStatsSummary returns mock stats', async () => {
    const expected = await mockApi.getStatsSummary();
    const { result } = renderHook(() => useStatsSummary());
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
    });
    expect(result.current.data).toEqual(expected);
  });

  it('useMarkAlertAsRead calls mockApi.markAlertAsRead', async () => {
    const { result } = renderHook(() => useMarkAlertAsRead());
    await act(async () => {
      await result.current.execute('alert-1');
    });
    expect(mockApi.markAlertAsRead).toHaveBeenCalledWith('alert-1');
  });
});
