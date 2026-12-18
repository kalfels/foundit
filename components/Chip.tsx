import { Pressable, StyleSheet, Text } from 'react-native';
import { tema } from '../theme';

type ChipProps = {
  texto: string;
  ativo: boolean;
  onPress: () => void;
};

export function Chip({ texto, ativo, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: ativo }}
      style={[styles.chip, ativo && styles.chipAtivo]}>
      <Text style={[styles.texto, ativo && styles.textoAtivo]}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: tema.espacamento.medio,
    paddingVertical: tema.espacamento.pequeno,
    borderRadius: tema.raio.pequeno,
    borderWidth: tema.borda.fina,
    borderColor: tema.cores.borda,
    backgroundColor: tema.cores.superficie,
  },
  chipAtivo: {
    backgroundColor: tema.cores.azulRetro,
    borderWidth: tema.borda.grossa,
    ...tema.sombraGibi,
  },
  texto: { color: tema.cores.texto, fontWeight: '600' },
  textoAtivo: { color: tema.cores.branco },
});
