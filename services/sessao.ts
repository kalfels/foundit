import * as SecureStore from 'expo-secure-store';
import type { Usuario } from '../types';

// A senha não é guardada na sessão, só os dados da pessoa logada.
export type Sessao = Omit<Usuario, 'senha'>;

const CHAVE = 'foundit_sessao';

export async function salvarSessao(sessao: Sessao): Promise<void> {
  await SecureStore.setItemAsync(CHAVE, JSON.stringify(sessao));
}

export async function lerSessao(): Promise<Sessao | null> {
  const valor = await SecureStore.getItemAsync(CHAVE);
  return valor ? (JSON.parse(valor) as Sessao) : null;
}

export async function apagarSessao(): Promise<void> {
  await SecureStore.deleteItemAsync(CHAVE);
}
