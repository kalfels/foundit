import Ionicons from '@react-native-vector-icons/ionicons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, Linking, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Aviso } from '../../components/Aviso';
import { BotaoAcao } from '../../components/BotaoAcao';
import { iconesPorCategoria } from '../../components/CartaoItem';
import { useAuth } from '../../contexts/AuthContext';
import { useItens } from '../../contexts/ItensContext';
import { tema } from '../../theme';
import { montarLinkWhatsApp, textoBotaoWhatsApp } from '../../utils/whatsapp';

export default function ItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { usuario } = useAuth();
  const { itens, carregando, marcarResolvido, apagar } = useItens();
  const [executando, setExecutando] = useState(false);
  const item = itens.find((i) => i.id === id);

  if (!item) {
    return (
      <View style={styles.centralizado}>
        {carregando ? <Text style={styles.textoSecundario}>Carregando…</Text> : <Aviso mensagem="Item não encontrado." />}
      </View>
    );
  }

  const perdido = item.tipo === 'perdido';
  const resolvido = item.status === 'resolvido';
  const ehDono = usuario?.id === item.usuarioId;
  const cor = perdido ? tema.cores.perdido : tema.cores.achado;
  const data = new Date(item.criadoEm).toLocaleDateString('pt-BR');

  async function abrirWhatsApp() {
    try {
      await Linking.openURL(montarLinkWhatsApp(item!));
    } catch {
      Alert.alert('Não foi possível abrir o WhatsApp', 'Verifique se o aplicativo está instalado.');
    }
  }

  async function resolver() {
    setExecutando(true);
    try {
      await marcarResolvido(item!.id);
    } catch (e) {
      Alert.alert('Não foi possível marcar como resolvido', e instanceof Error ? e.message : 'Tente de novo.');
    } finally {
      setExecutando(false);
    }
  }

  async function apagarAnuncio() {
    setExecutando(true);
    try {
      await apagar(item!.id);
      router.back();
    } catch (e) {
      Alert.alert('Não foi possível apagar o anúncio', e instanceof Error ? e.message : 'Tente de novo.');
      setExecutando(false);
    }
  }

  function confirmarApagar() {
    Alert.alert('Apagar anúncio', 'Tem certeza? Essa ação não pode ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Apagar', style: 'destructive', onPress: apagarAnuncio },
    ]);
  }

  async function compartilhar() {
    try {
      await Share.share({
        message: `${perdido ? 'Perdido' : 'Achado'}: ${item!.titulo} (${item!.local}) - FoundIt!`,
      });
    } catch {
      Alert.alert('Não foi possível compartilhar', 'Tente novamente.');
    }
  }

  return (
    <>
      <Stack.Screen options={{ title: perdido ? 'Item perdido' : 'Item achado' }} />
      <ScrollView contentContainerStyle={styles.container}>
        {item.foto ? (
          <Image source={{ uri: item.foto }} style={styles.foto} />
        ) : (
          <View style={[styles.foto, styles.fotoIcone]}>
            <Ionicons name={iconesPorCategoria[item.categoria]} size={64} color={tema.cores.textoSecundario} />
          </View>
        )}

        <View style={styles.selos}>
          <Text style={[styles.selo, { backgroundColor: cor }]}>{perdido ? 'PERDIDO' : 'ACHADO'}</Text>
          {resolvido && <Text style={[styles.selo, styles.seloResolvido]}>RESOLVIDO</Text>}
        </View>

        <Text style={styles.titulo}>{item.titulo}</Text>
        <Text style={styles.descricao}>{item.descricao}</Text>

        <View style={styles.detalhes}>
          <Text style={styles.linha}>Categoria: {item.categoria}</Text>
          <Text style={styles.linha}>Local: {item.local}</Text>
          <Text style={styles.linha}>Data: {data}</Text>
          <Text style={styles.linha}>Publicado por: {item.nomeContato}</Text>
        </View>

        {item.coordenada && (
          <MapView
            style={styles.mapaPequeno}
            scrollEnabled={false}
            zoomEnabled={false}
            rotateEnabled={false}
            pitchEnabled={false}
            initialRegion={{
              ...item.coordenada,
              latitudeDelta: 0.005,
              longitudeDelta: 0.005,
            }}>
            <Marker coordinate={item.coordenada} pinColor={cor} />
          </MapView>
        )}

        {!resolvido && !ehDono && <BotaoAcao texto={textoBotaoWhatsApp(item)} onPress={abrirWhatsApp} />}
        <BotaoAcao texto="Compartilhar" vazado onPress={compartilhar} />

        {ehDono && (
          <>
            {!resolvido && (
              <BotaoAcao texto="Marcar como resolvido" carregando={executando} onPress={resolver} />
            )}
            <BotaoAcao texto="Apagar anúncio" vazado carregando={executando} onPress={confirmarApagar} />
          </>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: tema.espacamento.grande, gap: tema.espacamento.medio },
  centralizado: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: tema.espacamento.grande },
  textoSecundario: { color: tema.cores.textoSecundario },
  foto: { width: '100%', height: 220, borderRadius: tema.raio.medio },
  fotoIcone: { backgroundColor: tema.cores.superficie, alignItems: 'center', justifyContent: 'center' },
  selos: { flexDirection: 'row', gap: tema.espacamento.pequeno },
  selo: {
    color: tema.cores.branco,
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: tema.raio.pequeno,
    overflow: 'hidden',
  },
  seloResolvido: { backgroundColor: tema.cores.textoSecundario },
  titulo: { color: tema.cores.texto, fontSize: 22, fontWeight: '700' },
  descricao: { color: tema.cores.texto, fontSize: 16 },
  detalhes: {
    gap: tema.espacamento.pequeno,
    padding: tema.espacamento.medio,
    borderRadius: tema.raio.medio,
    backgroundColor: tema.cores.superficie,
  },
  linha: { color: tema.cores.texto, fontSize: 15 },
  mapaPequeno: { height: 180, borderRadius: tema.raio.medio },
});
