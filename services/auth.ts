import type { Usuario } from '../types';
import api from './api';
import type { Sessao } from './sessao';

export async function entrarComEmailSenha(email: string, senha: string): Promise<Sessao> {
  let usuarios: Usuario[];
  try {
    const { data } = await api.get<Usuario[]>('/usuarios', { params: { email } });
    usuarios = data;
  } catch {
    throw new Error('Não foi possível entrar. Tente novamente.');
  }

  const usuario = usuarios.find((u) => u.senha === senha);
  if (!usuario) {
    throw new Error('E-mail ou senha incorretos.');
  }

  const { senha: _senha, ...sessao } = usuario;
  return sessao;
}
