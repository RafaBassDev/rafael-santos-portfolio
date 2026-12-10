interface CardProps {
  number: string
  title: string
  category: string
  description: string
  year?: string
  className?: string
}

export default function Card({
  number,
  title,
  category,
  description,
  year,
  className = '',
}: CardProps) {
  return (
    <article
      className={`border border-border border-t-0 px-6 py-8 md:p-10 ${className}`}
    >
      <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-fg-secondary mb-4">
        {year ? number : `Projeto ${number}`} · {category}
        {year && ` · ${year}`}
      </p>

      <h3
        className={`font-display text-[clamp(20px,2.5vw,26px)] font-semibold tracking-[-0.02em] text-fg ${year ? 'mb-[14px]' : 'mb-4'}`}
      >
        {title}
      </h3>

      <p className="font-body text-[15px] text-fg-secondary leading-[1.65]">
        {description}
      </p>
    </article>
  )
}
