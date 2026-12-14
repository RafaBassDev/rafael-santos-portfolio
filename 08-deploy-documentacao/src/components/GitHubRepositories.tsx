import { useState } from 'react'
import type { FormEvent } from 'react'

import useRepositories from '../hooks/useRepositories'
import RepositoryCard from './RepositoryCard'
import Button from './Button'
import Input from './Input'
import Alert from './Alert'

export default function GitHubRepositories() {
  const [query, setQuery] = useState('')
  const [validationError, setValidationError] = useState(false)

  const {
    repositories,
    status,
    error,
    searchRepository,
    clearSearch,
  } = useRepositories()

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!query.trim()) {
      setValidationError(true)
      return
    }

    setValidationError(false)
    searchRepository(query)
  }

  function handleClear() {
    setQuery('')
    setValidationError(false)
    clearSearch()
  }

  return (
    <section className="mt-20 pt-20 border-t border-border">

      <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-fg-secondary mb-4">
        GitHub / Repositories
      </p>

      <h2 className="font-display text-[clamp(28px,3.5vw,42px)] font-medium tracking-[-0.02em] text-fg leading-[1.2] mb-6">
        Além do design, código.
      </h2>

      <p className="font-body text-[17px] text-fg-secondary mb-10">
        Explore meus projetos e experimentos em desenvolvimento.
      </p>

      {/* Formulário de busca */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row gap-3 mb-4"
      >
        <Input
          type="text"
          aria-label="Nome do repositório"
          aria-invalid={validationError}
          placeholder="Nome exato do repositório..."
          value={query}
          variant={validationError ? 'error' : 'default'}
          onChange={(event) => {
            setQuery(event.target.value)
            setValidationError(false)
          }}
        />

        <Button type="submit" variant="primary">
          Buscar ↗
        </Button>

        <Button
          variant="secondary"
          onClick={handleClear}
        >
          Limpar
        </Button>
      </form>

      {/* Validação do formulário */}
      {validationError && (
        <Alert variant="warning">
          Informe o nome do repositório.
        </Alert>
      )}

      <div className="mt-8">

        {/* Loading */}
        {status === 'loading' && (
          <div
            role="status"
            className="flex items-center justify-center gap-3 py-12"
          >
            <span className="w-5 h-5 border-2 border-border border-t-accent rounded-full animate-spin" />

            <p className="font-body text-sm text-fg-secondary">
              Carregando repositórios...
            </p>
          </div>
        )}

        {/* Error */}
        {status === 'error' && (
          <Alert variant="error">
            {error}
          </Alert>
        )}

        {/* Empty */}
        {status === 'empty' && (
          <div className="flex flex-col gap-4 items-start">

            <Alert variant="warning">
              Nenhum repositório encontrado.
              Verifique o nome informado.
            </Alert>

            <Button
              variant="secondary"
              onClick={handleClear}
            >
              Limpar busca
            </Button>

          </div>
        )}

        {/* Success */}
        {status === 'success' && (
          <>
            <Alert variant="success">
              {repositories.length} repositório(s)
              encontrado(s).
            </Alert>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

              {repositories.map((repository) => (
                <RepositoryCard
                  key={repository.id}
                  repository={repository}
                />
              ))}

            </div>
          </>
        )}

      </div>

    </section>
  )
}
