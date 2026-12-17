import type { Item, NovoItem } from '../types';
import api from './api';

export async function listarItens(): Promise<Item[]> {
  try {
    const { data } = await api.get<Item[]>('/itens');
    return data;
  } catch {
    throw new Error('Não foi possível carregar os itens.');
  }
}

export async function criarItem(dados: NovoItem): Promise<Item> {
  try {
    const { data } = await api.post<Item>('/itens', dados);
    return data;
  } catch {
    throw new Error('Não foi possível publicar o item. Tente de novo.');
  }
}
