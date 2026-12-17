import Ionicons from '@react-native-vector-icons/ionicons';
import { Tabs } from 'expo-router/js-tabs';
import { tema } from '../../theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        sceneStyle: { backgroundColor: tema.cores.fundo },
        tabBarActiveTintColor: tema.cores.principal,
        tabBarInactiveTintColor: tema.cores.textoSecundario,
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
  );
}
