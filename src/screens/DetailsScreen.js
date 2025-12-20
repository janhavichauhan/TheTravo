import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView 
} from 'react-native';
import { ChevronLeft, ShoppingBag } from 'lucide-react-native';
import { COLORS, IMAGES } from '../constants/theme';

const DetailsScreen = ({ navigation }) => {
  const [selectedSize, setSelectedSize] = useState(40);
  const sizes = [38, 39, 40, 41, 42, 43];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={styles.iconBtn}
        >
          <ChevronLeft color="white" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Men's Shoes</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <ShoppingBag color="white" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Showcase */}
        <View style={styles.imageSection}>
          <Image 
            source={{ uri: IMAGES.SHOE }} 
            style={styles.mainImage} 
            resizeMode="contain" 
          />
          {/* 360 Degree Indicator Ring */}
          <View style={styles.rotationRing}>
             <View style={styles.sliderDot} />
             <View style={styles.rotationControl}>
                <Text style={{color: 'white', fontSize: 10}}>◀ ▶</Text>
             </View>
          </View>
        </View>

        {/* Info Card - Dark Blue Section */}
        <View style={styles.detailsCard}>
          <Text style={styles.bestSellerTag}>BEST SELLER</Text>
          <Text style={styles.productTitle}>Nike Air Jordan</Text>
          <Text style={styles.priceText}>$967.800</Text>
          
          <Text style={styles.descriptionText}>
            Air Jordan is an American brand of basketball shoes athletic, casual, and style clothing produced by Nike. Created for former Hall of Fame basketball player Michael Jordan...
          </Text>

          {/* Gallery Small Previews */}
          <Text style={styles.sectionLabel}>Gallery</Text>
          <View style={styles.galleryRow}>
            {[1, 2, 3].map((_, i) => (
              <View key={i} style={styles.galleryItem}>
                <Image 
                  source={{ uri: IMAGES.SHOE }} 
                  style={styles.galleryImg} 
                  resizeMode="contain"
                />
              </View>
            ))}
          </View>

          {/* Size Selector */}
          <View style={styles.sizeHeader}>
            <Text style={styles.sectionLabel}>Size</Text>
            <View style={styles.unitRow}>
              <Text style={styles.unitActive}>EU</Text>
              <Text style={styles.unitInactive}>US</Text>
              <Text style={styles.unitInactive}>UK</Text>
            </View>
          </View>

          <View style={styles.sizeGrid}>
            {sizes.map((size) => (
              <TouchableOpacity 
                key={size} 
                onPress={() => setSelectedSize(size)}
                style={[
                  styles.sizeCircle, 
                  selectedSize === size && styles.activeSizeCircle
                ]}
              >
                <Text style={[
                  styles.sizeText, 
                  selectedSize === size && styles.activeSizeText
                ]}>{size}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Floating Price Bar */}
      <View style={styles.bottomNav}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.finalPrice}>$967.800</Text>
        </View>
        <TouchableOpacity style={styles.cartBtn}>
          <Text style={styles.cartBtnText}>Add To Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20,
    paddingVertical: 15 
  },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '600' },
  iconBtn: { backgroundColor: COLORS.card, padding: 10, borderRadius: 25 },
  
  imageSection: { alignItems: 'center', marginVertical: 20 },
  mainImage: { width: '100%', height: 220 },
  rotationRing: { 
    width: '80%', 
    height: 40, 
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.2)', 
    borderRadius: 50, 
    marginTop: -20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  rotationControl: { 
    backgroundColor: COLORS.primary, 
    width: 40, 
    height: 25, 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },

  detailsCard: { 
    backgroundColor: COLORS.card, 
    borderTopLeftRadius: 35, 
    borderTopRightRadius: 35, 
    padding: 25, 
    paddingBottom: 120 
  },
  bestSellerTag: { color: COLORS.primary, fontWeight: 'bold', fontSize: 12, marginBottom: 8 },
  productTitle: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  priceText: { color: 'white', fontSize: 22, marginVertical: 8, fontWeight: '600' },
  descriptionText: { color: COLORS.textGrey, lineHeight: 22, marginBottom: 20 },
  
  sectionLabel: { color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  galleryRow: { flexDirection: 'row', gap: 15, marginBottom: 25 },
  galleryItem: { backgroundColor: COLORS.input, padding: 10, borderRadius: 15 },
  galleryImg: { width: 50, height: 40 },

  sizeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  unitRow: { flexDirection: 'row', gap: 10 },
  unitActive: { color: 'white', fontWeight: 'bold' },
  unitInactive: { color: COLORS.textGrey },

  sizeGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  sizeCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.input, justifyContent: 'center', alignItems: 'center' },
  activeSizeCircle: { backgroundColor: COLORS.primary },
  sizeText: { color: COLORS.textGrey, fontWeight: 'bold' },
  activeSizeText: { color: 'white' },

  bottomNav: { 
    position: 'absolute', 
    bottom: 0, 
    width: '100%', 
    backgroundColor: COLORS.card, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 25,
    borderTopWidth: 1,
    borderColor: '#2D3748'
  },
  priceLabel: { color: COLORS.textGrey, fontSize: 14 },
  finalPrice: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  cartBtn: { backgroundColor: COLORS.primary, paddingVertical: 15, paddingHorizontal: 35, borderRadius: 30 },
  cartBtnText: { color: 'white', fontWeight: 'bold' }
});

export default DetailsScreen;