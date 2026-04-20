import { Stack } from 'expo-router';

export default function EventosLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="[id]" options={{ title: 'Detalhe do Evento' }} />
      <Stack.Screen name="qrcode" options={{ title: 'Meu Ingresso' }} />
    </Stack>
  );
}