import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert,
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

export default function ProfileSetupScreen({ navigation }: any) {
  const { setProfile } = useUser();
  const [name, setName] = useState('');
  const [selected, setSelected] = useState<DietaryTag[]>([]);

  const toggle = (tag: DietaryTag) => {
    setSelected(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const save = () => {
    if (!name.trim()) {
      Alert.alert('Please enter your name');
      return;
    }
    setProfile({ id: Date.now().toString(), name: name.trim(), dietaryNeeds: selected });
    navigation.replace('Main');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Set Up Your Profile</Text>
      <Text style={styles.subtitle}>Tell us about your dietary needs so we can find food that works for you.</Text>

      <Text style={styles.label}>Your Name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Jason"
        value={name}
        onChangeText={setName}
      />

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
        <Text style={styles.buttonText}>Find Me Food →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#666', marginBottom: 32, lineHeight: 22 },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 10 },
  input: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 10,
    padding: 14, fontSize: 16, marginBottom: 24, backgroundColor: '#fafafa',
  },
  tagGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 40 },
  tag: {
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20,
    borderWidth: 1.5, borderColor: '#ddd', backgroundColor: '#fafafa',
  },
  tagSelected: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  tagText: { fontSize: 14, color: '#555' },
  tagTextSelected: { color: '#fff', fontWeight: '600' },
  button: {
    backgroundColor: '#FF6B35', padding: 16, borderRadius: 12, alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
