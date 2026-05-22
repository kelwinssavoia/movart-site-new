import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Pilates ou academia? Entenda como os dois podem transformar seu corpo juntos',
  description:
    'Você não precisa escolher entre Pilates e academia. Entenda como os dois se complementam e como usá-los de forma estratégica para o seu corpo.',
}

export default function Art2() {
  return (
    <>
      {/* Hero */}
      <div className={styles.hero}>
        <Image
          src="/articles/art2/IMG1.jpg"
          alt="Pilates e academia — MovArt Pilates"
          fill
          priority
          className={styles.heroImg}
          sizes="100vw"
        />
        <div className={styles.heroOverlay}>
          <p className={styles.heroCat}>Pilates · Performance · Qualidade de vida</p>
          <h1 className={styles.heroTitle}>
            Pilates ou academia? Entenda como os dois podem transformar seu corpo juntos
          </h1>
          <p className={styles.heroSub}>
            Você não precisa escolher um lado. O segredo pode estar justamente na combinação.
          </p>
          <p className={styles.heroMeta}>MovArt Pilates · 5 min de leitura · 20/05/2026</p>
        </div>
      </div>

      {/* Breadcrumb */}
      <nav className={styles.breadcrumb}>
        <Link href="/blog">Diário</Link>
        <span>›</span>
        <span>Pilates ou academia?</span>
      </nav>

      {/* Article body */}
      <div className={styles.article}>

        {/* Intro */}
        <div className={styles.intro}>
          <p>
            Muita gente acredita que precisa escolher entre Pilates ou academia.
          </p>
          <p>
            Mas a verdade é que os dois podem se complementar muito bem.
          </p>
          <p>
            Enquanto o Pilates trabalha controle corporal, mobilidade, postura e estabilidade, a
            academia pode potencializar força, resistência e desempenho físico.
          </p>
          <p>
            O segredo não é escolher um ou outro. É entender como usar os dois da forma correta
            para o seu corpo e seus objetivos.
          </p>
        </div>

        {/* Seção 1 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 01</p>
          <h2 className={styles.sectionTitle}>
            Eles trabalham capacidades <em>diferentes</em> do corpo
          </h2>
          <div className={styles.body}>
            <p>
              Existe uma ideia errada de que Pilates e musculação competem entre si.
            </p>
            <p>Na prática, eles podem atuar juntos de forma extremamente estratégica.</p>
            <p>O Pilates trabalha:</p>
            <ul>
              <li>consciência corporal</li>
              <li>mobilidade</li>
              <li>estabilidade</li>
              <li>postura</li>
              <li>fortalecimento profundo</li>
              <li>prevenção de lesões</li>
            </ul>
            <p>Já a academia ajuda no ganho de:</p>
            <ul>
              <li>força muscular</li>
              <li>resistência</li>
              <li>hipertrofia</li>
              <li>condicionamento físico</li>
            </ul>
            <p>Quando bem combinados, os resultados costumam ser ainda melhores.</p>
          </div>
          <Image
            src="/articles/art2/IMG2.jpg"
            alt="Pilates e academia trabalham capacidades diferentes"
            width={760}
            height={415}
            className={styles.sectionImg}
            style={{ height: 'auto' }}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Pilates e musculação — capacidades complementares</p>
        </section>

        {/* Seção 2 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 02</p>
          <h2 className={styles.sectionTitle}>
            O Pilates pode ser o <em>melhor começo</em>
          </h2>
          <div className={styles.body}>
            <p>
              Muitas pessoas começam direto na academia sem antes desenvolver estabilidade,
              mobilidade e consciência corporal.
            </p>
            <p>E isso aumenta muito o risco de dores e lesões.</p>
            <p>O Pilates pode ser uma excelente base para preparar o corpo.</p>
            <p>Ele ajuda a:</p>
            <ul>
              <li>melhorar postura</li>
              <li>ativar músculos profundos</li>
              <li>aumentar mobilidade</li>
              <li>melhorar equilíbrio</li>
              <li>fortalecer articulações</li>
              <li>desenvolver controle corporal</li>
            </ul>
            <p>Tudo isso facilita a evolução futura na academia.</p>
          </div>
          <Image
            src="/articles/art2/IMG3.jpg"
            alt="Pilates como base para quem está sedentário ou sente dores"
            width={760}
            height={424}
            className={styles.sectionImg}
            style={{ height: 'auto' }}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Base sólida antes de avançar na carga</p>
        </section>

        {/* Seção 3 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 03</p>
          <h2 className={styles.sectionTitle}>
            Quando os dois são combinados, o corpo responde de forma <em>muito mais completa</em>
          </h2>
          <div className={styles.body}>
            <p>
              Depois que o corpo ganha mais estabilidade e consciência corporal, a combinação com
              academia pode potencializar ainda mais os resultados.
            </p>
            <p>A união entre Pilates e musculação pode trazer:</p>
            <ul>
              <li>mais força</li>
              <li>mais resistência</li>
              <li>mais desempenho físico</li>
              <li>melhor postura</li>
              <li>menor risco de lesões</li>
              <li>mais qualidade de vida</li>
            </ul>
            <p>
              Além disso, muitas pessoas percebem melhora até na execução dos exercícios da academia
              depois de começar o Pilates.
            </p>
          </div>
          <Image
            src="/articles/art2/IMG4.jpg"
            alt="Combinação de Pilates e academia — resultados completos"
            width={760}
            height={415}
            className={styles.sectionImg}
            style={{ height: 'auto' }}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Pilates + academia — resultado mais completo e duradouro</p>
        </section>

        {/* Seção 4 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 04</p>
          <h2 className={styles.sectionTitle}>O mais importante é a estratégia</h2>
          <div className={styles.body}>
            <p>Nem todo mundo precisa começar da mesma forma.</p>
            <p>
              Algumas pessoas precisam primeiro ganhar estabilidade. Outras precisam focar em
              mobilidade. E algumas já conseguem combinar os dois desde o início.
            </p>
            <p>Por isso, avaliação e orientação fazem toda a diferença.</p>
            <p>O mais importante não é fazer mais.</p>
            <p><strong>É fazer certo.</strong></p>
          </div>
          <Image
            src="/articles/art2/IMG5.jpg"
            alt="Estratégia individualizada no MovArt Pilates"
            width={760}
            height={415}
            className={styles.sectionImg}
            style={{ height: 'auto' }}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Avaliação e estratégia — o ponto de partida no MovArt</p>
        </section>

        {/* Seção 5 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 05</p>
          <h2 className={styles.sectionTitle}>
            Não é sobre escolher um lado. É sobre construir um corpo <em>mais forte e saudável.</em>
          </h2>
          <div className={styles.body}>
            <p>Pilates e academia não precisam competir.</p>
            <p>
              Quando usados da forma correta, eles podem se complementar e ajudar você a evoluir
              com mais segurança, performance e qualidade de vida.
            </p>
            <p>O segredo está em entender o que o seu corpo precisa hoje.</p>
          </div>
          <Image
            src="/articles/art2/IMG6.jpg"
            alt="Corpo mais forte e saudável com Pilates e academia"
            width={760}
            height={415}
            className={styles.sectionImg}
            style={{ height: 'auto' }}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Movimento com propósito — MovArt Pilates</p>
        </section>

      </div>

      {/* CTA */}
      <section className={`mv-band ${styles.cta}`} style={{ marginTop: 96 }}>
        <h2 className={styles.ctaTitle}>
          Você sabe qual é a melhor estratégia para o <em>seu corpo</em> hoje?
        </h2>
        <p className={styles.ctaSub}>
          Agende sua avaliação no MovArt Pilates e descubra como usar Pilates e academia a seu favor.
        </p>
        <div className={styles.ctaActions}>
          <Link className="mv-cta mv-cta--solid mv-cta--lg" href="/sessao-avaliacao">
            Agendar avaliação
          </Link>
          <Link className="mv-cta mv-cta--ghost mv-cta--lg" href="/blog">
            Voltar ao Diário
          </Link>
        </div>
      </section>
    </>
  )
}
