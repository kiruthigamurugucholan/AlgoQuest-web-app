const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost/algoquest_backend/api/index.php?route=';

const TOKEN_KEY = 'algoquest_auth_token';

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export async function apiRequest(route, { method = 'GET', body = null, auth = true, queryParams = null } = {}) {
  const cleanRoute = route.replace(/^\/+/, '');
  let url = `${API_BASE_URL}${encodeURIComponent(cleanRoute)}`;
  if (queryParams && typeof queryParams === 'object') {
    const qs = new URLSearchParams(queryParams).toString();
    if (qs) url += `&${qs}`;
  }

  const headers = {
    Accept: 'application/json',
  };

  if (body !== null) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined,
    });
  } catch (networkErr) {
    throw new ApiError(
      'Unable to reach the AlgoQuest PHP backend. Please ensure XAMPP/Apache is running.',
      0,
      null
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    throw new ApiError(`Invalid JSON response from server (HTTP ${response.status})`, response.status);
  }

  if (response.status === 401) {
    setAuthToken(null);
    window.dispatchEvent(new CustomEvent('algoquest:unauthorized'));
  }

  if (!response.ok || payload?.success === false) {
    throw new ApiError(
      payload?.message || `Request failed with status ${response.status}`,
      response.status,
      payload
    );
  }

  return payload;
}

