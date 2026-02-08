import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// 1. IMPORTANT: Use the global useCart hook
import { useCart } from '../useCart';

interface MerchData {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  inStock: boolean;
}

const MerchCard = ({ data }: { data: MerchData }) => {
  // 2. Access the shared addToCart function from Context
  const { addToCart } = useCart();

  if (!data) return null;

  return (
    <View style={styles.card}>
      <Image source={{ uri: data.image }} style={styles.image} resizeMode="cover" />
      
      <View style={styles.content}>
        <Text style={styles.category}>{data.category?.toUpperCase()}</Text>
        <Text style={styles.name} numberOfLines={1}>{data.name}</Text>
        
        <View style={styles.footer}>
          <Text style={styles.price}>${data.price.toFixed(2)}</Text>
          
          <TouchableOpacity 
            style={[styles.buyButton, !data.inStock && styles.disabledBtn]}
            disabled={!data.inStock}
            onPress={() => addToCart({
              id: data.id,
              name: data.name,
              price: data.price,
              image: data.image
            })}
          >
            <Text style={styles.buyText}>
              {data.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '48%', 
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  image: { width: '100%', height: 150 },
  content: { padding: 12 },
  category: { fontSize: 10, color: '#888', fontWeight: 'bold', letterSpacing: 1 },
  name: { fontSize: 16, fontWeight: '600', color: '#222', marginVertical: 4 },
  footer: { 
    flexDirection: 'column', 
    alignItems: 'flex-start', 
    marginTop: 8 
  },
  price: { fontSize: 18, fontWeight: '700', color: '#2ecc71', marginBottom: 8 },
  buyButton: { 
    backgroundColor: '#000', 
    width: '100%', 
    paddingVertical: 10, 
    borderRadius: 8,
    alignItems: 'center'
  },
  buyText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  disabledBtn: { backgroundColor: '#ccc' }
});

export default MerchCard;