export type Tipo = 'perdido' | 'achado';

export type Status = 'aberto' | 'resolvido';

export type Categoria = 'Documentos' | 'Eletrônicos' | 'Chaves' | 'Pets' | 'Roupas' | 'Outros';

export type Coordenada = {
  latitude: number;
  longitude: number;
};

export type Item = {
  id: string;
  tipo: Tipo;
  titulo: string;
  descricao: string;
  categoria: Categoria;
  local: string;
  coordenada: Coordenada | null;
  foto: string;
  status: Status;
  criadoEm: string;
  usuarioId: string;
  nomeContato: string;
  whatsapp: string;
};

export type NovoItem = Omit<Item, 'id'>;

export type Usuario = {
  id: string;
  nome: string;
  email: string;
  senha: string;
  whatsapp: string;
};
