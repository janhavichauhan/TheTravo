import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Menu, MapPin, ShoppingBag } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

export const HomeHeader = () => (
  <View style={styles.container}>
    <TouchableOpacity style={styles.iconBtn}>
      <Menu color="white" size={20} />
    </TouchableOpacity>

    <View style={styles.locationContainer}>
      <Text style={styles.locLabel}>Store Location</Text>
      <View style={styles.row}>
        <MapPin color={COLORS.accent} size={14} />
        <Text style={styles.locValue}>Mondolibug, Sylhet</Text>
      </View>
    </View>

    <TouchableOpacity style={styles.iconBtn}>
      <ShoppingBag color="white" size={20} />
      <View style={styles.dot} />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },

  iconBtn: {
    backgroundColor: COLORS.card,
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  locationContainer: {
    flex: 1,
    alignItems: 'center',
  },

  locLabel: {
    color: COLORS.textGrey,
    fontSize: 12,
    marginBottom: 2,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  locValue: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
  },

  dot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
  },
});
