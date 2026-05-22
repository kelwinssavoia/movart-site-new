// MovArt Pilates — Variation 2: Editorial / Revista
// Asymmetric layouts, expressive typography, sage + lavender mix.

const v2Styles = {
  root: {
    width: 1280,
    background: 'var(--mv-bg, #F2F1EE)',
    color: 'var(--mv-ink, #1B1820)',
    fontFamily: 'var(--mv-sans, "Inter", system-ui, sans-serif)',
    overflow: 'hidden',
  },
};

function V2Nav({ accent }) {
  return (
    <header style={{
      display: 'grid', gridTemplateColumns: 'auto 1fr auto',
      alignItems: 'center', padding: '24px 48px', gap: 40,
      borderBottom: `1px solid var(--mv-line, rgba(27,24,32,0.1))`,
      background: 'var(--mv-bg, #F2F1EE)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="assets/logo-icon.svg" style={{ width: 26, height: 30 }} />
        <div style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 22, fontStyle: 'italic' }}>MovArt</div>
      </div>
      <nav style={{ display: 'flex', gap: 28, justifyContent: 'center', fontSize: 13, color: 'rgba(27,24,32,0.7)' }}>
        <a>Sobre</a><a>Modalidades</a><a>Equipe</a><a>Estúdio</a><a>Horários</a><a>Diário</a>
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 12 }}>
        <span style={{ color: 'rgba(27,24,32,0.6)' }}>(11) 93050-2841</span>
        <a style={{ background: accent, color: '#fff', padding: '10px 18px', borderRadius: 'var(--mv-radius, 4px)', letterSpacing: '0.04em' }}>Aula experimental</a>
      </div>
    </header>
  );
}

function V2Hero({ accent }) {
  return (
    <section style={{ padding: '40px 48px 48px', position: 'relative' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', fontSize: 11,
        letterSpacing: '0.25em', textTransform: 'uppercase',
        color: 'rgba(27,24,32,0.5)', marginBottom: 32, paddingBottom: 16,
        borderBottom: '1px solid var(--mv-line, rgba(27,24,32,0.1))',
      }}>
        <span>№ 01 — Edição Outono · 2026</span>
        <span>Bragança Paulista · SP</span>
        <span>Estúdio independente</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 48, alignItems: 'end' }}>
        <h1 style={{
          fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
          fontSize: 168, lineHeight: 0.85, fontWeight: 400, margin: 0,
          letterSpacing: '-0.04em',
        }}>
          O <em style={{ fontStyle: 'italic', color: accent }}>corpo</em><br />
          como<br />
          <span style={{ display: 'inline-block', fontStyle: 'italic', textDecoration: `underline 2px ${accent}`, textUnderlineOffset: 14 }}>obra</span>.
        </h1>
        <div style={{ paddingBottom: 24 }}>
          <p style={{ fontSize: 17, lineHeight: 1.55, margin: '0 0 24px', color: 'rgba(27,24,32,0.75)' }}>
            MovArt é um estúdio de Pilates fundado em <strong>raciocínio clínico</strong>.
            Avaliamos. Escutamos. Desenhamos. O movimento, aqui, é prescrito —
            nunca repetido.
          </p>
          <div style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: accent, marginTop: 36 }}>
            ↓ Continue lendo · 12 seções
          </div>
        </div>
      </div>
    </section>
  );
}

function V2Frame({ accent }) {
  return (
    <section style={{ padding: '0 48px 80px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 16, height: 500 }}>
        <div className="movart-placeholder" style={{ borderRadius: 4 }}>
          Foto editorial · aluna no Reformer · grão de filme
        </div>
        <div style={{ background: accent, color: '#fff', padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRadius: 4 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.8 }}>Manifesto</div>
          <div style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 28, lineHeight: 1.2, fontStyle: 'italic' }}>
            "Não fazemos aula de Pilates. Fazemos uma investigação do corpo, semanal."
          </div>
          <div style={{ fontSize: 12, opacity: 0.85 }}>— Equipe MovArt</div>
        </div>
        <div className="movart-placeholder" style={{ borderRadius: 4 }}>
          Detalhe · cordas, molas, pés
        </div>
      </div>
    </section>
  );
}

