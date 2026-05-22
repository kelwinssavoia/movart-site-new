'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './Header.module.css'

const NAV = [
  { slug: '/',              label: 'Início' },
  { slug: '/sobre',         label: 'Sobre' },
  { slug: '/modalidades',   label: 'Modalidades' },
  { slug: '/equipe',        label: 'Equipe' },
  { slug: '/estudio',       label: 'Estúdio' },
  { slug: '/horarios',      label: 'Horários' },
  { slug: '/blog',          label: 'Diário' },
  { slug: '/contato',       label: 'Contato' },
]


export default function Header() {
  const pathname = usePathname()

  return (
    <header className={styles.header}>
      <div className={`mv-container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="MovArt Pilates · Início">
          <Image
            src="/logo-movart.svg"
            alt="MovArt Pilates"
            width={31}
            height={36}
            className={styles.brandIcon}
            priority
          />
          <span className={styles.brandName}>
            MovArt <span>Pilates</span>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Navegação principal">
          {NAV.map(({ slug, label }) => (
            <Link
              key={slug}
              href={slug}
              className={pathname === slug ? styles.active : ''}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/sessao-avaliacao" className="mv-cta">
          Sessão de avaliação <span aria-hidden="true">→</span>
        </Link>
      </div>
    </header>
  )
}
