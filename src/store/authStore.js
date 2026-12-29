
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

  // Fetch the currently authenticated user.
  fetchCurrentUser: async () => {
    // No session exists: finish initialization immediately.
    if (!tokens.hasSession()) {
      set({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      });

      return null;
    }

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

      set({
        isLoading: false,
        isAuthenticated: tokens.hasSession(),
      });

      return null;

    } catch (error) {
      console.error('Fetch user error:', {
        status: error.response?.status,
        message: error.message,
        url: error.config?.url,
      });

      if (error.response?.status === 401) {
        tokens.clear();

        localStorage.removeItem('user');

        set({
          user: null,
          isLoading: false,
          isAuthenticated: false,
        });
      } else {
        // Do not automatically log out on network/server errors.
        set({
          isLoading: false,
          isAuthenticated: tokens.hasSession(),
        });
      }

      return null;
    }
  },

  // Set user after successful sign-in.
  setUser: (userData) => {
    try {
      localStorage.setItem(
        'user',
        JSON.stringify(userData)
      );
    } catch (error) {
      console.error('Unable to save user:', error);
    }

    set({
      user: userData,
      isAuthenticated: true,
      isLoading: false,
    });
  },

  // Update selected user properties.
  updateUser: (updates) => {
    const currentUser = get().user;

    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        ...updates,
      };

      try {
        localStorage.setItem(
          'user',
          JSON.stringify(updatedUser)
        );
      } catch (error) {
        console.error('Unable to update stored user:', error);
      }

      set({ user: updatedUser });
    }
  },

  // Refresh user profile.
  refreshUser: async () => {
    try {
      const response = await api.get('/users/me');

      if (response.data) {
        try {
          localStorage.setItem(
            'user',
            JSON.stringify(response.data)
          );
        } catch (error) {
          console.error('Unable to save refreshed user:', error);
        }

        set({
          user: response.data,
          isAuthenticated: true,
          isLoading: false,
        });

        return response.data;
      }

    } catch (error) {
      console.error('Refresh user error:', {
        status: error.response?.status,
        message: error.message,
        url: error.config?.url,
      });
    }

    return null;
  },

  // Log out the current user.
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout request error:', error);
    } finally {
      tokens.clear();

      try {
        localStorage.removeItem('user');
      } catch (error) {
        console.error('Unable to remove stored user:', error);
      }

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
