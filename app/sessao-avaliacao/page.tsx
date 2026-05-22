import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Sessão de Avaliação',
  description: 'Agende sua sessão de avaliação na MovArt Pilates. Entendemos seu histórico, objetivos e o que o seu corpo pede — antes de qualquer exercício.',
}

const STEPS = [
  { n: '01', title: 'Conversa inicial', body: 'Falamos sobre histórico de saúde, lesões anteriores, rotina de movimento e o que te trouxe ao Pilates. Sem formulários longos — uma conversa de verdade.' },
  { n: '02', title: 'Avaliação postural e de movimento', body: 'Observamos alinhamento, mobilidade, padrões de compensação e restrições. O olhar clínico orienta o que vem a seguir.' },
  { n: '03', title: 'Primeiros exercícios no aparelho', body: 'Você experimenta o equipamento com orientação direta. Isso nos diz muito sobre como seu corpo responde ao Pilates — e o que priorizar.' },
  { n: '04', title: 'Plano e próximos passos', body: 'Ao final, você sai com um entendimento claro do que será trabalhado, com que frequência e qual é o caminho esperado.' },
]

const DETAILS = [
  { lbl: 'Duração', val: '60 minutos' },
  { lbl: 'Formato', val: 'Individual · presencial' },
  { lbl: 'Profissional', val: 'Fisioterapeuta ou instrutora sênior' },
  { lbl: 'Local', val: 'Av. José Gomes da Rocha Leal, 1047 · Sala 01 · Bragança Paulista' },
  { lbl: 'Investimento', val: 'R$ 180 · abatido do plano se iniciar' },
  { lbl: 'Agendamento', val: 'WhatsApp ou formulário abaixo' },
]

const INCLUDES = [
  'Anamnese completa com histórico clínico e de movimento',
  'Avaliação postural estática e dinâmica',
  'Testes de mobilidade, flexibilidade e padrões respiratórios',
  'Primeiro contato com os aparelhos (Reformer e Chair)',
  'Identificação de compensações e áreas prioritárias',
  'Orientação sobre frequência e modalidade mais indicada',
  'Relatório verbal ao final da sessão',
]

export default function SessaoAvaliacao() {
  return (
    <>
      <section className="mv-page-hero">
        <div className="mv-container">
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <p className="mv-eyebrow">Primeiro passo</p>
              <h1 className="mv-h1">Antes de qualquer<br />exercício, há uma<br /><em>conversa.</em></h1>
              <p className="mv-lead" style={{ marginTop: 32 }}>
                A sessão de avaliação é onde entendemos o seu histórico, seus objetivos e o que o seu corpo está pedindo. Só depois disso desenhamos o trabalho.
              </p>
              <div style={{ marginTop: 40, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <a
                  className="mv-cta mv-cta--solid mv-cta--lg"
                  href="https://wa.me/5511930502841?text=Olá!%20Quero%20agendar%20uma%20sessão%20de%20avaliação."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Agendar pelo WhatsApp
                </a>
                <a className="mv-cta mv-cta--ghost mv-cta--lg" href="#formulario">
                  Preencher formulário
                </a>
              </div>
            </div>
            <div className={`mv-placeholder ${styles.heroArt}`}>Avaliação · Estúdio · 4:5 · 568 × 710</div>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="mv-section mv-band-2">
        <div className="mv-container">
          <div className={styles.includesGrid}>
            <div>
              <p className="mv-eyebrow">O que acontece</p>
              <h2 className="mv-h2" style={{ marginTop: 16 }}>O que a avaliação<br /><em>inclui</em></h2>
              <p style={{ fontSize: 15, color: 'var(--mv-fg-70)', lineHeight: 1.7, marginTop: 20, maxWidth: 380 }}>
                Sessenta minutos dedicados inteiramente a entender você — antes de qualquer protocolo ou série de exercícios.
              </p>
            </div>
            <ul className={styles.includesList}>
              {INCLUDES.map((item, i) => (
                <li key={i} className={styles.includesItem}>
                  <span className={styles.includesDot} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4-step process */}
      <section className="mv-section">
        <div className="mv-container">
          <div style={{ maxWidth: 560, marginBottom: 56 }}>
            <p className="mv-eyebrow">O processo</p>
            <h2 className="mv-h2" style={{ marginTop: 16 }}>Como funciona a<br /><em>sessão</em></h2>
          </div>

          <div className={styles.steps}>
            {STEPS.map(({ n, title, body }) => (
              <div key={n} className={styles.step}>
                <div className={styles.stepNum}>{n}</div>
                <div className={styles.stepLine} />
                <h3 className={styles.stepTitle}>{title}</h3>
                <p className={styles.stepBody}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Details list */}
      <section className="mv-section mv-band-2">
        <div className="mv-container">
          <div className={styles.detailsLayout}>
            <div>
              <p className="mv-eyebrow">Informações práticas</p>
              <h2 className="mv-h2" style={{ marginTop: 16 }}>Detalhes da<br /><em>avaliação</em></h2>
            </div>
            <dl className={styles.detailsList}>
              {DETAILS.map(({ lbl, val }) => (
                <div key={lbl} className={styles.detailRow}>
                  <dt className={styles.detailLbl}>{lbl}</dt>
                  <dd className={styles.detailVal}>{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Booking form */}
      <section className="mv-section" id="formulario">
        <div className="mv-container">
          <div className={styles.formLayout}>
            <div className={styles.formIntro}>
              <p className="mv-eyebrow">Agendamento</p>
              <h2 className="mv-h2" style={{ marginTop: 16 }}>Reserve sua<br /><em>avaliação</em></h2>
              <p style={{ fontSize: 15, color: 'var(--mv-fg-70)', lineHeight: 1.7, marginTop: 20 }}>
                Preencha o formulário e respondemos em até 2 horas no horário de atendimento para confirmar a data e horário.
              </p>
              <div className={styles.waAlt}>
                <div className={styles.waAltLbl}>Prefere pelo WhatsApp?</div>
                <a
                  href="https://wa.me/5511930502841?text=Olá!%20Quero%20agendar%20uma%20sessão%20de%20avaliação."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.waAltLink}
                >
                  Chamar no WhatsApp →
                </a>
              </div>
            </div>

            <form className={styles.form} action="#" method="post">
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="ae-nome">Nome completo</label>
                  <input className={styles.input} id="ae-nome" name="nome" type="text" placeholder="Seu nome" required />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="ae-tel">WhatsApp</label>
                  <input className={styles.input} id="ae-tel" name="tel" type="tel" placeholder="(11) 9 0000-0000" required />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="ae-email">E-mail</label>
                <input className={styles.input} id="ae-email" name="email" type="email" placeholder="seu@email.com" />
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="ae-data">Data preferida</label>
                  <input className={styles.input} id="ae-data" name="data" type="date" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="ae-periodo">Período preferido</label>
                  <select className={`${styles.input} ${styles.select}`} id="ae-periodo" name="periodo">
                    <option value="">Selecione…</option>
                    <option>Manhã (07h–12h)</option>
                    <option>Tarde (12h–17h)</option>
                    <option>Noite (17h–21h)</option>
                  </select>
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="ae-queixa">Principal queixa ou objetivo</label>
                <textarea
                  className={`${styles.input} ${styles.textarea}`}
                  id="ae-queixa"
                  name="queixa"
                  rows={4}
                  placeholder="Conte brevemente o que está sentindo ou o que busca com o Pilates…"
                />
              </div>

              <button type="submit" className="mv-cta mv-cta--solid" style={{ width: '100%', justifyContent: 'center' }}>
                Solicitar agendamento
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
