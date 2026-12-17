import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { apagarItem, atualizarStatus, criarItem, listarItens } from '../services/itens';
import type { Item, NovoItem } from '../types';

type ItensContextValue = {
  itens: Item[];
  carregando: boolean;
  erro: string | null;
  carregarItens: () => Promise<void>;
  publicar: (dados: NovoItem) => Promise<void>;
  marcarResolvido: (id: string) => Promise<void>;
  apagar: (id: string) => Promise<void>;
};

const ItensContext = createContext<ItensContextValue | null>(null);

export function ItensProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<Item[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregarItens = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const lista = await listarItens();
      setItens(lista);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível carregar os itens.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarItens();
  }, [carregarItens]);

  // Quem chama trata o erro na própria tela.
  const publicar = useCallback(async (dados: NovoItem) => {
    const criado = await criarItem(dados);
    setItens((atual) => [criado, ...atual]);
  }, []);

  const marcarResolvido = useCallback(async (id: string) => {
    const atualizado = await atualizarStatus(id, 'resolvido');
    setItens((atual) => atual.map((item) => (item.id === id ? atualizado : item)));
  }, []);

  const apagar = useCallback(async (id: string) => {
    await apagarItem(id);
    setItens((atual) => atual.filter((item) => item.id !== id));
  }, []);

  const valor = useMemo(
    () => ({ itens, carregando, erro, carregarItens, publicar, marcarResolvido, apagar }),
    [itens, carregando, erro, carregarItens, publicar, marcarResolvido, apagar],
  );

  return <ItensContext.Provider value={valor}>{children}</ItensContext.Provider>;
}

export function useItens(): ItensContextValue {
  const contexto = useContext(ItensContext);
  if (!contexto) {
    throw new Error('useItens deve ser usado dentro de ItensProvider.');
  }
  return contexto;
}
