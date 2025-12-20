import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';
import { COLORS } from '../constants/theme';

/**
 * Root Navigator that conditionally switches between
 * AuthNavigator (for unauthenticated users) and
 * AppNavigator (for authenticated users) based on auth state
 */
export default function RootNavigator() {
  const { user, isLoading } = useAuth();

  // 1. Show Splash/Loading Screen while checking AsyncStorage
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  // 2. Auto-Login Logic: If user exists, show App; else show Auth
  return (
    <NavigationContainer>
      {user ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background, // Matches your theme
  },
});
