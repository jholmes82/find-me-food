import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet,
} from 'react-native';
import { useUser } from '../context/UserContext';
import { DietaryTag } from '../types';

const DIETARY_OPTIONS: { label: string; value: DietaryTag }[] = [
  { label: 'Sugar Free', value: 'sugar-free' },
  { label: 'Gluten Free', value: 'gluten-free' },
  { label: 'Vegan', value: 'vegan' },
  { label: 'Vegetarian', value: 'vegetarian' },
  { label: 'Dairy Free', value: 'dairy-free' },
  { label: 'Keto', value: 'keto' },
  { label: 'Low Carb', value: 'low-carb' },
  { label: 'Low Sodium', value: 'low-sodium' },
  { label: 'Nut Free', value: 'nut-free' },
];

export default function ProfileScreen() {
  const { profile, updateDietaryNeeds } = useUser();
  const [selected, setSelected] = useState<DietaryTag[]>(profile?.dietaryNeeds ?? []);
  const [saved, setSaved] = useState(false);

  const toggle = (tag: DietaryTag) => {
    setSaved(false);
    setSelected(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const save = () => {
    updateDietaryNeeds(selected);
    setSaved(true);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Your Profile</Text>
      <Text style={styles.name}>{profile?.name}</Text>

      <Text style={styles.label}>Dietary Needs</Text>
      <View style={styles.tagGrid}>
        {DIETARY_OPTIONS.map(opt => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.tag, selected.includes(opt.value) && styles.tagSelected]}
            onPress={() => toggle(opt.value)}
          >
            <Text style={[styles.tagText, selected.includes(opt.value) && styles.tagTextSelected]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>{saved ? '✓ Saved' : 'Save Changes'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a', marginBottom: 4 },
  name: { fontSize: 18, color: '#FF6B35', fontWeight: '600', marginBottom: 32 },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 12 },
  tagGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 40 },
  tag: {
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20,
    borderWidth: 1.5, borderColor: '#ddd', backgroundColor: '#fafafa',
  },
  tagSelected: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  tagText: { fontSize: 14, color: '#555' },
  tagTextSelected: { color: '#fff', fontWeight: '600' },
  button: { backgroundColor: '#FF6B35', padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
