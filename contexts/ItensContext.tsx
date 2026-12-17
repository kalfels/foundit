import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { listarItens } from '../services/itens';
import type { Item } from '../types';

type ItensContextValue = {
  itens: Item[];
  carregando: boolean;
  erro: string | null;
  carregarItens: () => Promise<void>;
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

  const valor = useMemo(
    () => ({ itens, carregando, erro, carregarItens }),
    [itens, carregando, erro, carregarItens],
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
