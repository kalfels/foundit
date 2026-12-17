import { AuthProvider } from '../contexts/AuthContext';
import { ItensProvider } from '../contexts/ItensContext';
import { Rotas } from '../components/Rotas';

export default function RootLayout() {
  return (
    <AuthProvider>
      <ItensProvider>
        <Rotas />
      </ItensProvider>
    </AuthProvider>
  );
}
