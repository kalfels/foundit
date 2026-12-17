import type { Item, Tipo } from '../types';

export type FiltroTipo = 'todos' | Tipo;

export function filtrarItens(itens: Item[], tipo: FiltroTipo, busca: string): Item[] {
  const termo = busca.trim().toLowerCase();

  const filtrados = itens.filter((item) => {
    if (tipo !== 'todos' && item.tipo !== tipo) return false;
    return item.titulo.toLowerCase().includes(termo);
  });

  const abertos = filtrados.filter((item) => item.status !== 'resolvido');
  const resolvidos = filtrados.filter((item) => item.status === 'resolvido');
  return [...abertos, ...resolvidos];
}
