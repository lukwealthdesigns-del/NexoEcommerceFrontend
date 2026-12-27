    

      

    

import { create } from 'zustand';
import api from '../services/api';
import { tokens } from '../lib/tokens';

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    return null;
  }
};

const useAuthStore = create((set, get) => ({
  user: getStoredUser(),
  isLoading: true,
  isAuthenticated: tokens.hasSession(),

  fetchCurrentUser: async () => {
    if (!tokens.hasSession()) return null;
    set({ isLoading: true });

    try {
      const response = await api.get('/users/me');

      if (response.data) {
        localStorage.setItem(
          'user',
          JSON.stringify(response.data)
        );

        set({
          user: response.data,
          isLoading: false,
          isAuthenticated: true,
        });

        return response.data;
      }

      set({ isLoading: false });
      return null;

    } catch (error) {
      console.error('Fetch user error:', error);

      if (error.response?.status === 401) {
        tokens.clear();

        set({
          user: null,
          isLoading: false,
          isAuthenticated: false,
        });
      } else {
        set({
          isLoading: false,
          isAuthenticated: tokens.hasSession(),
        });
      }

      return null;
    }
  },

  setUser: (userData) => {
    localStorage.setItem(
      'user',
      JSON.stringify(userData)
    );

    set({
      user: userData,
      isAuthenticated: true,
    });
  },

  updateUser: (updates) => {
    const currentUser = get().user;

    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        ...updates,
      };

      localStorage.setItem(
        'user',
        JSON.stringify(updatedUser)
      );

      set({ user: updatedUser });
    }
  },

  refreshUser: async () => {
    try {
      const response = await api.get('/users/me');

      if (response.data) {
        localStorage.setItem(
          'user',
          JSON.stringify(response.data)
        );

        set({
          user: response.data,
          isAuthenticated: true,
        });

        return response.data;
      }

    } catch (error) {
      console.error('Refresh user error:', error);
    }

    return null;
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout request error:', error);
    } finally {
      tokens.clear();

      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });

      window.location.href = '/signin';
    }
  },
}));

export { useAuthStore };
