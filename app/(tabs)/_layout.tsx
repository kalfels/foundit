import Ionicons from '@react-native-vector-icons/ionicons';
import { Tabs } from 'expo-router/js-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { tema } from '../../theme';

export default function TabsLayout() {
  return (
    <SafeAreaView edges={['top']} style={styles.area}>
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: tema.cores.fundo },
        tabBarActiveTintColor: tema.cores.principal,
        tabBarInactiveTintColor: tema.cores.textoSecundario,
        tabBarStyle: { backgroundColor: tema.cores.superficie, borderTopWidth: 2, borderTopColor: tema.cores.borda },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Mural',
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="mapa"
        options={{
          title: 'Mapa',
          tabBarIcon: ({ color, size }) => <Ionicons name="map-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
        }}
      />
    </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, backgroundColor: tema.cores.fundo },
});
