import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Sobre',
  description: 'A MovArt nasceu da convicção de que cada corpo precisa ser lido antes de ser exercitado. Raciocínio clínico não é diferencial — é o ponto de partida.',
}

const HISTORY = [
  ['2021', 'O começo, em uma sala', 'A MovArt abre as portas em Bragança Paulista com um único Reformer e a ideia teimosa de que o atendimento individualizado deveria ser regra, não exceção.'],
  ['2022', 'Estúdio completo', 'Chegada do Cadillac, da Chair e do Barrel — o conjunto clássico do Pilates de aparelhos. As modalidades de reabilitação e gestantes ganham espaço próprio.'],
  ['2023', 'Equipe multidisciplinar', 'Fisioterapeutas e educadores físicos passam a compor o time. As avaliações se aprofundam: análise postural, testes funcionais e plano individual.'],
  ['Hoje', '+200 pacientes atendidos', 'Mantemos a mesma escolha: até quatro pacientes por horário, sempre acompanhados de perto, e a leitura do corpo como ponto de partida — sempre.'],
] as const

const PILLARS = [
  ['01', 'Escuta', 'antes de carga.', 'Toda primeira sessão começa com uma avaliação. Antes de prescrever, queremos entender: o que dói, o que trava, o que o corpo já sabe fazer e o que está pedindo para aprender.'],
  ['02', 'Plano', 'individual.', 'Cada paciente tem um plano vivo, ajustado a cada sessão. Sem séries genéricas, sem turmas em massa. A progressão respeita o tempo do corpo, não o calendário.'],
  ['03', 'Raciocínio', 'clínico.', 'Trabalhamos com base em avaliação, observação contínua e ajuste. Cada exercício é uma escolha justificada — não uma sequência decorada que serve para todos.'],
] as const

const STEPS = [
  ['Avaliação inicial', 'Anamnese, análise postural, testes de mobilidade e estabilidade. Definimos juntos os objetivos.'],
  ['Plano individual', 'Montamos a sequência de aparelhos, o tempo de cada bloco e os marcadores de progresso.'],
  ['Sessões guiadas', 'Até quatro pacientes por horário, sempre com profissional dedicada acompanhando cada execução.'],
  ['Reavaliação', 'A cada 8–12 semanas, revisitamos os marcadores. O plano evolui para a próxima fase.'],
] as const

export default function Sobre() {
  return (
    <>
      {/* Hero */}
      <section className="mv-page-hero">
        <div className="mv-container">
          <div className={styles.heroGrid}>
            <div>
              <p className="mv-eyebrow">Sobre o estúdio</p>
              <h1 className="mv-h1">Pilates como<br /><em>estudo do corpo.</em></h1>
              <p className="mv-lead" style={{ marginTop: 32 }}>
                A MovArt nasceu da convicção de que cada corpo precisa ser lido antes de ser exercitado. Aqui, raciocínio clínico não é diferencial — é o ponto de partida.
              </p>
            </div>
            <div className={`mv-placeholder ${styles.heroArt}`}>
              Foto · Fundadora no estúdio · 4:5 · 504 × 630
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="mv-section">
        <div className="mv-container">
          <div className={styles.manifesto}>
            <p>Acreditamos que o movimento bem feito ensina o corpo a se reconhecer.</p>
            <p>Por isso, antes de prescrever uma série, <em>escutamos</em>: o histórico, a queixa, a maneira como cada um se move pelo estúdio.</p>
            <p>O que resulta não é uma sessão bonita — é um corpo que entende o próprio movimento.</p>
            <div className={styles.manifestoAttr}>— Filosofia MovArt</div>
          </div>
        </div>
      </section>

      <hr className="mv-rule" />

      {/* História */}
      <section className="mv-section">
        <div className="mv-container">
          <div className={styles.history}>
            <div className={styles.historySide}>
              <h3 className={styles.historyYear}>2021</h3>
              <span className={styles.historySpan}>desde · presente</span>
            </div>
            <div className={styles.historyItems}>
              {HISTORY.map(([year, title, body]) => (
                <div key={year} className={styles.historyItem}>
                  <div className={styles.historyItemYear}>{year}</div>
                  <div>
                    <h4 className={styles.historyItemTitle}>{title}</h4>
                    <p className={styles.historyItemBody}>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pilares */}
      <section className="mv-section mv-band">
        <div className="mv-container">
          <p className="mv-eyebrow">Três pilares</p>
          <h2 className="mv-h2" style={{ marginBottom: 64 }}>No que acreditamos.</h2>
          <div className={styles.pillars}>
            {PILLARS.map(([n, emph, rest, body]) => (
              <div key={n} className={styles.pillar}>
                <div className={styles.pillarNum}>{n}</div>
                <h3 className={styles.pillarTitle}><em>{emph}</em> {rest}</h3>
                <p className={styles.pillarBody}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como atendemos */}
      <section className="mv-section">
        <div className="mv-container">
          <div className={styles.approach}>
            <div>
              <p className="mv-eyebrow">Como atendemos</p>
              <h2 className="mv-h2">Da primeira conversa<br />à <em>autonomia.</em></h2>
              <p className="mv-lead" style={{ marginTop: 24 }}>
                Quatro etapas que se repetem em ciclos curtos, para que o plano nunca fique parado.
              </p>
              <ol className={styles.stepsList}>
                {STEPS.map(([title, body]) => (
                  <li key={title}>
                    <div>
                      <strong>{title}</strong>
                      <span>{body}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className={`mv-placeholder ${styles.approachArt}`}>
              Foto · Avaliação · 5:6 · 560 × 672
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="mv-section--tight">
        <div className="mv-container">
          <div className={styles.numbers}>
            {[
              ['2021', 'ano de fundação em Bragança Paulista'],
              ['200+', 'pacientes atendidos desde a fundação'],
              ['09', 'modalidades, todas com plano individual'],
              ['máx 4', 'pacientes por horário'],
            ].map(([n, l]) => (
              <div key={n} className={styles.number}>
                <div className={styles.numberBig}>{n}</div>
                <div className={styles.numberLbl}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mv-section">
        <div className="mv-container" style={{ textAlign: 'center' }}>
          <h2 className="mv-h2" style={{ maxWidth: 720, margin: '0 auto 32px' }}>
            Vamos começar pela <em>leitura</em> do seu corpo?
          </h2>
          <div style={{ display: 'inline-flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link className="mv-cta mv-cta--solid mv-cta--lg" href="/sessao-avaliacao">
              Agendar sessão de avaliação
            </Link>
            <Link className="mv-cta mv-cta--ghost mv-cta--lg" href="/modalidades">
              Ver modalidades
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
