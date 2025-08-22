import { saveTokens, getAccessToken, getRefreshToken, clearTokens, refreshAccessToken } from '../src/services/authService';

describe('authService', () => {
  beforeEach(() => {
    localStorage.clear();
    fetch.resetMocks();
  });

  test('saveTokens and get tokens', () => {
    saveTokens('access123', 'refresh123');
    expect(getAccessToken()).toBe('access123');
    expect(getRefreshToken()).toBe('refresh123');
  });

  test('clearTokens removes tokens', () => {
    saveTokens('access123', 'refresh123');
    clearTokens();
    expect(getAccessToken()).toBeNull();
    expect(getRefreshToken()).toBeNull();
  });

  test('refreshAccessToken success', async () => {
    saveTokens('oldAccess', 'refreshToken');
    fetch.mockResponseOnce(JSON.stringify({ accessToken: 'newAccess', refreshToken: 'newRefresh' }));
    const token = await refreshAccessToken();
    expect(token).toBe('newAccess');
    expect(getAccessToken()).toBe('newAccess');
  });

  test('refreshAccessToken failure clears tokens', async () => {
    saveTokens('oldAccess', 'refreshToken');
    fetch.mockResponseOnce('', { status: 401 });
    await expect(refreshAccessToken()).rejects.toThrow('Failed to refresh token');
    expect(getAccessToken()).toBeNull();
  });
});

// Setup fetch mock
beforeAll(() => {
  global.fetch = require('jest-fetch-mock');
});
