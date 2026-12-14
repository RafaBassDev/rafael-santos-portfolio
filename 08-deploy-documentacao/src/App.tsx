import { useEffect } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
  useParams,
} from 'react-router-dom'

import Layout from './components/Layout'
import Home from './pages/Home'
import Projects from './pages/Projects'
import AraraDetail from './pages/AraraDetail'
import About from './pages/About'
import ThemeProvider from './contexts/ThemeProvider'

export type Page = 'home' | 'projects' | 'arara' | 'about'

export type NavigateFn = (to: Page, section?: string) => void

const paths: Record<Page, string> = {
  home: '/',
  projects: '/projects',
  arara: '/projects/arara',
  about: '/about',
}

function ProjectDetail({ navigate }: { navigate: NavigateFn }) {
  const { id } = useParams()

  if (id !== 'arara') {
    return <Navigate to="/projects" replace />
  }

  return (
  <AraraDetail
    navigate={navigate}
    projectId={id}
  />
)
}

function AppRoutes() {
  const routerNavigate = useNavigate()
  const location = useLocation()

  const page: Page = location.pathname.startsWith('/projects/')
    ? 'arara'
    : location.pathname === '/projects'
      ? 'projects'
      : location.pathname === '/about'
        ? 'about'
        : 'home'

  const navigate: NavigateFn = (to, section) => {
    const destination = section
      ? `${paths[to]}#${section}`
      : paths[to]

    routerNavigate(destination)
  }

  useEffect(() => {
    if (location.hash) {
      const section = document.getElementById(
        location.hash.slice(1)
      )

      section?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.pathname, location.hash, location.key])

  return (
    <Routes>
      <Route element={<Layout page={page} navigate={navigate} />}>

        <Route
          index
          element={<Home navigate={navigate} />}
        />

        <Route
          path="projects"
          element={<Projects navigate={navigate} />}
        />

        <Route
          path="projects/:id"
          element={<ProjectDetail navigate={navigate} />}
        />

        <Route
          path="about"
          element={<About navigate={navigate} />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Route>
    </Routes>
  )
}



export default function App() {
  return (
    <>
      <ThemeProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ThemeProvider>
    </>
  )
}

