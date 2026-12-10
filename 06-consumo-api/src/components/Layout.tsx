import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import type { Page, NavigateFn } from '../App'

interface LayoutProps {
  page: Page
  navigate: NavigateFn
}

export default function Layout({
  navigate,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-bg">

      <Header />

      <Outlet />

      <Footer navigate={navigate} />

    </div>
  )
}
