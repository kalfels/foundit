import { router } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Aviso } from '../../components/Aviso';
import { BotaoAcao } from '../../components/BotaoAcao';
import { CartaoItem } from '../../components/CartaoItem';
import { useAuth } from '../../contexts/AuthContext';
import { useItens } from '../../contexts/ItensContext';
import { tema } from '../../theme';

export default function PerfilScreen() {
  const { usuario, sair } = useAuth();
  const { itens } = useItens();
  const meusItens = useMemo(
    () => (usuario ? itens.filter((item) => item.usuarioId === usuario.id) : []),
    [itens, usuario],
  );

  if (!usuario) {
    return (
      <View style={styles.centro}>
        <Aviso mensagem="Entre na sua conta para ver e gerenciar seus anúncios." />
        <BotaoAcao texto="Entrar" onPress={() => router.push('/login')} />
      </View>
    );
  }

  return (
    <FlatList
      data={meusItens}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <CartaoItem item={item} onPress={() => router.push(`/item/${item.id}`)} />}
      contentContainerStyle={styles.lista}
      ListHeaderComponent={
        <View style={styles.cabecalho}>
          <Text style={styles.ola}>Olá, {usuario.nome}</Text>
          <Text style={styles.subtitulo}>Meus anúncios</Text>
        </View>
      }
      ListEmptyComponent={<Aviso mensagem="Você ainda não publicou nenhum item." />}
      ListFooterComponent={
        <View style={styles.rodape}>
          <Pressable accessibilityRole="button" onPress={sair} style={styles.botaoSair}>
            <Text style={styles.textoSair}>Sair</Text>
          </Pressable>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: tema.espacamento.grande,
    gap: tema.espacamento.medio,
  },
  lista: { padding: tema.espacamento.medio, gap: tema.espacamento.medio },
  cabecalho: { gap: tema.espacamento.pequeno, marginBottom: tema.espacamento.medio },
  ola: { color: tema.cores.texto, fontSize: 20, fontWeight: '700' },
  subtitulo: { color: tema.cores.textoSecundario, fontSize: 16 },
  rodape: { marginTop: tema.espacamento.grande },
  botaoSair: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tema.cores.superficie,
    borderColor: tema.cores.perdido,
    borderWidth: tema.borda.grossa,
    borderRadius: tema.raio.medio,
    ...tema.sombraGibi,
  },
  textoSair: { color: tema.cores.perdido, fontWeight: '800', fontSize: 16 },
});

