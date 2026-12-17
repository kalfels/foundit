import { z } from 'zod';

export const schemaItem = z.object({
  tipo: z.enum(['perdido', 'achado'], { error: 'Escolha se perdeu ou achou' }),
  titulo: z
    .string()
    .trim()
    .min(3, 'Digite pelo menos 3 letras')
    .max(50, 'Use no máximo 50 letras'),
  descricao: z
    .string()
    .trim()
    .min(10, 'Descreva com pelo menos 10 letras')
    .max(300, 'Use no máximo 300 letras'),
  categoria: z.enum(['Documentos', 'Eletrônicos', 'Chaves', 'Pets', 'Roupas', 'Outros'], {
    error: 'Escolha uma categoria',
  }),
  local: z.string().trim().min(3, 'Digite pelo menos 3 letras'),
});

export type FormularioItem = z.infer<typeof schemaItem>;
