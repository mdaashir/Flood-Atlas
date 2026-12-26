import { act, renderHook, waitFor } from '@testing-library/react';
import { useAlerts, useApi, useMarkAlertAsRead, useUserById } from './useApi';
import { mockApi } from '../api/mockApi';

jest.mock('../utils/dataMode', () => ({
  USE_MOCK_API: true,
}));

/** Long enough for a render/effect loop to fire many extra calls. */
const settle = () => act(() => new Promise<void>(resolve => setTimeout(resolve, 100)));

describe('useApi', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('loads once on mount, even though the caller passes a new function each render', async () => {
    const getAlerts = jest.spyOn(mockApi, 'getAlerts');
    const { result } = renderHook(() => useAlerts());

    await waitFor(() => expect(result.current.loading).toBe(false));
    await settle();

    expect(result.current.data).not.toBeNull();
    expect(getAlerts).toHaveBeenCalledTimes(1);
  });

  it('loads once more for each refresh', async () => {
    const read = jest.fn().mockResolvedValue('ok');
    const { result } = renderHook(() => useApi(() => read()));
    await waitFor(() => expect(result.current.data).toBe('ok'));

    act(() => result.current.refresh());
    await settle();

    expect(read).toHaveBeenCalledTimes(2);
  });

  it('refetches when the requested id changes', async () => {
    const getUserById = jest.spyOn(mockApi, 'getUserById');
    const { rerender } = renderHook(({ id }) => useUserById(id), { initialProps: { id: '1' } });
    await settle();
    rerender({ id: '2' });
    await settle();

    expect(getUserById.mock.calls).toEqual([['1'], ['2']]);
  });

  it('retries a failing read three times before reporting the error', async () => {
    jest.useFakeTimers();
    const read = jest.fn().mockRejectedValue(new Error('offline'));
    const { result } = renderHook(() => useApi(() => read()));

    await act(() => jest.advanceTimersByTimeAsync(7000));

    expect(read).toHaveBeenCalledTimes(4);
    expect(result.current.error?.message).toBe('offline');
  });

  it('runs a failing write only once', async () => {
    const markAsRead = jest.spyOn(mockApi, 'markAlertAsRead').mockRejectedValue(new Error('offline'));
    const { result } = renderHook(() => useMarkAlertAsRead());

    await act(async () => {
      await expect(result.current.execute('alert-1')).rejects.toThrow('offline');
    });

    expect(markAsRead).toHaveBeenCalledTimes(1);
  });
});
