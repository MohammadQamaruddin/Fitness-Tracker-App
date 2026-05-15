import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ExerciseDetailScreen({ route }) {
  const { item } = route.params;
  return (
    <View style={styles.container}>
      <Image source={{ uri: 'https://via.placeholder.com/150' }} style={styles.img} />
      <Text style={styles.title}>{item.name}</Text>
      <Text>{item.desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center' },
  img: { width: 200, height: 200, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold' }
});