import type { CSSProperties } from 'react'
import { ingredientsPhoto } from '../content'
import s from './Ingredient.module.css'

type Props = { crop: readonly number[]; size: number; className?: string; style?: CSSProperties }

/**
 * Um ingrediente recortado da foto de ingredientes (fundo preto). O recorte é feito com
 * background-position, então todos usam a mesma imagem e o navegador baixa ela uma vez só.
 */
export function Ingredient({ crop: [x, y, w, h], size, className = '', style }: Props) {
  const vars = {
    '--w': `${size}px`,
    '--ratio': `${(w * 4) / (h * 3)}`, // a foto é 4:3
    '--bg-size': `${10000 / w}% ${10000 / h}%`,
    '--bg-pos': `${(x / (100 - w)) * 100}% ${(y / (100 - h)) * 100}%`,
    backgroundImage: `url(${ingredientsPhoto})`,
    ...style,
  } as CSSProperties
  return <span className={`${s.piece} ${className}`} style={vars} aria-hidden="true" />
}
