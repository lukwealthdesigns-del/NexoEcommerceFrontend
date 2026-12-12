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
    localStorage.getItem('access_token') ||
    localStorage.getItem('refresh_token') ||
    getStoredUser()
  ),

  // --------------------------------------------------
  // FETCH CURRENT USER / RESTORE SESSION
  // --------------------------------------------------

  fetchCurrentUser: async () => {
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
        // api.js has already attempted token refresh.
        // Only clear the session if authentication is still invalid.
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');

        set({
          user: null,
          isLoading: false,
          isAuthenticated: false,
        });
      } else {
        // Preserve the session during temporary network errors.
        set({
          isLoading: false,
          isAuthenticated: !!(
            localStorage.getItem('access_token') ||
            localStorage.getItem('refresh_token') ||
            get().user
          ),
        });
      }

      return null;
    }
  },

  // --------------------------------------------------
  // SIGN IN
  // --------------------------------------------------

  signin: async (email, password) => {
    set({ isLoading: true });

    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      const user = response.data.user;
      const accessToken = response.data.access_token;
      const refreshToken = response.data.refresh_token;

      if (!accessToken || !refreshToken) {
        throw new Error(
          'Login response is missing authentication tokens.'
        );
      }

      localStorage.setItem('access_token', accessToken);
      localStorage.setItem('refresh_token', refreshToken);

      if (user) {
        localStorage.setItem(
          'user',
          JSON.stringify(user)
        );
      }

      set({
        user: user || null,
        isLoading: false,
        isAuthenticated: true,
      });

      return {
        success: true,
        user,
      };

    } catch (error) {
      console.error('Login error:', error);

      set({ isLoading: false });

      return {
        success: false,
        error:
          error.response?.data?.detail ||
          error.message ||
          'Login failed. Please try again.',
      };
    }
  },

  // --------------------------------------------------
  // SET USER
  // --------------------------------------------------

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

  // --------------------------------------------------
  // UPDATE USER
  // --------------------------------------------------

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

  // --------------------------------------------------
  // REFRESH USER DETAILS
  // --------------------------------------------------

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

  // --------------------------------------------------
  // LOGOUT
  // --------------------------------------------------

  logout: async () => {
    try {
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
