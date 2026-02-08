import MapScreen from '@/components/mapScreen';
import PokemonList from '@/components/ui/pokemon';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// --- Interfaces ---
interface StatCardProps {
  title: string;
  value: string;
  color: string;
}

interface ActivityItem {
  id: string;
  label: string;
  timestamp: string;
}

const Dashboard: React.FC = () => {
  const router = useRouter();

  const recentActivity: ActivityItem[] = [
    { id: '1', label: 'Invoiced Monthly Subscription', timestamp: '2h ago' },
    { id: '2', label: 'Payment received from Client X', timestamp: '5h ago' },
    { id: '3', label: 'New lead generated', timestamp: 'Yesterday' },
  ];

  const StatCard = ({ title, value, color }: StatCardProps) => (
    <View style={[styles.card, { borderLeftColor: color, borderLeftWidth: 4 }]}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardValue}>{value}</Text>
    </View>
  );

  // We use a ListHeaderComponent so that the whole page scrolls as one unit
  // and we don't break the PokemonList internal logic.
  const Header = () => (
    <View>


      {/* Primary Action Button: Navigates to the Side Menu Layout */}
      <TouchableOpacity
        style={styles.adminButton}
        onPress={() => router.push('/(dashboard)' as any)}
      >
        <Text style={styles.adminButtonText}>Open Side Menu Dashboard</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Featured Collection</Text>
      <View style={styles.pokemonContainer}>
        <PokemonList />
      </View>
      <MapScreen />
      <Text style={styles.sectionTitle}>Quick Stats</Text>
      <View style={styles.statsGrid}>
        <StatCard title="Revenue" value="$12,450" color="#4CAF50" />
        <StatCard title="Active Users" value="1,204" color="#2196F3" />
        <StatCard title="Pending" value="23" color="#FF9800" />
        <StatCard title="Uptime" value="99.9%" color="#9C27B0" />
      </View>

      <Text style={styles.sectionTitle}>Recent Activity</Text>
    </View>
  );

  const Footer = () => (
    <TouchableOpacity style={styles.generateButton}>
      <Text style={styles.buttonText}>Generate Report</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={recentActivity}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={Header}
        ListFooterComponent={Footer}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.activityItem}>
            <View style={styles.activityDot} />
            <View>
              <Text style={styles.activityLabel}>{item.label}</Text>
              <Text style={styles.activityTime}>{item.timestamp}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F7FA' },
  listContent: { padding: 20 },
  header: { marginTop: 20, marginBottom: 20 },
  greeting: { fontSize: 16, color: '#64748B' },
  userName: { fontSize: 28, fontWeight: 'bold', color: '#1E293B' },

  // High Visibility Admin Button
  adminButton: {
    backgroundColor: '#1E293B',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
  },
  adminButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },

  pokemonContainer: { height: 220, marginBottom: 25 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E293B', marginBottom: 15, marginTop: 10 },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 10 },
  card: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }
  },
  cardTitle: { fontSize: 11, color: '#94A3B8', textTransform: 'uppercase', fontWeight: '700' },
  cardValue: { fontSize: 18, fontWeight: 'bold', color: '#1E293B', marginTop: 5 },

  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#EDF2F7'
  },
  activityDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#2196F3', marginRight: 15 },
  activityLabel: { fontSize: 14, color: '#334155', fontWeight: '500' },
  activityTime: { fontSize: 12, color: '#94A3B8', marginTop: 2 },

  generateButton: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#1E293B'
  },
  buttonText: { color: '#1E293B', fontWeight: 'bold', fontSize: 16 },
});

export default Dashboard;