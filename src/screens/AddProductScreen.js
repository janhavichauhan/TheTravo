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
  Image,
} from 'react-native';
import {
  ChevronLeft,
  Image as ImageIcon,
  Tag,
  DollarSign,
} from 'lucide-react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import * as ImagePicker from 'expo-image-picker';
import { COLORS } from '../constants/theme';

const { height } = Dimensions.get('window');

// Validation Schema using Yup
const validationSchema = Yup.object().shape({
  title: Yup.string()
    .required('Product title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(50, 'Title must be less than 50 characters'),
  description: Yup.string()
    .required('Product description is required')
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be less than 500 characters'),
  price: Yup.number()
    .required('Product price is required')
    .positive('Price must be a positive number')
    .min(0.01, 'Price must be at least $0.01')
    .max(999999, 'Price must be less than $999,999'),
});

const AddProductScreen = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [submittedProducts, setSubmittedProducts] = useState([]);

  // Function to pick image from gallery
  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Please grant camera roll permissions to upload images.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0]);
        console.log('✅ Image selected:', result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image. Please try again.');
      console.error('❌ Image picker error:', error);
    }
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      console.log('📝 Form Submission Started...');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      
      // Prepare product data object
      const productData = {
        id: Date.now().toString(), // Generate unique ID
        title: values.title.trim(),
        description: values.description.trim(),
        price: parseFloat(values.price),
        imageUri: selectedImage ? selectedImage.uri : null,
        imageName: selectedImage ? selectedImage.fileName || 'product-image.jpg' : 'No image',
        status: 'active',
        createdAt: new Date().toISOString(),
      };
      
      // Log product data to console
      console.log('📦 Product Data Collected:');
      console.log('   Title:', productData.title);
      console.log('   Description:', productData.description);
      console.log('   Price: $', productData.price.toFixed(2));
      console.log('   Image:', productData.imageName);
      console.log('   Status:', productData.status);
      console.log('   Created At:', productData.createdAt);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Add to local state (simulating database storage)
      setSubmittedProducts(prev => [...prev, productData]);
      
      console.log('✅ Product added to local state successfully!');
      console.log('📊 Total products in local state:', submittedProducts.length + 1);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      
      // Show success message
      Alert.alert(
        '✅ Success!',
        `Product "${productData.title}" has been added successfully!\n\nPrice: $${productData.price.toFixed(2)}\n\nCheck console for full details.`,
        [
          {
            text: 'View Console',
            onPress: () => {
              console.log('📋 All Submitted Products:', submittedProducts);
            },
          },
          {
            text: 'Add Another',
            onPress: () => {
              resetForm();
              setSelectedImage(null);
            },
          },
          {
            text: 'Go Back',
            onPress: () => {
              resetForm();
              setSelectedImage(null);
              navigation.goBack();
            },
            style: 'cancel',
          },
        ]
      );
      
    } catch (error) {
      console.error('❌ Submit error:', error);
      Alert.alert(
        '❌ Error',
        'Failed to submit product. Please try again.\n\nError: ' + error.message
      );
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
            initialValues={{
              title: '',
              description: '',
              price: '',
            }}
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

                {/* Upload Box - Functional Image Picker */}
                <TouchableOpacity 
                  style={styles.uploadBox} 
                  activeOpacity={0.85}
                  onPress={pickImage}
                >
                  {selectedImage ? (
                    <View style={styles.imagePreviewContainer}>
                      <Image 
                        source={{ uri: selectedImage.uri }} 
                        style={styles.imagePreview}
                      />
                      <Text style={styles.uploadTitle}>Image Selected</Text>
                      <Text style={styles.uploadSub}>Tap to change image</Text>
                    </View>
                  ) : (
                    <>
                      <ImageIcon color={COLORS.primary} size={28} />
                      <Text style={styles.uploadTitle}>Upload Image</Text>
                      <Text style={styles.uploadSub}>
                        Tap to select product image
                      </Text>
                    </>
                  )}
                </TouchableOpacity>

                {/* Submit Button */}
                <TouchableOpacity 
                  style={[
                    styles.submitBtn,
                    isSubmitting && styles.submitBtnDisabled
                  ]}
                  onPress={handleSubmit}
                  disabled={isSubmitting}
                >
                  <Text style={styles.submitText}>
                    {isSubmitting ? 'Processing...' : 'List Product'}
                  </Text>
                </TouchableOpacity>
                
                {/* Info Text */}
                <Text style={styles.infoText}>
                  💡 Form data will be logged to console (Firestore integration coming soon)
                </Text>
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

  imagePreviewContainer: {
    alignItems: 'center',
  },

  imagePreview: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginBottom: 8,
  },

  infoText: {
    color: COLORS.textGrey,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 12,
    fontStyle: 'italic',
  },
});

export default AddProductScreen;
