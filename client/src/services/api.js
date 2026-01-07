const API_BASE = 'http://localhost:3001/api';

async function fetchApi(endpoint) {
  const response = await fetch(`${API_BASE}${endpoint}`);
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  return response.json();
}

export const api = {

  // Get current user - EXAMPLE
  getMe: () => fetchApi('/me'),

  // ═══════════════════════════════════════════════════════════════════
  //
  //   🚀 ADD YOUR API METHOD HERE
  //
  //   Example:
  //   getTasks: () => fetchApi('/tasks'),
  //   getTaskStats: () => fetchApi('/tasks/stats'),
  //
  // ═══════════════════════════════════════════════════════════════════

};
