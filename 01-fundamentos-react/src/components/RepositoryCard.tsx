import type { Repository } from '../services/api'
import Badge from './Badge'

interface RepositoryCardProps {
  repository: Repository
}

export default function RepositoryCard({
  repository,
}: RepositoryCardProps) {
  return (
    <article className="border border-border p-6 md:p-10 flex flex-col gap-5 transition-colors duration-200 hover:border-accent">

      <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-fg-secondary">
        Public Repository
      </p>

      <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-fg break-words">
        {repository.name}
      </h3>

      <p className="font-body text-[15px] leading-[1.65] text-fg-secondary">
        {repository.description || 'Repositório sem descrição.'}
      </p>

      <div className="flex items-center flex-wrap gap-3">

        {repository.language && (
          <Badge variant="default">
            {repository.language}
          </Badge>
        )}

        <span className="font-mono text-xs text-fg-secondary">
          ☆ {repository.stargazers_count}
        </span>

      </div>

      <div className="mt-auto pt-5 border-t border-border">
        <a
          href={repository.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-[0.08em] uppercase text-accent hover:text-fg transition-colors"
        >
          View on GitHub ↗
        </a>
      </div>

    </article>
  )
}
