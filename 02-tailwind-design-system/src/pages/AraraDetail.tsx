import type { NavigateFn } from '../App'
import arara1 from '@/imports/arara1.png'
import arara2 from '@/imports/arara2.png'
import arara6 from '@/imports/arara6.png'
import arara11 from '@/imports/arara11.png'
import arara13 from '@/imports/arara13.png'

interface AraraDetailProps {
  navigate: NavigateFn
  projectId: string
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

function Divider() {
  return <div style={{ borderTop: '1px solid var(--color-border)' }} />
}

/* Phone image — crops browser chrome for arara11+ */
function PhoneImage({
  src,
  alt,
  cropTop = false,
  large = false,
}: {
  src: string
  alt: string
  cropTop?: boolean
  large?: boolean
}) {
  return (
    <div
      style={{
        width: '100%',
        aspectRatio: large ? '9 / 18' : '9 / 19',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#e8e6e0',
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: cropTop ? 'center 18%' : 'center center',
          display: 'block',
        }}
      />
    </div>
  )
}

export default function AraraDetail({
  navigate,
  projectId,
}: AraraDetailProps) {
  return (
    <main>
      {/* HERO */}
      <section
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '80px 80px 0',
        }}
        className="max-[768px]:px-6 max-[768px]:pt-16"
      >
        {/* Nav breadcrumb */}
        <div style={{ marginBottom: '64px' }}>
          <button
            onClick={() => navigate('projects')}
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '12px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--color-fg-secondary)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-fg)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-fg-secondary)')}
          >
            ← All Projects
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'end',
            paddingBottom: '80px',
          }}
          className="max-[768px]:grid-cols-1 max-[768px]:gap-12 max-[768px]:pb-16"
        >
          {/* Left — text */}
          <div>
            <div style={{ marginBottom: '24px' }}>
              <Label>Project / 01</Label>
            </div>
            <h1
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(64px, 10vw, 120px)',
                fontWeight: 700,
                letterSpacing: '-0.04em',
                color: 'var(--color-fg)',
                lineHeight: 1,
                marginBottom: '12px',
              }}
            >
              {projectId.toUpperCase()}
            </h1>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '14px',
                letterSpacing: '0.08em',
                color: 'var(--color-accent)',
                textTransform: 'uppercase',
                marginBottom: '32px',
              }}
            >
              Alugue · Use · Devolva
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                marginBottom: '16px',
              }}
            >
              UX/UI · Product Design · Prototyping
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.65,
                maxWidth: '440px',
                marginBottom: '40px',
              }}
            >
              Uma plataforma de aluguel de roupas criada para facilitar a descoberta de peças para ocasiões especiais, reunindo diferentes lojas parceiras em uma única experiência.
            </p>
            <Label>Academic Project / 2026</Label>
          </div>

          {/* Right — hero phone */}
          <div style={{ maxWidth: '320px', justifySelf: 'center' }} className="max-[768px]:max-w-full max-[768px]:w-64 max-[768px]:mx-auto">
            <PhoneImage src={arara2} alt="ARARA — Home screen mostrando Bem-vindo(a), Descubra o Look Perfeito" large />
          </div>
        </div>
      </section>

      <Divider />

      {/* SOBRE O PROJETO */}
      <section
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '100px 80px',
        }}
        className="max-[768px]:px-6 max-[768px]:py-16"
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'start',
          }}
          className="max-[768px]:grid-cols-1 max-[768px]:gap-12"
        >
          {/* Left */}
          <div>
            <div style={{ marginBottom: '24px' }}>
              <Label>O projeto</Label>
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.65,
                marginBottom: '20px',
              }}
            >
              O ARARA foi desenvolvido durante a disciplina Trilha Front-end | Design de Experiência como um exercício de UX/UI e prototipação.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.65,
              }}
            >
              A proposta é reunir lojas de aluguel de roupas e facilitar a busca por peças para diferentes ocasiões.
            </p>
          </div>

          {/* Right — metadata */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '40px',
            }}
          >
            {[
              {
                label: 'Role',
                lines: ['UX/UI', 'UI Design', 'Prototyping'],
              },
              {
                label: 'Team',
                lines: ['Rafael Santos', 'Ana Beatriz Bacelar', 'Arthur Aramaki', 'Anthony Alves'],
              },
              {
                label: 'Tools',
                lines: ['FigJam', 'Figma', 'Figma Make'],
              },
              {
                label: 'Type',
                lines: ['Academic Project', 'Collaborative'],
              },
            ].map((group) => (
              <div key={group.label}>
                <p
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-fg-secondary)',
                    marginBottom: '12px',
                  }}
                >
                  {group.label}
                </p>
                {group.lines.map((line) => (
                  <p
                    key={line}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      color: 'var(--color-fg)',
                      lineHeight: 1.8,
                    }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* PROBLEMA + SOLUÇÃO */}
      <section
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '100px 80px',
        }}
        className="max-[768px]:px-6 max-[768px]:py-16"
      >
        <div style={{ marginBottom: '56px' }}>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: 'var(--color-fg)',
              lineHeight: 1.15,
            }}
          >
            Comprar nem sempre é a melhor opção.
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1px 1fr',
            gap: '64px',
            alignItems: 'start',
          }}
          className="max-[768px]:grid-cols-1 max-[768px]:gap-12"
        >
          {/* Persona */}
          <div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.65,
                marginBottom: '40px',
              }}
            >
              Uma pessoa pode precisar de uma roupa para uma ocasião específica, mas comprar uma peça que será utilizada poucas vezes pode não representar a melhor relação entre custo e uso.
            </p>

            {/* Persona card */}
            <div
              style={{
                border: '1px solid var(--color-border)',
                padding: '28px',
              }}
            >
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '11px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-fg-secondary)',
                  marginBottom: '16px',
                }}
              >
                Persona
              </p>
              <p
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '20px',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  color: 'var(--color-fg)',
                  marginBottom: '4px',
                }}
              >
                Joana
              </p>
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '12px',
                  color: 'var(--color-fg-secondary)',
                  marginBottom: '20px',
                }}
              >
                33 years old
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  color: 'var(--color-fg-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '20px',
                }}
              >
                Joana foi convidada para o casamento de uma amiga e precisa encontrar um vestido.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { label: 'Opção A', text: 'Gosta do vestido, mas está fora do orçamento.' },
                  { label: 'Opção B', text: 'Tem preço mais acessível, mas ela não gosta da cor.' },
                ].map(({ label, text }) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '12px',
                      backgroundColor: 'var(--portfolio-surface)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '11px',
                        color: 'var(--color-fg-secondary)',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {label}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '13px',
                        color: 'var(--color-fg-secondary)',
                        lineHeight: 1.5,
                      }}
                    >
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Vertical divider */}
          <div style={{ backgroundColor: 'var(--color-border)', height: '100%', minHeight: '240px' }} className="max-[768px]:hidden" />

          {/* Solução */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              <Label>Conclusão + Solução</Label>
            </div>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '22px',
                fontWeight: 500,
                letterSpacing: '-0.02em',
                color: 'var(--color-accent)',
                lineHeight: 1.4,
                marginBottom: '28px',
              }}
            >
              E se, em vez de comprar, você pudesse alugar?
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.65,
                marginBottom: '24px',
              }}
            >
              A solução proposta foi criar uma plataforma que reúne diferentes lojas de aluguel de roupas em um único lugar.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.65,
              }}
            >
              O usuário pode explorar peças, pesquisar por diferentes critérios, conhecer lojas parceiras e montar seu pedido sem precisar procurar cada loja separadamente.
            </p>
          </div>
        </div>
      </section>

      <Divider />

      {/* PROCESS */}
      <section
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '100px 80px',
        }}
        className="max-[768px]:px-6 max-[768px]:py-16"
      >
        <div style={{ marginBottom: '16px' }}>
          <Label>Process</Label>
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(24px, 3vw, 36px)',
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: 'var(--color-fg)',
            lineHeight: 1.2,
            marginBottom: '40px',
          }}
        >
          Do problema ao protótipo.
        </h2>

        {/* Flow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '48px',
          }}
        >
          {['Problema', 'Persona', 'Fluxo', 'Wireframes', 'UI', 'Protótipo'].map((step, i) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '12px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: i === 5 ? 'var(--color-accent)' : 'var(--color-fg)',
                  padding: '6px 14px',
                  border: `1px solid ${i === 5 ? 'var(--color-accent)' : 'var(--color-border)'}`,
                }}
              >
                {step}
              </span>
              {i < 5 && (
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '14px',
                    color: 'var(--color-fg-secondary)',
                  }}
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '17px',
            color: 'var(--color-fg-secondary)',
            lineHeight: 1.65,
            maxWidth: '640px',
            marginBottom: '56px',
          }}
        >
          Antes das telas finais, o grupo estruturou o problema e a persona, definiu o fluxo da experiência e produziu wireframes antes de desenvolver a interface e o protótipo.
        </p>

        {/* Process screens — using splash as process visual */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '24px',
            alignItems: 'start',
          }}
          className="max-[768px]:grid-cols-1"
        >
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                marginBottom: '12px',
              }}
            >
              Splash / Entry
            </p>
            <div
              style={{
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
              }}
            >
              <PhoneImage src={arara1} alt="ARARA — Tela de entrada com logo e identidade visual" />
            </div>
          </div>
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                marginBottom: '12px',
              }}
            >
              Home Screen
            </p>
            <div
              style={{
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
              }}
            >
              <PhoneImage src={arara2} alt="ARARA — Home screen com busca, destaque e lojas parceiras" large />
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* FINAL INTERFACE */}
      <section
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '100px 80px',
        }}
        className="max-[768px]:px-6 max-[768px]:py-16"
      >
        <div style={{ marginBottom: '16px' }}>
          <Label>Final Interface</Label>
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(24px, 3vw, 36px)',
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: 'var(--color-fg)',
            lineHeight: 1.2,
            marginBottom: '56px',
          }}
        >
          Quatro telas da experiência final.
        </h2>

        {/* Row 1: large + medium */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '24px',
            marginBottom: '24px',
            alignItems: 'end',
          }}
          className="max-[768px]:grid-cols-1"
        >
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                marginBottom: '12px',
              }}
            >
              01 — Home
            </p>
            <div style={{ border: '1px solid var(--color-border)', overflow: 'hidden' }}>
              <PhoneImage src={arara2} alt="ARARA — Home screen" large />
            </div>
          </div>
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                marginBottom: '12px',
              }}
            >
              02 — Loja Parceira
            </p>
            <div style={{ border: '1px solid var(--color-border)', overflow: 'hidden' }}>
              <PhoneImage src={arara6} alt="ARARA — Página de loja parceira Maison Élite" />
            </div>
          </div>
        </div>

        {/* Row 2: medium + large */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '24px',
            alignItems: 'end',
          }}
          className="max-[768px]:grid-cols-1"
        >
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                marginBottom: '12px',
              }}
            >
              03 — Carrinho
            </p>
            <div style={{ border: '1px solid var(--color-border)', overflow: 'hidden' }}>
              <PhoneImage src={arara11} alt="ARARA — Tela de carrinho com resumo do pedido" cropTop />
            </div>
          </div>
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                marginBottom: '12px',
              }}
            >
              04 — Pedido Confirmado
            </p>
            <div style={{ border: '1px solid var(--color-border)', overflow: 'hidden' }}>
              <PhoneImage src={arara13} alt="ARARA — Tela de pedido confirmado" cropTop />
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* LEARNINGS + LINKS */}
      <section
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '100px 80px 120px',
        }}
        className="max-[768px]:px-6 max-[768px]:py-16"
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'start',
          }}
          className="max-[768px]:grid-cols-1 max-[768px]:gap-12"
        >
          <div>
            <div style={{ marginBottom: '24px' }}>
              <Label>Learnings</Label>
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.65,
              }}
            >
              O projeto transformou uma situação cotidiana em uma experiência digital, passando da identificação do problema à criação de um fluxo, wireframes, interface e protótipo navegável.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <a
              href="#"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 24px',
                backgroundColor: 'var(--color-accent)',
                color: 'var(--portfolio-on-accent)',
                textDecoration: 'none',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--portfolio-accent-hover)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-accent)')}
            >
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                View Prototype ↗
              </span>
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '11px',
                  opacity: 0.6,
                  letterSpacing: '0.06em',
                }}
              >
                Link em breve
              </span>
            </a>

            <a
              href="https://github.com/RafaBassDev/arara-ux-ui"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 24px',
                border: '1px solid var(--color-border)',
                color: 'var(--color-fg)',
                textDecoration: 'none',
                transition: 'border-color 0.2s, background-color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-fg)'
                e.currentTarget.style.backgroundColor = 'var(--portfolio-surface)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                View on GitHub ↗
              </span>
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '11px',
                  color: 'var(--color-fg-secondary)',
                  letterSpacing: '0.06em',
                }}
              >
                github.com/RafaBassDev
              </span>
            </a>

            <div style={{ paddingTop: '16px' }}>
              <button
                onClick={() => navigate('projects')}
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-fg-secondary)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-fg)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-fg-secondary)')}
              >
                ← All Projects
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
