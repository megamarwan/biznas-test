import React, { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const PokemonStats = () => {
  const [search, setSearch] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPokemon = async () => {
    if (!search) return;
    
    setLoading(true);
    setError('');
    setPokemon(null);
    Keyboard.dismiss();

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${search.toLowerCase().trim()}`);
      if (!response.ok) throw new Error('Pokemon not found!');
      const data = await response.json();
      setPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PokéSearch</Text>
      
      {/* Search Input */}
      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Enter Pokémon name (e.g. Pikachu)"
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
        />
        <TouchableOpacity style={styles.button} onPress={fetchPokemon}>
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#ff0000" style={{ marginTop: 20 }} />}
      
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {/* Stats Card */}
      {pokemon && (
        <View style={styles.card}>
          <Image 
            source={{ uri: pokemon.sprites.front_default }} 
            style={styles.sprite} 
          />
          <Text style={styles.name}>{pokemon.name.toUpperCase()}</Text>
          
          <View style={styles.statsContainer}>
            {pokemon.stats.map((stat, index) => (
              <View key={index} style={styles.statRow}>
                <Text style={styles.statLabel}>{stat.stat.name.replace('-', ' ')}</Text>
                <View style={styles.barBackground}>
                  <View 
                    style={[
                      styles.barFill, 
                      { width: `${Math.min(stat.base_stat, 100)}%` } // Capped at 100% for visual
                    ]} 
                  />
                </View>
                <Text style={styles.statValue}>{stat.base_stat}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f0f0', paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#333' },
  searchBox: { flexDirection: 'row', marginBottom: 20 },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 10,
  },
  button: { backgroundColor: '#ff0000', padding: 12, borderRadius: 10, justifyContent: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  errorText: { color: 'red', textAlign: 'center', marginTop: 10 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  sprite: { width: 150, height: 150 },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  statsContainer: { width: '100%' },
  statRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  statLabel: { width: 80, fontSize: 12, textTransform: 'capitalize', color: '#666' },
  barBackground: { flex: 1, height: 10, backgroundColor: '#eee', borderRadius: 5, marginHorizontal: 10 },
  barFill: { height: 10, backgroundColor: '#4CAF50', borderRadius: 5 },
  statValue: { width: 30, fontSize: 12, fontWeight: 'bold', textAlign: 'right' },
});

export default PokemonStats;