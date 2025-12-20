import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { Search } from 'lucide-react-native';
import { HomeHeader } from '../components/HomeHeader';
import { CategoryList } from '../components/CategoryList';
import { ProductCard } from '../components/ProductCard';
import { COLORS, IMAGES } from '../constants/theme';

const products = [
  { id: '1', name: 'Nike Jordan', price: '493.00', image: IMAGES.SHOE },
  { id: '2', name: 'Nike Air Max', price: '897.99', image: IMAGES.SHOE },
  { id: '3', name: 'Nike React', price: '299.99', image: IMAGES.SHOE },
  { id: '4', name: 'Nike Zoom', price: '399.99', image: IMAGES.SHOE },
  { id: '5', name: 'Nike Pegasus', price: '199.99', image: IMAGES.SHOE },
];

const HomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() => navigation.navigate('Details')}
          />
        )}
        ListHeaderComponent={
          <>
            <HomeHeader />

            {/* Search */}
            <View style={styles.searchBar}>
              <Search color={COLORS.textGrey} size={18} />
              <Text style={styles.searchText}>Search for shoes</Text>
            </View>

            <CategoryList />

            {/* Featured Banner */}
            <TouchableOpacity style={styles.heroCard} activeOpacity={0.9}>
              <View>
                <Text style={styles.heroTag}>TRENDING NOW</Text>
                <Text style={styles.heroTitle}>Nike Air Zoom</Text>
                <Text style={styles.heroSubtitle}>Lightweight & Comfortable</Text>
              </View>
              <Image source={{ uri: IMAGES.SHOE }} style={styles.heroImg} />
            </TouchableOpacity>

            {/* Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Popular Shoes</Text>
              <Text style={styles.seeAll}>See all</Text>
            </View>
          </>
        }
        ListFooterComponent={
          <>
            <View style={[styles.section, { marginTop: 30 }]}>
              <Text style={styles.sectionTitle}>New Arrivals</Text>
              <Text style={styles.seeAll}>See all</Text>
            </View>

            <TouchableOpacity style={styles.arrivalCard} activeOpacity={0.9}>
              <View>
                <Text style={styles.arrivalTag}>BEST CHOICE</Text>
                <Text style={styles.arrivalTitle}>Nike Air Jordan</Text>
                <Text style={styles.arrivalPrice}>$849.69</Text>
              </View>
              <Image source={{ uri: IMAGES.SHOE }} style={styles.arrivalImg} />
            </TouchableOpacity>
          </>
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
});

export default HomeScreen;
