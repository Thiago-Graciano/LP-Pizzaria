import s from './SectionHead.module.css'

type Props = { title: string; lead?: string; id?: string }

/** Título grande à esquerda e texto de apoio à direita, padrão de todas as seções. */
export function SectionHead({ title, lead, id }: Props) {
  return (
    <div className={s.head}>
      <h2 id={id} className={`display ${s.title}`}>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  )
}
