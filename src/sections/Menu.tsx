import { useRef, useState, type PointerEvent } from 'react'
import { SectionHead } from '../components/SectionHead'
import { menu } from '../content'
import { gsap, useGSAP } from '../lib/motion'
import s from './Menu.module.css'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const OFFSET = { x: 24, y: -264 } // o card aparece acima e à direita do cursor

/**
 * Cardápio com prévia no hover (estilo dicionário do Duolingo): um único card segue o cursor
 * e mostra o vídeo do sabor. No teclado ou no toque, o card aparece colado no item.
 */
export function Menu() {
  const list = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const moveTo = useRef<(x: number, y: number) => void>(() => {})
  // `last` guarda o último item mostrado, para o card sumir com a foto ainda dentro (e não vazio).
  const [{ active, last }, setPreview] = useState<{ active: number | null; last: number }>({ active: null, last: 0 })
  const setActive = (i: number | null) => setPreview((p) => ({ active: i, last: i ?? p.last }))

  useGSAP(() => {
    const x = gsap.quickTo(card.current, 'x', { duration: 0.4, ease: 'power3' })
    const y = gsap.quickTo(card.current, 'y', { duration: 0.4, ease: 'power3' })
    moveTo.current = (px, py) => { x(px); y(py) }
  }, { scope: list })

  const follow = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const box = list.current!.getBoundingClientRect()
    moveTo.current(e.clientX - box.left + OFFSET.x, e.clientY - box.top + OFFSET.y)
  }

  // Teclado e toque: posiciona o card sobre o nome do item.
  const anchorTo = (el: HTMLElement, i: number) => {
    const box = list.current!.getBoundingClientRect()
    const item = el.getBoundingClientRect()
    moveTo.current(item.left - box.left, item.top - box.top + OFFSET.y + 16)
    setActive(i)
  }

  const item = menu.items[last]

  return (
    <section id="cardapio" className={`light ${s.section}`} aria-labelledby="cardapio-title">
      <SectionHead id="cardapio-title" title={menu.title} lead={menu.lead} />
      <p className={s.hint}>{menu.hint}</p>

      <div ref={list} className={s.wrap} onPointerMove={follow} onPointerLeave={() => setActive(null)}>
      <ul className={s.grid}>
        {menu.items.map((m, i) => (
          // O hover vale para a linha inteira (nome, descrição e preço); teclado e toque usam o botão.
          <li key={m.name} className={s.item} data-active={active === i} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
            <button
              type="button"
              className={s.name}
              onClick={(e) => (active === i ? setActive(null) : anchorTo(e.currentTarget, i))}
              onFocus={(e) => anchorTo(e.currentTarget, i)}
              onBlur={() => setActive(null)}
              aria-describedby={`desc-${i}`}
            >
              <span className="display">{m.name}</span>
              {m.house && <span className={s.badge}>Da casa</span>}
            </button>
            <span className={`display ${s.price}`}>{brl.format(m.price)}</span>
            <p id={`desc-${i}`} className={s.desc}>{m.text}</p>
          </li>
        ))}
      </ul>

        <div ref={card} className={s.preview} data-visible={active !== null} aria-hidden="true">
          {item.video
            ? <video key={item.name} src={item.video} poster={item.preview} autoPlay muted loop playsInline />
            : <img key={item.name} src={item.preview} alt="" />}
          <span className={s.chip}><i />Prévia de 4s</span>
          <span className={s.progress} />
        </div>
      </div>
    </section>
  )
}
