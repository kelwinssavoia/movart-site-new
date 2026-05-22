import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Equipe',
  description: 'Equipe pequena por escolha. Cada profissional combina formação técnica em Pilates de aparelhos e atualização clínica contínua.',
}

const TEAM = [
  {
    role: 'Fundadora · Diretora técnica',
    name: 'Dra Priscila Savoia',
    img: '/TEAM-MEMBER-1.jpg',
    bio: 'Fisioterapeuta com pós-graduação em saúde da mulher e pós-graduação em biomecânica aplicada ao Pilates. Fundou a MovArt com a convicção de que o atendimento individualizado — e a leitura do corpo antes do exercício — deveriam ser regra. Une embasamento clínico aprofundado ao olhar preciso para o movimento, conduzindo cada plano com escuta ativa e rigor técnico.',
    specs: ['Coluna', 'Reabilitação', 'Fortalecimento'],
    meta: [['Formação', 'Fisioterapia · Biomecânica aplicada ao Pilates · Saúde da Mulher'], ['Desde', 'MovArt · Fundadora']],
  },
]

export default function Equipe() {
  return (
    <>
      <section className="mv-page-hero">
        <div className="mv-container">
          <p className="mv-eyebrow">Quem te atende</p>
          <h1 className="mv-h1">Profissionais que <em>leem</em><br />antes de prescrever.</h1>
          <p className="mv-lead" style={{ marginTop: 32 }}>
            Equipe pequena por escolha. Cada profissional combina formação técnica em Pilates de aparelhos, atualização clínica contínua e a paciência necessária para um atendimento individual que mereça esse nome.
          </p>
        </div>
      </section>

      <section className="mv-section">
        <div className="mv-container">
          <div className={styles.grid}>
            {TEAM.map(({ role, name, bio, specs, meta, img }) => (
              <article key={name} className={styles.card}>
                {img
                  ? <img src={img} alt={name} className={styles.photo} style={{ objectFit: 'cover', objectPosition: 'center top', display: 'block', width: '100%' }} />
                  : <div className={`mv-placeholder ${styles.photo}`}>Foto · {role.split('·')[0].trim()} · 4:5 · 576 × 720</div>
                }
                <div>
                  <div className={styles.cardRole}>{role}</div>
                  <h2 className={styles.cardName}>{name}</h2>
                  <p className={styles.cardBio}>{bio}</p>
                  <div className={styles.cardSpecs}>
                    {specs.map(s => <span key={s} className="mv-tag">{s}</span>)}
                  </div>
                  <div className={styles.cardMeta}>
                    {meta.map(([l, v]) => (
                      <div key={l}>
                        <div className={styles.metaLbl}>{l}</div>
                        <div className={styles.metaVal}>{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mv-section mv-band-2">
        <div className="mv-container">
          <div className={styles.philosophy}>
            <p className="mv-eyebrow" style={{ textAlign: 'center', marginBottom: 24 }}>Como trabalhamos juntos</p>
            <p>
              Toda quinta-feira pela manhã, a equipe se reúne para discutir <em>casos</em>. Os planos não são propriedade de um único profissional — são da MovArt. Por isso, qualquer instrutor que te atende sabe o que está em jogo.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
