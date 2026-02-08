import React from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// 1. Change this to use the new useCart hook from your context file
import { useCart } from '@/components/useCart';

export default function CartScreen() {
  // 2. Use useCart() instead of useCartCRUD()
  // Note: I added totalAmount here. If it's not in your Context yet, 
  // you can calculate it inline or add it to the Provider.
  const { items, loading, updateQty, deleteItem } = useCart();

  // 3. Simple calculation for total amount if not provided by context
  const totalAmount = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Cart</Text>
      
      {items.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 18, color: '#888' }}>Your cart is empty</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.img} />
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <View style={styles.controls}>
                    <TouchableOpacity 
                      onPress={() => updateQty(item.id, item.quantity - 1)} 
                      style={styles.btn}
                    >
                      <Text>-</Text>
                    </TouchableOpacity>
                    
                    <Text style={styles.qty}>{item.quantity}</Text>
                    
                    <TouchableOpacity 
                      onPress={() => updateQty(item.id, item.quantity + 1)} 
                      style={styles.btn}
                    >
                      <Text>+</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      onPress={() => deleteItem(item.id)} 
                      style={styles.remove}
                    >
                      <Text style={{color: 'red'}}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <Text style={styles.price}>${(item.price * item.quantity).toFixed(2)}</Text>
              </View>
            )}
          />
          <View style={styles.footer}>
            <Text style={styles.total}>Total: ${totalAmount.toFixed(2)}</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  card: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, borderBottomWidth: 1, borderColor: '#eee', paddingBottom: 10 },
  img: { width: 60, height: 60, borderRadius: 8 },
  info: { flex: 1, marginLeft: 15 },
  name: { fontSize: 16, fontWeight: '600' },
  controls: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  btn: { backgroundColor: '#eee', width: 25, height: 25, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  qty: { marginHorizontal: 10, fontWeight: 'bold' },
  price: { fontWeight: 'bold', fontSize: 16 },
  remove: { marginLeft: 15 },
  footer: { paddingTop: 20, borderTopWidth: 1, borderColor: '#eee' },
  total: { fontSize: 22, fontWeight: 'bold', textAlign: 'right' }
});