import type { Item } from '../types';

export function textoBotaoWhatsApp(item: Item): string {
  return item.tipo === 'achado' ? 'É meu!' : 'Eu achei!';
}

export function montarMensagem(item: Item): string {
  const verbo = item.tipo === 'achado' ? 'encontrou' : 'perdeu';
  const fala = item.tipo === 'achado' ? 'Acho que é meu!' : 'Eu achei!';
  return `Oi, ${item.nomeContato}! Vi no FoundIt! que você ${verbo} "${item.titulo}". ${fala}`;
}

export function montarLinkWhatsApp(item: Item): string {
  return `https://wa.me/55${item.whatsapp}?text=${encodeURIComponent(montarMensagem(item))}`;
}
