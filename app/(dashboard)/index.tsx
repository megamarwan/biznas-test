import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

const DashboardIndex = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.welcomeBox}>
        <Text style={styles.title}>Admin Overview</Text>
        <Text style={styles.subtitle}>Real-time system performance and stats.</Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.miniCard}>
          <Ionicons name="people" size={24} color="#2ecc71" />
          <Text style={styles.cardValue}>1,240</Text>
          <Text style={styles.cardLabel}>New Users</Text>
        </View>

        <View style={styles.miniCard}>
          <Ionicons name="cart" size={24} color="#3498db" />
          <Text style={styles.cardValue}>85</Text>
          <Text style={styles.cardLabel}>Orders Today</Text>
        </View>

        <View style={styles.miniCard}>
          <Ionicons name="wallet" size={24} color="#f1c40f" />
          <Text style={styles.cardValue}>$4.2k</Text>
          <Text style={styles.cardLabel}>Revenue</Text>
        </View>

        <View style={styles.miniCard}>
          <Ionicons name="alert-circle" size={24} color="#e74c3c" />
          <Text style={styles.cardValue}>3</Text>
          <Text style={styles.cardLabel}>Issues</Text>
        </View>
      </View>

      <View style={styles.recentSection}>
        <Text style={styles.sectionTitle}>System Status</Text>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Server Health</Text>
          <Text style={[styles.statusValue, {color: '#2ecc71'}]}>Optimal</Text>
        </View>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Database Sync</Text>
          <Text style={[styles.statusValue, {color: '#2ecc71'}]}>100%</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9', padding: 15 },
  welcomeBox: { marginBottom: 20, marginTop: 10 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50' },
  subtitle: { fontSize: 14, color: '#7f8c8d' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  miniCard: { 
    backgroundColor: '#fff', 
    width: (width / 2) - 25, 
    padding: 20, 
    borderRadius: 15, 
    marginBottom: 15,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, shadowOffset: {width: 0, height: 2}
  },
  cardValue: { fontSize: 20, fontWeight: 'bold', marginTop: 10, color: '#2c3e50' },
  cardLabel: { fontSize: 12, color: '#95a5a6', marginTop: 2 },
  recentSection: { backgroundColor: '#fff', borderRadius: 15, padding: 20, marginTop: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#f1f1f1', paddingBottom: 10 },
  statusLabel: { color: '#7f8c8d' },
  statusValue: { fontWeight: 'bold' }
});

export default DashboardIndex;