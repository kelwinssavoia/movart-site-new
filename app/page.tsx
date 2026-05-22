import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'
import { DAYS, HOURS, SCHEDULE } from './lib/schedule'
import { POSTS } from './lib/posts'

export const metadata: Metadata = {
  title: 'MovArt Pilates · Estúdio em Bragança Paulista',
  description:
    'Atendimento individualizado em aparelhos de Pilates, com foco em postura, performance e reabilitação. Cada paciente, um plano único.',
}

const MODALIDADES = [
  ['01', 'Pilates em Aparelho', 'Reformer, Cadillac, Chair e Barrel — sessões individuais com plano clínico personalizado.'],
  ['02', 'Reabilitação', 'Trabalho conjunto com fisioterapia para retorno seguro ao movimento.'],
  ['03', 'Dores na Coluna', 'Protocolos específicos para coluna cervical, torácica e lombar.'],
  ['04', 'Gestantes', 'Acompanhamento por trimestre, com foco em mobilidade, força e preparo para o parto.'],
  ['05', 'Performance', 'Pilates aplicado para atletas e praticantes de outras modalidades esportivas.'],
  ['06', 'Atendimento Individual', 'Até 4 pacientes por horário, sempre acompanhados de perto.'],
] as const

const TEAM = [
  { name: 'Dra Priscila Savoia', role: 'Fundadora', spec: 'Fisioterapeuta · Pilates Clínico', img: '/IMG-HOME-3.jpg' },
] as const

const DEPOIMENTOS = [
  {
    quote: 'Fazer pilates no estúdio da Priscila foi, sem dúvida, uma das melhores decisões que tomei. Tenho hérnia de disco na L5-S1 e vivia com dores constantes, que atrapalhavam minha rotina e meu bem-estar. Já tinha feito aulas em outros lugares, mas em nenhum deles consegui tanto resultado quanto aqui. Com o cuidado e a atenção da Priscila, as dores diminuíram muito e tem dias que simplesmente somem!',
    name: 'Ligia M.',
    title: 'Hérnia de disco · L5-S1',
  },
  {
    quote: 'Profissional incrível! Já fiz aulas em outros estúdios da cidade mas ninguém supera a Priscilla. Entende realmente o problema do paciente e trabalha aula pós aula para curá-lo. Sem contar que as aulas são super divertidas e dinâmicas! O estúdio é lindo!',
    name: 'Emily G.',
    title: 'Aluna do estúdio',
  },
  {
    quote: 'Melhor estúdio de pilates de Bragança! A Pri é simplesmente maravilhosa e ótima fisio, atende cada uma de nossas necessidades!',
    name: 'Gabrielem D.',
    title: 'Aluna do estúdio',
  },
]


