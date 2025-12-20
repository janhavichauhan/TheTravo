import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. Save the session
export const storeUserSession = async (userData) => {
  try {
    const jsonValue = JSON.stringify(userData);
    await AsyncStorage.setItem('user_session', jsonValue);
    console.log('✅ SESSION: User stored locally');
  } catch (e) {
    console.error('❌ SESSION: Error storing data', e);
  }
};

// 2. Get the session
export const getUserSession = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('user_session');
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('❌ SESSION: Error reading data', e);
    return null;
  }
};

// 3. Clear the session
export const clearUserSession = async () => {
  try {
    await AsyncStorage.removeItem('user_session');
    console.log('✅ SESSION: User cleared locally');
  } catch (e) {
    console.error('❌ SESSION: Error clearing data', e);
  }
};
