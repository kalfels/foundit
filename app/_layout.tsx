import { AuthProvider } from '../contexts/AuthContext';
import { ItensProvider } from '../contexts/ItensContext';
import { RascunhoProvider } from '../contexts/RascunhoContext';
import { Rotas } from '../components/Rotas';

export default function RootLayout() {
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
