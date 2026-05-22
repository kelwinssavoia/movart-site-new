import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Modalidades',
  description: 'Todas as modalidades são atendidas em aparelhos clássicos de Pilates, com avaliação prévia e plano construído para o seu corpo.',
}

const MODS = [
  {
    id: 'm1', n: '01', title: 'Pilates de', emph: 'Aparelho',
    tags: ['Reformer · Cadillac · Chair · Barrel', 'máx 4 por horário'],
    body: ['O método clássico, executado em todos os aparelhos do estúdio. Uma sessão geralmente percorre 2 a 3 deles, escolhidos em função do plano daquela pessoa e do que o corpo está pedindo no dia.', 'É a porta de entrada da maioria dos pacientes — e onde a leitura do corpo acontece com mais detalhe.'],
    meta: [['Indicação', 'Toda idade adulta, com ou sem queixa'], ['Duração', '50 minutos por sessão'], ['Frequência', '2 a 3 vezes por semana'], ['Pré-requisito', 'Avaliação inicial']],
  },
  {
    id: 'm2', n: '02', title: '', emph: 'Reformer',
    tags: ['Aparelho central', 'Carga progressiva'],
    body: ['O aparelho mais versátil do método. Permite trabalhar deitado, sentado, em pé, na carruagem ou de costas — e ajustar resistência por molas, milímetro a milímetro.', 'Excelente para quem precisa reaprender padrões básicos de movimento sem sobrecarregar articulações.'],
    meta: [['Foco', 'Estabilidade central, mobilidade fluida'], ['Duração', '50 minutos']],
  },
  {
    id: 'm3', n: '03', title: '', emph: 'Cadillac',
    tags: ['Trapézio', 'Suspensão e tração'],
    body: ['O aparelho mais imponente — e o mais clínico. Sua estrutura permite trabalhos de tração da coluna, suspensão e descarga de peso impossíveis em outros aparelhos.', 'Indispensável em planos de reabilitação e em sessões focadas em coluna.'],
    meta: [['Foco', 'Tração, descompressão, alinhamento'], ['Indicação', 'Coluna, pós-cirúrgico, gestantes']],
  },
  {
    id: 'm4', n: '04', title: '', emph: 'Chair',
    tags: ['Estabilidade dinâmica', 'Membros inferiores'],
    body: ['Pequena, exigente, eficiente. Trabalha estabilidade em planos instáveis e força funcional, sobretudo em quadril, joelhos e tornozelos.', 'É um aparelho-coringa em sessões de performance e em finais de plano de reabilitação.'],
    meta: [['Foco', 'Força funcional, equilíbrio'], ['Indicação', 'Atletas, idosos, retorno ao esporte']],
  },
  {
    id: 'm5', n: '05', title: '', emph: 'Barrel',
    tags: ['Mobilidade torácica', 'Extensão de coluna'],
    body: ['Curva amiga das colunas que passam o dia sentadas. O Barrel devolve mobilidade ao tórax, à cintura escapular e ao quadril em amplitudes que o solo não permite.'],
    meta: [['Foco', 'Mobilidade torácica e de quadril'], ['Indicação', 'Postura, dor cervical, pós-trabalho']],
  },
  {
    id: 'm6', n: '06', title: '', emph: 'Reabilitação',
    tags: ['Acompanhamento clínico', 'máx 4 por horário'],
    accentTags: [0],
    body: ['Para quem chega com diagnóstico, encaminhamento médico ou pós-operatório. O plano dialoga com o profissional que acompanha o caso e respeita rigorosamente as fases de cicatrização e ganho de função.', 'É a modalidade que mais exige avaliação prévia detalhada e troca contínua com o paciente.'],
    meta: [['Indicação', 'Pós-cirúrgicos, lesões, dor crônica'], ['Pré-requisito', 'Avaliação clínica + atestado'], ['Frequência', '2 vezes por semana, mínimo'], ['Duração', '50 minutos']],
  },
  {
    id: 'm7', n: '07', title: '', emph: 'Coluna',
    tags: ['Lombar · cervical · torácica', 'máx 4 por horário'],
    body: ['Plano focal para quem chega com dor lombar, cervical ou hérnias diagnosticadas. Trabalha estabilidade segmentar, mobilidade controlada e reeducação postural em ciclos curtos.'],
    meta: [['Indicação', 'Dor crônica de coluna, hérnia, escoliose'], ['Foco', 'Estabilidade, mobilidade, alívio']],
  },
  {
    id: 'm8', n: '08', title: '', emph: 'Gestantes',
    tags: ['Pré e pós-natal', 'Liberação obstétrica'],
    accentTags: [0],
    body: ['Plano por trimestre, ajustado ao momento da gestação e ao parecer da obstetra. Trabalha mobilidade pélvica, força de membros inferiores, postura e preparação para o parto.', 'No pós-parto, retornamos ao corpo aos poucos — começando pelo assoalho pélvico e pela reorganização postural.'],
    meta: [['Pré-requisito', 'Liberação obstétrica'], ['Início', 'A partir da 12ª semana']],
  },
  {
    id: 'm9', n: '09', title: '', emph: 'Performance',
    tags: ['Atletas e praticantes', 'Complementar ao treino'],
    body: ['Para corredores, ciclistas, jogadores e praticantes de força que querem prevenir lesões e ganhar eficiência. O Pilates entra como trabalho complementar — não substitui, mas potencializa.'],
    meta: [['Foco', 'Estabilidade central, mobilidade, simetria'], ['Frequência', '1 a 2 vezes por semana']],
  },
]

