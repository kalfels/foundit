import type { Item } from '../types';
import api from './api';

export async function listarItens(): Promise<Item[]> {
  try {
    const { data } = await api.get<Item[]>('/itens');
    return data;
  } catch {
    throw new Error('Não foi possível carregar os itens.');
  }
}