function V2Modalidades({ accent }) {
  const items = [
    ['Pilates em Aparelho', 'Reformer · Cadillac · Chair · Barrel', '01'],
    ['Reabilitação', 'Trabalho conjunto com fisio', '02'],
    ['Dores na Coluna', 'Cervical · torácica · lombar', '03'],
    ['Gestantes', 'Por trimestre · respiração · parto', '04'],
    ['Performance', 'Atletas · corredores · ciclistas', '05'],
    ['Atendimento Individual', 'Sempre 1 para 1', '06'],
  ];
  return (
    <section style={{ padding: '60px 48px 100px' }}>
      <div style={{
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
        marginBottom: 40, paddingBottom: 16,
        borderBottom: '2px solid var(--mv-ink, #1B1820)',
      }}>
        <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase' }}>Seção 01 — O que oferecemos</div>
        <div style={{ fontSize: 11, color: 'rgba(27,24,32,0.5)' }}>06 modalidades · todas individuais</div>
      </div>
      <h2 style={{
        fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
        fontSize: 110, fontWeight: 400, margin: '0 0 48px', lineHeight: 0.95, letterSpacing: '-0.02em',
      }}>
        Modalidades <em style={{ color: accent, fontStyle: 'italic' }}>&</em> abordagens
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)' }}>
        {items.map(([t, d, n], i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: 'auto 1fr auto',
            gap: 28, padding: '32px 0', alignItems: 'baseline',
            borderTop: '1px solid var(--mv-line, rgba(27,24,32,0.15))',
            borderRight: i % 2 === 0 ? '1px solid var(--mv-line, rgba(27,24,32,0.15))' : 'none',
            paddingRight: i % 2 === 0 ? 32 : 0,
            paddingLeft: i % 2 === 1 ? 32 : 0,
            borderBottom: i >= items.length - 2 ? '1px solid var(--mv-line, rgba(27,24,32,0.15))' : 'none',
          }}>
            <div style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 14, fontStyle: 'italic', color: accent }}>{n}</div>
            <div>
              <div style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 36, lineHeight: 1, marginBottom: 8 }}>{t}</div>
              <div style={{ fontSize: 13, color: 'rgba(27,24,32,0.6)' }}>{d}</div>
            </div>
            <div style={{ fontSize: 18, color: accent }}>→</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function V2Pullquote({ accent }) {
  return (
    <section style={{
      padding: '120px 48px',
      background: 'var(--mv-ink, #1B1820)', color: '#fff',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: -40, left: 32,
        fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
        fontSize: 360, lineHeight: 1, color: accent, opacity: 0.5,
      }}>"</div>
      <blockquote style={{
        margin: 0, maxWidth: 1000, position: 'relative',
        fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
        fontSize: 64, lineHeight: 1.15, fontWeight: 400, letterSpacing: '-0.01em',
      }}>
        Cada corpo é um <em style={{ color: accent, fontStyle: 'italic' }}>estudo de caso</em>.
        Antes da carga, a avaliação. Antes do exercício, a escuta.
      </blockquote>
      <div style={{ marginTop: 48, fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
        — Filosofia MovArt
      </div>
    </section>
  );
}

function V2Equipe({ accent }) {
  const team = [
    ['Fisioterapia clínica', 'A fundadora', 'Coordenação · 12 anos'],
    ['Coluna · postura', 'Instrutora sênior', '8 anos'],
    ['Gestantes · pós-parto', 'Instrutora', '5 anos'],
    ['Performance esportiva', 'Instrutor', '6 anos'],
  ];
  return (
    <section style={{ padding: '100px 48px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        paddingBottom: 16, borderBottom: '2px solid var(--mv-ink, #1B1820)', marginBottom: 48,
      }}>
        <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase' }}>Seção 02 — Quem te atende</div>
        <div style={{ fontSize: 11, color: 'rgba(27,24,32,0.5)' }}>Equipe · 04 profissionais</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        {team.map(([spec, role, exp], i) => (
          <div key={i}>
            <div className="movart-placeholder" style={{ aspectRatio: '4/5', marginBottom: 16, borderRadius: 4 }}>
              Retrato {i + 1}
            </div>
            <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: accent, marginBottom: 8 }}>{spec}</div>
            <div style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 26, lineHeight: 1.1, marginBottom: 6, fontStyle: 'italic' }}>{role}</div>
            <div style={{ fontSize: 13, color: 'rgba(27,24,32,0.6)' }}>{exp}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function V2Galeria({ accent }) {
  return (
    <section style={{ padding: '60px 48px 100px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 32 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase' }}>Seção 03 — O estúdio</div>
        <div style={{ fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)', fontSize: 24, fontStyle: 'italic', color: accent }}>
          un ensaio fotográfico
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 12 }}>
        <div className="movart-placeholder" style={{ gridColumn: 'span 7', height: 380, borderRadius: 4 }}>Sala principal · Reformers</div>
        <div className="movart-placeholder" style={{ gridColumn: 'span 5', height: 380, borderRadius: 4 }}>Cadillac · luz lateral</div>
        <div className="movart-placeholder" style={{ gridColumn: 'span 4', height: 280, borderRadius: 4 }}>Detalhe</div>
        <div className="movart-placeholder" style={{ gridColumn: 'span 4', height: 280, borderRadius: 4 }}>Recepção</div>
        <div className="movart-placeholder" style={{ gridColumn: 'span 4', height: 280, borderRadius: 4 }}>Vestiário</div>
      </div>
    </section>
  );
}

function V2Horarios({ accent }) {
  return (
    <section style={{ padding: '60px 48px 100px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        paddingBottom: 16, borderBottom: '2px solid var(--mv-ink, #1B1820)', marginBottom: 32,
      }}>
        <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase' }}>Seção 04 — Agenda</div>
        <div style={{ fontSize: 11, color: 'rgba(27,24,32,0.5)' }}>06h às 21h · seg a sáb</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 48 }}>
        <div>
          <h2 style={{
            fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
            fontSize: 80, fontWeight: 400, margin: '0 0 24px', lineHeight: 0.9,
          }}>
            Horários<br /><em style={{ color: accent, fontStyle: 'italic' }}>flexíveis.</em>
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'rgba(27,24,32,0.7)' }}>
            Como cada aluno tem seu próprio plano, a agenda é montada com você.
            Mostramos abaixo os blocos de maior procura.
          </p>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)',
          background: '#fff', borderRadius: 4, overflow: 'hidden',
          border: '1px solid var(--mv-line, rgba(27,24,32,0.1))',
        }}>
          {['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'].map((d, i) => (
            <div key={i} style={{
              padding: 16,
              borderRight: i < 5 ? '1px solid rgba(27,24,32,0.06)' : 'none',
            }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: accent, marginBottom: 12, letterSpacing: '0.1em' }}>{d}</div>
              {['06h', '07h', '08h', '09h', '17h', '18h', '19h', '20h'].slice(0, i === 5 ? 4 : 8).map((h, j) => (
                <div key={j} style={{ fontSize: 12, padding: '6px 0', color: 'rgba(27,24,32,0.65)', fontFamily: 'ui-monospace, monospace' }}>{h}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V2Depoimentos({ accent }) {
  const ds = [
    ['"Saí da minha primeira aula entendendo coisas do meu corpo que eu não sabia há 30 anos."', 'Mariana A.'],
    ['"Voltei a correr sem dor lombar em 4 meses."', 'Rafael P.'],
    ['"Foi a única abordagem que respeitou minha gestação sem me tratar como inválida."', 'Carolina S.'],
  ];
  return (
    <section style={{ padding: '100px 48px', background: accent, color: '#fff' }}>
      <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 32 }}>
        Seção 05 — Em primeira pessoa
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
        {ds.map(([q, n], i) => (
          <div key={i} style={{ borderTop: '1px solid rgba(255,255,255,0.3)', paddingTop: 24 }}>
            <div style={{
              fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
              fontSize: 28, lineHeight: 1.25, fontStyle: 'italic', marginBottom: 24,
            }}>{q}</div>
            <div style={{ fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.85 }}>{n}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function V2Diario({ accent }) {
  const posts = [
    ['Postura', '5 sinais de que sua dor lombar começa no quadril', '6 min'],
    ['Gestação', 'Pilates no 3º trimestre', '4 min'],
    ['Performance', 'Por que corredores deveriam fazer Pilates', '7 min'],
    ['Anatomia', 'O que é "core" — e o que não é', '5 min'],
  ];
  return (
    <section style={{ padding: '100px 48px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        paddingBottom: 16, borderBottom: '2px solid var(--mv-ink, #1B1820)', marginBottom: 40,
      }}>
        <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase' }}>Seção 06 — Diário</div>
        <div style={{ fontSize: 11, color: 'rgba(27,24,32,0.5)' }}>Atualizado semanalmente</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 24 }}>
        {posts.map(([cat, t, m], i) => (
          <article key={i} style={{ borderTop: '1px solid var(--mv-line, rgba(27,24,32,0.15))', paddingTop: 20 }}>
            {i === 0 && (
              <div className="movart-placeholder" style={{ aspectRatio: '16/10', marginBottom: 16, borderRadius: 4 }}>Imagem destacada</div>
            )}
            <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: accent, marginBottom: 12 }}>
              {cat} · {m}
            </div>
            <h3 style={{
              fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
              fontSize: i === 0 ? 32 : 22, fontWeight: 400, margin: 0, lineHeight: 1.15,
            }}>{t}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function V2CTA({ accent }) {
  return (
    <section style={{ padding: '120px 48px', borderTop: '1px solid var(--mv-line, rgba(27,24,32,0.15))', borderBottom: '1px solid var(--mv-line, rgba(27,24,32,0.15))' }}>
      <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: accent, marginBottom: 24 }}>
        Aula experimental — gratuita
      </div>
      <h2 style={{
        fontFamily: 'var(--mv-display, "Cormorant Garamond", serif)',
        fontSize: 156, lineHeight: 0.85, fontWeight: 400, margin: 0, letterSpacing: '-0.04em',
      }}>
        Marque sua<br /><em style={{ color: accent, fontStyle: 'italic' }}>avaliação.</em>
      </h2>
      <div style={{ display: 'flex', gap: 16, marginTop: 56, alignItems: 'center' }}>
        <button style={{
          background: 'var(--mv-ink, #1B1820)', color: '#fff', border: 'none',
          padding: '20px 36px', fontSize: 15, borderRadius: 'var(--mv-radius, 4px)', cursor: 'pointer',
        }}>WhatsApp · (11) 93050-2841</button>
        <button style={{
          background: 'transparent', color: 'var(--mv-ink, #1B1820)',
          border: '1px solid var(--mv-line, rgba(27,24,32,0.3))',
          padding: '20px 36px', fontSize: 15, borderRadius: 'var(--mv-radius, 4px)', cursor: 'pointer',
        }}>@movart.pilates</button>
        <div style={{ marginLeft: 'auto', fontSize: 12, color: 'rgba(27,24,32,0.55)', maxWidth: 280, lineHeight: 1.5 }}>
          Av. José Gomes da Rocha Leal, 1047 — Sala 01<br />
          Centro · Bragança Paulista — SP
        </div>
      </div>
    </section>
  );
}

function V2Footer({ accent }) {
  return (
    <footer style={{ padding: '60px 48px 40px', background: 'var(--mv-bg, #F2F1EE)' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', fontSize: 12,
        color: 'rgba(27,24,32,0.55)', letterSpacing: '0.05em',
      }}>
        <div>© 2026 MovArt Pilates · № 01 · Outono</div>
        <div>movart.pilates · Bragança Paulista — SP</div>
        <div>Edição & curadoria: equipe MovArt</div>
      </div>
    </footer>
  );
}

function VariantTwoEditorial({ accent }) {
  return (
    <div style={v2Styles.root}>
      <V2Nav accent={accent} />
      <V2Hero accent={accent} />
      <V2Frame accent={accent} />
      <V2Modalidades accent={accent} />
      <V2Pullquote accent={accent} />
      <V2Equipe accent={accent} />
      <V2Galeria accent={accent} />
      <V2Horarios accent={accent} />
      <V2Depoimentos accent={accent} />
      <V2Diario accent={accent} />
      <V2CTA accent={accent} />
      <V2Footer accent={accent} />
    </div>
  );
}

window.VariantTwoEditorial = VariantTwoEditorial;
