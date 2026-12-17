import Ionicons from '@react-native-vector-icons/ionicons';
import type { ComponentProps } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { tema } from '../theme';
import type { Categoria, Item } from '../types';

type CartaoItemProps = {
  item: Item;
  onPress: () => void;
};

export type NomeIcone = ComponentProps<typeof Ionicons>['name'];

export const iconesPorCategoria: Record<Categoria, NomeIcone> = {
  Documentos: 'card-outline',
  Eletrônicos: 'phone-portrait-outline',
  Chaves: 'key-outline',
  Pets: 'paw-outline',
  Roupas: 'shirt-outline',
  Outros: 'cube-outline',
};

export function CartaoItem({ item, onPress }: CartaoItemProps) {
  const resolvido = item.status === 'resolvido';
  const perdido = item.tipo === 'perdido';
  const cor = perdido ? tema.cores.perdido : tema.cores.achado;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${perdido ? 'Perdido' : 'Achado'}: ${item.titulo}`}
      style={[styles.cartao, resolvido && styles.cartaoResolvido]}>
      {item.foto ? (
        <Image source={{ uri: item.foto }} style={styles.foto} />
      ) : (
        <View style={[styles.foto, styles.fotoIcone]}>
          <Ionicons
            name={iconesPorCategoria[item.categoria]}
            size={32}
            color={tema.cores.textoSecundario}
          />
        </View>
      )}
      <View style={styles.conteudo}>
        <View style={styles.selos}>
          <Text style={[styles.selo, { backgroundColor: cor }]}>{perdido ? 'PERDIDO' : 'ACHADO'}</Text>
          {resolvido && <Text style={[styles.selo, styles.seloResolvido]}>RESOLVIDO</Text>}
        </View>
        <Text style={styles.titulo} numberOfLines={1}>
          {item.titulo}
        </Text>
        <Text style={styles.local} numberOfLines={1}>
          {item.local}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    gap: tema.espacamento.medio,
    padding: tema.espacamento.medio,
    borderRadius: tema.raio.medio,
    backgroundColor: tema.cores.superficie,
    borderWidth: 1,
    borderColor: tema.cores.borda,
  },
  cartaoResolvido: { opacity: 0.5 },
  foto: { width: 72, height: 72, borderRadius: tema.raio.pequeno },
  fotoIcone: { backgroundColor: tema.cores.fundo, alignItems: 'center', justifyContent: 'center' },
  conteudo: { flex: 1, justifyContent: 'center' },
  selos: { flexDirection: 'row', gap: tema.espacamento.pequeno, marginBottom: 4 },
  selo: {
    color: tema.cores.branco,
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: tema.raio.pequeno,
    overflow: 'hidden',
  },
  seloResolvido: { backgroundColor: tema.cores.textoSecundario },
  titulo: { color: tema.cores.texto, fontSize: 16, fontWeight: '700' },
  local: { color: tema.cores.textoSecundario, marginTop: 4 },
});
