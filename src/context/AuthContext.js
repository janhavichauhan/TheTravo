import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabase'; // Make sure this path points to your supabase.js config
import { storeUserSession, getUserSession, clearUserSession } from '../utils/session';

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
  const [isLoading, setIsLoading] = useState(true); // Replaces 'initializing' for clearer flow

  // 1. Auto-Login Logic (Check AsyncStorage on App Launch)
  useEffect(() => {
    const checkSession = async () => {
      try {
        console.log('🔍 AUTH: Checking for local session...');
        const savedUser = await getUserSession();
        
        if (savedUser) {
          console.log('✅ AUTH: Local session found. Auto-logging in:', savedUser.email);
          setUser(savedUser);
        } else {
          console.log('ℹ️ AUTH: No local session found.');
        }
      } catch (error) {
        console.error('❌ AUTH: Session check failed', error);
      } finally {
        setIsLoading(false); // Stop the splash screen
      }
    };

    checkSession();
  }, []);

  // 2. Login function
  const login = async (email, password) => {
    try {
      setIsLoading(true);
      console.log('LOG Attempting to login user:', email);
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) throw error;

      if (data.user) {
        console.log('LOG Login successful');
        
        // Save to State
        setUser(data.user);
        
        // Save to AsyncStorage (Assignment Constraint)
        await storeUserSession(data.user);
        
        return { success: true };
      }
    } catch (error) {
      console.error('LOG Login error:', error.message);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Register function
  const register = async (email, password, displayName) => {
    try {
      setIsLoading(true);
      console.log('LOG Attempting to register user:', email);
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: displayName }, // Supabase stores metadata here
        },
      });
      
      if (error) throw error;

      if (data.user) {
        console.log('LOG Registration successful');
        
        // Note: By default Supabase might require email confirmation.
        // If "Enable Confirm Email" is OFF in dashboard, this logs them in.
        setUser(data.user);
        await storeUserSession(data.user);

        return { success: true };
      }
    } catch (error) {
      console.error('LOG Registration error:', error.message);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  // 4. Logout function
  const logout = async () => {
    try {
      setIsLoading(true);
      
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      console.log('LOG Logout successful');
      
      // Clear State
      setUser(null);
      
      // Clear AsyncStorage (Assignment Constraint)
      await clearUserSession();
      
      return { success: true };

    } catch (error) {
      console.error('LOG Logout error:', error.message);
      return { success: false, error: 'Logout failed. Please try again.' };
    } finally {
      setIsLoading(false);
    }
  };

  // Context value
  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
