import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';

type Evento = {
  id: string;
  eventDate: string;
  eventLocal: string;
  description: string;
};

export default function EventoDetalhe() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [evento, setEvento] = useState<Evento | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [jaConfirmou, setJaConfirmou] = useState(false);

  useEffect(() => {
    async function buscarEvento() {
      try {
        const resposta = await fetch(
          `https://69d54d3fd396bd74235ea9f2.mockapi.io/api/events/${id}`
        );
        const dados = await resposta.json();
        setEvento(dados);
      } catch (error) {
        console.log(error)
        Alert.alert('Erro', 'Não foi possível carregar o evento');
      } finally {
        setCarregando(false);
      }
    }

    async function verificarConfirmacao() {
      const dados = await AsyncStorage.getItem('confirmacoes');
      const confirmacoes = dados ? JSON.parse(dados) : [];
      const jaEstá = confirmacoes.some((c: any) => c.eventoId === id);
      setJaConfirmou(jaEstá);
    }

    buscarEvento();
    verificarConfirmacao();
  }, [id]);

  async function handleConfirmar() {
    try {
      // Pega o usuário logado
      const dadosUsuario = await AsyncStorage.getItem('usuarioLogado');
      const usuario = JSON.parse(dadosUsuario!);

      // Pega as confirmações existentes
      const dadosConfirmacoes = await AsyncStorage.getItem('confirmacoes');
      const confirmacoes = dadosConfirmacoes ? JSON.parse(dadosConfirmacoes) : [];

      // Adiciona a nova confirmação
      const novaConfirmacao = {
        eventoId: id,
        eventoLocal: evento?.eventLocal,
        eventoData: evento?.eventDate,
        usuarioNome: usuario.nome,
        usuarioEmail: usuario.email,
      };

      confirmacoes.push(novaConfirmacao);
      await AsyncStorage.setItem('confirmacoes', JSON.stringify(confirmacoes));

      setJaConfirmou(true);
      Alert.alert('Sucesso', 'Presença confirmada!');
    } catch (error) {
        console.log(error)
      Alert.alert('Erro', 'Não foi possível confirmar presença');
    }
  }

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

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  if (!evento) {
    return (
      <View style={styles.centro}>
        <Text>Evento não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.voltar}>
        <Text style={styles.voltarTexto}>← Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.local}>{evento.eventLocal}</Text>
      <Text style={styles.data}>{formatarData(evento.eventDate)}</Text>
      <Text style={styles.descricao}>{evento.description}</Text>

      {jaConfirmou ? (
        <View style={styles.confirmado}>
          <Text style={styles.confirmadoTexto}>✓ Presença confirmada</Text>
        </View>
      ) : (
        <TouchableOpacity style={styles.botao} onPress={handleConfirmar}>
          <Text style={styles.botaoTexto}>Confirmar presença</Text>
        </TouchableOpacity>
      )}

      {jaConfirmou && (
        <TouchableOpacity
          style={styles.botaoQR}
          onPress={() => router.push(`/(app)/eventos/qrcode?eventoId=${id}`)}
        >
          <Text style={styles.botaoTexto}>Ver QR Code</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  voltar: {
    marginTop: 48,
    marginBottom: 24,
  },
  voltarTexto: {
    color: '#6C63FF',
    fontSize: 16,
  },
  local: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  data: {
    fontSize: 15,
    color: '#6C63FF',
    marginBottom: 16,
  },
  descricao: {
    fontSize: 15,
    color: '#444',
    lineHeight: 24,
    marginBottom: 32,
  },
  botao: {
    backgroundColor: '#6C63FF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  botaoQR: {
    backgroundColor: '#444',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  confirmado: {
    backgroundColor: '#e6f4ea',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  confirmadoTexto: {
    color: '#2e7d32',
    fontWeight: 'bold',
    fontSize: 16,
  },
});