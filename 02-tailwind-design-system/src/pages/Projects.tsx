import { useState } from 'react'
import type { NavigateFn } from '../App'
import Card from '../components/Card'
import Badge from '../components/Badge'
import GitHubRepositories from '../components/GitHubRepositories'

interface ProjectsProps {
  navigate: NavigateFn
}

function Label({ children }: { children: string }) {
  return (
    <span
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '11px',
        fontWeight: 400,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: 'var(--color-fg-secondary)',
      }}
    >
      {children}
    </span>
  )
}

export default function Projects({ navigate }: ProjectsProps) {
  const [araraHover, setAraraHover] = useState(false)

  return (
    <main>
      <section
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '80px 80px 120px',
        }}
        className="max-[768px]:px-6 max-[768px]:pt-16 max-[768px]:pb-20"
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '80px',
            flexWrap: 'wrap',
            gap: '24px',
          }}
          className="max-[768px]:mb-12"
        >
          <div>
            <div style={{ marginBottom: '20px' }}>
              <Label>Projects</Label>
            </div>
            <h1
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(32px, 5vw, 60px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--color-fg)',
                lineHeight: 1.1,
              }}
            >
              Projetos, experimentos e coisas que estou construindo.
            </h1>
          </div>
        </div>

        {/* ARARA — large feature */}
        <div
          onClick={() => navigate('arara')}
          onMouseEnter={() => setAraraHover(true)}
          onMouseLeave={() => setAraraHover(false)}
          style={{
            border: '1px solid var(--color-border)',
            padding: '64px 56px',
            cursor: 'pointer',
            backgroundColor: araraHover ? 'var(--color-fg)' : 'transparent',
            transition: 'background-color 0.3s',
            marginBottom: '0',
          }}
          className="arara-featured max-[768px]:px-6 max-[768px]:py-12"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '32px' }}>
            <div style={{ flex: 1 }}>
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: araraHover ? 'var(--portfolio-inverse-muted)' : 'var(--color-fg-secondary)',
                  marginBottom: '20px',
                }}
              >
                01 · UX/UI · Product Design · 2026
              </p>
              <h2
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 'clamp(48px, 8vw, 96px)',
                  fontWeight: 700,
                  letterSpacing: '-0.04em',
                  color: araraHover ? 'var(--color-bg)' : 'var(--color-fg)',
                  lineHeight: 1,
                  marginBottom: '24px',
                  transition: 'color 0.3s',
                }}
              >
                ARARA
              </h2>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '17px',
                  color: araraHover ? 'var(--portfolio-inverse-accent)' : 'var(--color-fg-secondary)',
                  lineHeight: 1.65,
                  maxWidth: '520px',
                  marginBottom: '32px',
                  transition: 'color 0.3s',
                }}
              >
                Plataforma de aluguel de roupas que reúne lojas parceiras e facilita a busca por peças para diferentes ocasiões.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                
                {['UX/UI', 'Product Design', 'Prototyping', 'Figma'].map((tag) => (
                  <Badge
                    key={tag}
                    variant={araraHover ? 'dark' : 'default'}
                  >
                    {tag}
                  </Badge>
                ))}

              </div>
            </div>
            <div
              style={{
                alignSelf: 'flex-end',
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '13px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--portfolio-inverse-accent)',
                opacity: araraHover ? 1 : 0,
                transform: araraHover ? 'translateY(0)' : 'translateY(8px)',
                transition: 'opacity 0.25s, transform 0.25s',
              }}
            >
              View Project ↗
            </div>
          </div>
        </div>

        
        {/* Other projects */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {[
            {
              num: '02',
              title: 'Conversor de Tempo',
              cat: 'Python · Logic',
              desc: 'Programa desenvolvido para converter uma duração em segundos para o formato horas:minutos:segundos.',
              year: '2026',
            },
            {
              num: '03',
              title: 'Calculadora de Média',
              cat: 'Python · Logic',
              desc: 'Exercício desenvolvido para trabalhar entrada de dados, operações matemáticas e cálculo de média.',
              year: '2026',
            },
          ].map((proj, i) => (
            <Card
              key={proj.num}
              number={proj.num}
              title={proj.title}
              category={proj.cat}
              description={proj.desc}
              year={proj.year}
              className={i === 0 ? 'md:border-r-0' : ''}
            />
          ))}
        </div>



        {/* Coming soon */}
        <div
          style={{
            border: '1px solid var(--color-border)',
            borderTop: 'none',
            padding: '40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
          className="max-[768px]:px-6"
        >
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                marginBottom: '6px',
              }}
            >
              Coming Soon
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '15px',
                color: 'var(--color-fg-secondary)',
              }}
            >
              More projects in progress.
            </p>
          </div>
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-accent)',
              animation: 'pulse 2s infinite',
            }}
          />
        
        </div>

        <GitHubRepositories />

      </section>
    </main>
  )
}

