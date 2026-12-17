import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BotaoAcao } from '../components/BotaoAcao';
import { CampoTexto } from '../components/CampoTexto';
import { Chip } from '../components/Chip';
import { FormularioItem, schemaItem } from '../schemas/item';
import { tema } from '../theme';

const categorias = ['Documentos', 'Eletrônicos', 'Chaves', 'Pets', 'Roupas', 'Outros'] as const;

// Etapa 13 grava o item na API. Por enquanto só recebe os dados validados.
function enviar(dados: FormularioItem) {
  console.log('Formulário válido', dados);
}

export default function NovoScreen() {
  const { control, handleSubmit } = useForm<FormularioItem>({
    resolver: zodResolver(schemaItem),
    defaultValues: { tipo: undefined, titulo: '', descricao: '', categoria: undefined, local: '' },
  });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Controller
        control={control}
        name="tipo"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <View style={styles.grupo}>
            <Text style={styles.rotulo}>Você perdeu ou achou?</Text>
            <View style={styles.linha}>
              <Chip texto="Perdi" ativo={value === 'perdido'} onPress={() => onChange('perdido')} />
              <Chip texto="Achei" ativo={value === 'achado'} onPress={() => onChange('achado')} />
            </View>
            {error && <Text style={styles.erro}>{error.message}</Text>}
          </View>
        )}
      />

      <CampoTexto control={control} name="titulo" rotulo="Título" placeholder="Ex.: Carteira preta" />
      <CampoTexto
        control={control}
        name="descricao"
        rotulo="Descrição"
        placeholder="Descreva o item"
        multiline
      />

      <Controller
        control={control}
        name="categoria"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <View style={styles.grupo}>
            <Text style={styles.rotulo}>Categoria</Text>
            <View style={styles.linha}>
              {categorias.map((cat) => (
                <Chip key={cat} texto={cat} ativo={value === cat} onPress={() => onChange(cat)} />
              ))}
            </View>
            {error && <Text style={styles.erro}>{error.message}</Text>}
          </View>
        )}
      />

      <CampoTexto control={control} name="local" rotulo="Local" placeholder="Ex.: Biblioteca" />

      <BotaoAcao texto="Publicar" onPress={handleSubmit(enviar)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: tema.espacamento.medio, gap: tema.espacamento.medio },
  grupo: { gap: tema.espacamento.pequeno / 2 },
  rotulo: { color: tema.cores.texto, fontWeight: '600' },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: tema.espacamento.pequeno },
  erro: { color: tema.cores.perdido, fontSize: 13 },
});
