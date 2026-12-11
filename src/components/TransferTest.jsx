import { Fragment, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import T from '../translate/T.jsx'
import Hint from './Hint.jsx'
import { Figura, Grafic } from './AvalFigures.jsx'
import { permutacioEstable } from '../utils.js'

// Test de transferència: cas pràctic amb context NOU (diferent del de la
// prova) per comprovar que l'alumne infereix i no només recorda.
// Dona feedback orientador per opció, sense puntuar com una nota.
export default function TransferTest({ test, onChange }) {
  const [answers, setAnswers] = useState({})

  // Ordre de presentació de cada pregunta. Es calcula un sol cop per test.
  // Cada element és l'índex ORIGINAL de l'opció dins de `q.options`, que és
  // el que es desa a `answers` i el que es compara amb `q.correct`: així la
  // barreja és només visual i no cal tocar cap dada dels `avaluacio.js`.
  const ordres = useMemo(() => {
    const m = {}
    for (const q of test?.questions ?? []) {
      m[q.id] = permutacioEstable(q.id + '|' + (q.text ?? ''), q.options.length)
    }
    return m
  }, [test])

  if (!test?.questions?.length) return null

  const choose = (qid, oi) => {
    if (answers[qid] === oi) return
    const next = { ...answers, [qid]: oi }
    setAnswers(next)
    // El PDF ha de portar també el resultat del test, no només la
    // checklist: per això l'estat puja cap a SAAvaluacioPage.
    onChange?.(
      test.questions.map((q) => ({
        id: q.id,
        text: q.text,
        chosen: next[q.id] === undefined ? null : q.options[next[q.id]],
        correct: q.options[q.correct],
        ok: next[q.id] === q.correct
      }))
    )
  }

  const answered = Object.keys(answers).length
  const correct = test.questions.filter((q) => answers[q.id] === q.correct).length

  return (
    <div className="space-y-5">
      <div
        className="rounded-xl border-s-4 bg-[var(--surface-2)] p-4"
        style={{ borderInlineStartColor: 'var(--biome-accent)' }}
      >
        <p className="kicker mb-1">🧪 Posa't a prova amb un cas nou</p>
        <p>
          <T>{test.context}</T>
        </p>
      </div>


      {test.questions.map((q, i) => {
        const chosen = answers[q.id]
        const isAnswered = chosen !== undefined
        const isCorrect = chosen === q.correct
        // El cas només es presenta a la primera pregunta que en penja.
        const cas = test.casos?.find((c) => c.id === q.cas)
        const obreCas = cas && test.questions[i - 1]?.cas !== q.cas
        return (
          <Fragment key={q.id}>
            {obreCas && (
              <section className="pt-2">
                <p className="kicker mb-1">Cas {test.casos.indexOf(cas) + 1}</p>
                <h3 className="mb-2 font-display text-xl font-bold leading-snug">
                  <T>{cas.titol}</T>
                </h3>
                <p>
                  <T>{cas.text}</T>
                </p>
                <Figura src={cas.img} alt={cas.alt} caption={cas.caption} maxW={cas.maxW} />
              </section>
            )}
          <div className="card p-5">
            <p className="mb-3 flex gap-3">
              <span className="bignum">{i + 1}</span>
              <span className="pt-1.5">
                <T>{q.text}</T>
              </span>
            </p>
            <Figura {...q.figure} />
            <Grafic chart={q.chart} />
            {!isAnswered && q.hints?.length > 0 && (
              <div className="mb-3">
                <Hint hints={q.hints} />
              </div>
            )}
            <div className="space-y-2">
              {(ordres[q.id] ?? q.options.map((_, k) => k)).map((oi, pos) => {
                const opt = q.options[oi]
                let stateCls = 'border-[var(--rule)] hover:border-[var(--purple-deep)]'
                if (isAnswered && oi === q.correct) {
                  stateCls = 'border-[#3e7c4f] bg-[rgba(62,124,79,0.14)]'
                } else if (isAnswered && oi === chosen) {
                  stateCls = 'border-[#8b1a1a] bg-[rgba(139,26,26,0.14)]'
                }
                return (
                  <button
                    key={oi}
                    onClick={() => choose(q.id, oi)}
                    disabled={isAnswered}
                    className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2 text-start transition-colors ${stateCls} ${
                      isAnswered ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span className="font-display font-bold text-[var(--muted)]">
                      {String.fromCharCode(97 + pos)})
                    </span>
                    <span>
                      <T>{opt}</T>
                    </span>
                    {isAnswered && oi === q.correct && <span className="ms-auto">✓</span>}
                    {isAnswered && oi === chosen && oi !== q.correct && (
                      <span className="ms-auto">✗</span>
                    )}
                  </button>
                )
              })}
            </div>
            <AnimatePresence>
              {isAnswered && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className={`mt-3 rounded-xl px-4 py-3 text-sm ${
                    isCorrect
                      ? 'bg-[rgba(62,124,79,0.14)]'
                      : 'bg-[rgba(238,141,58,0.1)]'
                  }`}
                >
                  {/* Hi ha retorns que ja comencen per «Molt bé»: no ho diem dos cops. */}
                  <strong>
                    {isCorrect
                      ? /^molt bé/i.test(q.feedback.correct)
                        ? '✓ '
                        : '✓ Molt bé. '
                      : '↻ Repensa-ho. '}
                  </strong>
                  <T>{isCorrect ? q.feedback.correct : q.feedback.wrong}</T>
                </motion.p>
              )}
            </AnimatePresence>
            {/* Una figura que desvetllaria la resposta només surt després de contestar. */}
            {isAnswered && q.figuraFeedback && <Figura {...q.figuraFeedback} />}
          </div>
          </Fragment>
        )
      })}

      {answered === test.questions.length && (
        <p className="card p-4 text-center font-display text-lg">
          Has encertat <span className="text-[var(--biome-accent)] font-bold">{correct}</span> de{' '}
          {test.questions.length}.{' '}
          {correct === test.questions.length
            ? 'Domines la transferència: vas preparat/da! 🎉'
            : 'Repassa els casos que has fallat amb les pistes i torna-hi.'}
        </p>
      )}
    </div>
  )
}
