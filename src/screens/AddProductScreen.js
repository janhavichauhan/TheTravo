import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  ChevronLeft,
  Image as ImageIcon,
  Tag,
  DollarSign,
  Ruler,
} from 'lucide-react-native';
import { COLORS } from '../constants/theme';

const { height } = Dimensions.get('window');

const AddProductScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          
          {/* HERO */}
          <View style={styles.hero}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
            >
              <ChevronLeft color="white" size={22} />
            </TouchableOpacity>

            <Text style={styles.heroTitle}>Add Product</Text>
            <Text style={styles.heroSubtitle}>
              List your product and reach more customers
            </Text>
          </View>

          {/* FORM CARD */}
          <View style={styles.card}>
            <View style={styles.inputWrap}>
              <Tag color={COLORS.textGrey} size={18} />
              <TextInput
                style={styles.input}
                placeholder="Product name"
                placeholderTextColor={COLORS.textGrey}
              />
            </View>

            <View style={[styles.inputWrap, styles.textAreaWrap]}>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Product description"
                placeholderTextColor={COLORS.textGrey}
                multiline
              />
            </View>

            <View style={styles.inputWrap}>
              <DollarSign color={COLORS.textGrey} size={18} />
              <TextInput
                style={styles.input}
                placeholder="Product price"
                placeholderTextColor={COLORS.textGrey}
                keyboardType="numeric"
              />
            </View>

            {/* Upload Box */}
            <TouchableOpacity style={styles.uploadBox} activeOpacity={0.85}>
              <ImageIcon color={COLORS.primary} size={28} />
              <Text style={styles.uploadTitle}>Upload Image</Text>
              <Text style={styles.uploadSub}>
                Tap to select product image
              </Text>
            </TouchableOpacity>

            <View style={styles.inputWrap}>
              <Ruler color={COLORS.textGrey} size={18} />
              <TextInput
                style={styles.input}
                placeholder="Product size"
                placeholderTextColor={COLORS.textGrey}
              />
            </View>

            <TouchableOpacity style={styles.submitBtn}>
              <Text style={styles.submitText}>List Product</Text>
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
    height: height * 0.32,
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
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 6,
  },

  heroSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 15,
    maxWidth: '85%',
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

  inputWrap: {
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

  textAreaWrap: {
    height: 120,
    alignItems: 'flex-start',
    paddingTop: 14,
  },

  textArea: {
    textAlignVertical: 'top',
  },

  uploadBox: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
    borderRadius: 18,
    paddingVertical: 24,
    alignItems: 'center',
    marginBottom: 18,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },

  uploadTitle: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
  },

  uploadSub: {
    color: COLORS.textGrey,
    fontSize: 13,
    marginTop: 4,
  },

  submitBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 6,
  },

  submitText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default AddProductScreen;
