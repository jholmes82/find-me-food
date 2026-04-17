import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator,
} from 'react-native';
import { useUser } from '../context/UserContext';
import { Restaurant } from '../types';

// Placeholder data — will be replaced with Google Places API
const MOCK_RESTAURANTS: Restaurant[] = [
  { id: '1', name: 'Starbucks', address: '123 Main St', distance: 0.3, latitude: 0, longitude: 0, placeId: 'abc' },
  { id: '2', name: "McDonald's", address: '456 Oak Ave', distance: 0.7, latitude: 0, longitude: 0, placeId: 'def' },
  { id: '3', name: 'Chipotle', address: '789 Pine Rd', distance: 1.1, latitude: 0, longitude: 0, placeId: 'ghi' },
  { id: '4', name: 'Subway', address: '321 Elm St', distance: 1.4, latitude: 0, longitude: 0, placeId: 'jkl' },
];

export default function NearbyScreen({ navigation }: any) {
  const { profile } = useUser();
  const [loading] = useState(false);

  const renderItem = ({ item }: { item: Restaurant }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Menu', { restaurant: item })}
    >
      <View style={styles.cardLeft}>
        <Text style={styles.restaurantName}>{item.name}</Text>
        <Text style={styles.address}>{item.address}</Text>
      </View>
      <View style={styles.cardRight}>
        <Text style={styles.distance}>{item.distance} mi</Text>
        <Text style={styles.arrow}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hi, {profile?.name} 👋</Text>
        <Text style={styles.subtitle}>
          Filtering for:{' '}
          <Text style={styles.tags}>
            {profile?.dietaryNeeds.join(', ') || 'no filters set'}
          </Text>
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#FF6B35" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={MOCK_RESTAURANTS}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListHeaderComponent={<Text style={styles.sectionTitle}>Nearby Restaurants</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f7f7' },
  header: { backgroundColor: '#FF6B35', padding: 24, paddingTop: 60, paddingBottom: 28 },
  greeting: { fontSize: 24, fontWeight: '700', color: '#fff', marginBottom: 6 },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.85)' },
  tags: { fontWeight: '700', color: '#fff' },
  list: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 12 },
  card: {
    backgroundColor: '#fff', borderRadius: 12, padding: 16,
    marginBottom: 10, flexDirection: 'row', alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  cardLeft: { flex: 1 },
  cardRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  restaurantName: { fontSize: 16, fontWeight: '600', color: '#1a1a1a' },
  address: { fontSize: 13, color: '#888', marginTop: 3 },
  distance: { fontSize: 13, color: '#FF6B35', fontWeight: '600' },
  arrow: { fontSize: 22, color: '#ccc', marginLeft: 4 },
});
