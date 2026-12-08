import { oven } from '../content'
import s from './Oven.module.css'

export function Oven() {
  return (
    <section id="forno" className={s.section} aria-labelledby="forno-title">
      <img className={s.photo} src={oven.image} alt={oven.imageAlt} loading="lazy" />
      <div className={s.content}>
        <h2 id="forno-title" className={`display ${s.title}`}>{oven.title}</h2>
        <p className={s.text}>{oven.text}</p>
        <figure className={s.quote}>
          <blockquote className="display">“{oven.quote}”</blockquote>
          <figcaption>{oven.author}</figcaption>
        </figure>
      </div>
    </section>
  )
}
