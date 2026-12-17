import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { tema } from '../theme';

type CampoTextoProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  rotulo: string;
  placeholder?: string;
  multiline?: boolean;
};

export function CampoTexto<T extends FieldValues>({
  control,
  name,
  rotulo,
  placeholder,
  multiline,
}: CampoTextoProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={styles.grupo}>
          <Text style={styles.rotulo}>{rotulo}</Text>
          <TextInput
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder={placeholder}
            multiline={multiline}
            style={[styles.input, multiline && styles.multilinha, error && styles.inputErro]}
          />
          {error && <Text style={styles.erro}>{error.message}</Text>}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  grupo: { gap: tema.espacamento.pequeno / 2 },
  rotulo: { color: tema.cores.texto, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: tema.cores.borda,
    borderRadius: tema.raio.pequeno,
    paddingHorizontal: tema.espacamento.medio,
    paddingVertical: tema.espacamento.pequeno,
    backgroundColor: tema.cores.superficie,
    color: tema.cores.texto,
  },
  multilinha: { minHeight: 100, textAlignVertical: 'top' },
  inputErro: { borderColor: tema.cores.perdido },
  erro: { color: tema.cores.perdido, fontSize: 13 },
});
