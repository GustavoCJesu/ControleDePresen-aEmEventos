import { useEffect, useState, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';

type Confirmacao = {
    eventoId: string;
    eventoLocal: string;
    eventoData: string;
    usuarioNome: string;
    usuarioEmail: string;
};

export default function Confirmacoes() {
    const router = useRouter();
    const [confirmacoes, setConfirmacoes] = useState<Confirmacao[]>([]);

    // carrega na primeira vez que a tela monta
    useEffect(() => {
        buscarConfirmacoes();
    }, []);

    // atualiza toda vez que a tela recebe foco
    useFocusEffect(
        useCallback(() => {
            buscarConfirmacoes();
        }, [])
    );

    async function buscarConfirmacoes() {
        const dados = await AsyncStorage.getItem('confirmacoes');
        const lista = dados ? JSON.parse(dados) : [];
        setConfirmacoes(lista);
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

    if (confirmacoes.length === 0) {
        return (
            <View style={styles.centro}>
                <Text style={styles.textoVazio}>Você ainda não confirmou presença em nenhum evento.</Text>
                <TouchableOpacity onPress={() => router.push('/(app)/eventos')}>
                    <Text style={styles.link}>Ver eventos disponíveis</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Minhas Presenças</Text>
            <FlatList
                data={confirmacoes}
                keyExtractor={(item) => item.eventoId}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => router.navigate(`/(app)/eventos/${item.eventoId}`)}
                    >
                        <Text style={styles.local}>{item.eventoLocal}</Text>
                        <Text style={styles.data}>{formatarData(item.eventoData)}</Text>
                        <Text style={styles.qrTexto}>Toque para ver o QR Code →</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    centro: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        gap: 12,
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
    },
    local: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    data: {
        fontSize: 13,
        color: '#6C63FF',
        marginBottom: 8,
    },
    qrTexto: {
        fontSize: 12,
        color: '#999',
    },
    textoVazio: {
        fontSize: 15,
        color: '#666',
        textAlign: 'center',
        marginBottom: 8,
    },
    link: {
        color: '#6C63FF',
        fontSize: 15,
    },
});