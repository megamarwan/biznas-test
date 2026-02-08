import { DrawerToggleButton } from '@react-navigation/drawer';
import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function DashboardLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerShown: true,
          // Simply defining headerLeft overrides the back button automatically
          headerLeft: () => <DrawerToggleButton tintColor="#1E293B" />,
          drawerActiveTintColor: '#2ecc71',
          drawerStyle: {
            backgroundColor: '#fff',
            width: 240,
          },
        }}
      >
        <Drawer.Screen 
          name="index" 
          options={{ 
            drawerLabel: 'Home',
            title: 'Admin Home',
          }} 
        />
        <Drawer.Screen 
          name="settings" 
          options={{ 
            drawerLabel: 'Settings',
            title: 'Settings',
          }} 
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}