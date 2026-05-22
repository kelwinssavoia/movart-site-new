import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Diástase abdominal: abdominal comum pode piorar?',
  description:
    'Entenda por que alguns exercícios abdominais podem piorar a diástase e como o Pilates individualizado pode ajudar na recuperação abdominal com segurança.',
}

export default function Art1() {
  return (
    <>
      {/* Hero */}
      <div className={styles.hero}>
        <Image
          src="/articles/art1/IMG1.jpg"
          alt="Diástase abdominal — MovArt Pilates"
          fill
          priority
          className={styles.heroImg}
          sizes="100vw"
        />
        <div className={styles.heroOverlay}>
          <p className={styles.heroCat}>Pilates · Saúde · Reabilitação</p>
          <h1 className={styles.heroTitle}>
            Diástase: por que o abdominal comum pode piorar o problema?
          </h1>
          <p className={styles.heroSub}>
            Você pode estar tentando fortalecer o abdômen… enquanto piora a diástase sem perceber.
          </p>
          <p className={styles.heroMeta}>MovArt Pilates · 5 min de leitura · 19/05/2026</p>
        </div>
      </div>

      {/* Breadcrumb */}
      <nav className={styles.breadcrumb}>
        <Link href="/blog">Diário</Link>
        <span>›</span>
        <span>Diástase abdominal</span>
      </nav>

      {/* Article body */}
      <div className={styles.article}>

        {/* Intro */}
        <div className={styles.intro}>
          <p>
            A diástase abdominal é muito mais comum do que as pessoas imaginam — principalmente
            após a gestação — mas ainda existe muita desinformação sobre o assunto.
          </p>
          <p>
            E o maior erro normalmente começa justamente na tentativa de "resolver rápido": fazer
            abdominal comum sem avaliação adequada.
          </p>
          <p>
            Dependendo do caso, isso pode aumentar ainda mais a pressão abdominal e piorar a
            separação dos músculos.
          </p>
          <p>
            A boa notícia é que hoje já existem abordagens modernas mostrando que um trabalho bem
            direcionado pode ajudar muito na recuperação da função abdominal — especialmente através
            do Pilates clínico e individualizado.
          </p>
        </div>

        {/* Seção 1 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 01</p>
          <h2 className={styles.sectionTitle}>Entenda o que acontece no abdômen</h2>
          <div className={styles.body}>
            <p>
              A diástase abdominal é o afastamento dos músculos retos do abdômen, geralmente causado
              pelo aumento da pressão interna abdominal.
            </p>
            <p>
              Ela é muito comum no pós-parto, mas também pode aparecer em outras situações relacionadas
              à fraqueza do core, alterações posturais e pressão excessiva no abdômen.
            </p>
            <p>Os sintomas mais comuns incluem:</p>
            <ul>
              <li>sensação de abdômen "estufado"</li>
              <li>fraqueza abdominal</li>
              <li>dores lombares</li>
              <li>dificuldade em ativar o abdômen</li>
              <li>perda de estabilidade</li>
            </ul>
          </div>
          <Image
            src="/articles/art1/IMG2.jpg"
            alt="O que é diástase abdominal"
            width={760}
            height={500}
            className={styles.sectionImg}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Diástase — afastamento dos retos abdominais</p>
        </section>

        {/* Seção 2 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 02</p>
          <h2 className={styles.sectionTitle}>Nem todo abdominal ajuda</h2>
          <div className={styles.body}>
            <p>
              Muitas pessoas acreditam que "fortalecer o abdômen" automaticamente resolve a diástase.
            </p>
            <p>Mas nem todo fortalecimento é adequado.</p>
            <p>
              Dependendo da execução e do estágio da diástase, exercícios tradicionais podem aumentar
              excessivamente a pressão intra-abdominal e piorar o afastamento muscular.
            </p>
            <p>
              Além disso, movimentos inadequados podem gerar compensações posturais e aumentar dores
              lombares e instabilidade.
            </p>
            <p>O foco inicial não é força bruta.</p>
            <p>
              <strong>É controle, ativação correta e estratégia.</strong>
            </p>
          </div>
          <Image
            src="/articles/art1/IMG3.jpg"
            alt="O erro mais comum na diástase"
            width={760}
            height={343}
            className={styles.sectionImg}
            style={{ height: 'auto' }}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Exercícios inadequados podem aumentar a pressão intra-abdominal</p>
        </section>

        {/* Seção 3 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 03</p>
          <h2 className={styles.sectionTitle}>
            O Pilates trabalha muito além <em>da estética</em>
          </h2>
          <div className={styles.body}>
            <p>
              Quando bem conduzido, o Pilates ajuda no fortalecimento funcional do corpo de forma
              segura e estratégica.
            </p>
            <p>O trabalho envolve:</p>
            <ul>
              <li>ativação profunda do core</li>
              <li>consciência corporal</li>
              <li>respiração</li>
              <li>alinhamento postural</li>
              <li>estabilização abdominal</li>
              <li>fortalecimento funcional</li>
            </ul>
            <p>Mas existe um ponto importante:</p>
            <p>Não é qualquer Pilates.</p>
            <p>
              Cada paciente precisa de avaliação, progressão adequada e exercícios adaptados para sua
              realidade. No MovArt Pilates, o atendimento é individualizado justamente porque cada
              corpo responde de uma forma diferente.
            </p>
          </div>
          <Image
            src="/articles/art1/IMG4.jpg"
            alt="Pilates para diástase no MovArt"
            width={760}
            height={500}
            className={styles.sectionImg}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Pilates clínico e individualizado no MovArt Pilates</p>
        </section>

        {/* Seção 4 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 04</p>
          <h2 className={styles.sectionTitle}>Cada corpo precisa de uma estratégia diferente</h2>
          <div className={styles.body}>
            <p>
              Uma pessoa com diástase não deve simplesmente copiar exercícios da internet.
            </p>
            <p>O que funciona para um caso pode piorar outro.</p>
            <p>A avaliação é essencial para identificar:</p>
            <ul>
              <li>grau da diástase</li>
              <li>padrão respiratório</li>
              <li>compensações musculares</li>
              <li>postura</li>
              <li>limitações</li>
              <li>dores associadas</li>
            </ul>
            <p>
              Só depois disso é possível construir um plano realmente eficiente e seguro.
            </p>
          </div>
          <Image
            src="/articles/art1/IMG5.jpg"
            alt="Avaliação individualizada no MovArt"
            width={760}
            height={500}
            className={styles.sectionImg}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Avaliação completa antes de qualquer prescrição</p>
        </section>

        {/* Seção 5 */}
        <section className={styles.section}>
          <p className={styles.sectionEyebrow}>Seção 05</p>
          <h2 className={styles.sectionTitle}>
            O corpo precisa de direção, <em>não apenas intensidade</em>
          </h2>
          <div className={styles.body}>
            <p>Muitas vezes o corpo não precisa de mais força.</p>
            <p>Precisa de estratégia.</p>
            <p>
              O tratamento correto da diástase vai muito além da estética: ele envolve estabilidade,
              funcionalidade, postura e qualidade de vida.
            </p>
            <p>Por isso, o mais importante não é apenas treinar.</p>
            <p>
              <strong>É entender o que o seu corpo realmente precisa.</strong>
            </p>
          </div>
          <Image
            src="/articles/art1/IMG6.jpg"
            alt="Saúde é fazer certo, não fazer mais"
            width={760}
            height={500}
            className={styles.sectionImg}
            sizes="(max-width: 720px) 100vw, 760px"
          />
          <p className={styles.imgCaption}>Movimento com propósito — MovArt Pilates</p>
        </section>

      </div>

      {/* CTA */}
      <section className={`mv-band ${styles.cta}`} style={{ marginTop: 96 }}>
        <h2 className={styles.ctaTitle}>
          Seu abdômen está sendo <em>tratado…</em> ou apenas treinado?
        </h2>
        <p className={styles.ctaSub}>
          Agende sua avaliação no MovArt Pilates e descubra o que o seu corpo realmente precisa para evoluir com segurança.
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
