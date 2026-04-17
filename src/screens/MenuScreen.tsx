import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  ActivityIndicator, TouchableOpacity,
} from 'react-native';
import { useUser } from '../context/UserContext';
import { MenuItem, DietaryTag } from '../types';

// Placeholder menu data — will be replaced with Nutritionix API
const MOCK_MENU: MenuItem[] = [
  { id: '1', name: 'Americano (Sugar Free)', calories: 15, protein: 1, carbs: 2, fat: 0, sugar: 0, sodium: 10, tags: ['sugar-free', 'vegan', 'gluten-free', 'dairy-free', 'low-carb', 'keto'], restaurantName: 'Starbucks' },
  { id: '2', name: 'Cold Brew with Vanilla Syrup', calories: 90, protein: 1, carbs: 21, fat: 0, sugar: 20, sodium: 15, tags: ['vegan', 'dairy-free', 'gluten-free'], restaurantName: 'Starbucks' },
  { id: '3', name: 'Spinach Feta Wrap', calories: 290, protein: 19, carbs: 33, fat: 10, sugar: 4, sodium: 840, tags: ['vegetarian'], restaurantName: 'Starbucks' },
  { id: '4', name: 'Impossible Breakfast Sandwich', calories: 420, protein: 25, carbs: 47, fat: 15, sugar: 5, sodium: 680, tags: ['vegetarian'], restaurantName: 'Starbucks' },
  { id: '5', name: 'Iced Green Tea (unsweetened)', calories: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, sodium: 10, tags: ['sugar-free', 'vegan', 'gluten-free', 'dairy-free', 'keto', 'low-carb'], restaurantName: 'Starbucks' },
];

function itemMatchesNeeds(item: MenuItem, needs: DietaryTag[]): boolean {
  if (needs.length === 0) return true;
  return needs.every(need => item.tags.includes(need));
}

export default function MenuScreen({ route }: any) {
  const { restaurant } = route.params;
  const { profile } = useUser();
  const [loading, setLoading] = useState(true);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    // Simulate API fetch — replace with Nutritionix call
    setTimeout(() => { setMenu(MOCK_MENU); setLoading(false); }, 600);
  }, []);

  const needs = profile?.dietaryNeeds ?? [];
  const filtered = menu.filter(item => itemMatchesNeeds(item, needs));
  const displayed = showAll ? menu : filtered;

  const renderItem = ({ item }: { item: MenuItem }) => {
    const matches = itemMatchesNeeds(item, needs);
    return (
      <View style={[styles.card, !matches && styles.cardDimmed]}>
        <View style={styles.cardTop}>
          <Text style={[styles.itemName, !matches && styles.textDimmed]}>{item.name}</Text>
          {matches && <View style={styles.badge}><Text style={styles.badgeText}>✓ Fits</Text></View>}
        </View>
        <Text style={styles.macros}>
          {item.calories} cal · {item.protein}g protein · {item.carbs}g carbs · {item.fat}g fat
        </Text>
        {item.sugar === 0 && <Text style={styles.highlight}>Zero sugar</Text>}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.restaurantName}>{restaurant.name}</Text>
        <Text style={styles.subtitle}>
          {needs.length > 0
            ? `Showing items matching: ${needs.join(', ')}`
            : 'No dietary filters active'}
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#FF6B35" style={{ marginTop: 40 }} />
      ) : (
        <>
          <TouchableOpacity style={styles.toggle} onPress={() => setShowAll(p => !p)}>
            <Text style={styles.toggleText}>
              {showAll ? `Show matching only (${filtered.length})` : `Show all items (${menu.length})`}
            </Text>
          </TouchableOpacity>
          <FlatList
            data={displayed}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <Text style={styles.empty}>No items match your dietary needs at this restaurant.</Text>
            }
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f7f7' },
  header: { backgroundColor: '#FF6B35', padding: 24, paddingTop: 60, paddingBottom: 20 },
  restaurantName: { fontSize: 26, fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  toggle: { padding: 12, paddingHorizontal: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#eee' },
  toggleText: { color: '#FF6B35', fontWeight: '600', fontSize: 14 },
  list: { padding: 16 },
  card: {
    backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  cardDimmed: { opacity: 0.4 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  itemName: { fontSize: 15, fontWeight: '600', color: '#1a1a1a', flex: 1 },
  textDimmed: { color: '#999' },
  badge: { backgroundColor: '#e8f5e9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, marginLeft: 8 },
  badgeText: { color: '#2e7d32', fontSize: 12, fontWeight: '600' },
  macros: { fontSize: 13, color: '#888' },
  highlight: { fontSize: 12, color: '#FF6B35', fontWeight: '600', marginTop: 4 },
  empty: { textAlign: 'center', color: '#999', marginTop: 40, fontSize: 15 },
});
