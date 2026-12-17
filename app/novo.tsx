import { StyleSheet, Text, View } from 'react-native';

export default function NovoScreen() {
  return (
    <View style={styles.container}>
      <Text>Publicar</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
