import { useEffect, useState } from 'react';
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { tema } from '../theme';
import type { Item } from '../types';
import { IconeCategoria } from './IconeCategoria';

type CartaoItemProps = {
  item: Item;
  onPress: () => void;
  indice?: number;
};

const ATRASO_POR_CARTAO = 60;
const MAX_CARTOES_COM_ATRASO = 6;

export function CartaoItem({ item, onPress, indice = 0 }: CartaoItemProps) {
  const resolvido = item.status === 'resolvido';
  const perdido = item.tipo === 'perdido';
  const cor = perdido ? tema.cores.perdido : tema.cores.achado;
  const [entrada] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(entrada, {
      toValue: 1,
      duration: 350,
      delay: Math.min(indice, MAX_CARTOES_COM_ATRASO) * ATRASO_POR_CARTAO,
      useNativeDriver: true,
    }).start();
  }, [entrada, indice]);

  const animacao = {
    opacity: entrada,
    transform: [
      {
        translateY: entrada.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }),
      },
    ],
  };

  return (
    <Animated.View style={animacao}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${perdido ? 'Perdido' : 'Achado'}: ${item.titulo}`}
        style={[styles.cartao, resolvido && styles.cartaoResolvido]}>
        {item.foto ? (
          <Image source={{ uri: item.foto }} style={styles.foto} />
        ) : (
          <View style={[styles.foto, styles.fotoIcone]}>
            <IconeCategoria categoria={item.categoria} tamanho={48} />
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
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    gap: tema.espacamento.medio,
    padding: tema.espacamento.medio,
    borderRadius: tema.raio.medio,
    backgroundColor: tema.cores.superficie,
    borderWidth: tema.borda.grossa,
    borderColor: tema.cores.borda,
    ...tema.sombraGibi,
  },
  cartaoResolvido: { opacity: 0.5 },
  foto: {
    width: 72,
    height: 72,
    borderRadius: tema.raio.pequeno,
    borderWidth: tema.borda.fina,
    borderColor: tema.cores.borda,
  },
  fotoIcone: { backgroundColor: tema.cores.fundo, alignItems: 'center', justifyContent: 'center' },
  conteudo: { flex: 1, justifyContent: 'center' },
  selos: { flexDirection: 'row', gap: tema.espacamento.pequeno, marginBottom: 4 },
  selo: {
    color: tema.cores.branco,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: tema.raio.pequeno,
    borderWidth: tema.borda.fina,
    borderColor: tema.cores.borda,
    overflow: 'hidden',
  },
  seloResolvido: { backgroundColor: tema.cores.textoSecundario },
  titulo: { color: tema.cores.texto, fontSize: 16, fontWeight: '800' },
  local: { color: tema.cores.textoSecundario, marginTop: 4 },
});
