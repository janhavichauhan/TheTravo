import React, { useState } from 'react';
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
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import {
  ChevronLeft,
  Tag,
  DollarSign,
  Camera,
  Image as ImageIcon,
  XCircle
} from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker'; // Import Image Picker
import { Formik } from 'formik';
import * as Yup from 'yup';
import { COLORS } from '../constants/theme';
import { productService } from '../services/productService';

const { height } = Dimensions.get('window');

// Updated Schema (Image is optional, but you can make it required if you want)
const validationSchema = Yup.object().shape({
  title: Yup.string()
    .required('Product title is required')
    .min(3, 'Title must be at least 3 characters'),
  description: Yup.string()
    .required('Product description is required')
    .min(10, 'Description must be at least 10 characters'),
  price: Yup.number()
    .required('Product price is required')
    .positive('Price must be a positive number'),
});

const AddProductScreen = ({ navigation }) => {
  const [imageUri, setImageUri] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);

  // 📸 Image Picker Logic
  const pickImage = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
        base64: true, // Crucial for Supabase Upload
      });

      if (!result.canceled) {
        setImageUri(result.assets[0].uri);
        setImageBase64(result.assets[0].base64);
      }
    } catch (error) {
      Alert.alert('Error', 'Could not pick image');
    }
  };

  // Remove Image Logic
  const removeImage = () => {
    setImageUri(null);
    setImageBase64(null);
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      console.log('📝 Form Submission Started...');

      const productData = {
        title: values.title.trim(),
        description: values.description.trim(),
        price: parseFloat(values.price),
        status: 'active',
        // imageBase64 is passed separately to the service
      };

      // Call Supabase Service
      await productService.addProduct(productData, imageBase64);

      Alert.alert(
        '✅ Success!',
        `Product "${productData.title}" added!`,
        [
          {
            text: 'Add Another',
            onPress: () => {
              resetForm();
              removeImage();
            },
          },
          {
            text: 'Go Back',
            onPress: () => {
              navigation.goBack();
            },
            style: 'cancel',
          },
        ]
      );

    } catch (error) {
      console.error('❌ Submit error:', error);
      Alert.alert('❌ Error', 'Failed to save product: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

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
          <Formik
            initialValues={{ title: '', description: '', price: '' }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              touched,
              isSubmitting,
            }) => (
              <View style={styles.card}>
                
                {/* 🖼️ IMAGE UPLOAD SECTION */}
                <View style={styles.imageSection}>
                  {imageUri ? (
                    <View style={styles.imagePreviewWrapper}>
                      <Image source={{ uri: imageUri }} style={styles.imagePreview} />
                      <TouchableOpacity style={styles.removeImageBtn} onPress={removeImage}>
                        <XCircle color="#FF6B6B" size={24} fill="white" />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity style={styles.uploadPlaceholder} onPress={pickImage}>
                      <Camera color={COLORS.textGrey} size={32} />
                      <Text style={styles.uploadText}>Tap to add image</Text>
                    </TouchableOpacity>
                  )}
                </View>

                {/* Product Title */}
                <View style={styles.inputWrap}>
                  <Tag color={COLORS.textGrey} size={18} />
                  <TextInput
                    style={styles.input}
                    placeholder="Product title"
                    placeholderTextColor={COLORS.textGrey}
                    value={values.title}
                    onChangeText={handleChange('title')}
                    onBlur={handleBlur('title')}
                  />
                </View>
                {touched.title && errors.title && (
                  <Text style={styles.errorText}>{errors.title}</Text>
                )}

                {/* Product Description */}
                <View style={[styles.inputWrap, styles.textAreaWrap]}>
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Product description"
                    placeholderTextColor={COLORS.textGrey}
                    multiline
                    value={values.description}
                    onChangeText={handleChange('description')}
                    onBlur={handleBlur('description')}
                  />
                </View>
                {touched.description && errors.description && (
                  <Text style={styles.errorText}>{errors.description}</Text>
                )}

                {/* Product Price */}
                <View style={styles.inputWrap}>
                  <DollarSign color={COLORS.textGrey} size={18} />
                  <TextInput
                    style={styles.input}
                    placeholder="Product price"
                    placeholderTextColor={COLORS.textGrey}
                    keyboardType="numeric"
                    value={values.price}
                    onChangeText={handleChange('price')}
                    onBlur={handleBlur('price')}
                  />
                </View>
                {touched.price && errors.price && (
                  <Text style={styles.errorText}>{errors.price}</Text>
                )}

                {/* Submit Button */}
                <TouchableOpacity 
                  style={[
                    styles.submitBtn,
                    isSubmitting && styles.submitBtnDisabled
                  ]}
                  onPress={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <View style={styles.submitBtnContent}>
                      <ActivityIndicator size="small" color="white" />
                      <Text style={[styles.submitText, { marginLeft: 10 }]}>
                        Uploading...
                      </Text>
                    </View>
                  ) : (
                    <Text style={styles.submitText}>List Product</Text>
                  )}
                </TouchableOpacity>
                
              </View>
            )}
          </Formik>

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
  
  /* IMAGE PICKER STYLES */
  imageSection: {
    marginBottom: 20,
    alignItems: 'center',
  },
  uploadPlaceholder: {
    width: '100%',
    height: 150,
    backgroundColor: COLORS.background,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.textGrey,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  uploadText: {
    color: COLORS.textGrey,
    fontSize: 14,
  },
  imagePreviewWrapper: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removeImageBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'white',
    borderRadius: 15,
  },

  /* INPUT STYLES */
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
  submitBtnDisabled: {
    backgroundColor: COLORS.textGrey,
    opacity: 0.7,
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    marginTop: -10,
    marginBottom: 10,
    marginLeft: 16,
    fontWeight: '500',
  },
  submitBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AddProductScreen;
