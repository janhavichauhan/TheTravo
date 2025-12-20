import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import { authService } from '../services/authService';

// Create Auth Context
const AuthContext = createContext({});

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [initializing, setInitializing] = useState(true);

  // Auth state change listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // User is signed in
        const userData = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          emailVerified: firebaseUser.emailVerified,
          photoURL: firebaseUser.photoURL,
        };
        
        setUser(userData);
        console.log('LOG  Auth state changed: User:', userData.uid);
      } else {
        // User is signed out
        setUser(null);
        console.log('LOG  Auth state changed: No user');
      }
      
      if (initializing) {
        setInitializing(false);
      }
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => {
      unsubscribe();
    };
  }, [initializing]);

  // Login function
  const login = async (email, password) => {
    try {
      setLoading(true);
      console.log('LOG  Attempting to login user:', email);
      
      const result = await authService.signInUser(email, password);
      
      if (result.success) {
        console.log('LOG  Login successful');
        // User state will be updated by onAuthStateChanged listener
        return { success: true };
      } else {
        return { success: false, error: result.error };
      }
      
    } catch (error) {
      console.error('LOG  Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const register = async (email, password, displayName) => {
    try {
      setLoading(true);
      console.log('LOG  Attempting to register user:', email);
      
      const result = await authService.registerUser(email, password, displayName);
      
      if (result.success) {
        console.log('LOG  Registration successful');
        // User state will be updated by onAuthStateChanged listener
        return { success: true };
      } else {
        return { success: false, error: result.error };
      }
      
    } catch (error) {
      console.error('LOG  Registration error:', error);
      return { success: false, error: 'Registration failed. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      setLoading(true);
      
      const result = await authService.signOutUser();
      
      if (result.success) {
        console.log('LOG  Logout successful');
        // User state will be updated by onAuthStateChanged listener
        return { success: true };
      } else {
        return { success: false, error: result.error };
      }
      
    } catch (error) {
      console.error('LOG  Logout error:', error);
      return { success: false, error: 'Logout failed. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  // Reset password function
  const resetPassword = async (email) => {
    try {
      console.log('\n🔐 AUTH CONTEXT: Attempting password reset...');
      console.log('📧 Email:', email);
      
      const result = await authService.resetPassword(email);
      
      if (result.success) {
        console.log('✅ AUTH CONTEXT: Password reset email sent!');
        return { success: true };
      } else {
        console.log('❌ AUTH CONTEXT: Password reset failed -', result.error);
        return { success: false, error: result.error };
      }
      
    } catch (error) {
      console.error('❌ AUTH CONTEXT: Password reset error:', error);
      return { success: false, error: 'Password reset failed. Please try again.' };
    }
  };

  // Context value
  const value = {
    user,
    loading,
    initializing,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};