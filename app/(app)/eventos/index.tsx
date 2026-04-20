import { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';

type Evento = {
    id: string;
    eventDate: string;
    eventLocal: string;
    description: string;
};

export default function Eventos() {
    const router = useRouter();
    const [eventos, setEventos] = useState<Evento[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(false);

    useEffect(() => {
        buscarEventos();
    }, []);

    async function buscarEventos() {
        try {
            setErro(false);
            setCarregando(true);
            const resposta = await fetch('https://69d54d3fd396bd74235ea9f2.mockapi.io/api/events');
            const dados = await resposta.json();
            setEventos(dados);
        } catch (error) {
            console.log(error)
            setErro(true);
        } finally {
            setCarregando(false);
        }
    }

    function formatarData(dataString: string) {
        const data = new Date(dataString);
        return data.toLocaleDateString('pt-BR');
    }

    if (carregando) {
        return (
            <View style={styles.centro}>
                <ActivityIndicator size="large" color="#6C63FF" />
                <Text style={styles.textoInfo}>Carregando eventos...</Text>
            </View>
        );
    }

    if (erro) {
        return (
            <View style={styles.centro}>
                <Text style={styles.textoInfo}>Erro ao carregar eventos.</Text>
                <TouchableOpacity style={styles.botao} onPress={buscarEventos}>
                    <Text style={styles.botaoTexto}>Tentar novamente</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={eventos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => router.push(`/(app)/eventos/${item.id}`)}
                    >
                        <Text style={styles.local}>{item.eventLocal}</Text>
                        <Text style={styles.data}>{formatarData(item.eventDate)}</Text>
                        <Text style={styles.descricao} numberOfLines={2}>
                            {item.description}
                        </Text>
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
        gap: 12,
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
        marginBottom: 6,
    },
    descricao: {
        fontSize: 13,
        color: '#666',
    },
    textoInfo: {
        fontSize: 16,
        color: '#666',
    },
    botao: {
        backgroundColor: '#6C63FF',
        padding: 12,
        borderRadius: 8,
    },
    botaoTexto: {
        color: '#fff',
        fontWeight: 'bold',
    },
});