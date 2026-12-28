import { act, renderHook } from '@testing-library/react';
import { useStatsSummary } from './useApi';
import { get } from '../api/apiClient';

jest.mock('../utils/dataMode', () => ({
  USE_MOCK_API: false,
}));
jest.mock('../api/apiClient', () => ({
  ...jest.requireActual('../api/apiClient'),
  get: jest.fn(),
}));

const mockedGet = get as jest.MockedFunction<typeof get>;

describe('useStatsSummary', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('returns null when the server has no statistics (404)', async () => {
    mockedGet.mockRejectedValue({ isAxiosError: true, response: { status: 404 } });
    const { result } = renderHook(() => useStatsSummary());

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 50));
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();
    expect(mockedGet).toHaveBeenCalledTimes(1);
  });

  it('keeps other failures as an error', async () => {
    jest.useFakeTimers();
    mockedGet.mockRejectedValue({ isAxiosError: true, response: { status: 500 } });
    const { result } = renderHook(() => useStatsSummary());

    await act(() => jest.advanceTimersByTimeAsync(8000));

    expect(result.current.data).toBeNull();
    expect(result.current.error).not.toBeNull();
    jest.useRealTimers();
  });
});
