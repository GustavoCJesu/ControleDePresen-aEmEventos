import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function Login() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function handleLogin() {
        if (!email || !senha) {
            Alert.alert('Erro', 'Preencha todos os campos');
            return;
        }

        try {
            setCarregando(true);

            // Busca o usuário salvo com esse e-mail
            const dados = await AsyncStorage.getItem(email);

            if (!dados) {
                Alert.alert('Erro', 'Usuário não encontrado');
                return;
            }

            const usuario = JSON.parse(dados);

            if (usuario.senha !== senha) {
                Alert.alert('Erro', 'Senha incorreta');
                return;
            }

            // Salva o usuário logado para usar em outras telas
            await AsyncStorage.setItem('usuarioLogado', JSON.stringify(usuario));

            router.replace('/(app)/eventos');
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível fazer login');
            console.log(error)
        } finally {
            setCarregando(false);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Bem-vindo!</Text>
            <Text style={styles.subtitulo}>Faça login para continuar</Text>

            <TextInput
                style={styles.input}
                placeholder="E-mail"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput
                style={styles.input}
                placeholder="Senha"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />

            <TouchableOpacity
                style={styles.botao}
                onPress={handleLogin}
                disabled={carregando}
            >
                {carregando ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.botaoTexto}>Entrar</Text>
                )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('/(auth)/cadastro')}>
                <Text style={styles.linkTexto}>Não tem conta? Cadastre-se</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#fff',
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitulo: {
        fontSize: 16,
        color: '#666',
        marginBottom: 32,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 14,
        marginBottom: 16,
        fontSize: 16,
    },
    botao: {
        backgroundColor: '#6C63FF',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    botaoTexto: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    linkTexto: {
        textAlign: 'center',
        color: '#6C63FF',
        fontSize: 14,
    },
});