import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { t } from '../t.js'
import { getSA, getSession } from '../data/sas.js'
import { getCompetency } from '../data/competencies.js'
import { asset } from '../utils.js'
import T from '../translate/T.jsx'
import BiomeImage from '../components/BiomeImage.jsx'
import AppFrame from '../components/AppFrame.jsx'
import TheoryCard from '../components/TheoryCard.jsx'
import ConceptViz from '../components/viz/ConceptViz.jsx'
import ExitTicketForm from '../components/ExitTicketForm.jsx'
import Accordion from '../components/Accordion.jsx'
import FitxaGuide from '../components/FitxaGuide.jsx'
import Hint from '../components/Hint.jsx'
import ActivityCard from '../components/ActivityCard.jsx'
import NivellSelector from '../components/NivellSelector.jsx'
import ReadingCard from '../components/ReadingCard.jsx'
import { useNivell, pickLevel } from '../nivell/NivellContext.jsx'
import NotFoundPage from './NotFoundPage.jsx'

// Fitxes reals (HTML, A/B/C) a public/fitxes/. fitxaUrl és { A, B, C } i es
// tria segons el nivell seleccionat (mateix mecanisme que pickLevel).

const SectionTitle = ({ children }) => (
  <h2 className="section-bar mb-6" style={{ background: 'var(--biome)' }}>
    {children}
  </h2>
)

const PHASE_LABEL = {
  engage: 'session.engage',
  explore: 'session.explore',
  explica: 'session.explica',
  elabora: 'session.phaseElabora'
}

// App a pantalla dins d'un apartat (iframe). Per defecte va a l'apartat 1
// (Explora); si la sessió defineix `appApartat`, va a aquell apartat
// (p. ex. SA1·S2: app d'osmosi guiada pel docent a l'Explica, 28/09/2026).
const SessionApp = ({ session }) => (
  <div className="mb-8">
    {session.appNote && (
      <p className="mb-3 rounded-xl border border-[var(--rule-strong)] bg-[var(--surface)] px-5 py-3">
        🖥️ <T>{session.appNote}</T>
      </p>
    )}
    <AppFrame appSrc={session.appSrc} title={session.title} />
  </div>
)

