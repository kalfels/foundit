import { router } from 'expo-router';
import { useMemo } from 'react';
import { Mapa, type ItemNoMapa } from '../../components/Mapa';
import { useItens } from '../../contexts/ItensContext';

export default function MapaScreen() {
  const { itens } = useItens();
  const noMapa = useMemo(
    () => itens.filter((i): i is ItemNoMapa => i.status === 'aberto' && i.coordenada !== null),
    [itens]
  );

  return <Mapa itens={noMapa} onSelecionar={(item) => router.push(`/item/${item.id}`)} />;
}

