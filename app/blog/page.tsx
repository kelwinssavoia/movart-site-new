import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Diário',
  description: 'Artigos e reflexões sobre movimento, postura, reabilitação e o trabalho do dia a dia no estúdio.',
}

import { POSTS } from '../lib/posts'

export default function Blog() {
  return (
    <>
      <section className="mv-page-hero">
        <div className="mv-container">
          <p className="mv-eyebrow">Diário do estúdio</p>
          <h1 className="mv-h1">O que pensamos<br />sobre <em>movimento.</em></h1>
          <p className="mv-lead" style={{ marginTop: 32 }}>
            Artigos e reflexões sobre postura, reabilitação, performance e o trabalho do dia a dia no estúdio. Sem fórmulas — com raciocínio.
          </p>
        </div>
      </section>

      <section className="mv-section">
        <div className="mv-container">
          <div className={styles.grid}>
            {POSTS.map(({ slug, cat, min, title, excerpt, img, imgAlt }) => (
              <Link key={slug} href={`/blog/${slug}`} className={styles.post}>
                <div className={styles.art}>
                  <Image
                    src={img}
                    alt={imgAlt}
                    fill
                    className={styles.artImg}
                    sizes="(max-width: 540px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                </div>
                <div className={styles.body}>
                  <div className={styles.meta}>{cat} · {min} min de leitura</div>
                  <h2 className={styles.title}>{title}</h2>
                  <p className={styles.excerpt}>{excerpt}</p>
                  <span className={styles.readMore}>Ler artigo →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