export default function Modalidades() {
  return (
    <>
      <section className="mv-page-hero">
        <div className="mv-container">
          <p className="mv-eyebrow">09 modalidades · todas com plano individual</p>
          <h1 className="mv-h1">Movimento, em<br />nove <em>direções.</em></h1>
          <p className="mv-lead" style={{ marginTop: 32 }}>
            Todas as modalidades são atendidas em aparelhos clássicos de Pilates, com avaliação prévia e plano construído para o seu corpo. Nada é vendido em pacote pronto.
          </p>
          <nav className={styles.toc} aria-label="Índice das modalidades">
            {MODS.map(m => (
              <a key={m.id} href={`#${m.id}`}>{m.n} {m.emph}</a>
            ))}
          </nav>
        </div>
      </section>

      <section className="mv-section--tight">
        <div className="mv-container">
          <div className={styles.list}>
            {MODS.map(m => (
              <article key={m.id} id={m.id} className={styles.item}>
                <div className={styles.itemNum}>{m.n}</div>
                <div className={styles.itemTitle}>
                  <h2>{m.title} <em>{m.emph}</em></h2>
                  <div className={styles.tags}>
                    {m.tags.map((t, i) => (
                      <span key={t} className={`mv-tag${m.accentTags?.includes(i) ? ' mv-tag--accent' : ''}`}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className={styles.itemBody}>
                  {m.body.map((p, i) => <p key={i}>{p}</p>)}
                  {m.meta.length > 0 && (
                    <div className={styles.meta}>
                      {m.meta.map(([l, v]) => (
                        <div key={l} className={styles.metaRow}>
                          <span className={styles.metaLbl}>{l}</span>
                          <span className={styles.metaVal}>{v}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.ctaBand}>
        <div className="mv-container" style={{ textAlign: 'center' }}>
          <h2 className="mv-h2" style={{ maxWidth: 640, margin: '0 auto 28px' }}>
            Qual modalidade é certa<br />para o <em>seu</em> corpo?
          </h2>
          <Link className="mv-cta mv-cta--solid mv-cta--lg" href="/sessao-avaliacao">
            Agendar avaliação gratuita
          </Link>
        </div>
      </div>
    </>
  )
}
