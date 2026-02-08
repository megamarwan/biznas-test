import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

// Accepts a JSON object representing a Pokemon
const PokemonCard = ({ data }) => {
  if (!data) return null;

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: data.sprites?.front_default || 'https://via.placeholder.com/100' }} 
          style={styles.image} 
        />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{data.name.toUpperCase()}</Text>
        <Text style={styles.typeTag}>
          Type: {data.types?.map(t => t.type.name).join(', ')}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageContainer: {
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    padding: 5,
  },
  image: { width: 70, height: 70 },
  info: { marginLeft: 15, flex: 1 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  typeTag: { fontSize: 14, color: '#666', marginTop: 4, textTransform: 'capitalize' },
});

export default PokemonCard;