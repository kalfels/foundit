import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Image, Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BotaoAcao } from '../components/BotaoAcao';
import { CameraCaptura } from '../components/CameraCaptura';
import { CampoTexto } from '../components/CampoTexto';
import { Chip } from '../components/Chip';
import { useAuth } from '../contexts/AuthContext';
import { useItens } from '../contexts/ItensContext';
import { useRascunho } from '../contexts/RascunhoContext';
import { useLocalizacao } from '../hooks/useLocalizacao';
import { FormularioItem, schemaItem } from '../schemas/item';
import { tema } from '../theme';

const categorias = ['Documentos', 'Eletrônicos', 'Chaves', 'Pets', 'Roupas', 'Outros'] as const;

export default function NovoScreen() {
  const router = useRouter();
  const { usuario } = useAuth();
  const { publicar } = useItens();
  const localizacao = useLocalizacao();
  const { campos, foto, coordenada, salvarRascunho, limparRascunho } = useRascunho();
  const [cameraAberta, setCameraAberta] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState<string | null>(null);

  const { control, handleSubmit, watch } = useForm<FormularioItem>({
    resolver: zodResolver(schemaItem),
    defaultValues: {
      tipo: campos.tipo,
      titulo: campos.titulo ?? '',
      descricao: campos.descricao ?? '',
      categoria: campos.categoria,
      local: campos.local ?? '',
    },
  });

  // Guarda cada alteração do formulário no rascunho, para sobreviver ao fechamento da tela.
  useEffect(() => {
    const assinatura = watch((valores) => salvarRascunho({ campos: valores }));
    return () => assinatura.unsubscribe();
  }, [watch, salvarRascunho]);

  // A localização é buscada pelo hook, que some ao fechar a tela. Por isso ela é copiada ao rascunho.
  useEffect(() => {
    if (localizacao.coordenada) salvarRascunho({ coordenada: localizacao.coordenada });
  }, [localizacao.coordenada, salvarRascunho]);

  async function enviar(dados: FormularioItem) {
    if (!usuario) return;
    setEnviando(true);
    setErroEnvio(null);
    try {
      await publicar({
        ...dados,
        foto: foto ?? '',
        coordenada,
        status: 'aberto',
        criadoEm: new Date().toISOString(),
        usuarioId: usuario.id,
        nomeContato: usuario.nome,
        whatsapp: usuario.whatsapp,
      });
      limparRascunho();
      router.dismissTo('/');
    } catch (e) {
      setErroEnvio(e instanceof Error ? e.message : 'Não foi possível publicar o item.');
    } finally {
      setEnviando(false);
    }
  }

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

      <CampoTexto control={control} name="local" rotulo="Onde?" placeholder="Ex.: Biblioteca" />

      <View style={styles.grupo}>
        <Text style={styles.rotulo}>Foto (opcional)</Text>
        {foto && <Image source={{ uri: foto }} style={styles.miniatura} />}
        <BotaoAcao texto={foto ? 'Tirar outra foto' : 'Tirar foto'} vazado onPress={() => setCameraAberta(true)} />
      </View>

      <View style={styles.grupo}>
        <Text style={styles.rotulo}>Localização (opcional)</Text>
        {coordenada && <Text style={styles.sucesso}>Localização marcada</Text>}
        {localizacao.erro && <Text style={styles.erro}>{localizacao.erro}</Text>}
        <BotaoAcao
          texto="Usar minha localização"
          vazado
          carregando={localizacao.buscando}
          onPress={localizacao.pedir}
        />
      </View>

      {erroEnvio && <Text style={styles.erro}>{erroEnvio}</Text>}

      <BotaoAcao texto="Publicar" carregando={enviando} onPress={handleSubmit(enviar)} />

      <Modal visible={cameraAberta} animationType="slide" onRequestClose={() => setCameraAberta(false)}>
        <CameraCaptura
          onFoto={(uri) => {
            salvarRascunho({ foto: uri });
            setCameraAberta(false);
          }}
          onFechar={() => setCameraAberta(false)}
        />
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: tema.espacamento.medio, gap: tema.espacamento.medio },
  grupo: { gap: tema.espacamento.pequeno / 2 },
  rotulo: { color: tema.cores.texto, fontWeight: '600' },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: tema.espacamento.pequeno },
  erro: { color: tema.cores.perdido, fontSize: 13 },
  sucesso: { color: tema.cores.achado, fontSize: 13, fontWeight: '600' },
  miniatura: { width: 120, height: 120, borderRadius: tema.raio.pequeno },
});

