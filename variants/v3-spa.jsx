// MovArt Pilates — Variation 3: Sereno & Spa
// Curvas suaves, ritmo calmo, lavender + sage, generoso espaço,
// pílulas grandes, fotografia em cards com rounded-3xl.

const v3Styles = {
  root: {
    width: 1280,
    background: 'var(--mv-bg, #FAF7F2)',
    color: 'var(--mv-ink, #2A2333)',
    fontFamily: 'var(--mv-sans, "Inter", system-ui, sans-serif)',
    overflow: 'hidden',
  },
};

function V3Nav({ accent }) {
  return (
    <header style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '20px 32px', margin: '20px 32px',
      background: 'rgba(255,255,255,0.7)',
      backdropFilter: 'blur(12px)',
      borderRadius: 'calc(var(--mv-radius, 999px) * 2)',
      border: '1px solid var(--mv-line, rgba(42,35,51,0.06))',
      boxShadow: '0 4px 24px rgba(42,35,51,0.04)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="assets/logo-icon.svg" style={{ width: 26, height: 30 }} />
        <div style={{ fontSize: 15, fontWeight: 500, letterSpacing: '0.04em' }}>MovArt Pilates</div>
      </div>
      <nav style={{ display: 'flex', gap: 28, fontSize: 13, color: 'rgba(42,35,51,0.7)' }}>
        <a>Sobre</a><a>Modalidades</a><a>Equipe</a><a>Estúdio</a><a>Horários</a><a>Contato</a>
      </nav>
      <a style={{
        background: accent, color: '#fff',
        padding: '12px 22px', fontSize: 13,
        borderRadius: 'var(--mv-radius, 999px)',
        fontWeight: 500,
      }}>Aula experimental</a>
    </header>
  );
}

function V3Hero({ accent }) {
  return (
    <section style={{ padding: '40px 32px 80px' }}>
      <div style={{
        background: `linear-gradient(135deg, ${accent}28, ${accent}10)`,
        borderRadius: 'calc(var(--mv-radius, 12px) * 4)',
        padding: '80px 64px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -100, right: -100, width: 480, height: 480,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}50, ${accent}00)`,
        }}></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 48, position: 'relative' }}>
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.7)', padding: '8px 16px',
              borderRadius: 999, fontSize: 12, color: 'rgba(42,35,51,0.7)',
              marginBottom: 32, border: '1px solid rgba(42,35,51,0.06)',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: 3, background: accent, display: 'inline-block' }}></span>
              Aceitando novos alunos · Outono 2026
            </div>
            <h1 style={{
              fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
              fontSize: 96, lineHeight: 0.98, fontWeight: 400, margin: '0 0 32px',
              letterSpacing: '-0.02em',
            }}>
              Pilates feito<br />
              <em style={{ fontStyle: 'italic', color: accent }}>com presença.</em>
            </h1>
            <p style={{
              fontSize: 18, lineHeight: 1.6, margin: '0 0 40px',
              color: 'rgba(42,35,51,0.7)', maxWidth: 480,
            }}>
              Atendimento individualizado, ritmo respeitado, raciocínio clínico.
              Um estúdio onde cada sessão começa por uma pergunta: como você está hoje?
            </p>
            <div style={{ display: 'flex', gap: 14 }}>
              <button style={{
                background: 'var(--mv-ink, #2A2333)', color: '#fff', border: 'none',
                padding: '18px 32px', fontSize: 15, fontWeight: 500,
                borderRadius: 'var(--mv-radius, 999px)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <span style={{ width: 8, height: 8, borderRadius: 4, background: '#25D366' }}></span>
                Conversar no WhatsApp
              </button>
              <button style={{
                background: 'rgba(255,255,255,0.6)', color: 'var(--mv-ink, #2A2333)',
                border: '1px solid rgba(42,35,51,0.1)',
                padding: '18px 32px', fontSize: 15,
                borderRadius: 'var(--mv-radius, 999px)', cursor: 'pointer',
              }}>Ver modalidades</button>
            </div>
          </div>
          <div className="movart-placeholder" style={{
            aspectRatio: '4/5',
            borderRadius: 'calc(var(--mv-radius, 12px) * 3)',
            background: 'rgba(255,255,255,0.5)',
          }}>
            Foto principal · aluna no Reformer · luz suave
          </div>
        </div>
      </div>
    </section>
  );
}

