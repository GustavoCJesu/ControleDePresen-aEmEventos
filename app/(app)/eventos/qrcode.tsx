import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import QRCode from 'react-native-qrcode-svg';
import { Ionicons } from '@expo/vector-icons';

export default function QRCodeTela() {
  const { eventoId } = useLocalSearchParams();
  const router = useRouter();
  const [confirmacao, setConfirmacao] = useState<any>(null);

  useEffect(() => {
    async function buscarConfirmacao() {
      const dados = await AsyncStorage.getItem('confirmacoes');
      const confirmacoes = dados ? JSON.parse(dados) : [];
      const encontrada = confirmacoes.find((c: any) => c.eventoId === eventoId);
      setConfirmacao(encontrada);
    }
    buscarConfirmacao();
  }, [eventoId]);

  function formatarData(dataString: string) {
    if (!dataString) return 'Data não informada';
    const data = new Date(dataString);
    if (isNaN(data.getTime())) return 'Data inválida';
    return data.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }

  function handleVoltar() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(app)/eventos');
    }
  }

  if (!confirmacao) {
    return (
      <View style={styles.centro}>
        <Text>Confirmação não encontrada.</Text>
      </View>
    );
  }

  const dadosQR = JSON.stringify({
    eventoId: confirmacao.eventoId,
    local: confirmacao.eventoLocal,
    usuario: confirmacao.usuarioNome,
    email: confirmacao.usuarioEmail,
  });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen
        options={{
          title: 'Meu Ingresso',
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity onPress={handleVoltar} style={{ marginLeft: 8 }}>
              <Ionicons name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>
          ),
        }}
      />

      <Text style={styles.titulo}>Seu ingresso</Text>

      <View style={styles.qrContainer}>
        <QRCode value={dadosQR} size={200} />
      </View>

      <View style={styles.info}>
        <Text style={styles.label}>Participante</Text>
        <Text style={styles.valor}>{confirmacao.usuarioNome}</Text>

        <Text style={styles.label}>E-mail</Text>
        <Text style={styles.valor}>{confirmacao.usuarioEmail}</Text>

        <Text style={styles.label}>Local</Text>
        <Text style={styles.valor}>{confirmacao.eventoLocal}</Text>

        <Text style={styles.label}>Data</Text>
        <Text style={styles.valor}>{formatarData(confirmacao.eventoData)}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 32,
    marginTop: 16,
  },
  qrContainer: {
    padding: 24,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 32,
  },
  info: {
    width: '100%',
  },
  label: {
    fontSize: 12,
    color: '#999',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  valor: {
    fontSize: 16,
    color: '#333',
    marginBottom: 16,
  },
});