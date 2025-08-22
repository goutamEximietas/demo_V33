/**
 * AuthService handles OAuth2 and JWT authentication flows.
 * Includes token storage, refresh, and secure handling.
 */

const TOKEN_STORAGE_KEY = 'authToken';
const REFRESH_TOKEN_STORAGE_KEY = 'refreshToken';

/**
 * Save tokens securely in localStorage.
 * In production, consider more secure storage mechanisms.
 */
export const saveTokens = (accessToken, refreshToken) => {
  localStorage.setItem(TOKEN_STORAGE_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, refreshToken);
};

/**
 * Get access token from storage.
 */
export const getAccessToken = () => localStorage.getItem(TOKEN_STORAGE_KEY);

/**
 * Get refresh token from storage.
 */
export const getRefreshToken = () => localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY);

/**
 * Clear tokens from storage.
 */
export const clearTokens = () => {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
};

/**
 * Refresh access token using refresh token.
 * Calls backend endpoint /api/v1/auth/refresh
 */
export const refreshAccessToken = async () => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new Error('No refresh token available');

  const response = await fetch('/api/v1/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });

  if (!response.ok) {
    clearTokens();
    throw new Error('Failed to refresh token');
  }

  const data = await response.json();
  saveTokens(data.accessToken, data.refreshToken);
  return data.accessToken;
};

/**
 * Login function to initiate OAuth2 flow or direct login.
 * Placeholder for actual implementation.
 */
export const login = async (credentials) => {
  // Implement OAuth2 login flow here
  // For example, redirect to OAuth2 provider or call backend login API
  throw new Error('Login not implemented');
};

/**
 * Logout function clears tokens and performs cleanup.
 */
export const logout = () => {
  clearTokens();
  // Additional cleanup if needed
};
