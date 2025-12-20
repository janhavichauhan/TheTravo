import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const categories = ['Nike', 'Puma', 'Adidas', 'Converse', 'Bags', 'Tents'];

export const CategoryList = () => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
    {categories.map((cat, index) => (
      <TouchableOpacity key={cat} style={[styles.btn, index === 0 && styles.activeBtn]}>
        <Text style={[styles.text, index === 0 && styles.activeText]}>{cat}</Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  scroll: { marginVertical: 15 },
  btn: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, marginRight: 10, backgroundColor: COLORS.card },
  activeBtn: { backgroundColor: COLORS.primary },
  text: { color: 'white', fontWeight: '500' },
  activeText: { fontWeight: 'bold' }
});