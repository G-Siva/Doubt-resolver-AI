const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

export async function register(name, email, password) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  return res.json();
}

export async function askChat(prompt) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ prompt })
  });
  return res.json();
}

export async function fetchHistory() {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/history`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
}
