import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const closeMenu = () => setMenuOpen(false)

  const navItems = [
    { label: 'ABOUT', to: '/about' },
    { label: 'STACKS', to: '/#stacks' },
    { label: 'PROJECTS', to: '/projects' },
    { label: 'CONTACT', to: '/#contact' },
  ]

  const navStyles =
    'font-body text-[12px] tracking-[0.08em] uppercase transition-colors duration-200 hover:text-fg'

  const renderNavItems = (mobile = false) => {
    return navItems.map((item) => {
      const baseStyles = mobile
        ? `${navStyles} block w-full text-left py-3 border-b border-border text-[13px]`
        : navStyles

      if (item.to.includes('#')) {
        const isActive =
          `${location.pathname}${location.hash}` === item.to

        return (
          <Link
            key={item.label}
            to={item.to}
            onClick={closeMenu}
            className={`${baseStyles} ${
              isActive
                ? 'text-fg font-medium'
                : mobile
                  ? 'text-fg'
                  : 'text-fg-secondary'
            }`}
          >
            {item.label}
          </Link>
        )
      }

      return (
        <NavLink
          key={item.label}
          to={item.to}
          onClick={closeMenu}
          className={({ isActive }) =>
            `${baseStyles} ${
              isActive
                ? 'text-fg font-medium'
                : mobile
                  ? 'text-fg'
                  : 'text-fg-secondary'
            }`
          }
        >
          {item.label}
        </NavLink>
      )
    })
  }

  return (
    <header className="sticky top-0 z-50 bg-bg border-b border-border">

      <div className="max-w-[1280px] mx-auto px-6 md:px-20 h-[60px] flex items-center justify-between">

        {/* Logo */}
        <NavLink
          to="/"
          end
          onClick={closeMenu}
          className="font-body text-[13px] font-medium tracking-[0.08em] uppercase text-fg"
        >
          Rafael Santos
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {renderNavItems()}

          <ThemeToggle />
        </nav>

        <div className="md:hidden ml-auto mr-4">
          <ThemeToggle />
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="flex md:hidden flex-col gap-[5px] p-1 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-[22px] h-[1.5px] bg-fg transition-transform duration-200 ${
              menuOpen
                ? 'translate-y-[6.5px] rotate-45'
                : ''
            }`}
          />

          <span
            className={`block w-[22px] h-[1.5px] bg-fg transition-opacity duration-200 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />

          <span
            className={`block w-[22px] h-[1.5px] bg-fg transition-transform duration-200 ${
              menuOpen
                ? '-translate-y-[6.5px] -rotate-45'
                : ''
            }`}
          />
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="md:hidden border-t border-border bg-bg p-6">
          {renderNavItems(true)}
        </nav>
      )}

    </header>
  )
}