function V3Highlights({ accent }) {
  const items = [
    ['1:1', 'Sempre individual', 'Você nunca divide a sessão.'],
    ['5', 'Aparelhos completos', 'Reformer, Cadillac, Chair, Barrel e mat.'],
    ['12', 'Anos de experiência', 'Equipe formada por fisioterapeutas.'],
  ];
  return (
    <section style={{ padding: '0 32px 100px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {items.map(([n, t, d], i) => (
          <div key={i} style={{
            background: '#fff',
            padding: '36px 32px',
            borderRadius: 'calc(var(--mv-radius, 12px) * 2)',
            boxShadow: '0 4px 24px rgba(42,35,51,0.04)',
            border: '1px solid rgba(42,35,51,0.04)',
          }}>
            <div style={{
              fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
              fontSize: 64, fontWeight: 400, color: accent, lineHeight: 1, marginBottom: 16,
            }}>{n}</div>
            <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 6 }}>{t}</div>
            <div style={{ fontSize: 14, color: 'rgba(42,35,51,0.6)' }}>{d}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function V3Modalidades({ accent }) {
  const items = [
    ['Pilates em Aparelho', 'Reformer · Cadillac · Chair · Barrel'],
    ['Reabilitação', 'Pós-cirúrgico e protocolos clínicos'],
    ['Dores na Coluna', 'Trabalho específico para coluna'],
    ['Gestantes', 'Por trimestre, com acompanhamento'],
    ['Performance', 'Para atletas e corredores'],
    ['Atendimento Individual', 'Sempre 1 instrutor por aluno'],
  ];
  return (
    <section style={{ padding: '0 32px 100px' }}>
      <div style={{
        background: 'var(--mv-ink, #2A2333)',
        color: '#fff',
        borderRadius: 'calc(var(--mv-radius, 12px) * 4)',
        padding: '80px 64px',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 56 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: accent, marginBottom: 16 }}>
              Modalidades
            </div>
            <h2 style={{
              fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
              fontSize: 64, fontWeight: 400, margin: 0, lineHeight: 1,
            }}>
              Para o seu corpo,<br />o seu plano.
            </h2>
          </div>
          <a style={{
            background: accent, color: '#fff',
            padding: '14px 24px', fontSize: 13,
            borderRadius: 'var(--mv-radius, 999px)',
          }}>Agendar avaliação →</a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {items.map(([t, d], i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.05)',
              padding: '28px 24px',
              borderRadius: 'calc(var(--mv-radius, 12px) * 1.5)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: `${accent}30`,
                marginBottom: 24,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: accent, fontSize: 14,
              }}>0{i + 1}</div>
              <div style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 26, marginBottom: 10 }}>{t}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V3Filosofia({ accent }) {
  return (
    <section style={{ padding: '0 32px 100px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div className="movart-placeholder" style={{
          aspectRatio: '1/1',
          borderRadius: 'calc(var(--mv-radius, 12px) * 4)',
        }}>Detalhe · mãos, mola, foco</div>
        <div style={{
          padding: '40px 16px',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: accent, marginBottom: 20 }}>
            A filosofia
          </div>
          <h2 style={{
            fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
            fontSize: 56, fontWeight: 400, margin: '0 0 28px', lineHeight: 1.05,
          }}>
            Atendimento individualizado<br />com <em style={{ color: accent, fontStyle: 'italic' }}>raciocínio clínico</em>.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(42,35,51,0.7)', margin: '0 0 20px' }}>
            Aqui não há sequência decorada. Cada exercício é uma resposta a uma
            pergunta clínica — e cada aluno tem a sua.
          </p>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(42,35,51,0.7)', margin: 0 }}>
            Trabalhamos perto da fisioterapia. O Pilates, para nós, é uma ferramenta
            terapêutica antes de ser um exercício.
          </p>
        </div>
      </div>
    </section>
  );
}

function V3Equipe({ accent }) {
  const team = [
    ['Fundadora · fisioterapeuta', '12 anos'],
    ['Coluna & postura', '8 anos'],
    ['Gestantes & pós-parto', '5 anos'],
    ['Performance esportiva', '6 anos'],
  ];
  return (
    <section style={{ padding: '0 32px 100px' }}>
      <div style={{ marginBottom: 48 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: accent, marginBottom: 16 }}>
          Equipe
        </div>
        <h2 style={{
          fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
          fontSize: 64, fontWeight: 400, margin: 0,
        }}>Quem te recebe.</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {team.map(([role, exp], i) => (
          <div key={i} style={{
            background: '#fff',
            borderRadius: 'calc(var(--mv-radius, 12px) * 2)',
            overflow: 'hidden',
            border: '1px solid rgba(42,35,51,0.04)',
          }}>
            <div className="movart-placeholder" style={{ aspectRatio: '1/1' }}>Retrato {i + 1}</div>
            <div style={{ padding: '20px 24px 24px' }}>
              <div style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 22, marginBottom: 4 }}>Profissional</div>
              <div style={{ fontSize: 12, color: 'rgba(42,35,51,0.55)' }}>{role}</div>
              <div style={{ fontSize: 12, color: accent, marginTop: 8, letterSpacing: '0.05em' }}>{exp}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function V3Galeria() {
  return (
    <section style={{ padding: '0 32px 100px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: 200, gap: 16 }}>
        <div className="movart-placeholder" style={{ gridColumn: 'span 2', gridRow: 'span 2', borderRadius: 'calc(var(--mv-radius, 12px) * 2)' }}>Estúdio · ampla</div>
        <div className="movart-placeholder" style={{ borderRadius: 'calc(var(--mv-radius, 12px) * 2)' }}>Reformer</div>
        <div className="movart-placeholder" style={{ borderRadius: 'calc(var(--mv-radius, 12px) * 2)' }}>Cadillac</div>
        <div className="movart-placeholder" style={{ borderRadius: 'calc(var(--mv-radius, 12px) * 2)' }}>Chair</div>
        <div className="movart-placeholder" style={{ borderRadius: 'calc(var(--mv-radius, 12px) * 2)' }}>Recepção</div>
      </div>
    </section>
  );
}

function V3Horarios({ accent }) {
  const dias = [
    ['SEG', ['06h', '07h', '08h', '09h', '17h', '18h', '19h', '20h']],
    ['TER', ['06h', '07h', '08h', '09h', '17h', '18h', '19h', '20h']],
    ['QUA', ['06h', '07h', '08h', '09h', '17h', '18h', '19h', '20h']],
    ['QUI', ['06h', '07h', '08h', '09h', '17h', '18h', '19h', '20h']],
    ['SEX', ['06h', '07h', '08h', '09h', '17h', '18h', '19h']],
    ['SÁB', ['07h', '08h', '09h', '10h']],
  ];
  return (
    <section style={{ padding: '0 32px 100px' }}>
      <div style={{
        background: '#fff',
        borderRadius: 'calc(var(--mv-radius, 12px) * 3)',
        padding: '64px',
        border: '1px solid rgba(42,35,51,0.04)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 40 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: accent, marginBottom: 12 }}>
              Horários
            </div>
            <h2 style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 56, fontWeight: 400, margin: 0 }}>
              Encontre o seu.
            </h2>
          </div>
          <div style={{ fontSize: 13, color: 'rgba(42,35,51,0.55)', textAlign: 'right' }}>
            06h às 21h<br />Seg a Sáb
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
          {dias.map(([d, hours], i) => (
            <div key={i} style={{
              background: 'var(--mv-bg, #FAF7F2)',
              borderRadius: 'var(--mv-radius, 16px)',
              padding: '20px 16px',
            }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: accent, marginBottom: 14, letterSpacing: '0.1em' }}>{d}</div>
              {hours.map((h, j) => (
                <div key={j} style={{
                  fontSize: 13, padding: '8px 0',
                  color: 'rgba(42,35,51,0.7)',
                  borderTop: j > 0 ? '1px solid rgba(42,35,51,0.06)' : 'none',
                  fontFamily: 'ui-monospace, monospace',
                }}>{h}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V3Depoimentos({ accent }) {
  const ds = [
    ['"Saí da minha primeira aula entendendo coisas do meu corpo que eu não sabia há 30 anos."', 'Mariana A.', 'Aluna há 2 anos'],
    ['"Voltei a correr sem dor lombar em 4 meses."', 'Rafael P.', 'Maratonista'],
    ['"A única abordagem que respeitou minha gestação."', 'Carolina S.', '3º trimestre'],
  ];
  return (
    <section style={{ padding: '0 32px 100px' }}>
      <div style={{ marginBottom: 48 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: accent, marginBottom: 16 }}>
          Depoimentos
        </div>
        <h2 style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 56, fontWeight: 400, margin: 0 }}>
          O que os alunos dizem.
        </h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {ds.map(([q, n, t], i) => (
          <div key={i} style={{
            background: i === 1 ? accent : '#fff',
            color: i === 1 ? '#fff' : 'inherit',
            padding: '32px 28px',
            borderRadius: 'calc(var(--mv-radius, 12px) * 2)',
            border: i === 1 ? 'none' : '1px solid rgba(42,35,51,0.04)',
          }}>
            <div style={{
              fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
              fontSize: 22, lineHeight: 1.35, fontStyle: 'italic', marginBottom: 28,
            }}>{q}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 20,
                background: i === 1 ? 'rgba(255,255,255,0.2)' : `${accent}25`,
              }}></div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{n}</div>
                <div style={{ fontSize: 12, opacity: 0.7 }}>{t}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function V3Blog() {
  const posts = [
    ['Postura', '5 sinais de que sua dor lombar começa no quadril', '6 min'],
    ['Gestação', 'Pilates no 3º trimestre: o que muda', '4 min'],
    ['Performance', 'Por que corredores deveriam fazer Pilates', '7 min'],
  ];
  return (
    <section style={{ padding: '0 32px 100px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 40 }}>
        <h2 style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 56, fontWeight: 400, margin: 0 }}>
          Diário do estúdio
        </h2>
        <a style={{ fontSize: 13, color: 'rgba(42,35,51,0.6)' }}>Ver todos os posts →</a>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {posts.map(([cat, t, m], i) => (
          <article key={i} style={{
            background: '#fff',
            borderRadius: 'calc(var(--mv-radius, 12px) * 2)',
            overflow: 'hidden',
            border: '1px solid rgba(42,35,51,0.04)',
          }}>
            <div className="movart-placeholder" style={{ aspectRatio: '4/3' }}>Imagem</div>
            <div style={{ padding: 28 }}>
              <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(42,35,51,0.5)', marginBottom: 12 }}>
                {cat} · {m}
              </div>
              <h3 style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 24, fontWeight: 400, margin: 0, lineHeight: 1.2 }}>
                {t}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function V3CTA({ accent }) {
  return (
    <section style={{ padding: '0 32px 80px' }}>
      <div style={{
        background: `linear-gradient(135deg, ${accent}, ${accent}dd)`,
        color: '#fff',
        padding: '80px 64px',
        borderRadius: 'calc(var(--mv-radius, 12px) * 4)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', bottom: -120, right: -80, width: 380, height: 380,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.15), rgba(255,255,255,0))',
        }}></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, alignItems: 'center', position: 'relative' }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.8, marginBottom: 20 }}>
              Aula experimental gratuita
            </div>
            <h2 style={{
              fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
              fontSize: 84, fontWeight: 400, lineHeight: 0.95, margin: 0, letterSpacing: '-0.02em',
            }}>
              Vamos<br />começar?
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 17, lineHeight: 1.6, opacity: 0.9, margin: '0 0 32px' }}>
              Marque uma avaliação inicial e converse com a nossa equipe sobre seus
              objetivos, dores e rotina. Sem compromisso.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button style={{
                background: '#fff', color: 'var(--mv-ink, #2A2333)', border: 'none',
                padding: '18px 28px', fontSize: 14, fontWeight: 500,
                borderRadius: 'var(--mv-radius, 999px)', cursor: 'pointer',
              }}>WhatsApp · (11) 93050-2841</button>
              <button style={{
                background: 'transparent', color: '#fff',
                border: '1px solid rgba(255,255,255,0.5)',
                padding: '18px 28px', fontSize: 14,
                borderRadius: 'var(--mv-radius, 999px)', cursor: 'pointer',
              }}>@movart.pilates</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function V3Footer({ accent }) {
  return (
    <footer style={{ padding: '40px 32px 60px' }}>
      <div style={{
        background: '#fff',
        borderRadius: 'calc(var(--mv-radius, 12px) * 2)',
        padding: 40,
        border: '1px solid rgba(42,35,51,0.04)',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 40, marginBottom: 32 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <img src="assets/logo-icon.svg" style={{ width: 24, height: 28 }} />
              <div style={{ fontSize: 15, fontWeight: 500 }}>MovArt Pilates</div>
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.6, color: 'rgba(42,35,51,0.65)' }}>
              Av. José Gomes da Rocha Leal, 1047<br />
              Sala 01 · Centro<br />
              Bragança Paulista — SP
            </div>
          </div>
          {[
            ['Estúdio', ['Sobre', 'Filosofia', 'Equipe']],
            ['Aulas', ['Modalidades', 'Horários', 'Aula experimental']],
            ['Contato', ['(11) 93050-2841', '@movart.pilates', 'WhatsApp']],
          ].map(([title, items], i) => (
            <div key={i}>
              <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: accent, marginBottom: 16 }}>{title}</div>
              {items.map((it, j) => (
                <div key={j} style={{ fontSize: 13, marginBottom: 8, color: 'rgba(42,35,51,0.75)' }}>{it}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ paddingTop: 24, borderTop: '1px solid rgba(42,35,51,0.06)', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(42,35,51,0.5)' }}>
          <div>© 2026 MovArt Pilates</div>
          <div>Bragança Paulista — SP</div>
        </div>
      </div>
    </footer>
  );
}

function VariantThreeSpa({ accent }) {
  return (
    <div style={v3Styles.root}>
      <V3Nav accent={accent} />
      <V3Hero accent={accent} />
      <V3Highlights accent={accent} />
      <V3Modalidades accent={accent} />
      <V3Filosofia accent={accent} />
      <V3Equipe accent={accent} />
      <V3Galeria />
      <V3Horarios accent={accent} />
      <V3Depoimentos accent={accent} />
      <V3Blog />
      <V3CTA accent={accent} />
      <V3Footer accent={accent} />
    </div>
  );
}

window.VariantThreeSpa = VariantThreeSpa;
