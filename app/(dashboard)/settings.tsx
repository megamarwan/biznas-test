import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

const SettingsPage = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const SettingItem = ({ icon, label, type, value, onToggle }: any) => (
    <View style={styles.item}>
      <View style={styles.itemLeft}>
        <Ionicons name={icon} size={22} color="#555" />
        <Text style={styles.itemLabel}>{label}</Text>
      </View>
      {type === 'switch' ? (
        <Switch value={value} onValueChange={onToggle} />
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#ccc" />
      )}
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>App Settings</Text>
      
      <View style={styles.section}>
        <SettingItem 
          icon="notifications-outline" 
          label="Push Notifications" 
          type="switch" 
          value={notifications} 
          onToggle={setNotifications} 
        />
        <SettingItem 
          icon="moon-outline" 
          label="Dark Mode" 
          type="switch" 
          value={darkMode} 
          onToggle={setDarkMode} 
        />
      </View>

      <Text style={styles.header}>Account</Text>
      <View style={styles.section}>
        <TouchableOpacity><SettingItem icon="person-outline" label="Edit Profile" /></TouchableOpacity>
        <TouchableOpacity><SettingItem icon="lock-closed-outline" label="Privacy Policy" /></TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      <Text style={styles.version}>Version 1.0.4 (Build 2026)</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9', padding: 20 },
  header: { fontSize: 14, fontWeight: 'bold', color: '#95a5a6', marginBottom: 10, marginTop: 20, textTransform: 'uppercase' },
  section: { backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', marginBottom: 20 },
  item: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#f4f6f9' },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  itemLabel: { marginLeft: 15, fontSize: 16, color: '#2c3e50' },
  logoutBtn: { backgroundColor: '#fff', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 10, borderWidth: 1, borderColor: '#ff7675' },
  logoutText: { color: '#ff7675', fontWeight: 'bold', fontSize: 16 },
  version: { textAlign: 'center', marginTop: 30, color: '#bdc3c7', fontSize: 12, marginBottom: 50 }
});

export default SettingsPage;