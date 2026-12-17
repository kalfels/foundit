import { Stack } from 'expo-router';
import { AuthProvider } from '../contexts/AuthContext';
import { ItensProvider } from '../contexts/ItensContext';
import { tema } from '../theme';

export default function RootLayout() {
  return (
    <AuthProvider>
      <ItensProvider>
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: tema.cores.principal },
              headerTintColor: tema.cores.branco,
              contentStyle: { backgroundColor: tema.cores.fundo },
            }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="item/[id]" options={{ title: 'Detalhe' }} />
            <Stack.Screen name="novo" options={{ presentation: 'modal', title: 'Publicar' }} />
            <Stack.Screen name="login" options={{ presentation: 'modal', title: 'Entrar' }} />
          </Stack>
        </ItensProvider>
    </AuthProvider>
  );
}
