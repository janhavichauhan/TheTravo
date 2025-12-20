import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { ChevronLeft, Mail, Lock } from 'lucide-react-native';
import CustomInput from '../components/CustomInput';
import { COLORS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';

const { height } = Dimensions.get('window');

export default function SignInScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, resetPassword, loading } = useAuth();

  const validateEmail = (e) => /\S+@\S+\.\S+/.test(e);

  const handleSignIn = async () => {
    // Input validation
    if (!email.trim()) {
      Alert.alert('Validation Error', 'Please enter your email address');
      return;
    }
    
    if (!validateEmail(email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address');
      return;
    }
    
    if (!password) {
      Alert.alert('Validation Error', 'Please enter your password');
      return;
    }

    const result = await login(email.trim(), password);
    
    if (!result.success) {
      Alert.alert('Sign In Failed', result.error);
    }
    // Navigation will be handled automatically by AuthContext state change
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Email Required', 'Please enter your email address first');
      return;
    }
    
    if (!validateEmail(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    const result = await resetPassword(email.trim());
    
    if (result.success) {
      Alert.alert(
        'Password Reset Email Sent',
        'Please check your email for password reset instructions.'
      );
    } else {
      Alert.alert('Reset Failed', result.error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          {/* HERO SECTION */}
          <View style={styles.hero}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
            >
              <ChevronLeft color="white" size={22} />
            </TouchableOpacity>

            <Text style={styles.heroTitle}>Welcome Back</Text>
            <Text style={styles.heroSubtitle}>
              Sign in to continue your journey
            </Text>
          </View>

          {/* FORM CARD */}
          <View style={styles.card}>
            <CustomInput
              label="Email Address"
              placeholder="john@gmail.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              leftIcon={Mail}
            />

            <CustomInput
              label="Password"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              leftIcon={Lock}
            />

            <TouchableOpacity
              activeOpacity={0.9}
              style={[styles.primaryBtn, loading && styles.primaryBtnDisabled]}
              onPress={handleSignIn}
              disabled={loading}
            >
              {loading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="small" color="white" />
                  <Text style={styles.primaryBtnText}>Signing In...</Text>
                </View>
              ) : (
                <Text style={styles.primaryBtnText}>Sign In</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleForgotPassword}
              style={styles.forgotPasswordBtn}
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('Register')}
              style={styles.footerWrap}
            >
              <Text style={styles.footerText}>
                Don’t have an account?{' '}
                <Text style={styles.footerBold}>Create one</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  hero: {
    height: height * 0.35,
    paddingHorizontal: 24,
    paddingTop: 24,
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  backBtn: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heroTitle: {
    color: 'white',
    fontSize: 34,
    fontWeight: '800',
    marginBottom: 8,
  },

  heroSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 15,
    maxWidth: '80%',
    lineHeight: 22,
  },

  card: {
    backgroundColor: COLORS.card,
    marginTop: -60,
    marginHorizontal: 20,
    padding: 22,
    borderRadius: 28,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },

  primaryBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 18,
    marginTop: 20,
    alignItems: 'center',
  },

  primaryBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },

  primaryBtnDisabled: {
    backgroundColor: COLORS.textGrey,
    opacity: 0.7,
  },

  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  forgotPasswordBtn: {
    marginTop: 16,
    alignItems: 'center',
  },

  forgotPasswordText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },

  footerWrap: {
    marginTop: 18,
    alignItems: 'center',
  },

  footerText: {
    color: COLORS.textGrey,
  },

  footerBold: {
    color: 'white',
    fontWeight: '700',
  },
});
