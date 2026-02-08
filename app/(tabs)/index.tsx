import MerchCard from '@/components/ui/merchandiseCard';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

// 1. Import the global hook instead of the old local CRUD hook
import { useCart } from '@/components/useCart';

const MerchHomeScreen = () => {
  const router = useRouter();
  
  // 2. Access totalItems directly from Global Context
  // This value is now "live"—it updates instantly across all screens.
  const { totalItems } = useCart();

  const inventory = [
    { id: '1', name: 'Premium Cotton Tee', price: 29.99, category: 'Apparel', inStock: true, image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400' },
    { id: '2', name: 'Vintage Snapback', price: 24.50, category: 'Accessories', inStock: true, image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400' },
    { id: '3', name: 'Ceramic Logo Mug', price: 15.00, category: 'Home', inStock: false, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400' },
    { id: '4', name: 'Eco-Friendly Tote', price: 12.99, category: 'Accessories', inStock: true, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Biznas Libya.</Text>
        
        <View style={styles.authRow}>
          <TouchableOpacity 
            style={styles.cartBtn} 
            onPress={() => router.push('/Cart')}
          >
            <View>
              <Ionicons name="cart-outline" size={26} color="black" />
              {/* The badge now reacts instantly to Context changes */}
              {totalItems > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{totalItems}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/authen")}>
            <Text style={styles.loginTxt}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.signUpBtn} 
            onPress={() => router.push('/authen')}
          >
            <Text style={styles.signUpTxt}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput 
          style={styles.searchInput} 
          placeholder="Search products..." 
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.searchBtn}>
          <Text style={{color: '#fff'}}>Go</Text>
        </TouchableOpacity>
      </View>

      {/* Product List */}
      <FlatList
        data={inventory}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MerchCard data={item} />}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#dd1010ff' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 20, 
    backgroundColor: '#fff',
    paddingTop: 50 
  },
  logo: { fontSize: 22, fontWeight: '900', letterSpacing: -1 },
  authRow: { flexDirection: 'row', alignItems: 'center' },
  cartBtn: {
    marginRight: 20,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    right: -10,
    top: -5,
    backgroundColor: '#d4540aff',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#fff'
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  loginTxt: { marginRight: 15, fontWeight: '600', color: '#555' },
  signUpBtn: { backgroundColor: '#000', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 8 },
  signUpTxt: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  searchContainer: { 
    flexDirection: 'row', 
    padding: 15, 
    alignItems: 'center' 
  },
  searchInput: { 
    flex: 1, 
    backgroundColor: '#fff', 
    height: 45, 
    borderRadius: 10, 
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#eee'
  },
  searchBtn: { backgroundColor: '#000', height: 45, width: 50, marginLeft: 10, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  listContainer: { paddingHorizontal: 15, paddingBottom: 20 },
  row: { justifyContent: 'space-between' }
});

export default MerchHomeScreen;