import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { tema } from '../theme';
import { BotaoAcao } from './BotaoAcao';

type CameraCapturaProps = {
  onFoto: (uri: string) => void;
  onFechar: () => void;
};

export function CameraCaptura({ onFoto, onFechar }: CameraCapturaProps) {
  const [permissao, pedirPermissao] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [tirando, setTirando] = useState(false);

  async function tirarFoto() {
    if (!cameraRef.current) return;
    setTirando(true);
    try {
      const foto = await cameraRef.current.takePictureAsync();
      if (foto) onFoto(foto.uri);
    } finally {
      setTirando(false);
    }
  }

  if (!permissao) {
    return <View style={styles.centro} />;
  }

  if (!permissao.granted) {
    return (
      <View style={styles.centro}>
        <Text style={styles.aviso}>
          Precisamos da câmera para tirar a foto. Você também pode publicar sem foto.
        </Text>
        <BotaoAcao texto="Permitir câmera" onPress={pedirPermissao} />
        <BotaoAcao texto="Voltar" vazado onPress={onFechar} />
      </View>
    );
  }

  return (
    <View style={styles.tela}>
      <CameraView ref={cameraRef} style={styles.camera} facing="back" />
      <View style={styles.barra}>
        <BotaoAcao texto="Cancelar" vazado onPress={onFechar} />
        <BotaoAcao texto="Tirar foto" onPress={tirarFoto} carregando={tirando} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: tema.cores.texto },
  camera: { flex: 1 },
  barra: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: tema.espacamento.medio,
    backgroundColor: tema.cores.superficie,
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: tema.espacamento.grande,
    gap: tema.espacamento.medio,
    backgroundColor: tema.cores.fundo,
  },
  aviso: { color: tema.cores.texto, textAlign: 'center' },
});
