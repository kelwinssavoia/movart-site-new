// MovArt Pilates — Variation 1: Clean & Minimalista
// Lots of whitespace, sage as primary, large quiet typography.

const v1Styles = {
  root: {
    width: 1280,
    background: 'var(--mv-bg, #FAF9F6)',
    color: 'var(--mv-ink, #1B1820)',
    fontFamily: 'var(--mv-sans, "Inter", "Helvetica Neue", system-ui, sans-serif)',
    overflow: 'hidden',
  },
  navbar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '28px 64px',
    borderBottom: '1px solid var(--mv-line, rgba(27,24,32,0.08))',
  },
  navLinks: {
    display: 'flex', gap: 36, fontSize: 14, letterSpacing: '0.02em',
    color: 'var(--mv-ink-soft, rgba(27,24,32,0.7))',
  },
};

function V1Nav({ accent }) {
  return (
    <header style={v1Styles.navbar}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <img src="assets/logo-icon.svg" alt="" style={{ width: 28, height: 32 }} />
        <div style={{ fontSize: 15, fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
          MovArt <span style={{ color: accent, fontWeight: 400 }}>Pilates</span>
        </div>
      </div>
      <nav style={v1Styles.navLinks}>
        <a>Sobre</a><a>Modalidades</a><a>Equipe</a><a>Estúdio</a><a>Horários</a><a>Blog</a><a>Contato</a>
      </nav>
      <a style={{
        fontSize: 13, padding: '12px 22px', border: `1px solid ${accent}`,
        color: accent, borderRadius: 'var(--mv-radius, 999px)', letterSpacing: '0.04em',
      }}>Aula experimental →</a>
    </header>
  );
}

function V1Hero({ accent }) {
  return (
    <section style={{ padding: '120px 64px 140px', position: 'relative' }}>
      <div style={{
        fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase',
        color: 'rgba(27,24,32,0.5)', marginBottom: 40,
      }}>
        Estúdio de Pilates · Bragança Paulista
      </div>
      <h1 style={{
        fontFamily: 'var(--mv-display, "Cormorant Garamond", "Playfair Display", Georgia, serif)',
        fontSize: 124, lineHeight: 0.95, fontWeight: 400, letterSpacing: '-0.02em',
        margin: 0, maxWidth: 1100,
      }}>
        Movimento com<br />
        <em style={{ color: accent, fontStyle: 'italic', fontWeight: 300 }}>raciocínio clínico.</em>
      </h1>
      <div style={{
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        marginTop: 80, gap: 60,
      }}>
        <p style={{
          fontSize: 18, lineHeight: 1.55, maxWidth: 460, margin: 0,
          color: 'rgba(27,24,32,0.7)',
        }}>
          Atendimento individualizado em aparelhos de Pilates, com foco em postura,
          performance e reabilitação. Cada aluno, um plano único.
        </p>
        <div style={{ display: 'flex', gap: 14 }}>
          <button style={{
            background: accent, color: '#fff', border: 'none',
            padding: '18px 32px', fontSize: 14, letterSpacing: '0.05em',
            borderRadius: 'var(--mv-radius, 999px)', cursor: 'pointer',
          }}>Agendar pelo WhatsApp</button>
          <button style={{
            background: 'transparent', color: 'var(--mv-ink, #1B1820)',
            border: '1px solid var(--mv-line, rgba(27,24,32,0.15))',
            padding: '18px 32px', fontSize: 14, letterSpacing: '0.05em',
            borderRadius: 'var(--mv-radius, 999px)', cursor: 'pointer',
          }}>Conhecer o estúdio</button>
        </div>
      </div>
    </section>
  );
}

function V1HeroImage() {
  return (
    <section style={{ padding: '0 64px 120px' }}>
      <div className="movart-placeholder" style={{ height: 540, borderRadius: 'calc(var(--mv-radius, 12px) * 1.5)' }}>
        Foto wide do estúdio · aluna no Reformer · luz natural
      </div>
    </section>
  );
}

function V1Stats({ accent }) {
  const stats = [
    ['08', 'anos de estúdio'],
    ['1.200+', 'alunos atendidos'],
    ['5', 'aparelhos completos'],
    ['1:1', 'instrutor por aluno'],
  ];
  return (
    <section style={{ padding: '0 64px 140px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0,
        borderTop: '1px solid var(--mv-line, rgba(27,24,32,0.08))',
      }}>
        {stats.map(([n, l], i) => (
          <div key={i} style={{
            padding: '40px 24px 0',
            borderRight: i < 3 ? '1px solid var(--mv-line, rgba(27,24,32,0.08))' : 'none',
          }}>
            <div style={{
              fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
              fontSize: 64, fontWeight: 400, color: accent, lineHeight: 1,
            }}>{n}</div>
            <div style={{ fontSize: 13, color: 'rgba(27,24,32,0.6)', marginTop: 12, letterSpacing: '0.02em' }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function V1Modalidades({ accent }) {
  const items = [
    ['01', 'Pilates em Aparelho', 'Reformer, Cadillac, Chair e Barrel — sessões individuais com plano clínico personalizado.'],
    ['02', 'Reabilitação', 'Trabalho conjunto com fisioterapia para retorno seguro ao movimento.'],
    ['03', 'Dores na Coluna', 'Protocolos específicos para coluna cervical, torácica e lombar.'],
    ['04', 'Gestantes', 'Acompanhamento por trimestre, com foco em respiração, força e preparo para o parto.'],
    ['05', 'Performance', 'Pilates aplicado para atletas e praticantes de outras modalidades esportivas.'],
    ['06', 'Atendimento Individual', 'Sempre 1 aluno por instrutor. Sem turmas, sem improviso.'],
  ];
  return (
    <section style={{ padding: '0 64px 160px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 64 }}>
        <h2 style={{
          fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 72, fontWeight: 400,
          margin: 0, letterSpacing: '-0.01em',
        }}>Modalidades</h2>
        <div style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(27,24,32,0.5)' }}>
          09 modalidades · todas individuais
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}>
        {items.map(([n, t, d], i) => (
          <div key={i} style={{
            padding: '36px 28px 36px 0',
            borderTop: '1px solid var(--mv-line, rgba(27,24,32,0.1))',
            borderBottom: i >= items.length - 3 ? '1px solid var(--mv-line, rgba(27,24,32,0.1))' : 'none',
          }}>
            <div style={{ fontSize: 11, color: accent, letterSpacing: '0.2em', marginBottom: 18 }}>{n}</div>
            <div style={{
              fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
              fontSize: 28, lineHeight: 1.15, marginBottom: 14,
            }}>{t}</div>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: 'rgba(27,24,32,0.65)', margin: 0 }}>{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function V1Filosofia({ accent }) {
  return (
    <section style={{ background: 'var(--mv-band, #F2F1EE)', padding: '140px 64px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 80, alignItems: 'center' }}>
        <div className="movart-placeholder" style={{ height: 580, borderRadius: 'var(--mv-radius, 12px)' }}>
          Retrato da fundadora · ambiente do estúdio
        </div>
        <div>
          <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: accent, marginBottom: 24 }}>
            A nossa filosofia
          </div>
          <h2 style={{
            fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
            fontSize: 56, lineHeight: 1.1, fontWeight: 400, margin: '0 0 40px',
          }}>
            Cada corpo é um<br />estudo de caso.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(27,24,32,0.75)', margin: '0 0 24px' }}>
            Trabalhamos com raciocínio clínico aplicado ao Pilates. Antes de qualquer
            sequência, há uma avaliação. Antes de qualquer carga, há escuta.
          </p>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(27,24,32,0.75)', margin: 0 }}>
            O resultado não é uma aula bonita — é um corpo que entende o próprio movimento.
          </p>
          <div style={{ marginTop: 48, fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 22, fontStyle: 'italic', color: accent }}>
            — Equipe MovArt
          </div>
        </div>
      </div>
    </section>
  );
}

function V1Equipe() {
  const team = [
    ['Fundadora', 'Fisioterapeuta · Pilates clínico'],
    ['Instrutora Sênior', 'Especialista em coluna'],
    ['Instrutora', 'Gestantes · pós-parto'],
    ['Instrutor', 'Performance · atletas'],
  ];
  return (
    <section style={{ padding: '140px 64px' }}>
      <h2 style={{
        fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
        fontSize: 72, fontWeight: 400, margin: '0 0 64px', letterSpacing: '-0.01em',
      }}>Quem te atende</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        {team.map(([role, spec], i) => (
          <div key={i}>
            <div className="movart-placeholder" style={{ aspectRatio: '3/4', borderRadius: 'var(--mv-radius, 12px)', marginBottom: 20 }}>
              Retrato {i + 1}
            </div>
            <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(27,24,32,0.5)' }}>{role}</div>
            <div style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 24, marginTop: 8, marginBottom: 6 }}>
              Nome do Profissional
            </div>
            <div style={{ fontSize: 14, color: 'rgba(27,24,32,0.65)' }}>{spec}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function V1Galeria() {
  return (
    <section style={{ padding: '0 64px 140px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gridTemplateRows: '220px 220px', gap: 16 }}>
        <div className="movart-placeholder" style={{ gridColumn: 'span 3', gridRow: 'span 2', borderRadius: 'var(--mv-radius, 12px)' }}>Estúdio · ampla</div>
        <div className="movart-placeholder" style={{ gridColumn: 'span 2', borderRadius: 'var(--mv-radius, 12px)' }}>Reformer</div>
        <div className="movart-placeholder" style={{ gridColumn: 'span 1', borderRadius: 'var(--mv-radius, 12px)' }}>Cadillac</div>
        <div className="movart-placeholder" style={{ gridColumn: 'span 1', borderRadius: 'var(--mv-radius, 12px)' }}>Chair</div>
        <div className="movart-placeholder" style={{ gridColumn: 'span 2', borderRadius: 'var(--mv-radius, 12px)' }}>Recepção</div>
      </div>
    </section>
  );
}

function V1Horarios({ accent }) {
  const dias = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  return (
    <section style={{ padding: '140px 64px', background: 'var(--mv-band, #F2F1EE)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 56 }}>
        <h2 style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 72, fontWeight: 400, margin: 0 }}>
          Horários
        </h2>
        <div style={{ fontSize: 13, color: 'rgba(27,24,32,0.6)' }}>06h às 21h · de seg a sáb</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', borderTop: '1px solid rgba(27,24,32,0.1)' }}>
        {dias.map((d, i) => (
          <div key={i} style={{ padding: '28px 20px', borderRight: i < 5 ? '1px solid rgba(27,24,32,0.08)' : 'none' }}>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 18 }}>{d}</div>
            {['06:00', '07:00', '08:00', '09:00', '17:00', '18:00', '19:00', '20:00'].slice(0, i === 5 ? 5 : 8).map((h, j) => (
              <div key={j} style={{
                fontSize: 13, padding: '8px 0', color: 'rgba(27,24,32,0.7)',
                borderTop: j > 0 ? '1px dashed rgba(27,24,32,0.08)' : 'none',
                fontFamily: 'ui-monospace, "JetBrains Mono", monospace',
              }}>{h}</div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 32, fontSize: 13, color: 'rgba(27,24,32,0.55)' }}>
        * vagas individuais · agendamento pelo WhatsApp
      </div>
    </section>
  );
}

function V1Depoimentos({ accent }) {
  const ds = [
    ['"Saí da minha primeira aula entendendo coisas do meu corpo que eu não sabia há 30 anos."', 'Mariana A.', '2 anos no estúdio'],
    ['"Voltei a correr sem dor lombar. Em 4 meses."', 'Rafael P.', 'Maratonista'],
    ['"Foi a única abordagem que respeitou minha gestação sem me tratar como inválida."', 'Carolina S.', 'Gestante · 3º trimestre'],
  ];
  return (
    <section style={{ padding: '140px 64px' }}>
      <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: accent, marginBottom: 24 }}>
        Depoimentos
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48, marginTop: 32 }}>
        {ds.map(([q, n, t], i) => (
          <div key={i}>
            <div style={{
              fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
              fontSize: 26, lineHeight: 1.3, fontStyle: 'italic', marginBottom: 28,
            }}>{q}</div>
            <div style={{ borderTop: `2px solid ${accent}`, paddingTop: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{n}</div>
              <div style={{ fontSize: 13, color: 'rgba(27,24,32,0.55)' }}>{t}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function V1Blog() {
  const posts = [
    ['Postura', '5 sinais de que sua dor lombar começa no quadril', '6 min'],
    ['Gestação', 'Pilates no 3º trimestre: o que muda e por quê', '4 min'],
    ['Performance', 'Por que corredores deveriam fazer Pilates', '7 min'],
  ];
  return (
    <section style={{ padding: '0 64px 140px' }}>
      <h2 style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 56, fontWeight: 400, margin: '0 0 56px' }}>
        Do nosso diário
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
        {posts.map(([cat, t, m], i) => (
          <article key={i}>
            <div className="movart-placeholder" style={{ aspectRatio: '4/3', borderRadius: 'var(--mv-radius, 12px)', marginBottom: 20 }}>Imagem do post</div>
            <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(27,24,32,0.5)' }}>
              {cat} · {m} de leitura
            </div>
            <h3 style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 26, fontWeight: 400, marginTop: 12, lineHeight: 1.2 }}>{t}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function V1CTA({ accent }) {
  return (
    <section style={{
      background: accent, color: '#fff', padding: '120px 64px',
      borderRadius: 'calc(var(--mv-radius, 12px) * 2)',
      margin: '0 32px 32px',
    }}>
      <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 28 }}>
        Aula experimental
      </div>
      <h2 style={{
        fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
        fontSize: 96, fontWeight: 400, margin: '0 0 48px', lineHeight: 0.95, letterSpacing: '-0.02em',
      }}>
        Vem entender<br />o seu corpo.
      </h2>
      <div style={{ display: 'flex', gap: 16 }}>
        <button style={{
          background: '#fff', color: accent, border: 'none',
          padding: '20px 36px', fontSize: 15, letterSpacing: '0.04em',
          borderRadius: 'var(--mv-radius, 999px)', cursor: 'pointer', fontWeight: 500,
        }}>WhatsApp · (11) 93050-2841</button>
        <button style={{
          background: 'transparent', color: '#fff',
          border: '1px solid rgba(255,255,255,0.4)',
          padding: '20px 36px', fontSize: 15, letterSpacing: '0.04em',
          borderRadius: 'var(--mv-radius, 999px)', cursor: 'pointer',
        }}>Visitar estúdio</button>
      </div>
    </section>
  );
}

function V1Footer() {
  return (
    <footer style={{ padding: '80px 64px 60px', background: 'var(--mv-bg, #FAF9F6)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 64 }}>
        <div>
          <img src="assets/logo-icon.svg" alt="" style={{ width: 32, height: 36, marginBottom: 24 }} />
          <div style={{ fontSize: 14, lineHeight: 1.6, color: 'rgba(27,24,32,0.7)', maxWidth: 320 }}>
            Av. José Gomes da Rocha Leal, 1047 — Sala 01<br />
            Centro · Bragança Paulista — SP<br />
            12900-301
          </div>
        </div>
        <FootCol title="Estúdio" items={['Sobre', 'Filosofia', 'Equipe', 'Galeria']} />
        <FootCol title="Aulas" items={['Modalidades', 'Horários', 'Planos', 'Aula experimental']} />
        <FootCol title="Contato" items={['(11) 93050-2841', '@movart.pilates', 'Instagram', 'WhatsApp']} />
      </div>
      <div style={{
        display: 'flex', justifyContent: 'space-between', paddingTop: 32,
        borderTop: '1px solid var(--mv-line, rgba(27,24,32,0.1))',
        fontSize: 12, color: 'rgba(27,24,32,0.5)',
      }}>
        <div>© 2026 MovArt Pilates · Todos os direitos reservados</div>
        <div>Bragança Paulista · SP</div>
      </div>
    </footer>
  );
}

function FootCol({ title, items }) {
  return (
    <div>
      <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(27,24,32,0.5)', marginBottom: 18 }}>
        {title}
      </div>
      {items.map((i, idx) => (
        <div key={idx} style={{ fontSize: 14, marginBottom: 10, color: 'rgba(27,24,32,0.8)' }}>{i}</div>
      ))}
    </div>
  );
}

function VariantOneCleanMin({ accent }) {
  return (
    <div style={v1Styles.root}>
      <V1Nav accent={accent} />
      <V1Hero accent={accent} />
      <V1HeroImage />
      <V1Stats accent={accent} />
      <V1Modalidades accent={accent} />
      <V1Filosofia accent={accent} />
      <V1Equipe />
      <V1Galeria />
      <V1Horarios accent={accent} />
      <V1Depoimentos accent={accent} />
      <V1Blog />
      <V1CTA accent={accent} />
      <V1Footer />
    </div>
  );
}

window.VariantOneCleanMin = VariantOneCleanMin;
