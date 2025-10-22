import { mockApi } from './mockApi'

const USE_MOCK_API = !import.meta.env.VITE_API_URL || import.meta.env.VITE_API_URL === ''

const realApi = {
  login: async (username, password) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
    if (!response.ok) {
      const data = await response.json()
      throw new Error(data.error || 'Login failed')
    }
    return response.json()
  },
  
  verifyToken: async (token) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/verify`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    if (!response.ok) throw new Error('Invalid token')
    return response.json()
  },
  
  getContent: async (page) => {
    const url = page 
      ? `${import.meta.env.VITE_API_URL}/api/content?page=${page}`
      : `${import.meta.env.VITE_API_URL}/api/content`
    const response = await fetch(url)
    return response.json()
  },
  
  updateContent: async (id, value, token) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/content/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ value })
    })
    return response.json()
  },
  
  getServices: async () => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/services`)
    return response.json()
  },
  
  getAllServices: async (token) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/services/all`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    return response.json()
  },
  
  updateService: async (id, updates, token) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/services/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(updates)
    })
    return response.json()
  },
  
  getSettings: async () => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/settings`)
    return response.json()
  },
  
  updateSetting: async (key, value, token) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/settings/${key}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ value })
    })
    return response.json()
  }
}

export const api = USE_MOCK_API ? mockApi : realApi
export const isMockMode = USE_MOCK_API
