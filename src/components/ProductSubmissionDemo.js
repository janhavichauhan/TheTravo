import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { COLORS } from '../constants/theme';

const ProductSubmissionDemo = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No products submitted yet</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📦 Submitted Products ({products.length})</Text>
      {products.map((product, index) => (
        <View key={product.id} style={styles.productCard}>
          <View style={styles.productHeader}>
            <Text style={styles.productTitle}>{product.title}</Text>
            <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
          </View>
          
          <Text style={styles.productDescription}>{product.description}</Text>
          
          {product.imageUri && (
            <Image source={{ uri: product.imageUri }} style={styles.productImage} />
          )}
          
          <View style={styles.productMeta}>
            <Text style={styles.metaText}>Status: {product.status}</Text>
            <Text style={styles.metaText}>Created: {new Date(product.createdAt).toLocaleString()}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: COLORS.background,
  },
  
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
    textAlign: 'center',
  },
  
  emptyText: {
    color: COLORS.textGrey,
    textAlign: 'center',
    fontSize: 16,
    marginTop: 50,
  },
  
  productCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  productTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  
  productDescription: {
    color: COLORS.textGrey,
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  
  productImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginBottom: 12,
  },
  
  productMeta: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 8,
  },
  
  metaText: {
    color: COLORS.textGrey,
    fontSize: 12,
    marginBottom: 2,
  },
});

export default ProductSubmissionDemo;