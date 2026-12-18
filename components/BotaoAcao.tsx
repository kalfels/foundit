import { useState } from 'react';
import { ActivityIndicator, Animated, Pressable, StyleSheet, Text } from 'react-native';
import { tema } from '../theme';

type BotaoAcaoProps = {
  texto: string;
  onPress: () => void;
  vazado?: boolean;
  carregando?: boolean;
};

export function BotaoAcao({ texto, onPress, vazado = false, carregando = false }: BotaoAcaoProps) {
  const [escala] = useState(() => new Animated.Value(1));

  const animar = (valor: number) =>
    Animated.spring(escala, { toValue: valor, useNativeDriver: true }).start();

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => animar(0.95)}
      onPressOut={() => animar(1)}
      disabled={carregando}
      accessibilityRole="button"
      accessibilityState={{ disabled: carregando, busy: carregando }}>
      <Animated.View
        style={[styles.botao, vazado ? styles.vazado : styles.preenchido, { transform: [{ scale: escala }] }]}>
        {carregando ? (
          <ActivityIndicator color={vazado ? tema.cores.principal : tema.cores.branco} />
        ) : (
          <Text style={[styles.texto, vazado ? styles.textoVazado : styles.textoPreenchido]}>{texto}</Text>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    minHeight: 48,
    paddingHorizontal: tema.espacamento.grande,
    borderRadius: tema.raio.medio,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: tema.cores.principal,
  },
  preenchido: { backgroundColor: tema.cores.principal },
  vazado: { backgroundColor: 'transparent' },
  texto: { fontWeight: '700', fontSize: 16 },
  textoPreenchido: { color: tema.cores.branco },
  textoVazado: { color: tema.cores.principal },
});
