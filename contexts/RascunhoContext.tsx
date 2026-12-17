import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { FormularioItem } from '../schemas/item';
import type { Coordenada } from '../types';

// Rascunho da publicação, guardado em memória para não perder os dados se a tela for fechada.
export type Rascunho = {
  campos: Partial<FormularioItem>;
  foto: string | null;
  coordenada: Coordenada | null;
};

type RascunhoContextValue = Rascunho & {
  salvarRascunho: (parcial: Partial<Rascunho>) => void;
  limparRascunho: () => void;
};

const rascunhoVazio: Rascunho = { campos: {}, foto: null, coordenada: null };

const RascunhoContext = createContext<RascunhoContextValue | null>(null);

export function RascunhoProvider({ children }: { children: ReactNode }) {
  const [rascunho, setRascunho] = useState<Rascunho>(rascunhoVazio);

  const salvarRascunho = useCallback((parcial: Partial<Rascunho>) => {
    setRascunho((atual) => ({ ...atual, ...parcial }));
  }, []);

  const limparRascunho = useCallback(() => setRascunho(rascunhoVazio), []);

  const valor = useMemo(
    () => ({ ...rascunho, salvarRascunho, limparRascunho }),
    [rascunho, salvarRascunho, limparRascunho],
  );

  return <RascunhoContext.Provider value={valor}>{children}</RascunhoContext.Provider>;
}

export function useRascunho(): RascunhoContextValue {
  const contexto = useContext(RascunhoContext);
  if (!contexto) {
    throw new Error('useRascunho deve ser usado dentro de RascunhoProvider.');
  }
  return contexto;
}
