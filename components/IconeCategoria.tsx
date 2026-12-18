import type { ReactNode } from 'react';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';
import { tema } from '../theme';
import type { Categoria } from '../types';

type IconeCategoriaProps = {
  categoria: Categoria;
  tamanho?: number;
};

const contorno = tema.cores.borda;
const espessura = 2.5;

const desenhos: Record<Categoria, ReactNode> = {
  Documentos: (
    <>
      <Path
        d="M10 5 H30 L38 13 V43 H10 Z"
        fill={tema.cores.branco}
        stroke={contorno}
        strokeWidth={espessura}
        strokeLinejoin="round"
      />
      <Path d="M30 5 V13 H38 Z" fill={tema.cores.bordaSuave} stroke={contorno} strokeWidth={espessura} strokeLinejoin="round" />
      <Path d="M16 22 H32 M16 28 H32 M16 34 H27" stroke={tema.cores.textoSecundario} strokeWidth={2} strokeLinecap="round" />
    </>
  ),
  Eletrônicos: (
    <>
      <Rect x={14} y={4} width={20} height={40} rx={4} fill={tema.cores.azulRetro} stroke={contorno} strokeWidth={espessura} />
      <Rect x={17} y={10} width={14} height={24} rx={1.5} fill={tema.cores.branco} stroke={contorno} strokeWidth={1.5} />
      <Circle cx={24} cy={39} r={1.8} fill={tema.cores.branco} />
    </>
  ),
  Chaves: (
    <>
      <Path d="M22 25 L38 41 M32 35 L36 31 M38 41 L42 37" stroke={contorno} strokeWidth={6} strokeLinecap="round" />
      <Path d="M22 25 L38 41 M32 35 L36 31 M38 41 L42 37" stroke={tema.cores.destaque} strokeWidth={2.5} strokeLinecap="round" />
      <Circle cx={16} cy={19} r={9} fill={tema.cores.destaque} stroke={contorno} strokeWidth={espessura} />
      <Circle cx={16} cy={19} r={3.5} fill={tema.cores.fundo} stroke={contorno} strokeWidth={1.5} />
    </>
  ),
  Pets: (
    <>
      <Ellipse cx={24} cy={31} rx={9} ry={7.5} fill={tema.cores.principal} stroke={contorno} strokeWidth={2} />
      <Ellipse cx={13} cy={22} rx={3.5} ry={4.5} fill={tema.cores.principal} stroke={contorno} strokeWidth={2} />
      <Ellipse cx={20} cy={14} rx={3.5} ry={4.5} fill={tema.cores.principal} stroke={contorno} strokeWidth={2} />
      <Ellipse cx={28} cy={14} rx={3.5} ry={4.5} fill={tema.cores.principal} stroke={contorno} strokeWidth={2} />
      <Ellipse cx={35} cy={22} rx={3.5} ry={4.5} fill={tema.cores.principal} stroke={contorno} strokeWidth={2} />
    </>
  ),
  Roupas: (
    <Path
      d="M16 6 L6 12 L10 22 L15 20 L15 42 H33 V20 L38 22 L42 12 L32 6 Q24 12 16 6 Z"
      fill={tema.cores.azulRetro}
      stroke={contorno}
      strokeWidth={espessura}
      strokeLinejoin="round"
    />
  ),
  Outros: (
    <>
      <Rect x={9} y={18} width={30} height={24} fill={tema.cores.destaque} stroke={contorno} strokeWidth={espessura} />
      <Rect x={6} y={11} width={36} height={8} fill={tema.cores.principal} stroke={contorno} strokeWidth={espessura} />
      <Path d="M24 11 V42" stroke={contorno} strokeWidth={2} />
    </>
  ),
};

export function IconeCategoria({ categoria, tamanho = 32 }: IconeCategoriaProps) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 48 48">
      {desenhos[categoria]}
    </Svg>
  );
}
