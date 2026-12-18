import { Bangers_400Regular } from '@expo-google-fonts/bangers';
import { ComicNeue_400Regular, ComicNeue_700Bold } from '@expo-google-fonts/comic-neue';
import { useFonts } from 'expo-font';
import { AuthProvider } from '../contexts/AuthContext';
import { ItensProvider } from '../contexts/ItensContext';
import { RascunhoProvider } from '../contexts/RascunhoContext';
import { Rotas } from '../components/Rotas';

export default function RootLayout() {
  const [fontesCarregadas] = useFonts({
    Bangers_400Regular,
    ComicNeue_400Regular,
    ComicNeue_700Bold,
  });

  if (!fontesCarregadas) return null;

  return (
    <AuthProvider>
      <ItensProvider>
        <RascunhoProvider>
          <Rotas />
        </RascunhoProvider>
      </ItensProvider>
    </AuthProvider>
  );
}
