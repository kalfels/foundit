import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { tema } from '../theme';

export default function LoginScreen() {
  const { next } = useLocalSearchParams<{ next?: string }>();
  const { entrar } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function onEntrar() {
    if (!email.trim() || !senha) {
      setErro('Preencha e-mail e senha.');
      return;
    }
    setErro(null);
    setEnviando(true);
    try {
      // Ao entrar, o Stack.Protected remove esta tela; por isso não usamos router.back().
      await entrar(email.trim(), senha);
      if (next === 'novo') {
        router.push('/novo');
      }
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível entrar.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="voce@email.com"
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        placeholder="Sua senha"
      />

      {erro && <Text style={styles.erro}>{erro}</Text>}

      <Pressable
        style={[styles.botao, enviando && styles.botaoDesabilitado]}
        onPress={onEntrar}
        disabled={enviando}>
        <Text style={styles.botaoTexto}>{enviando ? 'Entrando...' : 'Entrar'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: tema.espacamento.grande, backgroundColor: tema.cores.fundo },
  label: { color: tema.cores.texto, fontWeight: '600', marginTop: tema.espacamento.medio, marginBottom: tema.espacamento.pequeno },
  input: {
    backgroundColor: tema.cores.superficie,
    borderColor: tema.cores.borda,
    borderWidth: 1,
    borderRadius: tema.raio.medio,
    padding: tema.espacamento.medio,
    fontSize: 16,
  },
  erro: { color: tema.cores.perdido, marginTop: tema.espacamento.medio },
  botao: {
    backgroundColor: tema.cores.principal,
    borderRadius: tema.raio.medio,
    padding: tema.espacamento.medio,
    alignItems: 'center',
    marginTop: tema.espacamento.grande,
  },
  botaoDesabilitado: { opacity: 0.6 },
  botaoTexto: { color: tema.cores.branco, fontWeight: '600', fontSize: 16 },
});
