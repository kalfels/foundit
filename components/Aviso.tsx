import { StyleSheet, Text, View } from 'react-native';
import { tema } from '../theme';
import { BotaoAcao } from './BotaoAcao';

type AvisoProps = {
  mensagem: string;
  onTentarDeNovo?: () => void;
};

export function Aviso({ mensagem, onTentarDeNovo }: AvisoProps) {
  return (
    <View style={styles.container} accessibilityRole="alert">
      <Text style={styles.mensagem}>{mensagem}</Text>
      {onTentarDeNovo && <BotaoAcao texto="Tentar de novo" vazado onPress={onTentarDeNovo} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: tema.espacamento.medio,
    padding: tema.espacamento.medio,
    borderRadius: tema.raio.medio,
    backgroundColor: tema.cores.superficie,
    borderWidth: 1,
    borderColor: tema.cores.borda,
  },
  mensagem: { color: tema.cores.texto, fontSize: 15 },
});
