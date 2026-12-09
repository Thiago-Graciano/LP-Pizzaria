import { SectionHead } from '../components/SectionHead'
import { brand, order } from '../content'
import { whatsappLink } from '../lib/whatsapp'
import s from './Order.module.css'

export function Order() {
  return (
    <section id="pedir" className={s.section} aria-labelledby="pedir-title">
      <SectionHead id="pedir-title" title={order.title} lead={order.lead} />
      <ul className={s.grid}>
        {order.options.map((o) => (
          <li key={o.name} className={s.card}>
            <p className={s.meta}>{o.meta}</p>
            <h3 className={`display ${s.name}`}>{o.name}</h3>
            <p className={s.text}>{o.text}</p>
            <a className="btn" data-variant="dark" href={whatsappLink(brand.whatsapp, o.message)} target="_blank" rel="noreferrer">{o.cta}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
