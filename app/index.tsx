import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, View } from 'react-native';

export default function Index() {

  const [verificando, setVerificando] = useState(true);
  const [logado, setLogado] = useState(false);

  useEffect(() => {
    async function verificarLogin() {
      const usuario = await AsyncStorage.getItem('usuarioLogado');
      setLogado(!!usuario);
      setVerificando(false);
    }
    verificarLogin();
  }, []);

  if (verificando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  if (logado) {
    return <Redirect href="/(app)/eventos" />;
  }

  return <Redirect href="/(auth)/login" />;
}