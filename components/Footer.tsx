import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="mv-container">
        <div className={styles.grid}>
          <div className={styles.col}>
            <p className={styles.lead}>
              Cada corpo é um <em>estudo de caso.</em>
            </p>
            <p className={styles.desc}>
              Estúdio de Pilates em Bragança Paulista, com atendimento individualizado
              e raciocínio clínico aplicado ao movimento.
            </p>
            <p className={styles.address}>
              Av. José Gomes da Rocha Leal, 1047 — Sala 01<br />
              Centro · Bragança Paulista — SP · 12900-301
            </p>
          </div>

          <div className={styles.col}>
            <h4>Estúdio</h4>
            <ul>
              <li><Link href="/sobre">Sobre</Link></li>
              <li><Link href="/modalidades">Modalidades</Link></li>
              <li><Link href="/equipe">Equipe</Link></li>
              <li><Link href="/estudio">O espaço</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Visite</h4>
            <ul>
              <li><Link href="/horarios">Horários</Link></li>
              <li><Link href="/sessao-avaliacao">Sessão de avaliação</Link></li>
              <li><Link href="/blog">Diário</Link></li>
              <li><Link href="/contato">Contato</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Contato</h4>
            <ul>
              <li>Bragança Paulista — SP</li>
              <li>
                <a href="https://wa.me/5511930502841" target="_blank" rel="noopener">
                  WhatsApp · (11) 93050-2841
                </a>
              </li>
              <li>
                <a href="https://instagram.com/movart.pilates" target="_blank" rel="noopener">
                  @movart.pilates
                </a>
              </li>
              <li>contato@movartpilates.com</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} MovArt Pilates · Bragança Paulista</span>
          <span>Movimento com raciocínio clínico</span>
        </div>
      </div>
    </footer>
  )
}
