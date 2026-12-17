import * as Location from 'expo-location';
import { useCallback, useState } from 'react';
import type { Coordenada } from '../types';

// A posição só é buscada quando a pessoa chama `pedir`, não ao abrir a tela.
export function useLocalizacao() {
  const [coordenada, setCoordenada] = useState<Coordenada | null>(null);
  const [buscando, setBuscando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const pedir = useCallback(async () => {
    setBuscando(true);
    setErro(null);
    try {
      const permissao = await Location.requestForegroundPermissionsAsync();
      if (permissao.status !== 'granted') {
        setErro('Permissão de localização negada. Você pode publicar sem ela.');
        return;
      }
      const posicao = await Location.getCurrentPositionAsync({});
      setCoordenada({
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
      });
    } catch {
      setErro('Não foi possível obter sua localização. Você pode publicar sem ela.');
    } finally {
      setBuscando(false);
    }
  }, []);

  return { coordenada, buscando, erro, pedir };
}
