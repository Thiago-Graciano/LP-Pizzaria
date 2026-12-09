import { useRef } from 'react'
import { Ingredient } from '../components/Ingredient'
import { brand, cta, ingredientPieces, order } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import { whatsappLink } from '../lib/whatsapp'
import s from './Cta.module.css'

// Cada peça da "chuva": qual recorte, largura (px), posição (%) e profundidade (0 = fundo, 1 = frente).
const STORM = [
  { image: ingredientPieces.manjericao3, size: 90, x: 4, y: 4, depth: 0.35 },
  { image: ingredientPieces.mucarela2, size: 250, x: 36, y: 0, depth: 1 },
  { image: ingredientPieces.tomate3, size: 190, x: 72, y: 24, depth: 0.75 },
  { image: ingredientPieces.farinha, size: 260, x: -4, y: 34, depth: 0.55 },
  { image: ingredientPieces.manjericao, size: 110, x: 48, y: 44, depth: 0.5 },
  { image: ingredientPieces.tomate2, size: 200, x: 44, y: 64, depth: 0.9 },
  { image: ingredientPieces.mucarela3, size: 120, x: 10, y: 76, depth: 0.3 },
  { image: ingredientPieces.manjericao2, size: 150, x: 80, y: 70, depth: 0.65 },
] as const

/** Ingredientes flutuando em profundidade: parallax no scroll e um leve desvio na direção do mouse. */
export function Cta() {
  const root = useRef<HTMLElement>(null)

  useGSAP((_, contextSafe) => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      const pieces = gsap.utils.toArray<HTMLElement>('[data-piece]')
      pieces.forEach((el) => {
        const depth = Number(el.dataset.depth)
        gsap.fromTo(el, { y: 180 * depth, rotation: -12 * depth }, {
          y: -60 * depth,
          rotation: 8 * depth,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
        })
      })

      const movers = pieces.map((el) => ({
        depth: Number(el.dataset.depth),
        x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }),
      }))
      const onMove = contextSafe!((e: PointerEvent) => {
        const dx = e.clientX / innerWidth - 0.5
        movers.forEach((m) => m.x(dx * 40 * m.depth))
      })
      root.current!.addEventListener('pointermove', onMove)
      return () => root.current?.removeEventListener('pointermove', onMove)
    })
  }, { scope: root })

  return (
    <section id="contato" ref={root} className={s.section} aria-labelledby="cta-title">
      <div className={s.content}>
        <h2 id="cta-title" className={`display ${s.title}`}>{cta.title}</h2>
        <p className={s.text}>{cta.text}</p>
        <div className={s.ctas}>
          <a className="btn" data-variant="tomato" href={whatsappLink(brand.whatsapp, order.options[0].message)} target="_blank" rel="noreferrer">Pedir pelo WhatsApp</a>
          <a className="btn" data-variant="ghost" href={whatsappLink(brand.whatsapp, order.options[2].message)} target="_blank" rel="noreferrer">Reservar mesa</a>
        </div>
        <address className={s.info}>{cta.info.map((l) => <span key={l}>{l}</span>)}</address>
      </div>
      <div className={s.storm} aria-hidden="true">
        {STORM.map((p, i) => (
          <div key={i} data-piece data-depth={p.depth} className={s.piece} style={{ left: `${p.x}%`, top: `${p.y}%`, zIndex: Math.round(p.depth * 10) }}>
            <Ingredient src={p.image} size={p.size} className={p.depth < 0.5 ? s.far : ''} />
          </div>
        ))}
      </div>
    </section>
  )
}
