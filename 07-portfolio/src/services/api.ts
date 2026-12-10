const BASE_URL = 'https://api.github.com'
const USERNAME = 'RafaBassDev'

export interface Repository {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  updated_at: string
}

export async function getRepositories(): Promise<Repository[]> {
  const response = await fetch(
    `${BASE_URL}/users/${USERNAME}/repos?sort=updated&per_page=100`
  )

  if (!response.ok) {
    throw new Error(
      `Erro ao carregar repositórios: ${response.status}`
    )
  }

  return await response.json()
}

export async function getRepository(
  name: string
): Promise<Repository | null> {
  const response = await fetch(
    `${BASE_URL}/repos/${USERNAME}/${encodeURIComponent(name.trim())}`
  )

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(
      `Erro ao buscar repositório: ${response.status}`
    )
  }

  return await response.json()
}
