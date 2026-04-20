import { View, TouchableOpacity, Text, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function Limpar() {
  const router = useRouter();

  async function limpar() {
    await AsyncStorage.removeItem('confirmacoes');
    await AsyncStorage.clear();
    Alert.alert('Pronto', 'Confirmações limpas!', [
      { text: 'OK', onPress: () => router.push('/(app)/eventos') },
    ]);
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <TouchableOpacity
        onPress={limpar}
        style={{ backgroundColor: '#e53935', padding: 16, borderRadius: 8 }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Limpar confirmações</Text>
      </TouchableOpacity>
    </View>
  );
}