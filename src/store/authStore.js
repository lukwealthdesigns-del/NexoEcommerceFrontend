// import { create } from 'zustand';
// import api from '../services/api';

// const useAuthStore = create((set, get) => ({
//   user: JSON.parse(localStorage.getItem('user') || 'null'),
//   isLoading: false,
//   isAuthenticated: !!localStorage.getItem('access_token'),

//   fetchCurrentUser: async () => {
//     const token = localStorage.getItem('access_token');
//     if (!token) {
//       set({ isLoading: false });
//       return;
//     }
    
//     set({ isLoading: true });
//     try {
//       const response = await api.get('/users/me');
//       if (response.data) {
//         localStorage.setItem('user', JSON.stringify(response.data));
//         set({ user: response.data, isLoading: false, isAuthenticated: true });
//       }
//     } catch (error) {
//       console.error('Fetch user error:', error);
//       set({ user: null, isLoading: false, isAuthenticated: false });
//     }
//   },

//   signin: async (email, password) => {
//     set({ isLoading: true });
//     try {
//       const response = await api.post('/auth/login', { email, password });
      
//       if (response.data.access_token) {
//         localStorage.setItem('access_token', response.data.access_token);
//         localStorage.setItem('user', JSON.stringify(response.data.user));
//         set({ 
//           user: response.data.user, 
//           isLoading: false, 
//           isAuthenticated: true 
//         });
//         return { success: true, user: response.data.user };
//       }
//     } catch (error) {
//       console.error('Login error:', error);
//       set({ isLoading: false });
//       return { success: false, error: error.response?.data?.detail || 'Login failed' };
//     }
//     return { success: false };
//   },

//   setUser: (userData) => {
//     localStorage.setItem('user', JSON.stringify(userData));
//     set({ user: userData, isAuthenticated: true });
//   },

//   updateUser: (updates) => {
//     const currentUser = get().user;
//     if (currentUser) {
//       const updatedUser = { ...currentUser, ...updates };
//       localStorage.setItem('user', JSON.stringify(updatedUser));
//       set({ user: updatedUser });
//     }
//   },

//   refreshUser: async () => {
//     const token = localStorage.getItem('access_token');
//     if (!token) return;
    
//     try {
//       const response = await api.get('/users/me');
//       if (response.data) {
//         localStorage.setItem('user', JSON.stringify(response.data));
//         set({ user: response.data, isAuthenticated: true });
//         return response.data;
//       }
//     } catch (error) {
//       console.error('Refresh user error:', error);
//     }
//     return null;
//   },

//   logout: () => {
//     localStorage.clear();
//     set({ user: null, isAuthenticated: false, isLoading: false });
//     window.location.href = '/signin';
//   },
// }));

// export { useAuthStore };

import { create } from 'zustand';
import api from '../services/api';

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
  isAuthenticated: !!(
    localStorage.getItem('access_token') || getStoredUser()
  ),

  fetchCurrentUser: async () => {
    set({ isLoading: true });

    try {
      // Allow the backend to authenticate using either the Bearer token
      // or the HTTP-only access-token cookie.
      const response = await api.get('/users/me');

      if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));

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
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');

        set({
          user: null,
          isLoading: false,
          isAuthenticated: false,
        });
      } else {
        // Preserve the existing session information during network errors.
        set({
          isLoading: false,
          isAuthenticated: !!(
            localStorage.getItem('access_token') || get().user
          ),
        });
      }

      return null;
    }
  },

  signin: async (email, password) => {
    set({ isLoading: true });

    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      const user = response.data.user;

      if (response.data.access_token) {
        localStorage.setItem(
          'access_token',
          response.data.access_token
        );
      }

      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      }

      set({
        user: user || null,
        isLoading: false,
        isAuthenticated: true,
      });

      return { success: true, user };
    } catch (error) {
      console.error('Login error:', error);

      set({ isLoading: false });

      return {
        success: false,
        error:
          error.response?.data?.detail ||
          'Login failed. Please try again.',
      };
    }
  },

  setUser: (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));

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

      localStorage.setItem('user', JSON.stringify(updatedUser));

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
      // Ask the backend to clear its HTTP-only authentication cookies.
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout request error:', error);
    } finally {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');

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
