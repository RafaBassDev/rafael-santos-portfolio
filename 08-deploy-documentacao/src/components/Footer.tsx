import type { NavigateFn } from '../App'
import { NavLink } from 'react-router-dom'

interface FooterProps {
  navigate: NavigateFn
}

export default function Footer({ navigate }: FooterProps) {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-bg)',
        padding: '64px 80px',
      }}
      className="max-[768px]:px-6 max-[768px]:py-12"
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '48px',
          }}
        >
          {/* Left */}
          <div>
            <button
              onClick={() => navigate('home')}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '20px',
                fontWeight: 600,
                color: 'var(--color-fg)',
                letterSpacing: '-0.02em',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                display: 'block',
                marginBottom: '8px',
              }}
            >
              Rafael Santos
            </button>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                color: 'var(--color-fg-secondary)',
                marginBottom: '4px',
              }}
            >
              Designer Gráfico · Diretor de Arte · Estudante de ADS
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '12px',
                color: 'var(--color-fg-secondary)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              São Luís — MA
            </p>
          </div>

          {/* Right — Links */}
          <div style={{ display: 'flex', gap: '48px' }}>
            <div>
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '11px',
                  color: 'var(--color-fg-secondary)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}
              >
                Links
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rafael-santos-b9a79623' },
                  { label: 'GitHub', href: 'https://github.com/RafaBassDev' },
                  { label: 'Behance', href: 'https://www.behance.net/santosrafael' },
                  { label: 'Email', href: 'mailto:rafabass.dev@gmail.com' },
                ].map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      color: 'var(--color-fg-secondary)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--color-fg)')}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--color-fg-secondary)')}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '11px',
                  color: 'var(--color-fg-secondary)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}
              >
                Nav
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Projects', to: '/projects' },
                  { label: 'About', to: '/about' },
                ].map(({ label, to }) => (
                  <NavLink
                    key={label}
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `font-body text-[14px] text-left transition-colors duration-200 hover:text-fg ${
                        isActive ? 'text-fg' : 'text-fg-secondary'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                ))}

              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            marginTop: '48px',
            paddingTop: '24px',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '11px',
              color: 'var(--color-fg-secondary)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            © 2026 Rafael Santos
          </span>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '11px',
              color: 'var(--color-fg-secondary)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            Design + Technology
          </span>
        </div>
      </div>
    </footer>
  )
}
