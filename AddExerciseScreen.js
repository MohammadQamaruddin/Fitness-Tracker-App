import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const exercises = [
  { id: '1', name: 'Push-ups', desc: 'Chest exercise' },
  { id: '2', name: 'Squats', desc: 'Leg exercise' }
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={exercises}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Details', { item })}>
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('AddExercise')}>
        <Text style={{color: 'white'}}>Add Custom Exercise</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: { padding: 20, backgroundColor: '#eee', marginBottom: 10, borderRadius: 5 },
  btn: { backgroundColor: 'blue', padding: 15, alignItems: 'center', marginTop: 20 }
});