import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, align = 'left', light = false }) {
  return (
    <div className={`heading heading--${align} ${light ? 'heading--light' : ''}`}>
      <Reveal as="p" className="eyebrow">
        <span className="eyebrow__dot" aria-hidden="true" />
        {eyebrow}
      </Reveal>
      <Reveal delay={70}>
        <h2 className="heading__title">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={130}>
          <p className="heading__text">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
