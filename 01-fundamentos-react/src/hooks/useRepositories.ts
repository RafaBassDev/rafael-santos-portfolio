import { useState, useEffect } from 'react'

import {
  getRepositories,
  getRepository,
} from '../services/api'

import type { Repository } from '../services/api'

type Status = 'loading' | 'success' | 'error' | 'empty'

export default function useRepositories() {
  const [repositories, setRepositories] = useState<Repository[]>([])
  const [status, setStatus] = useState<Status>('loading')
  const [error, setError] = useState('')
  const [request, setRequest] = useState({ name: '' })

  useEffect(() => {
    let active = true

    async function loadRepositories() {
      try {
        let data: Repository[]

        if (request.name) {
          const repository = await getRepository(request.name)

          data = repository ? [repository] : []
        } else {
          data = await getRepositories()
        }

        if (!active) return

        setRepositories(data)
        setStatus(data.length > 0 ? 'success' : 'empty')
      } catch (err) {
        if (!active) return

        setError(
          err instanceof Error
            ? err.message
            : 'Ocorreu um erro inesperado.'
        )

        setStatus('error')
      }
    }

    loadRepositories()

    return () => {
      active = false
    }
  }, [request])

  function searchRepository(name: string) {
    setStatus('loading')
    setError('')
    setRepositories([])
    setRequest({ name: name.trim() })
  }

  function clearSearch() {
    searchRepository('')
  }

  return {
    repositories,
    status,
    error,
    searchRepository,
    clearSearch,
  }
}
