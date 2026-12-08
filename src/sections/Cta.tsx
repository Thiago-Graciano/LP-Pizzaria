import { useRef } from 'react'
import { Ingredient } from '../components/Ingredient'
import { brand, cta, ingredients, order } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import { whatsappLink } from '../lib/whatsapp'
import s from './Cta.module.css'

// Cada peça da "chuva": qual ingrediente, tamanho, posição (%) e profundidade (0 = fundo, 1 = frente).
const STORM = [
  { ing: 1, size: 120, x: 4, y: 4, depth: 0.4 },
  { ing: 2, size: 260, x: 34, y: 2, depth: 1 },
  { ing: 0, size: 180, x: 70, y: 26, depth: 0.7 },
  { ing: 1, size: 230, x: 0, y: 36, depth: 0.9 },
  { ing: 3, size: 120, x: 52, y: 46, depth: 0.5 },
  { ing: 2, size: 200, x: 50, y: 66, depth: 0.8 },
  { ing: 3, size: 140, x: 6, y: 78, depth: 0.3 },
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
            <Ingredient crop={ingredients[p.ing].crop} size={p.size} className={p.depth < 0.5 ? s.far : ''} />
          </div>
        ))}
      </div>
    </section>
  )
}
