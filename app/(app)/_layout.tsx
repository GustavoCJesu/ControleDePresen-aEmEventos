import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function AppLayout() {
  const router = useRouter();

  async function handleLogout() {
    await AsyncStorage.removeItem('usuarioLogado');
    router.replace('/(auth)/login');
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          drawerActiveTintColor: '#6C63FF',
          drawerInactiveTintColor: '#666',
          headerRight: () => (
            <TouchableOpacity onPress={handleLogout} style={{ marginRight: 16 }}>
              <Ionicons name="log-out-outline" size={24} color="#e53935" />
            </TouchableOpacity>
          ),
        }}
      >
        <Drawer.Screen
          name="eventos"
          options={{
            drawerLabel: 'Eventos',
            title: 'Eventos',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="calendar-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="confirmacoes"
          options={{
            drawerLabel: 'Minhas Presenças',
            title: 'Minhas Presenças',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="checkmark-circle-outline" size={size} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}