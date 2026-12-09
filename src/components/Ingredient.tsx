import type { CSSProperties } from 'react'
import s from './Ingredient.module.css'

type Props = { src: string; size: number; className?: string; style?: CSSProperties }

/** Um ingrediente recortado (WebP com fundo transparente), decorativo. `size` é a largura em px. */
export function Ingredient({ src, size, className = '', style }: Props) {
  return <img src={src} alt="" width={size} className={`${s.piece} ${className}`} style={style} draggable={false} decoding="async" />
}
