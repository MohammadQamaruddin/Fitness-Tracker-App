import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';

const exercises = [
  { id: '1', name: 'Push-ups', desc: 'Chest and arms workout', image: 'https://via.placeholder.com/150' },
  { id: '2', name: 'Squats', desc: 'Leg and glute workout', image: 'https://via.placeholder.com/150' },
  { id: '3', name: 'Plank', desc: 'Core and stability', image: 'https://via.placeholder.com/150' }
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Daily Exercises</Text>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.item} 
            onPress={() => navigation.navigate('Details', { item })}
          >
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemDesc}>{item.desc}</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity 
        style={styles.addButton} 
        onPress={() => navigation.navigate('AddExercise')}
      >
        <Text style={styles.addButtonText}>+ Create Custom Exercise</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  item: { padding: 20, backgroundColor: '#fff', marginBottom: 15, borderRadius: 10, elevation: 3 },
  itemName: { fontSize: 18, fontWeight: 'bold' },
  itemDesc: { fontSize: 14, color: '#666' },
  addButton: { backgroundColor: '#2196F3', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  addButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});