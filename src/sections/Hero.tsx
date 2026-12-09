import { useRef } from 'react'
import { Ingredient } from '../components/Ingredient'
import { brand, hero, ingredients, order } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import { whatsappLink } from '../lib/whatsapp'
import s from './Hero.module.css'

const SLICES = 6
const SLICE_ANGLE = 360 / SLICES

/** Cada cunha invade a vizinha em meio grau: sem isso, o antialiasing do recorte desenha uma linha fina entre as fatias. */
const OVERLAP = 0.5

/** Cunha de 60° do centro até além da borda (a foto tem fundo transparente, então o círculo vem dela). */
const wedge = (i: number) => {
  const pt = (deg: number) => {
    const r = (deg * Math.PI) / 180
    return `${50 + Math.cos(r) * 75}% ${50 + Math.sin(r) * 75}%`
  }
  const a = i * SLICE_ANGLE
  return `polygon(50% 50%, ${pt(a - OVERLAP)}, ${pt(a + SLICE_ANGLE / 2)}, ${pt(a + SLICE_ANGLE + OVERLAP)})`
}

/**
 * Hero fixado (pin): a pizza gira, se abre em 6 fatias e os ingredientes entram voando
 * com as legendas. Cada fatia é a mesma foto recortada com clip-path em formato de cunha.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=220%', scrub: 1, pin: true },
      })
        .to('[data-title]', { yPercent: -60, autoAlpha: 0, ease: 'zoom', duration: 0.4 }, 0)
        .to('[data-intro]', { autoAlpha: 0, y: -48, ease: 'enter', duration: 0.18 }, 0.02)
        .to('[data-glow]', { opacity: 0.35, duration: 0.5 }, 0)
        .to('[data-pizza]', { rotation: -60, yPercent: -8, ease: 'zoom', duration: 0.6 }, 0)

      // Cada fatia anda para fora na direção do próprio centro.
      gsap.utils.toArray<HTMLElement>('[data-slice]').forEach((el, i) => {
        const angle = ((i + 0.5) * SLICE_ANGLE * Math.PI) / 180
        tl.to(el, { xPercent: Math.cos(angle) * 9, yPercent: Math.sin(angle) * 9, ease: 'zoom', duration: 0.35 }, 0.22)
      })

      tl.from('[data-outro-title]', { autoAlpha: 0, y: 40, ease: 'enter', duration: 0.2 }, 0.48)
      gsap.utils.toArray<HTMLElement>('[data-ingredient]').forEach((el, i) => {
        const fromLeft = el.dataset.side === 'left'
        tl.from(el, { autoAlpha: 0, x: fromLeft ? -160 : 160, y: -60, rotation: fromLeft ? 35 : -35, ease: 'enter', duration: 0.25 }, 0.55 + i * 0.04)
      })
      tl.from('[data-caption]', { autoAlpha: 0, y: 24, ease: 'enter', duration: 0.2, stagger: 0.05 }, 0.62)
    })
  }, { scope: root })

  return (
    <section ref={root} id="top" className={s.hero} aria-labelledby="hero-title">
      <h1 id="hero-title" data-title className={`display ${s.title}`}>{brand.name}</h1>
      <div data-glow className={s.glow} />

      <div className={s.stage}>
        <div data-pizza className={s.pizza} role="img" aria-label="Pizza margherita vista de cima">
          {Array.from({ length: SLICES }, (_, i) => (
            <span key={i} data-slice className={s.slice} style={{ backgroundImage: `url(${hero.pizza})`, clipPath: wedge(i) }} />
          ))}
        </div>

        <p data-outro-title className={`display ${s.outroTitle}`}>{hero.outroTitle}</p>
        {/* Cada ingrediente fica junto da legenda dele: a foto em cima, o texto embaixo. */}
        <ul className={s.captions}>
          {ingredients.map((ing) => (
            <li key={ing.name} data-side={ing.side}>
              <span data-ingredient data-side={ing.side} className={s.ingredient}>
                <Ingredient src={ing.image} size={150} />
              </span>
              <div data-caption className={s.captionText}>
                <strong className="display">{ing.name}</strong>
                <span>{ing.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div data-intro className={s.intro}>
        <p className={s.lead}>{hero.lead}</p>
        <div className={s.ctas}>
          <a className="btn" data-variant="tomato" href={whatsappLink(brand.whatsapp, order.options[0].message)} target="_blank" rel="noreferrer">
            Pedir pelo WhatsApp
          </a>
          <a className="btn" data-variant="ghost" href="#cardapio">Ver cardápio</a>
        </div>
      </div>
      <p data-intro className={s.hours}>
        <span>Role para abrir a pizza</span>
        {hero.hours}
      </p>
    </section>
  )
}
