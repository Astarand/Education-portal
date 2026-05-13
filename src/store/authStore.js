import { create } from  'zustand'
import Cookies from 'js-cookie'

const ROLE_ROUTES = {
  admin:   '/admin/dashboard',
  tp:      '/tp/dashboard',
  tc:      '/tc/dashboard',
  trainer: '/trainer/dashboard',
  trainee: '/trainee/dashboard',
}

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false, login: async (email, password) => {
    // Mock user mapping based on MEPSC requirements
    const users = {
      'superadmin@email.com': { id: '1', name: 'Super Admin', role: 'admin' },
      'admin@email.com':      { id: '2', name: 'Admin', role: 'admin' },
      'tp@email.com':         { id: '3', name: 'Training Partner', role: 'tp' },
      'tc@email.com':         { id: '4', name: 'Training Centre', role: 'tc' },
      'teacher@email.com':    { id: '5', name: 'Teacher', role: 'trainer' },
      'student@email.com':    { id: '6', name: 'Student', role: 'trainee' },
    }

    if (users[email] && password === '123456') {
      const user = users[email]
      Cookies.set('auth-token', user.id, { expires: 7, path: '/' })
      Cookies.set('user-role', user.role, { expires: 7, path: '/' })
      // For Next.js client-side reading in page.jsx
      Cookies.set('user', JSON.stringify(user), { expires: 7, path: '/' })
      set({ user, isAuthenticated: true, error: null })
      return true
    } else {
      set({ error: 'Invalid email or password' })
      return false
    }
  },

  logout: () => {
    console.log('authStore: removing cookies and clearing state')
    Cookies.remove('auth-token', { path: '/' })
    Cookies.remove('user-role', { path: '/' })
    Cookies.remove('user', { path: '/' })
    set({ user: null, isAuthenticated: false, error: null })
  },

  error: null, clearError: () => set({ error: null })
}))

export { ROLE_ROUTES }
