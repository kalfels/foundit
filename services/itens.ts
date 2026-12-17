import type { Item, NovoItem, Status } from '../types';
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

export async function atualizarStatus(id: string, status: Status): Promise<Item> {
  try {
    const { data } = await api.patch<Item>(`/itens/${id}`, { status });
    return data;
  } catch {
    throw new Error('Não foi possível atualizar o item. Tente de novo.');
  }
}

export async function apagarItem(id: string): Promise<void> {
  try {
    await api.delete(`/itens/${id}`);
  } catch {
    throw new Error('Não foi possível apagar o anúncio. Tente de novo.');
  }
}
