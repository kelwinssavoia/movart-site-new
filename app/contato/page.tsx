import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Entre em contato com a MovArt Pilates. Estamos em Bragança Paulista, SP. Atendemos pelo WhatsApp e e-mail.',
}

export default function Contato() {
  return (
    <>
      <section className="mv-page-hero">
        <div className="mv-container">
          <p className="mv-eyebrow">Fale com a gente</p>
          <h1 className="mv-h1">Estamos aqui<br />para <em>conversar.</em></h1>
          <p className="mv-lead" style={{ marginTop: 32 }}>
            Tire dúvidas, agende uma avaliação ou simplesmente nos diga o que está sentindo no corpo. A primeira conversa não tem custo.
          </p>
        </div>
      </section>

      <section className="mv-section">
        <div className="mv-container">
          <div className={styles.layout}>

            {/* Left column */}
            <div className={styles.left}>

              {/* WhatsApp card */}
              <a
                className={styles.waCard}
                href="https://wa.me/5511930502841"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={styles.waIcon}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
                    <path d="M14 2.333A11.667 11.667 0 0 0 2.333 14c0 2.054.536 3.98 1.473 5.656L2.333 25.667l6.196-1.456A11.617 11.617 0 0 0 14 25.667 11.667 11.667 0 1 0 14 2.333Z" fill="#25D366" />
                    <path d="M10.15 8.75c-.28-.653-.574-.666-.838-.678-.218-.01-.467-.01-.716-.01-.25 0-.655.094-.998.468-.344.374-1.312 1.282-1.312 3.126s1.343 3.624 1.53 3.873c.188.25 2.593 4.1 6.363 5.584 3.148 1.243 3.77 .996 4.45 .934.68-.062 2.186-.894 2.5-1.756.312-.862.312-1.601.218-1.756-.093-.156-.343-.25-.718-.437-.374-.188-2.186-1.08-2.53-1.204-.343-.125-.593-.187-.843.188-.25.374-.966 1.203-1.184 1.453-.218.25-.437.28-.812.094-.374-.188-1.582-.583-3.013-1.86-1.114-.994-1.866-2.221-2.085-2.595-.218-.374-.023-.576.164-.763.169-.168.374-.437.562-.656.188-.218.25-.374.374-.624.125-.25.063-.468-.031-.656-.094-.187-.828-2.05-1.16-2.8Z" fill="white" />
                  </svg>
                </div>
                <div>
                  <div className={styles.waLabel}>Canal principal</div>
                  <div className={styles.waTitle}>WhatsApp</div>
                  <div className={styles.waNum}>(11) 93050-2841</div>
                </div>
                <span className={styles.waArrow}>→</span>
              </a>

              {/* Info blocks */}
              <div className={styles.infoGrid}>
                <div className={styles.infoBlock}>
                  <div className={styles.infoLbl}>Endereço</div>
                  <p className={styles.infoText}>
                    Av. José Gomes da Rocha Leal, 1047<br />
                    Sala 01 · Centro<br />
                    Bragança Paulista — SP<br />
                    CEP 12900-301
                  </p>
                </div>

                <div className={styles.infoBlock}>
                  <div className={styles.infoLbl}>Horários de atendimento</div>
                  <div className={styles.hoursGrid}>
                    <span className={styles.hoursDay}>Seg · qua · qui</span>
                    <span className={styles.hoursTime}>07h–13h · 15h–21h</span>
                    <span className={styles.hoursDay}>Ter · sex</span>
                    <span className={styles.hoursTime}>08h–14h · 15h–21h</span>
                    <span className={styles.hoursDay}>Sáb e dom</span>
                    <span className={styles.hoursTime}>Fechado</span>
                  </div>
                </div>

                <div className={styles.infoBlock}>
                  <div className={styles.infoLbl}>E-mail</div>
                  <a href="mailto:contato@movartpilates.com.br" className={styles.infoLink}>
                    contato@movartpilates.com.br
                  </a>
                </div>

                <div className={styles.infoBlock}>
                  <div className={styles.infoLbl}>Redes sociais</div>
                  <div className={styles.socials}>
                    <a
                      href="https://instagram.com/movart.pilates"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialPill}
                    >
                      Instagram
                    </a>
                    <a
                      href="https://wa.me/5511930502841"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialPill}
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>

                <div className={styles.infoBlock}>
                  <div className={styles.infoLbl}>Como chegar</div>
                  <p className={styles.infoText}>
                    A dois quarteirões da Praça Teresa Cristina. Estacionamento na Rua das Pitangueiras, 38 (100m do estúdio).
                  </p>
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className={styles.right}>
              <div className={`mv-placeholder ${styles.mapPlaceholder}`}>Mapa · Bragança Paulista · 568 × 240</div>

              <div className={styles.formCard}>
                <div className={styles.formTitle}>Envie uma mensagem</div>
                <p className={styles.formSub}>Respondemos em até 2 horas no horário de atendimento.</p>

                <form className={styles.form} action="#" method="post">
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="nome">Nome</label>
                      <input className={styles.input} id="nome" name="nome" type="text" placeholder="Seu nome completo" required />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="tel">Telefone / WhatsApp</label>
                      <input className={styles.input} id="tel" name="tel" type="tel" placeholder="(11) 9 0000-0000" />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="email">E-mail</label>
                    <input className={styles.input} id="email" name="email" type="email" placeholder="seu@email.com" required />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="modalidade">Interesse</label>
                    <select className={`${styles.input} ${styles.select}`} id="modalidade" name="modalidade">
                      <option value="">Selecione uma modalidade…</option>
                      <option>Pilates no Aparelho</option>
                      <option>Reformer</option>
                      <option>Reabilitação</option>
                      <option>Pilates para Gestantes</option>
                      <option>Performance</option>
                      <option>Outros</option>
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="msg">Mensagem</label>
                    <textarea
                      className={`${styles.input} ${styles.textarea}`}
                      id="msg"
                      name="msg"
                      rows={4}
                      placeholder="Conte brevemente o que está sentindo ou o que busca…"
                    />
                  </div>

                  <button type="submit" className="mv-cta mv-cta--solid" style={{ width: '100%', justifyContent: 'center' }}>
                    Enviar mensagem
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
