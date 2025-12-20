import { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { Search } from 'lucide-react-native';
import { HomeHeader } from '../components/HomeHeader';
import { CategoryList } from '../components/CategoryList';
import { ProductCard } from '../components/ProductCard';
import { COLORS, IMAGES } from '../constants/theme';
import { productService } from '../services/productService';

const HomeScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Setup real-time listener for products
  useEffect(() => {
    console.log('\n🏠 HOME SCREEN: Setting up real-time product listener...\n');
    
    let unsubscribe;
    
    try {
      // Subscribe to real-time updates
      unsubscribe = productService.subscribeToProducts((fetchedProducts) => {
        console.log('🔄 HOME SCREEN: Real-time update received!');
        console.log('📊 Products count:', fetchedProducts.length);
        
        // Transform Firestore data to match UI expectations
        const transformedProducts = fetchedProducts.map(product => ({
          id: product.id,
          name: product.title,
          price: product.price?.toFixed(2) || '0.00',
          image: IMAGES.SHOE, // Using placeholder image
          description: product.description,
          status: product.status,
          brand: product.brand,
          category: product.category,
        }));
        
        setProducts(transformedProducts);
        setLoading(false);
        setError(null);
        
        console.log('✅ HOME SCREEN: UI updated with', transformedProducts.length, 'products\n');
      });
      
    } catch (err) {
      console.error('❌ HOME SCREEN: Error setting up listener:', err);
      setError('Failed to connect to database');
      setLoading(false);
    }
    
    // Cleanup listener on unmount
    return () => {
      if (unsubscribe) {
        console.log('🔌 HOME SCREEN: Disconnecting real-time listener\n');
        unsubscribe();
      }
    };
  }, []);

  // Manual refresh function
  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      console.log('\n🔄 HOME SCREEN: Manual refresh triggered...\n');
      
      const fetchedProducts = await productService.getAllProducts();
      
      const transformedProducts = fetchedProducts.map(product => ({
        id: product.id,
        name: product.title,
        price: product.price?.toFixed(2) || '0.00',
        image: IMAGES.SHOE,
        description: product.description,
        status: product.status,
        brand: product.brand,
        category: product.category,
      }));
      
      setProducts(transformedProducts);
      setError(null);
      
      console.log('✅ HOME SCREEN: Manual refresh complete!\n');
      
    } catch (err) {
      console.error('❌ HOME SCREEN: Refresh error:', err);
      setError('Failed to refresh products');
    } finally {
      setRefreshing(false);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={products.length > 1 ? styles.row : null}
        contentContainerStyle={styles.list}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() => navigation.navigate('Details', { product: item })}
          />
        )}
        ListHeaderComponent={
          <>
            <HomeHeader />

            {/* Search */}
            <View style={styles.searchBar}>
              <Search color={COLORS.textGrey} size={18} />
              <Text style={styles.searchText}>Search for products</Text>
            </View>

            <CategoryList />

            {/* Featured Banner */}
            <TouchableOpacity style={styles.heroCard} activeOpacity={0.9}>
              <View>
                <Text style={styles.heroTag}>
                  {loading ? 'CONNECTING...' : 'LIVE DATA 🔴'}
                </Text>
                <Text style={styles.heroTitle}>Firestore Products</Text>
                <Text style={styles.heroSubtitle}>
                  {loading ? 'Connecting to database...' : 'Real-time updates enabled'}
                </Text>
              </View>
              <Image source={{ uri: IMAGES.SHOE }} style={styles.heroImg} />
            </TouchableOpacity>

            {/* Error State */}
            {error && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>⚠️ {error}</Text>
                <TouchableOpacity style={styles.retryButton} onPress={handleRefresh}>
                  <Text style={styles.retryButtonText}>Retry</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {loading ? 'Loading Products...' : `Products (${products.length})`}
              </Text>
              <TouchableOpacity onPress={handleRefresh} disabled={refreshing}>
                <Text style={styles.seeAll}>
                  {refreshing ? 'Refreshing...' : 'Refresh'}
                </Text>
              </TouchableOpacity>
            </View>

            {loading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Fetching from Firestore...</Text>
                <Text style={styles.loadingSubtext}>Setting up real-time connection</Text>
              </View>
            )}
          </>
        }
        ListFooterComponent={
          !loading && products.length > 0 ? (
            <>
              <View style={[styles.section, { marginTop: 30 }]}>
                <Text style={styles.sectionTitle}>Database Status</Text>
                <TouchableOpacity onPress={() => console.log('Products:', products)}>
                  <Text style={styles.seeAll}>View Console</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity 
                style={styles.arrivalCard} 
                activeOpacity={0.9}
                onPress={() => navigation.navigate('AddProduct')}
              >
                <View>
                  <Text style={styles.arrivalTag}>FIRESTORE</Text>
                  <Text style={styles.arrivalTitle}>Live Connection</Text>
                  <Text style={styles.arrivalPrice}>✓ Real-time Updates</Text>
                </View>
                <Image source={{ uri: IMAGES.SHOE }} style={styles.arrivalImg} />
              </TouchableOpacity>
            </>
          ) : null
        }
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>📦</Text>
              <Text style={styles.emptyText}>No products found</Text>
              <Text style={styles.emptySubtext}>
                {error 
                  ? 'Unable to load products. Check your connection.' 
                  : 'Add your first product to get started'}
              </Text>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={() => navigation.navigate('AddProduct')}
              >
                <Text style={styles.addButtonText}>+ Add Product</Text>
              </TouchableOpacity>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  list: {
    padding: 20,
    paddingBottom: 140,
  },

  row: {
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  /* Search */
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.input,
    paddingHorizontal: 18,
    height: 54,
    borderRadius: 18,
    marginVertical: 16,
    gap: 10,
  },

  searchText: {
    color: COLORS.textGrey,
    fontSize: 15,
  },

  /* Hero Banner */
  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 26,
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },

  heroTag: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },

  heroTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: '800',
  },

  heroSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
    fontSize: 14,
  },

  heroImg: {
    width: 130,
    height: 90,
    resizeMode: 'contain',
  },

  /* Section */
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  sectionTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '800',
  },

  seeAll: {
    color: COLORS.primary,
    fontWeight: '600',
  },

  /* Arrival */
  arrivalCard: {
    backgroundColor: COLORS.card,
    padding: 22,
    borderRadius: 26,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  arrivalTag: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },

  arrivalTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '800',
  },

  arrivalPrice: {
    color: 'white',
    fontSize: 16,
    marginTop: 6,
  },

  arrivalImg: {
    width: 120,
    height: 80,
    resizeMode: 'contain',
  },

  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },

  loadingText: {
    color: COLORS.textGrey,
    fontSize: 14,
    marginTop: 12,
  },

  loadingSubtext: {
    color: COLORS.textGrey,
    fontSize: 12,
    marginTop: 4,
    opacity: 0.7,
  },

  errorContainer: {
    backgroundColor: 'rgba(244, 67, 54, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(244, 67, 54, 0.3)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    alignItems: 'center',
  },

  errorText: {
    color: '#FF6B6B',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },

  retryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
  },

  retryButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },

  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },

  emptyText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },

  emptySubtext: {
    color: COLORS.textGrey,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },

  addButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 14,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default HomeScreen;
