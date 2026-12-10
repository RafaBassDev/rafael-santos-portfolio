import type { NavigateFn } from '../App'

interface AboutProps {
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

export default function About({ navigate }: AboutProps) {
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
        <div style={{ marginBottom: '80px' }} className="max-[768px]:mb-16">
          <div style={{ marginBottom: '24px' }}>
            <Label>About</Label>
          </div>
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(40px, 7vw, 86px)',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              color: 'var(--color-fg)',
              lineHeight: 1,
            }}
          >
            Rafael Santos
          </h1>
        </div>

        {/* Intro block */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'start',
            paddingBottom: '80px',
            borderBottom: '1px solid var(--color-border)',
            marginBottom: '80px',
          }}
          className="max-[768px]:grid-cols-1 max-[768px]:gap-12 max-[768px]:pb-16 max-[768px]:mb-16"
        >
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                marginBottom: '24px',
              }}
            >
              Designer Gráfico · Diretor de Arte · Estudante de ADS · Em transição para Tecnologia
            </p>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(20px, 2.5vw, 28px)',
                fontWeight: 400,
                letterSpacing: '-0.01em',
                color: 'var(--color-fg)',
                lineHeight: 1.4,
              }}
            >
              Sou designer gráfico e diretor de arte, com experiência em projetos de comunicação visual, criação e direção.
            </p>
          </div>
          <div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.65,
                marginBottom: '20px',
              }}
            >
              Ao longo da minha trajetória, desenvolvi um olhar voltado para composição, identidade, conceito e experiência.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.65,
              }}
            >
              Em 2026, comecei uma nova etapa ao ingressar em Análise e Desenvolvimento de Sistemas — e agora estou explorando programação, desenvolvimento web e UX/UI.
            </p>
          </div>
        </div>

        {/* Three areas */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0',
            marginBottom: '80px',
            border: '1px solid var(--color-border)',
          }}
          className="max-[768px]:grid-cols-1"
        >
          {[
            {
              label: 'Trajetória Criativa',
              title: 'Design como ponto de partida.',
              body: 'Minha formação é em design gráfico e direção de arte. Trabalho com composição, identidade visual, criação de conteúdo e direção criativa.',
            },
            {
              label: 'Momento Atual',
              title: 'Onde design e código se encontram.',
              body: 'Em 2026 iniciei o curso de Análise e Desenvolvimento de Sistemas. Estou no começo dessa jornada — aprendendo com curiosidade e sem pressa.',
              accent: true,
            },
            {
              label: 'O que vem a seguir',
              title: 'Produtos e experiências digitais.',
              body: 'Meu interesse está em desenvolvimento web, UX/UI e na criação de interfaces e produtos que combinem qualidade visual com boas decisões de engenharia.',
            },
          ].map((block, i) => (
            <div
              key={block.label}
              style={{
                padding: '48px 40px',
                borderRight: i < 2 ? '1px solid var(--color-border)' : 'none',
                backgroundColor: block.accent ? 'var(--color-fg)' : 'transparent',
              }}
              className={`max-[768px]:border-r-0 ${i < 2 ? 'max-[768px]:border-b border-border' : ''}`}
            >
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: block.accent ? 'var(--portfolio-inverse-muted)' : 'var(--color-fg-secondary)',
                  marginBottom: '24px',
                }}
              >
                {block.label}
              </p>
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '18px',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  color: block.accent ? 'var(--color-bg)' : 'var(--color-fg)',
                  lineHeight: 1.3,
                  marginBottom: '16px',
                }}
              >
                {block.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '15px',
                  color: block.accent ? 'var(--portfolio-inverse-accent)' : 'var(--color-fg-secondary)',
                  lineHeight: 1.65,
                }}
              >
                {block.body}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '17px',
              color: 'var(--color-fg-secondary)',
            }}
          >
            Quer saber mais sobre meu trabalho?
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('projects')}
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '12px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-fg)',
                border: '1px solid var(--color-fg)',
                background: 'none',
                cursor: 'pointer',
                padding: '14px 24px',
                transition: 'background 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-fg)'
                e.currentTarget.style.color = 'var(--color-bg)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'none'
                e.currentTarget.style.color = 'var(--color-fg)'
              }}
            >
              Ver Projetos ↗
            </button>
            <button
              onClick={() => navigate('home', 'contact')}
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '12px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                border: '1px solid var(--color-border)',
                background: 'none',
                cursor: 'pointer',
                padding: '14px 24px',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-fg)'
                e.currentTarget.style.color = 'var(--color-fg)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                e.currentTarget.style.color = 'var(--color-fg-secondary)'
              }}
            >
              Entrar em Contato
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
