import { StyleSheet, Text, View } from 'react-native';

export default function MuralScreen() {
  return (
    <View style={styles.container}>
      <Text>Mural</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
