import { Stack } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { tema } from '../theme';

export function Rotas() {
  const { usuario } = useAuth();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: tema.cores.principal },
        headerTintColor: tema.cores.branco,
        contentStyle: { backgroundColor: tema.cores.fundo },
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="item/[id]" options={{ title: 'Detalhe' }} />
      <Stack.Protected guard={!!usuario}>
        <Stack.Screen name="novo" options={{ presentation: 'modal', title: 'Publicar' }} />
      </Stack.Protected>
      <Stack.Protected guard={!usuario}>
        <Stack.Screen name="login" options={{ presentation: 'modal', title: 'Entrar' }} />
      </Stack.Protected>
    </Stack>
  );
}
