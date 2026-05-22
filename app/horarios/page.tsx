import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Horários',
  description: 'Atendemos no máximo 4 pacientes por horário. Reservas e ajustes são confirmados pelo WhatsApp.',
}

import { DAYS, HOURS, SCHEDULE } from '../lib/schedule'

export default function Horarios() {
  return (
    <>
      <section className="mv-page-hero">
        <div className="mv-container">
          <p className="mv-eyebrow">Seg · qua · qui · 07h–21h · ter · sex · 08h–21h · sáb e dom · fechado</p>
          <h1 className="mv-h1">Encaixe o<br /><em>movimento</em> no seu dia.</h1>
          <p className="mv-lead" style={{ marginTop: 32 }}>
            Atendemos no máximo <strong>4 pacientes por horário</strong>, sempre com profissional dedicada acompanhando cada execução. Reservas e ajustes são confirmados pelo WhatsApp.
          </p>
        </div>
      </section>

      <section className="mv-section">
        <div className="mv-container">
          <div style={{ overflowX: 'auto' }}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Horário</th>
                  {DAYS.map(d => <th key={d}>{d}</th>)}
                </tr>
              </thead>
              <tbody>
                {HOURS.map(h => (
                  <tr key={h}>
                    <td className={styles.hour}>{h}</td>
                    {DAYS.map(d => (
                      <td key={d}>
                        {SCHEDULE[d][HOURS.indexOf(h)]
                          ? <span className={styles.slotOn} />
                          : <span className={styles.slotDash}>—</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.legend}>
            <span><span className={styles.legendDotOn} />Atendimento disponível</span>
            <span><span className={styles.legendDotOff} />Não atendemos</span>
            <span className={styles.legendNote}>Intervalo · seg/qua/qui · 13h–15h · ter/sex · 14h–15h · sáb e dom · fechado</span>
          </div>

          <div className={styles.callouts}>
            {[
              ['Capacidade', 'Até 4 pacientes por horário', 'Mantemos turmas pequenas para que cada execução seja acompanhada de perto. A profissional ajusta o exercício ao corpo presente — sempre.'],
              ['Reserva', 'Confirmação por WhatsApp', 'O quadro mostra os horários em que atendemos. Para reservar de fato, basta uma mensagem — confirmamos o horário e a profissional em poucos minutos.'],
              ['Frequência', 'Mesmo horário fixo', 'Quem treina conosco escolhe um ou dois horários fixos por semana. Isso garante regularidade e a mesma profissional a cada sessão.'],
            ].map(([lbl, title, body]) => (
              <div key={lbl} className={styles.callout}>
                <div className={styles.calloutLbl}>{lbl}</div>
                <h3 className={styles.calloutTitle}>{title}</h3>
                <p className={styles.calloutBody}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mv-section--tight mv-band-2">
        <div className="mv-container" style={{ textAlign: 'center' }}>
          <h2 className="mv-h2" style={{ maxWidth: 720, margin: '0 auto 24px' }}>
            Achou um horário que <em>cabe</em>?
          </h2>
          <a
            className="mv-cta mv-cta--solid mv-cta--lg"
            href="https://wa.me/5511930502841"
            target="_blank"
            rel="noopener noreferrer"
          >
            Reservar pelo WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
