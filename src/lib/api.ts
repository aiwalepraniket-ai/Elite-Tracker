const API_BASE = '/api';

async function request(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'An unknown error occurred' }));
    throw new Error(error.message);
  }

  return res.json();
}

export const api = {
  auth: {
    login: (data: any) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    register: (data: any) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    me: () => request('/auth/me'),
    updateMe: (data: any) => request('/auth/me', { method: 'PUT', body: JSON.stringify(data) }),
  },
  logs: {
    getToday: () => request('/logs/today'),
    add: (data: any) => request('/logs', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: number, data: any) => request(`/logs/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: number) => request(`/logs/${id}`, { method: 'DELETE' }),
  },
  stats: {
    getSummary: () => request('/stats/summary'),
  },
  beverages: {
    getAll: () => request('/beverages'),
  }
};
