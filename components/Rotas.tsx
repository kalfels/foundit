import { Stack } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { tema } from '../theme';

export function Rotas() {
  const { usuario } = useAuth();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: tema.cores.superficie },
        headerTintColor: tema.cores.texto,
        headerTitleStyle: { color: tema.cores.texto, fontFamily: tema.fontes.titulo, fontSize: 24 },
        contentStyle: { backgroundColor: tema.cores.fundo },
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="item/[id]" options={{ title: 'Detalhe', headerBackTitle: 'Voltar' }} />
      <Stack.Protected guard={!!usuario}>
        <Stack.Screen name="novo" options={{ presentation: 'modal', title: 'Publicar' }} />
      </Stack.Protected>
      <Stack.Protected guard={!usuario}>
        <Stack.Screen name="login" options={{ presentation: 'modal', title: 'Entrar' }} />
      </Stack.Protected>
    </Stack>
  );
}
