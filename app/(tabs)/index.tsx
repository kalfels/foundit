import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Aviso } from '../../components/Aviso';
import { CartaoItem } from '../../components/CartaoItem';
import { Chip } from '../../components/Chip';
import { useItens } from '../../contexts/ItensContext';
import { useAuth } from '../../contexts/AuthContext';
import { tema } from '../../theme';
import { filtrarItens, type FiltroTipo } from '../../utils/itens';
import type { Item } from '../../types';

const filtros: { valor: FiltroTipo; texto: string }[] = [
  { valor: 'todos', texto: 'Todos' },
  { valor: 'perdido', texto: 'Perdidos' },
  { valor: 'achado', texto: 'Achados' },
];

export default function MuralScreen() {
  const { itens, carregando, erro, carregarItens } = useItens();
  const { sair } = useAuth();
  const [tipo, setTipo] = useState<FiltroTipo>('todos');
  const [busca, setBusca] = useState('');
  const visiveis = useMemo(() => filtrarItens(itens, tipo, busca), [itens, tipo, busca]);

  async function onSair() {
    await sair();
    router.push('/login');
  }

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <TextInput
          accessibilityLabel="Buscar item pelo título"
          placeholder="Buscar pelo título"
          value={busca}
          onChangeText={setBusca}
          style={styles.busca}
        />
        <View style={styles.chips}>
          {filtros.map((filtro) => (
            <Chip
              key={filtro.valor}
              texto={filtro.texto}
              ativo={tipo === filtro.valor}
              onPress={() => setTipo(filtro.valor)}
            />
          ))}
        </View>
      </View>

      <Conteudo
        itens={itens}
        visiveis={visiveis}
        carregando={carregando}
        erro={erro}
        carregarItens={carregarItens}
      />

      {/* Botões temporários para testar o login e o logout; remover na etapa 11 */}
      <View style={styles.botoesTeste}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Entrar na conta"
          onPress={() => router.push('/login')}
          style={styles.botaoEntrar}>
          <Text style={styles.textoSair}>Entrar</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sair da conta"
          onPress={onSair}
          style={styles.botaoSair}>
          <Text style={styles.textoSair}>Sair</Text>
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Publicar um item"
        onPress={() => router.push('/novo')}
        style={styles.botaoPublicar}>
        <Text style={styles.textoPublicar}>+ Publicar</Text>
      </Pressable>
    </View>
  );
}

type ConteudoProps = {
  itens: Item[];
  visiveis: Item[];
  carregando: boolean;
  erro: string | null;
  carregarItens: () => void;
};

function Conteudo({ itens, visiveis, carregando, erro, carregarItens }: ConteudoProps) {
  if (carregando && itens.length === 0) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={tema.cores.principal} />
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Aviso mensagem={erro} onTentarDeNovo={carregarItens} />
      </View>
    );
  }

  if (itens.length === 0) {
    return (
      <View style={styles.centro}>
        <Aviso mensagem="Nenhum item por aqui ainda." />
      </View>
    );
  }

  return (
    <FlatList
      data={visiveis}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <CartaoItem item={item} onPress={() => router.push(`/item/${item.id}`)} />}
      contentContainerStyle={styles.lista}
      ListEmptyComponent={<Aviso mensagem="Nenhum item encontrado com esses filtros." />}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topo: { padding: tema.espacamento.medio, gap: tema.espacamento.medio },
  busca: {
    borderWidth: 1,
    borderColor: tema.cores.borda,
    borderRadius: tema.raio.medio,
    paddingHorizontal: tema.espacamento.medio,
    paddingVertical: tema.espacamento.pequeno,
    backgroundColor: tema.cores.superficie,
    color: tema.cores.texto,
  },
  chips: { flexDirection: 'row', gap: tema.espacamento.pequeno },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: tema.espacamento.grande },
  lista: { padding: tema.espacamento.medio, paddingBottom: 96, gap: tema.espacamento.medio },
  botaoPublicar: {
    position: 'absolute',
    right: tema.espacamento.medio,
    bottom: tema.espacamento.medio,
    paddingHorizontal: tema.espacamento.grande,
    paddingVertical: tema.espacamento.medio,
    borderRadius: tema.raio.grande,
    backgroundColor: tema.cores.principal,
  },
  textoPublicar: { color: tema.cores.branco, fontWeight: '700' },
  botaoSair: {
    paddingHorizontal: tema.espacamento.medio,
    paddingVertical: tema.espacamento.medio,
    borderRadius: tema.raio.grande,
    backgroundColor: tema.cores.textoSecundario,
  },
  botaoEntrar: {
    paddingHorizontal: tema.espacamento.medio,
    paddingVertical: tema.espacamento.medio,
    borderRadius: tema.raio.grande,
    backgroundColor: tema.cores.achado,
  },
  botoesTeste: {
    position: 'absolute',
    left: tema.espacamento.medio,
    bottom: tema.espacamento.medio,
    flexDirection: 'row',
    gap: tema.espacamento.pequeno,
  },
  textoSair: { color: tema.cores.branco, fontWeight: '700' },
});
