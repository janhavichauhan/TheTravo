import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Edit3, Camera } from 'lucide-react-native';
import CustomInput from '../components/CustomInput';
import { COLORS, IMAGES } from '../constants/theme';

const ProfileScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft color="white" size={20} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile</Text>

        <TouchableOpacity style={styles.iconBtn}>
          <Edit3 color={COLORS.primary} size={18} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatarWrapper}>
          <Image source={{ uri: IMAGES.SHOE }} style={styles.avatar} />
          <TouchableOpacity style={styles.cameraBtn}>
            <Camera color="white" size={16} />
          </TouchableOpacity>
        </View>

        <Text style={styles.userName}>Alisson Becker</Text>
        <Text style={styles.userEmail}>alissonbecker@gmail.com</Text>

        <View style={styles.form}>
          <CustomInput
            label="Full Name"
            placeholder="Alisson Becker"
          />
          <CustomInput
            label="Email Address"
            placeholder="alissonbecker@gmail.com"
            keyboardType="email-address"
          />
          <CustomInput
            label="Password"
            placeholder="••••••••"
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  iconBtn: {
    backgroundColor: COLORS.card,
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileCard: {
    backgroundColor: COLORS.card,
    borderRadius: 26,
    padding: 22,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 10,
  },

  avatarWrapper: {
    position: 'relative',
    marginBottom: 18,
  },

  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },

  cameraBtn: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: COLORS.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.card,
  },

  userName: {
    color: 'white',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 6,
  },

  userEmail: {
    color: COLORS.textGrey,
    fontSize: 14,
    marginBottom: 22,
  },

  form: {
    width: '100%',
  },

  saveBtn: {
    backgroundColor: COLORS.primary,
    width: '100%',
    paddingVertical: 16,
    borderRadius: 20,
    marginTop: 28,
    alignItems: 'center',
  },

  saveBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});

export default ProfileScreen;
