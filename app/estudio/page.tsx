import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Estúdio',
  description: 'Cinco aparelhos completos, luz natural durante o dia inteiro e poucas pessoas em circulação simultânea.',
}

const EQUIPMENT = [
  ['01 · Reformer', 'Carruagem deslizante', 'Aparelho-base. Permite trabalhar deitado, sentado ou em pé com resistência ajustável por molas — milímetro a milímetro.'],
  ['02 · Cadillac', 'Trapézio completo', 'A estrutura mais imponente do estúdio. Tração da coluna, suspensão e descarga de peso para trabalhos clínicos e de mobilidade profunda.'],
  ['03 · Chair', 'Estabilidade dinâmica', 'Pequena, exigente. Trabalha força funcional e estabilidade em planos instáveis — quadril, joelho, tornozelo.'],
  ['04 · Barrel', 'Curva amiga das colunas', 'Devolve mobilidade ao tórax, à cintura escapular e ao quadril em amplitudes que o solo não permite.'],
  ['05 · Mat & acessórios', 'Solo, bolas e elásticos', 'Para os blocos de aquecimento, integração e finalização. Acessórios usados sempre como complemento ao trabalho de aparelho.'],
] as const

const FEATURES = [
  ['Densidade', 'Poucas pessoas por horário', 'No máximo 4 pacientes por horário no estúdio inteiro, mesmo nos horários cheios. Sem aglomeração, sem fila para o aparelho.'],
  ['Luz', 'Natural durante o dia', 'Janelas amplas voltadas para o sul. À noite, iluminação cálida e sem ofuscamento — a sala não cansa o corpo nem os olhos.'],
  ['Som', 'Silêncio como padrão', 'Música discreta, sem vozes guiando treino. A instrução é direta, ao ouvido, dando espaço para o paciente sentir o próprio corpo.'],
  ['Vestiário', 'Banho disponível', 'Vestiários com chuveiro, secador e armários com cadeado. Para quem vem do trabalho ou segue para ele.'],
  ['Acessibilidade', 'Térreo, sem escadas', 'Acesso totalmente plano da rua até a sala. Banheiro adaptado e espaço de manobra entre os aparelhos.'],
  ['Estacionamento', 'Vagas na porta', 'Estacionamento próprio coberto e vagas de rua sem zona azul. Ponto de táxi a duas quadras.'],
] as const

export default function Estudio() {
  return (
    <>
      <section className="mv-page-hero">
        <div className="mv-container">
          <p className="mv-eyebrow">O espaço · Bragança Paulista</p>
          <h1 className="mv-h1">Um estúdio<br /><em>silencioso</em>, por escolha.</h1>
          <p className="mv-lead" style={{ marginTop: 32 }}>
            Cinco aparelhos completos, luz natural durante o dia inteiro e poucas pessoas em circulação simultânea. O espaço foi pensado para que cada sessão tenha a atenção que ela exige.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="mv-section">
        <div className="mv-container">
          <div className={styles.galeria}>
            <div className={`mv-placeholder ${styles.g1}`}>Sala principal · ampla · 693 × 528</div>
            <div className={`mv-placeholder ${styles.g2}`}>Reformer · 491 × 256</div>
            <div className={`mv-placeholder ${styles.g3}`}>Cadillac · 491 × 256</div>
            <div className={`mv-placeholder ${styles.g4}`}>Chair · 389 × 392</div>
            <div className={`mv-placeholder ${styles.g5}`}>Barrel · 389 × 392</div>
            <div className={`mv-placeholder ${styles.g7}`}>Recepção · 794 × 392</div>
            <div className={`mv-placeholder ${styles.g8}`}>Vestiário · 389 × 392</div>
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="mv-section mv-band-2">
        <div className="mv-container">
          <p className="mv-eyebrow">Aparelhos completos</p>
          <h2 className="mv-h2" style={{ marginBottom: 56 }}>
            Cinco aparelhos.<br />Todos <em>clássicos</em>, todos calibrados.
          </h2>
          <div className={styles.equip}>
            {EQUIPMENT.map(([num, name, desc]) => (
              <article key={num} className={styles.equipCard}>
                <div className={`mv-placeholder ${styles.equipArt}`}>{name} · 4:3 · 379 × 284</div>
                <div>
                  <div className={styles.equipNum}>{num}</div>
                  <h3 className={styles.equipName}>{name}</h3>
                  <p className={styles.equipDesc}>{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mv-section">
        <div className="mv-container">
          <p className="mv-eyebrow">Como é o espaço</p>
          <h2 className="mv-h2" style={{ marginBottom: 56 }}>
            Detalhes que você sente,<br />mesmo sem perceber.
          </h2>
          <div className={styles.features}>
            {FEATURES.map(([lbl, title, desc]) => (
              <div key={lbl}>
                <div className={styles.featLbl}>{lbl}</div>
                <h3 className={styles.featTitle}>{title}</h3>
                <p className={styles.featDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
