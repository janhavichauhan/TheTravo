import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/theme';

export const ProductCard = ({ item, onPress, fullWidth = false }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[styles.card, fullWidth && styles.cardFull]}
      onPress={onPress}
    >
      {/* Image */}
      <View style={[styles.imageWrap, fullWidth && styles.imageWrapFull]}>
        <Image source={{ uri: item.image }} style={styles.img} />
        <View style={styles.tagWrap}>
          <Text style={styles.tag}>BEST SELLER</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {item.name}
        </Text>

        <View style={styles.row}>
          <Text style={styles.price}>${item.price}</Text>
          <View style={styles.ratingWrap}>
            <Text style={styles.rating}>★ 4.8</Text>
          </View>
        </View>
      </View>

      {/* Add button */}
      <TouchableOpacity style={styles.addBtn}>
        <Text style={styles.addBtnText}>＋</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    overflow: 'hidden',
    position: 'relative',
    width: '48%',
    marginBottom: 20,
    marginHorizontal: 8,
    

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 14,
    elevation: 6,
  },

  imageWrap: {
    height: 145,
    backgroundColor: 'rgba(255,255,255,0.04)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },

  imageWrapFull: {
    height: 260,
  },

  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },

  tagWrap: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  tag: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '700',
  },

  content: {
    padding: 14,
  },

  title: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
    lineHeight: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  price: {
    color: 'white',
    fontSize: 18,
    fontWeight: '800',
  },

  ratingWrap: {
    backgroundColor: COLORS.input,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },

  rating: {
    color: COLORS.textGrey,
    fontSize: 12,
    fontWeight: '600',
  },

  addBtn: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: COLORS.primary,
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  addBtnText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
  },

  cardFull: {
    borderRadius: 18,
  },
});
