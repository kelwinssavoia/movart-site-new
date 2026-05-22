import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'A dor que vai e volta não é normal',
  description:
    'Sacroilíaca, lombar, glúteo — quando uma região reclama, outra já vem sobrecarregada há tempo. Entenda como o Pilates clínico ajuda a devolver equilíbrio ao corpo.',
}

export default function Art3() {
  return (
    <>
      {/* Hero */}
      <div className={styles.hero}>
        <Image
          src="/articles/art3/IMG1.jpg"
          alt="Dor recorrente — MovArt Pilates"
          fill
          priority
          className={styles.heroImg}
          sizes="100vw"
        />
        <div className={styles.heroOverlay}>
          <p className={styles.heroCat}>Pilates · Reabilitação · Saúde</p>
          <h1 className={styles.heroTitle}>
            A dor que vai e volta não é normal
          </h1>
          <p className={styles.heroSub}>
            Seu corpo dá sinais muito antes da dor virar rotina.
          </p>
          <p className={styles.heroMeta}>MovArt Pilates · 5 min de leitura · 20/05/2026</p>
        </div>
      </div>

      {/* Breadcrumb */}
      <nav className={styles.breadcrumb}>
        <Link href="/blog">Diário</Link>
        <span>›</span>
        <span>A dor que vai e volta</span>
      </nav>

      {/* Article body */}
      <div className={styles.article}>

        {/* Intro */}
        <div className={styles.intro}>
          <p>Tem dor que aparece, some… e depois volta.</p>
          <p>E aos poucos você começa a achar que isso é "normal".</p>
          <p>Mas não é.</p>
          <p>
            Sacroilíaca, lombar, glúteo… o corpo não funciona separado. Quando uma região começa a
            reclamar, muitas vezes outra já vem sobrecarregada há muito tempo.
          </p>
          <p>
            O problema é que a maioria das pessoas só procura ajuda quando a dor já virou parte da
            rotina.
          </p>
        </div>

        {/* Seção 1 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 01</p>
          <h2 className={styles.sectionTitle}>
            A dor nem sempre começa <em>onde o problema está</em>
          </h2>
          <div className={styles.body}>
            <p>O corpo é conectado.</p>
            <p>
              Quando uma região perde mobilidade, estabilidade ou força, outra começa a compensar.
            </p>
            <p>E normalmente essas compensações aparecem como:</p>
            <ul>
              <li>dor lombar</li>
              <li>tensão no glúteo</li>
              <li>desconforto na sacroilíaca</li>
              <li>rigidez</li>
              <li>sensação de travamento</li>
              <li>dores recorrentes</li>
            </ul>
            <p>Muitas vezes a dor não é o problema principal.</p>
            <p><strong>Ela é apenas o aviso.</strong></p>
          </div>
          <Image
            src="/articles/art3/IMG2.jpg"
            alt="O corpo compensa em silêncio"
            width={760}
            height={415}
            className={styles.sectionImg}
            style={{ height: 'auto' }}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Compensações musculares — o corpo fala antes da dor crônica</p>
        </section>

        {/* Seção 2 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 02</p>
          <h2 className={styles.sectionTitle}>
            Pilates não é só exercício — é <em>ajuste fino</em> do movimento
          </h2>
          <div className={styles.body}>
            <p>
              Muita gente pensa que Pilates é apenas alongamento ou exercício leve.
            </p>
            <p>
              Mas o Pilates clínico trabalha algo muito mais profundo: a forma como o seu corpo se
              movimenta.
            </p>
            <p>O objetivo não é apenas aliviar a dor momentaneamente.</p>
            <p>
              É devolver movimento, estabilidade e controle para regiões que o corpo deixou de usar
              corretamente.
            </p>
            <p>O Pilates ajuda a:</p>
            <ul>
              <li>melhorar mobilidade</li>
              <li>fortalecer profundamente</li>
              <li>corrigir compensações</li>
              <li>melhorar postura</li>
              <li>reduzir sobrecargas</li>
              <li>devolver estabilidade ao corpo</li>
            </ul>
          </div>
          <Image
            src="/articles/art3/IMG3.jpg"
            alt="Pilates clínico — ajuste fino do movimento"
            width={760}
            height={415}
            className={styles.sectionImg}
            style={{ height: 'auto' }}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Pilates clínico — trabalho profundo, não apenas superficial</p>
        </section>

        {/* Seção 3 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 03</p>
          <h2 className={styles.sectionTitle}>
            Tratar agora é muito mais fácil <em>antes da dor virar rotina</em>
          </h2>
          <div className={styles.body}>
            <p>
              Quando a dor começa a aparecer com frequência, o corpo já está compensando há algum
              tempo.
            </p>
            <p>E quanto mais tempo passa, mais difícil o processo tende a ficar.</p>
            <p>Por isso, agir cedo faz diferença.</p>
            <p>Tratar no começo normalmente significa:</p>
            <ul>
              <li>menos inflamação</li>
              <li>menos compensações</li>
              <li>recuperação mais rápida</li>
              <li>menos limitação no dia a dia</li>
              <li>menos chance da dor se tornar crônica</li>
            </ul>
            <p>
              <strong>Esperar a dor "passar sozinha" pode transformar algo simples em uma longa novela.</strong>
            </p>
          </div>
          <Image
            src="/articles/art3/IMG4.jpg"
            alt="Tratar cedo facilita a recuperação"
            width={760}
            height={415}
            className={styles.sectionImg}
            style={{ height: 'auto' }}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Agir cedo — menos inflamação, menos compensação</p>
        </section>

        {/* Seção 4 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 04</p>
          <h2 className={styles.sectionTitle}>
            O movimento certo <em>muda tudo</em>
          </h2>
          <div className={styles.body}>
            <p>Dor não deveria ser normal.</p>
            <p>E o objetivo não é simplesmente "aguentar".</p>
            <p>
              É recuperar qualidade de movimento, liberdade e segurança no próprio corpo.
            </p>
            <p>No MovArt Pilates, cada atendimento é individualizado para entender:</p>
            <ul>
              <li>onde o corpo está compensando</li>
              <li>quais movimentos estão limitados</li>
              <li>quais músculos estão sobrecarregados</li>
              <li>como devolver equilíbrio ao corpo de forma segura</li>
            </ul>
          </div>
          <Image
            src="/articles/art3/IMG5.jpg"
            alt="Movimento individualizado no MovArt Pilates"
            width={760}
            height={415}
            className={styles.sectionImg}
            style={{ height: 'auto' }}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Atendimento individualizado — cada corpo tem sua estratégia</p>
        </section>

        {/* Seção 5 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 05</p>
          <h2 className={styles.sectionTitle}>
            Não espere a dor <em>virar moradora fixa</em>
          </h2>
          <div className={styles.body}>
            <p>
              Quanto antes você entende o que o seu corpo precisa, mais fácil é recuperar movimento
              e qualidade de vida.
            </p>
            <p>Ignorar a dor não resolve.</p>
            <p>O corpo sempre encontra uma forma de cobrar depois.</p>
          </div>
          <Image
            src="/articles/art3/IMG6.jpg"
            alt="Não espere a dor virar crônica"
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
          Vem para o Pilates antes que essa dor <em>vire moradora fixa.</em>
        </h2>
        <p className={styles.ctaSub}>
          Agende sua avaliação no MovArt Pilates e descubra o que seu corpo está tentando dizer há tempo.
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