// Botó especial cap a un laboratori virtual (p. ex. SA1·S2: qui no ha portat
// l'ou fa l'experiment virtual). Mateix enllaç que els botons de materials,
// però amb un disseny propi (vora discontínua taronja) perquè es distingeixi.
const LabVirtualCard = ({ lab }) => (
  <div
    className="mb-8 rounded-2xl border-2 border-dashed p-5"
    style={{ borderColor: 'var(--orange)', background: 'var(--orange-tint, #fdf0e8)' }}
  >
    <p className="kicker mb-1" style={{ color: 'var(--orange)' }}>
      {lab.icon || '🧪'} <T>{lab.kicker || 'Laboratori virtual'}</T>
    </p>
    {lab.text && (
      <p className="mb-4">
        <T>{lab.text}</T>
      </p>
    )}
    <a
      href={asset(lab.src)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-xl px-5 py-2.5 font-display font-semibold text-white transition-opacity hover:opacity-90"
      style={{ background: 'var(--orange)' }}
    >
      {lab.icon || '🧪'} <T>{lab.button}</T> ↗
    </a>
  </div>
)

// Capçalera d'apartat numerada (mateixa lògica que el full imprès: cercle + nº).
// Vincula cada bloc del web amb l'apartat 0/1/2/3 de la fitxa.
const ApartatHeader = ({ num, phase, title, time }) => (
  <div className="mb-6 flex items-start gap-4">
    <span
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-2xl font-bold text-white"
      style={{ background: 'var(--biome)' }}
    >
      {num}
    </span>
    <div className="min-w-0">
      <p className="kicker" style={{ color: 'var(--biome-accent)' }}>
        {t('session.apartat')} {num}
        {PHASE_LABEL[phase] && <> · {t(PHASE_LABEL[phase])}</>}
      </p>
      <h2 className="text-2xl md:text-3xl leading-tight">
        <T>{title}</T>
      </h2>
    </div>
  </div>
)

// Bastiment (versió C) o repte (versió A) d'un apartat, segons la versió triada.
// A la versió B no es mostra res: és la versió neta, per defecte.
const ApartatExtra = ({ extras, nivell }) => {
  if (!extras) return null
  if (nivell === 'C' && extras.scaffold) {
    return (
      <div
        className="mt-5 rounded-xl border-s-4 p-4"
        style={{ borderInlineStartColor: 'var(--teal, #3a9e8c)', background: 'var(--teal-tint, #e6f4f1)' }}
      >
        <p className="kicker mb-1" style={{ color: 'var(--teal, #3a9e8c)' }}>
          🪜 {t('nivell.scaffold')}
        </p>
        <p>
          <T>{extras.scaffold}</T>
        </p>
      </div>
    )
  }
  if (nivell === 'A' && extras.challenge) {
    return (
      <div
        className="mt-5 rounded-xl border-s-4 p-4"
        style={{ borderInlineStartColor: 'var(--orange)', background: 'var(--orange-tint, #fdf0e8)' }}
      >
        <p className="kicker mb-1" style={{ color: 'var(--orange)' }}>
          🚀 {t('nivell.challenge')}
        </p>
        <p>
          <T>{extras.challenge}</T>
        </p>
      </div>
    )
  }
  return null
}

export default function SessionPage() {
  const { saId, sessionId } = useParams()
  const { nivell } = useNivell()
  const sa = getSA(saId)
  const session = getSession(saId, sessionId)

  if (!sa || !sa.published || !session) return <NotFoundPage />

  const idx = sa.sessionsData.findIndex((s) => s.id === session.id)
  const prev = sa.sessionsData[idx - 1]
  const next = sa.sessionsData[idx + 1]

  const fitxaUrl = pickLevel(session.fitxaUrl, nivell)

  // ── Apartats numerats com al full ───────────────────────────
  // Títol/temps de cada apartat surten de la guia del full (font única).
  const apartatMeta = {}
  session.fitxaGuide?.steps?.forEach((s) => {
    apartatMeta[s.apartat] = s
  })
  // Una sessió segueix l'estructura per apartats si la teoria hi està vinculada.
  const hasApartats = session.theoryPoints?.some((p) => p.apartat)
  const theoryByApartat = (n) => session.theoryPoints?.filter((p) => p.apartat === n) || []
  // `inViz`: la figura ja surt dins l'interactiu d'un punt de teoria → al web
  // no es repeteix (el PDF de teoria sí que la mostra, estàtica).
  // En mode guia, una figura que ja surt DINS d'un punt de teoria (mateix `src`)
  // no es torna a pintar a sota: el punt de teoria en mostra el codi (F1, G2…).
  const theoryImages = new Set((session.theoryPoints || []).map((p) => p.image).filter(Boolean))
  const jaDinsTeoria = (g) => session.guiaPerApartats && theoryImages.has(g.src)
  const figLabelFor = (p) => {
    if (!session.guiaPerApartats || !p.image) return undefined
    const g = (session.graphicResources || []).find((x) => x.src === p.image)
    return g ? `${g.id} · ${g.title}` : undefined
  }
  const graphicsByApartat = (n) =>
    session.graphicResources?.filter((g) => g.apartat === n && !g.inViz && !jaDinsTeoria(g)) || []
  // Gràfiques que han d'anar ABANS de la teoria de l'apartat (ordre lògic:
  // p. ex. mostrar els nivells d'organització abans de justificar res).
  const graphicsBefore = (n) => graphicsByApartat(n).filter((g) => g.before)
  const graphicsAfter = (n) => graphicsByApartat(n).filter((g) => !g.before)
  // Apartats de teoria (2, 3, …): exclou l'1 (va dins d'Explora) i ordena.
  const theoryApartatNums = hasApartats
    ? [...new Set([
        ...session.theoryPoints.filter((p) => p.apartat && p.apartat !== '1').map((p) => p.apartat),
        // Apartats que només tenen figura (p. ex. SA2·S2 apartat 5: escala de Bristol)
        ...(session.graphicResources || []).filter((g) => g.apartat && g.apartat !== '1' && !g.inViz).map((g) => g.apartat),
      ])].sort()
    : []
  const exploreEpistemic = hasApartats ? theoryByApartat('1') : []
  const looseGraphics = hasApartats
    ? session.graphicResources?.filter((g) => !g.apartat) || []
    : session.graphicResources || []

  // `note` es va escriure com a nota de PRODUCCIÓ i per al docent (què ha de
  // mostrar la figura, quin marcador s'ha fet servir i per què, i de vegades
  // què és el descobriment de l'activitat) i, tanmateix, es pintava sencera a
  // la pàgina de l'alumnat. A SA4·S4 això destripava l'apartat 2 sencer.
  // Des del 30/08, si la figura porta `caption`, és `caption` el que es
  // publica; `note` queda per al docent i per a les specs. Les figures que
  // encara no tenen `caption` es comporten com abans.
  const GraphicFigure = ({ g }) => (
    <figure className="card overflow-hidden">
      <img
        src={asset(g.src)}
        alt={g.title}
        className={`w-full bg-white${session.guiaPerApartats ? ' max-h-[75vh] object-contain' : ''}`}
        loading="lazy"
      />
      <figcaption className="px-5 py-3 text-sm text-[var(--muted)]">
        <strong className="text-[var(--text)]">
          {g.id} · {g.title}
        </strong>{' '}
        — {g.caption || g.note}
      </figcaption>
    </figure>
  )

  // ── MODE GUIA (`session.guiaPerApartats`) ───────────────────
  // Un sol recorregut que segueix `fitxaGuide.steps` en ordre: cada apartat de
  // la fitxa porta dins seu què s'hi fa, les figures, la teoria i les pistes.
  // Els passos sense número (apartat "—": formulari, coavaluació) s'hi
  // intercalen. Figures o teoria sense pas conegut surten al final, mai es perden.
  const guiaSteps = session.fitxaGuide?.steps || []
  const guiaNums = guiaSteps.map((s) => s.apartat)
  const apartat0 = session.repas || session.ideesPrevies
  const orfes = session.guiaPerApartats
    ? {
        graphics: (session.graphicResources || []).filter((g) => !g.inViz && !jaDinsTeoria(g) && !guiaNums.includes(g.apartat)),
        theory: (session.theoryPoints || []).filter((p) => !guiaNums.includes(p.apartat)),
      }
    : null
  const goToStep = (i) => document.getElementById(`pas-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const renderGuiaMapa = () => (
    <section className="pb-12">
      <SectionTitle>{t('session.guiaTitle')}</SectionTitle>
      <div className="card p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 text-[var(--muted)]">{t(session.noFitxa ? 'session.guiaIntroSenseFitxa' : 'session.guiaIntro')}</p>
          {fitxaUrl && (
            <a
              href={asset(fitxaUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[var(--purple-ink)] px-4 py-2 font-display font-semibold text-white hover:bg-[var(--purple-deep)] transition-colors"
            >
              📄 {t('session.downloadFitxa')} (Nivell {nivell})
            </a>
          )}
        </div>
        <ol className="grid gap-1">
          {guiaSteps.map((step, i) => (
            <li key={i}>
              <button
                onClick={() => goToStep(i)}
                className="tap flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-start hover:bg-[var(--bg-soft)]"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display font-bold text-white"
                  style={{ background: step.apartat === '—' ? 'var(--muted)' : 'var(--biome)' }}
                >
                  {step.apartat === '—' ? '•' : step.apartat}
                </span>
                <span className="min-w-0 flex-1">
                  <T>{step.title}</T>
                </span>
                {step.time && <span className="shrink-0 text-sm text-[var(--muted)]">{step.time}</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )

  const renderGuiaPas = (step, index) => {
    const num = step.apartat
    const numerat = num !== '—'
    const appAqui = session.appSrc && (session.appApartat ? session.appApartat === num : num === '1')
    return (
      <section key={index} id={`pas-${index}`} className="scroll-mt-20 pb-12">
        <div className="mb-5 flex items-start gap-4">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-2xl font-bold text-white"
            style={{ background: numerat ? 'var(--biome)' : 'var(--muted)' }}
          >
            {numerat ? num : '•'}
          </span>
          <div className="min-w-0">
            <p className="kicker" style={{ color: 'var(--biome-accent)' }}>
              {numerat ? <>{t('session.apartat')} {num}</> : t('session.pasSenseApartat')}
              {PHASE_LABEL[step.phase] && <> · {t(PHASE_LABEL[step.phase])}</>}
              {step.time && <> · ⏱️ {step.time}</>}
            </p>
            <h2 className="text-2xl md:text-3xl leading-tight">
              <T>{step.title}</T>
            </h2>
          </div>
        </div>

        <div
          className="mb-6 rounded-xl border-s-4 p-4"
          style={{ borderInlineStartColor: 'var(--biome)', background: 'var(--bg-soft)' }}
        >
          <p className="kicker mb-1">📝 {t(numerat && !session.noFitxa ? 'session.aLaFitxa' : 'session.queFas')}</p>
          <p>
            <T>{step.instruction}</T>
          </p>
        </div>

        {/* Llista de comprovació (pas d'obertura «Abans de començar»): què s'ha
            de tenir fet, corregit o entregat abans d'entrar a la sessió d'avui. */}
        {step.checklist?.length > 0 && (
          <div className="card mb-6 p-5">
            <p className="kicker mb-3">✅ {t('session.checklistTitle')}</p>
            <ul className="grid gap-2 md:grid-cols-2">
              {step.checklist.map((c, i) => (
                <li key={i} className="flex gap-3 rounded-lg border border-[var(--rule)] bg-white px-3 py-2.5 leading-snug">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 rounded border-2"
                    style={{ borderColor: 'var(--biome-accent)' }}
                  />
                  <span className="min-w-0">
                    <T>{c}</T>
                  </span>
                </li>
              ))}
            </ul>
            {step.checklistNote && (
              <p className="mt-3 text-sm italic text-[var(--muted)]">
                <T>{step.checklistNote}</T>
              </p>
            )}
          </div>
        )}

        {num === '0' && apartat0 && (
          <div className="card mb-6 p-6">
            {apartat0.startPoint && (
              <p className="mb-5">
                <T>{apartat0.startPoint}</T>
              </p>
            )}
            <ol className="space-y-5">
              {apartat0.prompts.map((p, i) => (
                <li key={i} className="flex gap-4">
                  <span className="bignum" style={{ color: 'var(--biome-accent)' }}>
                    {i + 1}
                  </span>
                  <p className="min-w-0 flex-1 pt-1">
                    <T>{p.text}</T>
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm italic text-[var(--muted)]">
              {apartat0.note ? <T>{apartat0.note}</T> : t('session.ideesPreviesNote')}
            </p>
          </div>
        )}

        {step.explora && session.exploreActivity && (
          <div className="mb-6">
            <ActivityCard activity={session.exploreActivity} />
          </div>
        )}
        {step.explora && session.exploreInstructions && (
          <div className="card mb-6 p-6">
            <ol className="space-y-4">
              {session.exploreInstructions.map((text, i) => (
                <li key={i} className="flex gap-4">
                  <span className="bignum" style={{ color: 'var(--biome-accent)' }}>
                    {i + 1}
                  </span>
                  <p className="pt-1">
                    <T>{text}</T>
                  </p>
                </li>
              ))}
            </ol>
            {session.exploreMaterials && (
              <div className="mt-6 rule pt-4">
                <p className="kicker mb-2">{t('session.materials')}</p>
                <ul className="flex flex-wrap gap-2">
                  {session.exploreMaterials.map((m, i) => (
                    <li key={i} className="rounded-full bg-[var(--bg-soft)] border border-[var(--rule)] px-3 py-1 text-sm">
                      <T>{m}</T>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {session.exploreNote && (
              <p className="mt-5 text-sm italic text-[var(--muted)]">
                <T>{session.exploreNote}</T>
              </p>
            )}
          </div>
        )}

        {session.labVirtual && session.labVirtual.apartat === num && <LabVirtualCard lab={session.labVirtual} />}
        {appAqui && <SessionApp session={session} />}

        {numerat && graphicsBefore(num).length > 0 && (
          <div className="mb-6 grid gap-6">
            {graphicsBefore(num).map((g) => (
              <GraphicFigure key={g.id} g={g} />
            ))}
          </div>
        )}
        {numerat && theoryByApartat(num).length > 0 && (
          <div className="mb-6 space-y-5">
            {theoryByApartat(num).map((p, i) => (
              <TheoryCard key={p.id} point={p} index={i} figLabel={figLabelFor(p)} />
            ))}
          </div>
        )}
        {numerat && graphicsAfter(num).length > 0 && (
          <div className="mb-6 grid gap-6">
            {graphicsAfter(num).map((g) => (
              <GraphicFigure key={g.id} g={g} />
            ))}
          </div>
        )}

        {step.hints?.length > 0 && <Hint hints={step.hints} />}
        {numerat && <ApartatExtra extras={session.apartatExtras?.[num]} nivell={nivell} />}
      </section>
    )
  }

  const renderGuia = () => (
    <>
      {/* Repàs interactiu destacat a dalt de tot (p. ex. SA2·S6, sessió que no es va poder fer). */}
      {session.repasApp && <LabVirtualCard lab={session.repasApp} />}
      {renderGuiaMapa()}
      {guiaSteps.map(renderGuiaPas)}
      {/* Tancament d'unitat: quan es fa la prova, quan torna corregida i quan
          torna el producte amb la rúbrica. Només a la darrera sessió. */}
      {session.retorn && (
        <section className="pb-12">
          <SectionTitle>
            <T>{session.retorn.title}</T>
          </SectionTitle>
          <div className="card p-6">
            {session.retorn.intro && (
              <p className="mb-2">
                <T>{session.retorn.intro}</T>
              </p>
            )}
            <ConceptViz visual={{ kind: 'flow', items: session.retorn.steps }} />
            {session.retorn.note && (
              <p className="mt-4 text-sm italic text-[var(--muted)]">
                <T>{session.retorn.note}</T>
              </p>
            )}
          </div>
        </section>
      )}
      {(orfes.graphics.length > 0 || orfes.theory.length > 0) && (
        <section className="pb-12">
          <p className="kicker mb-4">📈 {t('session.graphicResources')}</p>
          <div className="grid gap-6">
            {orfes.theory.map((p, i) => (
              <TheoryCard key={p.id} point={p} index={i} />
            ))}
            {orfes.graphics.map((g) => (
              <GraphicFigure key={g.id} g={g} />
            ))}
          </div>
        </section>
      )}
    </>
  )

  return (
    <div className={`biome-${sa.biome}`}>
      {/* ── SECCIÓ 1 · ENGANXA ─────────────────────────────── */}
      <section className="relative">
        <BiomeImage
          src={session.engageImage}
          title={session.title}
          biome={sa.biome}
          className="h-72 md:h-[26rem] w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, var(--bg) 8%, transparent 75%)' }}
          aria-hidden="true"
        />
        <div className="absolute bottom-0 inset-x-0">
          <div className="mx-auto max-w-4xl px-4 pb-6">
            <p className="kicker" style={{ color: 'var(--biome-accent)' }}>
              {sa.id.toUpperCase()} · {t('sa.session')} {session.sessionNumber}
              {session.isFinalSession && <> · 🏁 {t('sa.finalSession')}</>}
              {session.isKeySession && <> · ★ {t('sa.keySession')}</>}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4">
        {/* Bandeau aula invertida */}
        {session.flippedReading && (
          <p className="mt-6 rounded-xl border border-[var(--rule-strong)] bg-[var(--surface)] px-5 py-3 text-sm">
            📚 <strong>{t('session.flippedReading')}:</strong> {session.flippedReading}
          </p>
        )}

        {/* L'ENGANXADA: la pregunta provocadora al principi de la sessió */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="py-10"
        >
          <p className="kicker mb-3" style={{ color: 'var(--biome-accent)' }}>👋 {t('session.comencem')}</p>
          {/* El títol és el mateix que el de la fitxa (curt). La pregunta
              provocadora, que és llarga, viu en una targeta acotada. */}
          <h1 className="text-4xl md:text-5xl leading-tight mb-5">
            <T>{session.title}</T>
          </h1>
          {session.engageQuestion && (
            <div className="mb-5 max-w-2xl rounded-2xl border border-[var(--rule-strong)] bg-[var(--surface)] p-5">
              <p className="kicker mb-1" style={{ color: 'var(--biome-accent)' }}>❓ {t('session.preguntaDia')}</p>
              <p className="text-xl leading-snug">
                <T>{session.engageQuestion}</T>
              </p>
            </div>
          )}
          {session.engageContext && (
            <p className="italic text-[var(--muted)] max-w-2xl">
              <T>{session.engageContext}</T>
            </p>
          )}
          {/* Repte inicial: el text informatiu dens que abans anava al títol de
              la sessió. El títol ha de ser un ganxo curt; el que cal explicar
              viu aquí, en una targeta pròpia, i mai al títol. */}
          {session.repteInicial && (
            <div className="mt-6 rounded-2xl border border-[var(--rule-strong)] bg-[var(--surface)] p-5">
              <p className="kicker mb-1" style={{ color: 'var(--biome-accent)' }}>🎯 {t('session.repteInicial')}</p>
              <p className="text-lg">
                <T>{session.repteInicial}</T>
              </p>
            </div>
          )}
          {session.engageChallenge && (
            <div
              className="mt-6 rounded-2xl border-s-4 p-5"
              style={{ borderInlineStartColor: 'var(--biome)', background: 'var(--bg-soft)' }}
            >
              <p className="kicker mb-1" style={{ color: 'var(--biome-accent)' }}>⚡ Provem-ho</p>
              <p className="text-lg">
                <T>{session.engageChallenge}</T>
              </p>
            </div>
          )}
          {session.engageVideo && (
            <div className="mt-6 rounded-2xl overflow-hidden border border-[var(--rule)]">
              <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
                {session.engageVideo.type === 'youtube' ? (
                  <iframe
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                    src={`https://www.youtube.com/embed/${session.engageVideo.youtubeId}?rel=0${
                      session.engageVideo.start ? `&start=${session.engageVideo.start}` : ''
                    }${session.engageVideo.end ? `&end=${session.engageVideo.end}` : ''}`}
                    title={session.engageVideo.title || t('session.comencem')}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    src={asset(session.engageVideo.src)}
                    controls
                    playsInline
                  />
                )}
              </div>
              {session.engageVideo.note && (
                <p className="px-4 py-2 text-xs text-[var(--muted)]" style={{ background: 'var(--bg-soft)' }}>
                  🎬 <T>{session.engageVideo.note}</T>
                </p>
              )}
            </div>
          )}
        </motion.section>

        {/* ── OBJECTIUS PER NIVELL + selector A/B/C ───────────── */}
        {session.levelObjectives && (
          <section className="pb-12">
            <div className="card p-6">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="kicker mb-1" style={{ color: 'var(--biome-accent)' }}>
                    🎯 {t('nivell.objectives')}
                  </p>
                  <p className="text-sm text-[var(--muted)]">{t('nivell.objectivesHint')}</p>
                </div>
                <NivellSelector />
              </div>
              <ul className="space-y-2">
                {(pickLevel(session.levelObjectives, nivell) || []).map((o, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1 text-[var(--biome-accent)]" aria-hidden="true">
                      ○
                    </span>
                    <p>
                      <T>{o}</T>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {session.guiaPerApartats ? renderGuia() : (<>
        {/* ── APARTAT 0 · IDEES PRÈVIES (abans de tocar teoria) ── */}
        {session.ideesPrevies && (
          <section className="pb-12">
            <ApartatHeader
              num="0"
              phase={apartatMeta['0']?.phase || 'engage'}
              title={apartatMeta['0']?.title || t('session.ideesPrevies')}
              time={apartatMeta['0']?.time}
            />
            <div className="card p-6">
              {session.ideesPrevies.startPoint && (
                <div
                  className="mb-6 rounded-xl border-s-4 p-4"
                  style={{ borderInlineStartColor: 'var(--biome)', background: 'var(--bg-soft)' }}
                >
                  <p className="kicker mb-1">🔗 {t('session.startPoint')}</p>
                  <p>
                    <T>{session.ideesPrevies.startPoint}</T>
                  </p>
                </div>
              )}
              <ol className="space-y-5">
                {session.ideesPrevies.prompts.map((p, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="bignum" style={{ color: 'var(--biome-accent)' }}>
                      {i + 1}
                    </span>
                    <p className="min-w-0 flex-1 pt-1">
                      <T>{p.text}</T>
                    </p>
                    {false && (
                        <div className="mt-3 flex min-h-[7rem] items-center justify-center rounded-xl border-2 border-dashed border-[var(--rule-strong)] text-sm text-[var(--muted)]">
                          {t('session.apartatFullRef', { n: '0' })}
                        </div>
                      )}
                    {false && (
                        // Inici de frase: només a NIVELL C (suport). B/A escriuen lliure.
                        <p className="mt-2 border-b border-[var(--rule-strong)] pb-1 text-[var(--muted)]">
                          {nivell === 'C' && p.starter ? p.starter : ' '}
                        </p>
                      )}
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-sm italic text-[var(--muted)]">
                {t('session.ideesPreviesNote')}
              </p>
            </div>
          </section>
        )}

        {/* ── APARTAT 1 · EXPLORA (l'app interactiva i les hipòtesis) ── */}
        {(session.exploreInstructions || session.appSrc) && (
          <section className="pb-12">
            {apartatMeta['1'] ? (
              <ApartatHeader
                num="1"
                phase={apartatMeta['1'].phase || 'explore'}
                title={apartatMeta['1'].title}
                time={apartatMeta['1'].time || session.exploreDuration}
              />
            ) : (
              <SectionTitle>{t('session.explore')}</SectionTitle>
            )}

            {/* Instruccions senzilles per projectar: Què / Qui / Temps + temporitzador */}
            {session.exploreActivity && (
              <div className="mb-8">
                <ActivityCard activity={session.exploreActivity} />
              </div>
            )}

            {session.labVirtual && session.labVirtual.apartat === '1' && (
              <LabVirtualCard lab={session.labVirtual} />
            )}

            {session.appSrc && (!session.appApartat || session.appApartat === '1') && (
              <SessionApp session={session} />
            )}

            {session.exploreInstructions && (
              <div className="card p-6">
                <ol className="space-y-4">
                  {session.exploreInstructions.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="bignum" style={{ color: 'var(--biome-accent)' }}>
                        {i + 1}
                      </span>
                      <p className="pt-1">
                        <T>{step}</T>
                      </p>
                    </li>
                  ))}
                </ol>
                {session.exploreMaterials && (
                  <div className="mt-6 rule pt-4">
                    <p className="kicker mb-2">{t('session.materials')}</p>
                    <ul className="flex flex-wrap gap-2">
                      {session.exploreMaterials.map((m, i) => (
                        <li
                          key={i}
                          className="rounded-full bg-[var(--bg-soft)] border border-[var(--rule)] px-3 py-1 text-sm"
                        >
                          <T>{m}</T>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {session.exploreNote && (
                  <p className="mt-5 text-sm italic text-[var(--muted)]">{session.exploreNote}</p>
                )}
              </div>
            )}

            {/* Figures de l'apartat 1 que han d'aparèixer a l'Explora (opt-in: `inExplora`) */}
            {graphicsByApartat('1').filter((g) => g.inExplora).length > 0 && (
              <div className="mt-6 grid gap-6">
                {graphicsByApartat('1').filter((g) => g.inExplora).map((g) => (
                  <GraphicFigure key={g.id} g={g} />
                ))}
              </div>
            )}

            {/* Moment epistèmic durant l'exploració (apartat 1 de la teoria) */}
            {exploreEpistemic.length > 0 && (
              <div className="mt-6 space-y-5">
                {exploreEpistemic.map((p, i) => (
                  <TheoryCard key={p.id} point={p} index={i} />
                ))}
              </div>
            )}
            <ApartatExtra extras={session.apartatExtras?.['1']} nivell={nivell} />
          </section>
        )}

        {/* ── APARTATS 2…N · LA TEORIA (vinculada als apartats del full) ── */}
        {hasApartats ? (
          theoryApartatNums.map((num) => (
            <section key={num} className="pb-12">
              <ApartatHeader
                num={num}
                phase={apartatMeta[num]?.phase || 'explica'}
                title={apartatMeta[num]?.title || t('session.explica')}
                time={apartatMeta[num]?.time}
              />
              {session.labVirtual && session.labVirtual.apartat === num && (
                <LabVirtualCard lab={session.labVirtual} />
              )}
              {session.appSrc && session.appApartat === num && <SessionApp session={session} />}
              {graphicsBefore(num).length > 0 && (
                <div className="mb-8 grid gap-6">
                  {graphicsBefore(num).map((g) => (
                    <GraphicFigure key={g.id} g={g} />
                  ))}
                </div>
              )}
              <div className="space-y-5">
                {theoryByApartat(num).map((p, i) => (
                  <TheoryCard key={p.id} point={p} index={i} />
                ))}
              </div>
              {graphicsAfter(num).length > 0 && (
                <div className="mt-8 grid gap-6">
                  {graphicsAfter(num).map((g) => (
                    <GraphicFigure key={g.id} g={g} />
                  ))}
                </div>
              )}
              <ApartatExtra extras={session.apartatExtras?.[num]} nivell={nivell} />
            </section>
          ))
        ) : (
          <section className="pb-12">
            <SectionTitle>{t('session.explica')}</SectionTitle>
            <div className="space-y-5">
              {session.theoryPoints.map((p, i) => (
                <TheoryCard key={p.id} point={p} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* App en un apartat sense teoria (p. ex. SA4·S2: app del cicle a
            l'apartat 3, quan l'enigma de la Laia ja està resolt, 04/10/2026) */}
        {hasApartats && session.appSrc && session.appApartat && session.appApartat !== '1' &&
          !theoryApartatNums.includes(session.appApartat) && (
          <section className="pb-12">
            <ApartatHeader
              num={session.appApartat}
              phase={apartatMeta[session.appApartat]?.phase || 'elabora'}
              title={apartatMeta[session.appApartat]?.title || t('session.explica')}
              time={apartatMeta[session.appApartat]?.time}
            />
            <SessionApp session={session} />
          </section>
        )}

        {/* Gràfiques no vinculades a cap apartat */}
        {looseGraphics.length > 0 && (
          <section className="pb-12">
            <p className="kicker mb-4">📈 {t('session.graphicResources')}</p>
            <div className="grid gap-6">
              {looseGraphics.map((g) => (
                <GraphicFigure key={g.id} g={g} />
              ))}
            </div>
          </section>
        )}

        {/* ── PISTES PER A LA FITXA (després de la teoria) ────── */}
        {session.fitxaGuide && (
          <section className="pb-12">
            <SectionTitle>{t('session.pistesTitle')}</SectionTitle>
            <p className="mb-6 text-[var(--muted)]">{t('session.pistesIntro')}</p>
            <FitxaGuide guide={session.fitxaGuide} />
          </section>
        )}

        </>)}

        {/* ── SECCIÓ 4 · ELABORA (materials i descàrregues) ───── */}
        <section className="pb-12">
          <SectionTitle>{t('session.elabora')}</SectionTitle>

          <div className="card p-6">
            <div className="flex flex-wrap gap-3">
              {fitxaUrl ? (
                <a
                  href={asset(fitxaUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[var(--purple-ink)] px-5 py-2.5 font-display font-semibold text-white hover:bg-[var(--purple-deep)] transition-colors"
                >
                  📄 {t('session.downloadFitxa')} (Nivell {nivell})
                </a>
              ) : session.noFitxa ? null : (
                <span className="rounded-xl border border-[var(--rule-strong)] px-5 py-2.5 text-[var(--muted)]">
                  📄 {t('session.fitxaAtClass')}
                </span>
              )}
              {session.rubricUrl && (
                <a
                  href={asset(session.rubricUrl)}
                  className="rounded-xl bg-[var(--purple-ink)] px-5 py-2.5 font-display font-semibold text-white hover:bg-[var(--purple-deep)] transition-colors"
                  download
                >
                  ⬇ {t('session.downloadRubrica')}
                </a>
              )}
              {session.teoriaPdfUrl ? (
                <a
                  href={asset(session.teoriaPdfUrl)}
                  className="rounded-xl bg-[var(--purple-ink)] px-5 py-2.5 font-display font-semibold text-white hover:bg-[var(--purple-deep)] transition-colors"
                  download
                >
                  ⬇ {t('session.downloadTeoria')}
                </a>
              ) : (
                <span className="rounded-xl border border-dashed border-[var(--rule-strong)] px-5 py-2.5 text-[var(--muted)]">
                  ⏳ {t('session.teoriaSoon')}
                </span>
              )}
            </div>
            {session.sessionMaterials && session.sessionMaterials.length > 0 && (
              <div className="mt-6 rule pt-4">
                <p className="kicker mb-2">{t('session.physicalMaterials')}</p>
                <ul className="space-y-2">
                  {session.sessionMaterials.map((m, i) => (
                    <li key={m.id || i} className="text-sm">
                      {m.url ? (
                        <a
                          href={asset(m.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[var(--purple-ink)] underline hover:text-[var(--purple-deep)]"
                        >
                          📎 <T>{m.title || m.name}</T>
                        </a>
                      ) : (
                        <span className="font-semibold">
                          📎 <T>{m.title || m.name}</T>
                        </span>
                      )}
                      {m.who && (
                        <span className="text-[var(--muted)]">
                          {' '}
                          — <T>{m.who}</T>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {session.elaborateNote && (
              <p className="mt-5 italic text-[var(--muted)]">
                <T>{session.elaborateNote}</T>
              </p>
            )}
          </div>
        </section>

        {/* ── SECCIÓ 5 · EXIT TIQUET ───────────────────────── */}
        {/* noExitTicket (25/11/2026): sessions de tancament (presentacions + prova) sense full de sortida. */}
        {!session.noExitTicket && (
        <section className="pb-12">
          <SectionTitle>{t('session.exitTicket')}</SectionTitle>
          {session.exitTicketNote && (
            <p className="mb-4 italic text-[var(--muted)]">{session.exitTicketNote}</p>
          )}
          {/* exitTicketType 'form' (28/08): l'avaluacio de la sessio es un formulari
              Google que es respon A CLASSE. Es comporta com 'paper' (no es publiquen
              les preguntes aqui), pero la nota que es mostra no diu «en paper», que
              seria fals. */}
          {/* A classe l'exit tiquet es fa SEMPRE en paper (B/C). El formulari online
              viu nomes a la seccio 7 «Has faltat a classe?». */}
          <p className="card px-5 py-4">
            ✏️ {t(session.exitTicketType === 'form'
              ? 'session.exitFormNote'
              : 'session.exitPaperNote')}
          </p>
        </section>
        )}

        {/* Estructura informe (SA2 S7) */}
        {session.reportStructure && (
          <section className="pb-12">
            <SectionTitle>{session.reportStructure.title}</SectionTitle>
            <div className="card p-6">
              <div className="grid gap-4 md:grid-cols-2 mb-6">
                <div className="rounded-xl bg-[var(--bg-soft)] p-4">
                  <p className="kicker mb-1">{t('session.roleA')}</p>
                  <p className="text-sm">{session.reportStructure.roles.A}</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-soft)] p-4">
                  <p className="kicker mb-1">{t('session.roleB')}</p>
                  <p className="text-sm">{session.reportStructure.roles.B}</p>
                </div>
              </div>
              <ol className="space-y-2">
                {session.reportStructure.sections.map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-[var(--biome-accent)] font-display font-bold">•</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ── SECCIÓ 6 · FEINA A CASA ──────────────────────── */}
        <section className="pb-12">
          <SectionTitle>{t('session.homework')}</SectionTitle>
          <div className="card p-6 space-y-4">
            {session.deliverables && (
              <div className="rounded-xl border border-[var(--rule-strong)] bg-[var(--surface-2)] p-4">
                <p className="kicker mb-2">📦 {t('session.deliverables')}</p>
                <ul className="space-y-1">
                  {session.deliverables.map((d, i) => (
                    <li key={i}>
                      <strong><T>{d.name}</T></strong>
                      {d.note && (
                        <span className="text-[var(--muted)]">
                          {' '}— <T>{d.note}</T>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {session.homework?.description && session.homework.description !== 'Cap.' ? (
              <>
                <p className="text-lg">
                  <T>{session.homework.description}</T>
                </p>
                {session.homework.secondTask && (
                  <p>
                    <strong>{t('homework.also')}:</strong> <T>{session.homework.secondTask}</T>
                  </p>
                )}
                {session.homework.extraTasks?.map((task, i) => (
                  <p key={i}>
                    <strong>{t('homework.also')}:</strong> <T>{task}</T>
                  </p>
                ))}
                {session.homework.note && (
                  <p className="italic text-[var(--orange)]">
                    ⚠️ <T>{session.homework.note}</T>
                  </p>
                )}
                {session.homework.reading && <ReadingCard reading={session.homework.reading} />}
              </>
            ) : (
              <p className="text-[var(--muted)]">
                {session.homework?.description === 'Cap.'
                  ? session.homework.description + ' ' + (session.homework.note || '')
                  : t('homework.none')}
              </p>
            )}
            {session.homework?.readingNext && (
              <div className="mt-4 rounded-xl border border-[var(--border)] p-4">
                <p className="font-semibold">📖 <T>{session.homework.readingNext.text}</T></p>
                <p className="mt-2 flex flex-wrap gap-3">
                  <a className="underline" href={session.homework.readingNext.pdfUrl} target="_blank" rel="noreferrer">Lectura (PDF)</a>
                  {session.homework.readingNext.easyUrl && (
                    <a className="underline" href={session.homework.readingNext.easyUrl} target="_blank" rel="noreferrer">Lectura versió fàcil (PDF)</a>
                  )}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ── SECCIÓ 7 · HAS FALTAT? ───────────────────────── */}
        <section className="pb-12">
          <Accordion title={`🏠 ${t('session.recovery')}`} defaultOpen={false}>
            <p className="kicker mb-4">{t('session.recoverySteps')}</p>
            <ol className="space-y-4">
              {session.recoveryInstructions.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="bignum" style={{ color: 'var(--biome-accent)' }}>
                    {i + 1}
                  </span>
                  <p className="pt-1">
                    <T>{step}</T>
                  </p>
                </li>
              ))}
            </ol>
            {session.recoveryLinks?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {session.recoveryLinks.map((l, i) => (
                  <a
                    key={i}
                    href={asset(l.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border-2 border-dashed px-5 py-2.5 font-display font-semibold transition-opacity hover:opacity-80"
                    style={{ borderColor: 'var(--orange)', color: 'var(--orange)' }}
                  >
                    {l.icon || '🧪'} <T>{l.label}</T> ↗
                  </a>
                ))}
              </div>
            )}
            {/* exitTicketConfidential (27/08): si el full de sortida es SUMATIU, no se'n
                publiquen les preguntes; qui hagi faltat el fa presencialment. */}
            {session.exitTicketQuestions?.length > 0 && (
              <div className="mt-6">
                {session.exitTicketConfidential ? (
                  <p className="card px-5 py-4 italic text-[var(--muted)]">
                    🔒 <T>{session.exitTicketConfidentialNote}</T>
                  </p>
                ) : (
                  <Accordion title={t('session.exitOnlineAccordion')}>
                    <ExitTicketForm session={session} />
                  </Accordion>
                )}
              </div>
            )}
          </Accordion>
        </section>

        {/* Competències i OA de la sessió */}
        <section className="pb-10 flex flex-wrap gap-2">
          {session.oaLinks.map((oa) => (
            <span
              key={oa}
              className="rounded-full px-3 py-1 text-xs font-semibold text-white"
              style={{ background: 'var(--biome)' }}
            >
              {oa}
            </span>
          ))}
          {session.competencies.map((ce) => {
            const c = getCompetency(ce)
            return (
              <span
                key={ce}
                className="rounded-full border border-[var(--rule-strong)] px-3 py-1 text-xs text-[var(--muted)]"
                title={c.name}
              >
                {c.emoji} {ce}
              </span>
            )
          })}
        </section>

        {/* Navegació prev / següent */}
        <nav className="rule flex items-center justify-between gap-4 py-6 pb-10">
          <Link to={`/sa/${sa.id}`} className="text-[var(--purple)] hover:underline text-sm">
            ← {t('session.backToSA')}
          </Link>
          <div className="flex gap-3">
            {prev && (
              <Link
                to={`/sa/${sa.id}/${prev.id}`}
                className="rounded-xl border border-[var(--rule-strong)] px-4 py-2 text-sm hover:border-[var(--biome-accent)] transition-colors"
              >
                ← {t('session.prevSession')}
              </Link>
            )}
            {next && (
              <Link
                to={`/sa/${sa.id}/${next.id}`}
                className="rounded-xl border border-[var(--rule-strong)] px-4 py-2 text-sm hover:border-[var(--biome-accent)] transition-colors"
              >
                {t('session.nextSession')} →
              </Link>
            )}
          </div>
        </nav>
      </div>
    </div>
  )
}
