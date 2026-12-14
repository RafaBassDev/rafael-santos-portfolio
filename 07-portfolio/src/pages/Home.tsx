import { useState } from 'react'
import type { NavigateFn } from '../App'
import Button from '../components/Button'
import Card from '../components/Card'
import Lista from '../components/Lista'

interface HomeProps {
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

function Divider() {
  return (
    <div
      style={{
        borderTop: '1px solid var(--color-border)',
        margin: '0',
      }}
    />
  )
}

export default function Home({ navigate }: HomeProps) {
  const [araraHover, setAraraHover] = useState(false)

  return (
    <main>
      {/* HERO */}
      <section
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '80px 80px 0',
          minHeight: 'calc(92vh - 60px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
        className="max-[768px]:px-6 max-[768px]:pt-16"
      >
        <div>
          {/* Top label row */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '80px',
            }}
            className="max-[768px]:mb-12"
          >
            <Label>Designer → Developer</Label>
            <Label>01 / Intro</Label>
          </div>

          {/* Name */}
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(52px, 8vw, 96px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--color-fg)',
              lineHeight: 1,
              marginBottom: '32px',
            }}
          >
            Rafael
            <br />
            Santos
          </h1>

          {/* Role line */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '17px',
              color: 'var(--color-fg-secondary)',
              marginBottom: '48px',
              letterSpacing: '0.01em',
            }}
          >
            Designer Gráfico · Diretor de Arte · Estudante de ADS
          </p>

          {/* Headline + CTA row */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '40px',
              flexWrap: 'wrap',
            }}
          >
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(20px, 2.5vw, 28px)',
                fontWeight: 400,
                color: 'var(--color-fg)',
                lineHeight: 1.4,
                maxWidth: '540px',
                letterSpacing: '-0.01em',
              }}
            >
              Transformando experiência em design em novas possibilidades na tecnologia.
            </p>

            <Button
              variant="primary"
              onClick={() => navigate('projects')}
            >
              Ver Projetos ↗
            </Button>
          </div>
        </div>

        {/* Bottom metadata */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '48px',
            paddingBottom: '40px',
            borderTop: '1px solid var(--color-border)',
            marginTop: '80px',
          }}
          className="max-[768px]:mt-12 max-[768px]:pb-12"
        >
          <Label>São Luís — MA / 2026</Label>
          <div
            style={{
              width: '48px',
              height: '48px',
              border: '1px solid var(--color-border)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M3 8l5 5 5-5" stroke="var(--color-fg-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </section>

      <Divider />

      {/* ABOUT */}
      <section
        id="about"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '120px 80px',
        }}
        className="max-[768px]:px-6 max-[768px]:py-20"
      >
        <div style={{ marginBottom: '64px' }}>
          <Label>01 / About</Label>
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
          {/* Left — text */}
          <div>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(28px, 3.5vw, 42px)',
                fontWeight: 500,
                letterSpacing: '-0.02em',
                color: 'var(--color-fg)',
                lineHeight: 1.25,
                marginBottom: '40px',
              }}
            >
              De onde eu venho também faz parte de onde estou indo.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                'Sou designer gráfico e diretor de arte, com experiência em projetos de comunicação visual, criação e direção.',
                'Ao longo da minha trajetória, desenvolvi um olhar voltado para composição, identidade, conceito e experiência. Em 2026, comecei uma nova etapa ao ingressar em Análise e Desenvolvimento de Sistemas.',
                'Agora, estou explorando programação, desenvolvimento web e UX/UI, buscando unir o repertório criativo que já construí à criação de produtos e experiências digitais.',
              ].map((text, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '17px',
                    color: 'var(--color-fg-secondary)',
                    lineHeight: 1.65,
                  }}
                >
                  {text}
                </p>
              ))}
            </div>
          </div>

          {/* Vertical divider */}
          <div style={{ backgroundColor: 'var(--color-border)', height: '100%', minHeight: '300px' }} className="max-[768px]:hidden" />

          {/* Right — timeline */}
          <div style={{ paddingTop: '4px' }}>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                marginBottom: '40px',
              }}
            >
              Trajetória
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  left: '6px',
                  top: '8px',
                  bottom: '8px',
                  width: '1px',
                  backgroundColor: 'var(--color-border)',
                }}
              />
              {[
                { label: 'Design', desc: 'Comunicação visual, composição e identidade' },
                { label: 'Direção de Arte', desc: 'Criação e conceito visuais' },
                { label: 'Direção Criativa', desc: 'Estratégia e liderança criativa' },
                { label: 'UX / UI', desc: 'Experiência e interface digital' },
                { label: 'ADS', desc: 'Análise e Desenvolvimento de Sistemas' },
                { label: 'Tecnologia', desc: 'Em formação — 2026 →' },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '20px',
                    paddingBottom: '32px',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      width: '13px',
                      height: '13px',
                      borderRadius: '50%',
                      backgroundColor: i === 5 ? 'var(--color-accent)' : 'var(--color-border)',
                      border: i === 5 ? '2px solid var(--color-accent)' : '2px solid var(--color-border)',
                      flexShrink: 0,
                      marginTop: '2px',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  />
                  <div>
                    <p
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: '15px',
                        fontWeight: 600,
                        color: i === 5 ? 'var(--color-accent)' : 'var(--color-fg)',
                        marginBottom: '2px',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {item.label}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '13px',
                        color: 'var(--color-fg-secondary)',
                        lineHeight: 1.5,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* DESIGN → TECH */}
      <section
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '120px 80px',
          overflow: 'hidden',
        }}
        className="max-[768px]:px-6 max-[768px]:py-20"
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}
          className="max-[768px]:grid-cols-1 max-[768px]:gap-16"
        >
          {/* Left — flow diagram */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {/* DESIGN block */}
              <div>
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 'clamp(40px, 6vw, 72px)',
                    fontWeight: 700,
                    letterSpacing: '-0.04em',
                    color: 'var(--color-fg)',
                    lineHeight: 1,
                  }}
                >
                  Design
                </p>
                <div style={{ paddingLeft: '24px', marginTop: '12px', marginBottom: '8px' }}>
                  {['→ Direção de Arte', '→ Design Gráfico', '→ Direção Criativa'].map((item) => (
                    <p
                      key={item}
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '13px',
                        color: 'var(--color-fg-secondary)',
                        lineHeight: 2,
                        letterSpacing: '0.02em',
                      }}
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              {/* Arrow down */}
              <div style={{ paddingLeft: '4px', margin: '16px 0' }}>
                <p
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '24px',
                    color: 'var(--color-accent)',
                  }}
                >
                  ↓
                </p>
              </div>

              {/* UX/UI */}
              <div>
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 'clamp(32px, 4vw, 52px)',
                    fontWeight: 600,
                    letterSpacing: '-0.03em',
                    color: 'var(--color-accent)',
                    lineHeight: 1,
                  }}
                >
                  UX / UI
                </p>
              </div>

              {/* Arrow down */}
              <div style={{ paddingLeft: '4px', margin: '16px 0' }}>
                <p
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '24px',
                    color: 'var(--color-fg-secondary)',
                  }}
                >
                  ↓
                </p>
              </div>

              {/* ADS */}
              <div>
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 'clamp(28px, 3.5vw, 44px)',
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    color: 'var(--color-fg)',
                    lineHeight: 1,
                  }}
                >
                  ADS
                </p>
                <div style={{ paddingLeft: '24px', marginTop: '12px', marginBottom: '8px' }}>
                  {['→ Programação', '→ Desenvolvimento Web'].map((item) => (
                    <p
                      key={item}
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '13px',
                        color: 'var(--color-fg-secondary)',
                        lineHeight: 2,
                        letterSpacing: '0.02em',
                      }}
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              {/* Arrow down */}
              <div style={{ paddingLeft: '4px', margin: '16px 0' }}>
                <p
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '24px',
                    color: 'var(--color-fg)',
                  }}
                >
                  ↓
                </p>
              </div>

              {/* TECH */}
              <div>
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 'clamp(40px, 6vw, 72px)',
                    fontWeight: 700,
                    letterSpacing: '-0.04em',
                    color: 'var(--color-fg)',
                    lineHeight: 1,
                  }}
                >
                  Tech
                </p>
              </div>
            </div>
          </div>

          {/* Right — statement */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div
              style={{
                width: '40px',
                height: '1px',
                backgroundColor: 'var(--color-accent)',
                marginBottom: '40px',
              }}
            />
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(22px, 3vw, 36px)',
                fontWeight: 500,
                letterSpacing: '-0.02em',
                color: 'var(--color-fg)',
                lineHeight: 1.3,
                marginBottom: '24px',
              }}
            >
              Uma nova área. O mesmo impulso de criar.
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.65,
              }}
            >
              Rafael não está abandonando o Design. Está adicionando Tecnologia ao repertório — com o mesmo olhar criativo que sempre orientou seu trabalho.
            </p>
          </div>
        </div>
      </section>

      <Divider />

      {/* STACKS */}
      <section
        id="stacks"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '120px 80px',
        }}
        className="max-[768px]:px-6 max-[768px]:py-20"
      >
        <div style={{ marginBottom: '16px' }}>
          <Label>02 / Stacks</Label>
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(28px, 3.5vw, 42px)',
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: 'var(--color-fg)',
            lineHeight: 1.2,
            marginBottom: '72px',
          }}
        >
          O que estou usando para construir.
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0',
            border: '1px solid var(--color-border)',
          }}
          className="max-[768px]:grid-cols-1"
        >
          {[
            {
              title: 'Development',
              items: [
                'HTML5',
                'CSS3',
                'JavaScript',
                'TypeScript',
                'React.js',
                'Tailwind CSS',
                'REST APIs',
                'Git & GitHub',
                'Vercel',
              ],

            },
            {
              title: 'Design',          
              items: [
                'Photoshop',
                'Illustrator',
                'After Effects',
                'Premiere Pro',
                'Figma',
                'UX/UI Design',
                'Product Design',
                'Art Direction',
                'Creative Direction',
              ],
            },
            {
              title: 'Currently Learning',
              accent: true,             
              items: [
                'Python',
                'Java',
                'Advanced React',
                'Software Architecture',
                'Back-end Development',
                'Artificial Intelligence',
              ],
            },
          ].map((group, i) => (
            <div
              key={group.title}
              style={{
                padding: '48px 40px',
                borderRight: i < 2 ? '1px solid var(--color-border)' : 'none',
                backgroundColor: group.accent ? 'var(--color-fg)' : 'transparent',
              }}
              className={`max-[768px]:border-r-0 ${i < 2 ? 'max-[768px]:border-b border-border' : ''}`}
            >
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: group.accent ? 'var(--portfolio-inverse-muted)' : 'var(--color-fg-secondary)',
                  marginBottom: '32px',
                }}
              >
                {group.title}
              </p>
              <Lista
                items={group.items}
                accent={group.accent}
              />
              </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* SELECTED PROJECTS */}
      <section
        id="projects"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '120px 80px',
        }}
        className="max-[768px]:px-6 max-[768px]:py-20"
      >
        <div style={{ marginBottom: '16px' }}>
          <Label>03 / Selected Projects</Label>
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(28px, 3.5vw, 42px)',
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: 'var(--color-fg)',
            lineHeight: 1.2,
            marginBottom: '72px',
          }}
        >
          Projetos que representam o que estou aprendendo.
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {/* ARARA — featured */}
          <div
            onClick={() => navigate('arara')}
            onMouseEnter={() => setAraraHover(true)}
            onMouseLeave={() => setAraraHover(false)}
            style={{
              border: '1px solid var(--color-border)',
              padding: '56px 48px',
              cursor: 'pointer',
              backgroundColor: araraHover ? 'var(--color-fg)' : 'transparent',
              transition: 'background-color 0.3s',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '32px',
            }}
            className="max-[768px]:px-6 max-[768px]:py-10"
          >
            <div>
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: araraHover ? 'var(--portfolio-inverse-muted)' : 'var(--color-fg-secondary)',
                  marginBottom: '16px',
                }}
              >
                Projeto 01 · UX/UI · Product Design
              </p>
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 'clamp(36px, 6vw, 72px)',
                  fontWeight: 700,
                  letterSpacing: '-0.04em',
                  color: araraHover ? 'var(--color-bg)' : 'var(--color-fg)',
                  lineHeight: 1,
                  marginBottom: '20px',
                  transition: 'color 0.3s',
                }}
              >
                ARARA
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '17px',
                  color: araraHover ? 'var(--portfolio-inverse-accent)' : 'var(--color-fg-secondary)',
                  lineHeight: 1.6,
                  maxWidth: '480px',
                  transition: 'color 0.3s',
                }}
              >
                Plataforma de aluguel de roupas que reúne lojas parceiras e facilita a busca por peças para diferentes ocasiões.
              </p>
            </div>
            <div
              style={{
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

          
      {/* Python projects */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {[
          {
            num: '02',
            title: 'Conversor de Tempo',
            cat: 'Python · Logic',
            desc: 'Programa desenvolvido para converter uma duração em segundos para o formato horas:minutos:segundos.',
          },
          {
            num: '03',
            title: 'Calculadora de Média',
            cat: 'Python · Logic',
            desc: 'Exercício desenvolvido para trabalhar entrada de dados, operações matemáticas e cálculo de média.',
          },
        ].map((proj, i) => (
          <Card
            key={proj.num}
            number={proj.num}
            title={proj.title}
            category={proj.cat}
            description={proj.desc}
            className={i === 0 ? 'md:border-r-0' : ''}
          />
        ))}
      </div>



          {/* Coming soon */}
          <div
            style={{
              border: '1px solid var(--color-border)',
              borderTop: 'none',
              padding: '32px 40px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
            className="max-[768px]:px-6"
          >
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '12px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
              }}
            >
              Coming Soon — More projects in progress.
            </p>
            <button
              onClick={() => navigate('projects')}
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-fg-secondary)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--color-fg)')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--color-fg-secondary)')}
            >
              All Projects →
            </button>
          </div>
        </div>
      </section>

      <Divider />

      {/* CONTACT */}
      <section
        id="contact"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '120px 80px',
        }}
        className="max-[768px]:px-6 max-[768px]:py-20"
      >
        <div style={{ marginBottom: '16px' }}>
          <Label>04 / Contact</Label>
        </div>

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
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(28px, 4vw, 52px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--color-fg)',
                lineHeight: 1.1,
                marginBottom: '24px',
              }}
            >
              Let's build something interesting.
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                color: 'var(--color-fg-secondary)',
                lineHeight: 1.6,
              }}
            >
              Aberto a novas oportunidades, projetos e conexões.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {[
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rafael-santos-b9a79623', note: 'Professional network' },
              { label: 'GitHub', href: 'https://github.com/RafaBassDev', note: 'Code & projects' },
              { label: 'Behance', href: 'https://www.behance.net/santosrafael', note: 'Design portfolio' },
              { label: 'Email', href: 'mailto:rafabass.dev@gmail.com', note: 'Direct contact' },
            ].map(({ label, href, note }, i) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '20px 0',
                  borderBottom: '1px solid var(--color-border)',
                  borderTop: i === 0 ? '1px solid var(--color-border)' : 'none',
                  textDecoration: 'none',
                  transition: 'padding-left 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.paddingLeft = '8px')}
                onMouseLeave={(e) => (e.currentTarget.style.paddingLeft = '0')}
              >
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '18px',
                    fontWeight: 500,
                    color: 'var(--color-fg)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {label}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '11px',
                      color: 'var(--color-fg-secondary)',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {note}
                  </span>
                  <span style={{ color: 'var(--color-fg-secondary)', fontSize: '16px' }}>↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