export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className="mv-container">
          <p className="mv-eyebrow">Estúdio de Pilates · Bragança Paulista</p>
          <h1 className={`mv-h1 ${styles.heroHeadline}`}>
            Movimento com<br />
            <em>raciocínio clínico.</em>
          </h1>
          <div className={styles.heroBottom}>
            <p className="mv-lead">
              Atendimento individualizado em aparelhos de Pilates, com foco em postura,
              performance e reabilitação. Cada paciente, um plano único.
            </p>
            <div className={styles.heroCtas}>
              <a
                className="mv-cta mv-cta--solid mv-cta--lg"
                href="https://wa.me/5511930502841"
                target="_blank"
                rel="noopener noreferrer"
              >
                Agendar pelo WhatsApp
              </a>
              <Link className="mv-cta mv-cta--ghost mv-cta--lg" href="/estudio">
                Conhecer o estúdio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Hero image ───────────────────────────────────── */}
      <div className={styles.heroImgWrap}>
        <div className="mv-container">
          <img
            src="/IMG-HOME-1.jpg"
            alt="Estúdio MovArt Pilates — aparelhos Reformer com iluminação quente"
            className={styles.heroImg}
            style={{ objectFit: 'cover', objectPosition: 'center', display: 'block' }}
          />
        </div>
      </div>

      {/* ── Stats ────────────────────────────────────────── */}
      <section className={`mv-section--tight ${styles.statsSection}`}>
        <div className="mv-container">
          <div className={styles.stats}>
            {[
              ['2025', 'fundação do estúdio'],
              ['+100', 'pacientes atendidos'],
              ['4', 'aparelhos completos'],
              ['máx 4', 'pacientes por horário'],
            ].map(([n, l]) => (
              <div key={n} className={styles.stat}>
                <div className={styles.statNum}>{n}</div>
                <div className={styles.statLbl}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="mv-rule" />

      {/* ── Modalidades ──────────────────────────────────── */}
      <section className="mv-section">
        <div className="mv-container">
          <div className={styles.modsHeader}>
            <h2 className="mv-h2">Modalidades</h2>
            <span className={styles.modsCount}>09 modalidades · todas individuais</span>
          </div>
          <div className={styles.modsGrid}>
            {MODALIDADES.map(([n, t, d]) => (
              <div key={n} className={styles.mod}>
                <div className={styles.modNum}>{n}</div>
                <h3 className={styles.modTitle}>{t}</h3>
                <p className={styles.modDesc}>{d}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 48 }}>
            <Link className="mv-cta" href="/modalidades">Ver todas as modalidades →</Link>
          </div>
        </div>
      </section>

      {/* ── Filosofia ────────────────────────────────────── */}
      <section className={`mv-section mv-band`}>
        <div className="mv-container">
          <div className={styles.filosofiaGrid}>
            <img
              src="/IMG-HOME-2.jpg"
              alt="Fundadora do estúdio MovArt Pilates"
              className={styles.filosofiaArt}
              style={{ objectFit: 'cover', objectPosition: 'center top', display: 'block', width: '100%' }}
            />
            <div className={styles.filosofiaBody}>
              <p className="mv-eyebrow">A nossa filosofia</p>
              <h2 className="mv-h2">Cada corpo é um<br /><em>estudo de caso.</em></h2>
              <p className={styles.filosofiaText}>
                Trabalhamos com raciocínio clínico aplicado ao Pilates. Antes de qualquer
                sequência, há uma avaliação. Antes de qualquer carga, há escuta.
              </p>
              <p className={styles.filosofiaText}>
                O resultado não é uma sessão bonita — é um corpo que entende o próprio movimento.
              </p>
              <div className={styles.filosofiaAttr}>— Equipe MovArt</div>
              <Link className="mv-cta" href="/sobre">Sobre o estúdio →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Equipe ───────────────────────────────────────── */}
      <section className="mv-section">
        <div className="mv-container">
          <h2 className="mv-h2" style={{ marginBottom: 64 }}>Quem te atende</h2>
          <div className={styles.equipeGrid}>
            {TEAM.map((member) => (
              <div key={member.name} className={styles.equipeCard}>
                <img
                  src={member.img}
                  alt={member.name}
                  className={styles.equipeArt}
                  style={{ objectFit: 'cover', objectPosition: 'center top', display: 'block', width: '100%' }}
                />
                <div className={styles.equipeRole}>{member.role}</div>
                <div className={styles.equipeName}>{member.name}</div>
                <div className={styles.equipeSpec}>{member.spec}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 48 }}>
            <Link className="mv-cta" href="/equipe">Conhecer a equipe →</Link>
          </div>
        </div>
      </section>

      {/* ── Galeria ──────────────────────────────────────── */}
      <section className="mv-section--tight">
        <div className="mv-container">
          <div className={styles.galeria}>
            <img src="/gallery-studio.png"    alt="Estúdio MovArt Pilates"  className={styles.g1} style={{ objectFit: 'cover', objectPosition: 'center', width: '100%', height: '100%', borderRadius: 'var(--mv-radius)', display: 'block' }} />
            <img src="/gallery-reformer.png"  alt="Reformer"                className={styles.g2} style={{ objectFit: 'cover', objectPosition: 'center', width: '100%', height: '100%', borderRadius: 'var(--mv-radius)', display: 'block' }} />
            <img src="/gallery-cadillac.png"  alt="Cadillac"                className={styles.g3} style={{ objectFit: 'cover', objectPosition: 'center', width: '100%', height: '100%', borderRadius: 'var(--mv-radius)', display: 'block' }} />
            <img src="/gallery-chair.png"     alt="Chair"                   className={styles.g4} style={{ objectFit: 'cover', objectPosition: 'center', width: '100%', height: '100%', borderRadius: 'var(--mv-radius)', display: 'block' }} />
            <img src="/gallery-reception.png" alt="Recepção"                className={styles.g5} style={{ objectFit: 'cover', objectPosition: 'center', width: '100%', height: '100%', borderRadius: 'var(--mv-radius)', display: 'block' }} />
          </div>
          <div style={{ marginTop: 28 }}>
            <Link className="mv-cta" href="/estudio">Ver galeria completa →</Link>
          </div>
        </div>
      </section>

      {/* ── Horários ─────────────────────────────────────── */}
      <section className={`mv-section mv-band`}>
        <div className="mv-container">
          <div className={styles.horariosHeader}>
            <h2 className="mv-h2">Horários</h2>
            <span className={styles.horariosInfo}>Seg · qua · qui · 07h–21h &nbsp;·&nbsp; Ter · sex · 08h–21h &nbsp;·&nbsp; Sáb e dom · fechado</span>
          </div>
          <div className={styles.horariosGrid}>
            {DAYS.map((dia) => (
              <div key={dia} className={styles.horariosDia}>
                <div className={styles.horariosDiaName}>{dia}</div>
                {HOURS.map((h, j) => (
                  <div key={h} className={SCHEDULE[dia][j] ? styles.horarioSlot : styles.horarioSlotOff}>
                    {SCHEDULE[dia][j] ? h : '—'}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className={styles.horariosNote}>* vagas individuais · agendamento pelo WhatsApp</p>
          <div style={{ marginTop: 28 }}>
            <Link className="mv-cta" href="/horarios">Ver horários completos →</Link>
          </div>
        </div>
      </section>

      {/* ── Depoimentos ──────────────────────────────────── */}
      <section className="mv-section">
        <div className="mv-container">
          <p className="mv-eyebrow">Depoimentos</p>
          <div className={styles.depoGrid}>
            {DEPOIMENTOS.map(({ quote, name, title }) => (
              <div key={name} className={styles.depo}>
                <blockquote className={styles.depoQuote}>"{quote}"</blockquote>
                <div className={styles.depoRule}>
                  <div className={styles.depoName}>{name}</div>
                  <div className={styles.depoTitle}>{title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Blog / Diário ────────────────────────────────── */}
      <section className="mv-section--tight">
        <div className="mv-container">
          <h2 className="mv-h2">Do nosso diário</h2>
          <div className={styles.blogGrid}>
            {POSTS.map(({ slug, cat, min, title, img, imgAlt }) => (
              <Link key={slug} href={`/blog/${slug}`} className={styles.post} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className={styles.postArt} style={{ position: 'relative', overflow: 'hidden' }}>
                  <Image
                    src={img}
                    alt={imgAlt}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 540px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                </div>
                <div className={styles.postMeta}>{cat} · {min} min de leitura</div>
                <h3 className={styles.postTitle}>{title}</h3>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 36 }}>
            <Link className="mv-cta" href="/blog">Ver todos os artigos →</Link>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────── */}
      <section className="mv-section--tight">
        <div className={styles.ctaBanner}>
          <p className={styles.ctaEyebrow}>Sessão de Avaliação</p>
          <h2 className={styles.ctaHeadline}>
            Vem entender<br />o seu corpo.
          </h2>
          <div className={styles.ctaActions}>
            <a
              className={styles.ctaBtnWhite}
              href="https://wa.me/5511930502841"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp · (11) 93050-2841
            </a>
            <Link className={styles.ctaBtnOutline} href="/sessao-avaliacao">
              Agendar sessão de avaliação
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
