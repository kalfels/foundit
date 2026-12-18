import MapView, { Callout, Marker, type Region } from 'react-native-maps';
import { StyleSheet, Text, View } from 'react-native';
import { tema } from '../theme';
import type { Coordenada, Item } from '../types';

export type ItemNoMapa = Item & { coordenada: Coordenada };

// Ponto médio do bairro Salseiros, em Itajaí/SC
export const CENTRO_CIDADE: Region = {
  latitude: -26.9294,
  longitude: -48.6508,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
};

type MapaProps = {
  itens: ItemNoMapa[];
  onSelecionar: (item: ItemNoMapa) => void;
};

export function Mapa({ itens, onSelecionar }: MapaProps) {
  return (
    <MapView style={styles.mapa} initialRegion={CENTRO_CIDADE}>
      {itens.map((item) => (
        <Marker
          key={item.id}
          coordinate={item.coordenada}
          pinColor={item.tipo === 'perdido' ? tema.cores.perdido : tema.cores.achado}
          onCalloutPress={() => onSelecionar(item)}>
          <Callout>
            <View style={styles.balao}>
              <Text style={styles.titulo}>{item.titulo}</Text>
              <Text style={styles.local}>{item.local}</Text>
              <Text style={styles.toque}>Toque para ver o detalhe</Text>
            </View>
          </Callout>
        </Marker>
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  mapa: { flex: 1 },
  balao: {
    width: 200,
    padding: tema.espacamento.pequeno,
    gap: 4,
    backgroundColor: tema.cores.superficie,
    borderWidth: tema.borda.grossa,
    borderColor: tema.cores.borda,
    borderRadius: tema.raio.medio,
    ...tema.sombraGibi,
  },
  titulo: { fontWeight: '700', color: tema.cores.texto },
  local: { color: tema.cores.textoSecundario },
  toque: { color: tema.cores.azulRetro, fontWeight: '700', marginTop: 4, fontSize: 12 },
});
