import React, { useState } from 'react';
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
} from 'react-native';
import { ChevronLeft, Mail, Lock } from 'lucide-react-native';
import CustomInput from '../components/CustomInput';
import { COLORS } from '../constants/theme';

const { height } = Dimensions.get('window');

export default function SignInScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const validateEmail = (e) => /\S+@\S+\.\S+/.test(e);

  const handleSignIn = () => {
    if (!email.trim() || !password) {
      Alert.alert('Validation', 'Please fill all fields');
      return;
    }
    if (!validateEmail(email)) {
      Alert.alert('Validation', 'Please enter a valid email address');
      return;
    }
    navigation.navigate('Main');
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
              style={styles.primaryBtn}
              onPress={handleSignIn}
            >
              <Text style={styles.primaryBtnText}>Sign In</Text>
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
