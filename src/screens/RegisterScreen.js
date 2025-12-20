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
  TextInput,
  Dimensions,
} from 'react-native';
import { ChevronLeft, Eye, EyeOff, Mail, User, Lock } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

const { width, height } = Dimensions.get('window');

const Input = ({
  icon: Icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
}) => {
  const [secure, setSecure] = useState(!!secureTextEntry);

  return (
    <View style={styles.inputWrapper}>
      <Icon color={COLORS.textGrey} size={18} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textGrey}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secure}
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
      />
      {secureTextEntry && (
        <TouchableOpacity onPress={() => setSecure(!secure)}>
          {secure ? (
            <Eye color={COLORS.textGrey} size={18} />
          ) : (
            <EyeOff color={COLORS.textGrey} size={18} />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const validateEmail = (e) => /\S+@\S+\.\S+/.test(e);

  const handleRegister = () => {
    if (!name || !email || !password) {
      Alert.alert('Validation', 'Please fill all fields');
      return;
    }
    if (!validateEmail(email)) {
      Alert.alert('Validation', 'Invalid email address');
      return;
    }
    navigation.navigate('Main');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          
          {/* HERO SECTION */}
          <View style={styles.hero}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
              <ChevronLeft color="white" size={22} />
            </TouchableOpacity>

            <Text style={styles.heroTitle}>Create Account</Text>
            <Text style={styles.heroSubtitle}>
              Start your journey with premium footwear
            </Text>
          </View>

          {/* FORM CARD */}
          <View style={styles.card}>
            <Input
              icon={User}
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
            />

            <Input
              icon={Mail}
              placeholder="Email Address"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            <Input
              icon={Lock}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity style={styles.primaryBtn} onPress={handleRegister}>
              <Text style={styles.primaryBtnText}>Create Account</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.googleBtn}>
              <Text style={styles.googleText}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
              <Text style={styles.footerText}>
                Already have an account?{' '}
                <Text style={styles.footerBold}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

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
    color: 'rgba(255,255,255,0.8)',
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

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 14,
    gap: 10,
  },

  input: {
    flex: 1,
    color: 'white',
    fontSize: 15,
  },

  primaryBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 18,
    marginTop: 10,
    alignItems: 'center',
  },

  primaryBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },

  googleBtn: {
    backgroundColor: COLORS.input,
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 12,
  },

  googleText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
  },

  footerText: {
    color: COLORS.textGrey,
    textAlign: 'center',
    marginTop: 18,
  },

  footerBold: {
    color: 'white',
    fontWeight: '700',
  },
});

export default RegisterScreen;
