import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="item/[id]" options={{ title: 'Detalhe' }} />
      <Stack.Screen name="novo" options={{ presentation: 'modal', title: 'Publicar' }} />
      <Stack.Screen name="login" options={{ presentation: 'modal', title: 'Entrar' }} />
    </Stack>
  );
}
