import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Check,
  Download,
  RotateCcw,
  Share2,
} from 'lucide-react'
import { FactionCrest } from './components/FactionCrest'
import {
  FACTION_PROFILES,
  QUIZ_QUESTIONS,
  UI_COPY,
  type FactionId,
  type Language,
  type QuizChoice,
} from './data/quizData'
import {
  buildShuffledChoicesMap,
  calculateVerdict,
} from './utils/quizLogic'
import { generateVerdictCardBlob } from './utils/shareCard'

type Screen = 'landing' | 'quiz' | 'verdict'

const ROMAN_NUMERALS = ['I', 'II', 'III'] as const

export default function App() {
  const [lang, setLang] = useState<Language>('th')
  const [screen, setScreen] = useState<Screen>('landing')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isStepTransitioning, setIsStepTransitioning] = useState(false)
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null)
  const [exitState, setExitState] = useState<'none' | 'screen'>('none')
  const [barsReady, setBarsReady] = useState(false)
  const [answers, setAnswers] = useState<Record<number, FactionId>>({})
  const [shuffledChoices, setShuffledChoices] = useState<
    Record<number, QuizChoice[]>
  >(() => buildShuffledChoicesMap())
  const [imageActionStatus, setImageActionStatus] = useState<
    'idle' | 'busy-share' | 'busy-save' | 'copied' | 'saved' | 'error'
  >('idle')
  const transitionTimerRef = useRef<number | null>(null)
  const leavingTimerRef = useRef<number | null>(null)
  const tapLockRef = useRef(false)
  const mainHeadingRef = useRef<HTMLHeadingElement | null>(null)

  const currentQuestion = QUIZ_QUESTIONS[currentIndex]
  const totalQuestions = QUIZ_QUESTIONS.length

  const verdict = useMemo(
    () => (screen === 'verdict' ? calculateVerdict(answers) : null),
    [screen, answers],
  )

  useEffect(() => {
    document.documentElement.lang = lang
    if (screen === 'landing') {
      document.title =
        lang === 'th'
          ? 'บททดสอบจิตวิญญาณ Faction | PoE 2: Conquerors of Wraeclast'
          : 'Faction Spirit Trial | PoE 2: Conquerors of Wraeclast'
    } else if (screen === 'quiz') {
      document.title =
        lang === 'th'
          ? `ข้อที่ ${currentIndex + 1}/${totalQuestions} | PoE 2 Faction Trial`
          : `Trial ${currentIndex + 1}/${totalQuestions} | PoE 2 Faction Trial`
    } else if (verdict) {
      const winnerName = FACTION_PROFILES[verdict.winner].name[lang]
      document.title =
        lang === 'th'
          ? `คำตัดสิน: ${winnerName} | PoE 2 Faction Trial`
          : `Verdict: ${winnerName} | PoE 2 Faction Trial`
    }
  }, [lang, screen, currentIndex, totalQuestions, verdict])

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current)
      }
      if (leavingTimerRef.current !== null) {
        window.clearTimeout(leavingTimerRef.current)
      }
    }
  }, [])

  // Trigger smooth percentage bar fill after Verdict mounts
  useEffect(() => {
    if (screen !== 'verdict') {
      setBarsReady(false)
      return
    }
    const raf = window.requestAnimationFrame(() => {
      setBarsReady(true)
    })
    return () => window.cancelAnimationFrame(raf)
  }, [screen])

  const runScreenTransition = (delayMs: number, callback: () => void) => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current)
    }
    setExitState('screen')
    transitionTimerRef.current = window.setTimeout(() => {
      callback()
      setExitState('none')
      transitionTimerRef.current = null
    }, delayMs)
  }

  const triggerQuestionFade = (fromIndex: number, toIndex: number) => {
    if (leavingTimerRef.current !== null) {
      window.clearTimeout(leavingTimerRef.current)
    }
    setLeavingIndex(fromIndex)
    setIsStepTransitioning(true)
    setCurrentIndex(toIndex)

    leavingTimerRef.current = window.setTimeout(() => {
      setLeavingIndex(null)
      leavingTimerRef.current = null
    }, 240)
  }

  const goToLanding = () => {
    if (screen === 'landing') return
    tapLockRef.current = false
    setLeavingIndex(null)
    runScreenTransition(200, () => {
      setScreen('landing')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const startQuiz = () => {
    tapLockRef.current = false
    setLeavingIndex(null)
    runScreenTransition(200, () => {
      setShuffledChoices(buildShuffledChoicesMap())
      setAnswers({})
      setCurrentIndex(0)
      setIsStepTransitioning(false)
      setImageActionStatus('idle')
      setScreen('quiz')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const handleSelectChoice = (faction: FactionId) => {
    if (tapLockRef.current) return
    tapLockRef.current = true

    const fromIndex = currentIndex
    const qId = currentQuestion.id
    setAnswers((prev) => ({ ...prev, [qId]: faction }))

    if (fromIndex + 1 < totalQuestions) {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current)
      }
      // Brief tactile highlight before cross-fading to next question
      transitionTimerRef.current = window.setTimeout(() => {
        tapLockRef.current = false
        triggerQuestionFade(fromIndex, fromIndex + 1)
        transitionTimerRef.current = null
      }, 90)
    } else {
      runScreenTransition(210, () => {
        tapLockRef.current = false
        setLeavingIndex(null)
        setScreen('verdict')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
    }
  }

  const handleBack = () => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current)
      transitionTimerRef.current = null
    }
    tapLockRef.current = false
    if (currentIndex > 0) {
      triggerQuestionFade(currentIndex, currentIndex - 1)
    } else {
      goToLanding()
    }
  }

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const canUseNativeFileShare = () => {
    if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) {
      return false
    }
    try {
      const probe = new File([new Uint8Array(1)], 'probe.png', {
        type: 'image/png',
      })
      return navigator.canShare({ files: [probe] })
    } catch {
      return false
    }
  }

  const isImageBusy =
    imageActionStatus === 'busy-share' || imageActionStatus === 'busy-save'

  const handleShareImage = async () => {
    if (!verdict || isImageBusy) return
    setImageActionStatus('busy-share')

    try {
      const blob = await generateVerdictCardBlob(verdict, lang)
      const filename = `poe2-faction-${verdict.winner}.png`
      const file = new File([blob], filename, { type: 'image/png' })

      // 1. Mobile / supported browsers: open native OS image share sheet
      if (canUseNativeFileShare()) {
        try {
          await navigator.share({
            files: [file],
            title: `${FACTION_PROFILES[verdict.winner].name[lang]} | PoE 2 Faction Trial`,
          })
          setImageActionStatus('idle')
          return
        } catch (err) {
          if (err instanceof Error && err.name === 'AbortError') {
            setImageActionStatus('idle')
            return
          }
          // Fall through to clipboard/download if share failed
        }
      }

      // 2. Desktop browsers: copy PNG directly to clipboard (ready to paste in Discord/Reddit)
      if (
        typeof ClipboardItem !== 'undefined' &&
        navigator.clipboard?.write
      ) {
        try {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob }),
          ])
          setImageActionStatus('copied')
          window.setTimeout(() => setImageActionStatus('idle'), 2600)
          return
        } catch {
          // Fall through to PNG download if clipboard image write is blocked
        }
      }

      // 3. Universal fallback: download PNG directly
      triggerDownload(blob, filename)
      setImageActionStatus('saved')
      window.setTimeout(() => setImageActionStatus('idle'), 2600)
    } catch {
      setImageActionStatus('error')
    }
  }

  const handleDownloadImage = async () => {
    if (!verdict || isImageBusy) return
    setImageActionStatus('busy-save')
    try {
      const blob = await generateVerdictCardBlob(verdict, lang)
      triggerDownload(blob, `poe2-faction-${verdict.winner}.png`)
      setImageActionStatus('saved')
      window.setTimeout(() => setImageActionStatus('idle'), 2600)
    } catch {
      setImageActionStatus('error')
    }
  }

  const winnerProfile = verdict ? FACTION_PROFILES[verdict.winner] : null

  return (
    <div className="relative flex min-h-dvh flex-col text-[#ece3d5]">
      {/* Header */}
      <header className="border-b border-[#3a2f22] bg-[#0b0908] px-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3">
          <button
            type="button"
            onClick={goToLanding}
            className="group flex min-h-[44px] min-w-0 items-center text-left"
          >
            <span className="flex min-w-0 flex-col">
              <span className="font-display truncate text-[11px] font-semibold tracking-[0.06em] text-[#e6c88a] transition-colors group-hover:text-[#f8e6bd] sm:text-sm sm:tracking-[0.14em]">
                WRAECLAST TRIAL
              </span>
              <span className="hidden text-[11px] tracking-[0.08em] text-[#a69884] sm:block">
                {UI_COPY.brandSub[lang]}
              </span>
            </span>
          </button>

          {/* Bilingual Toggle (44px min tap targets) */}
          <div
            role="group"
            aria-label="Language switch"
            className="flex shrink-0 items-center border border-[#4a3c2d] bg-[#130f0c]"
          >
            <button
              type="button"
              aria-pressed={lang === 'th'}
              onClick={() => setLang('th')}
              className={`min-h-[44px] min-w-[44px] px-2.5 text-xs font-semibold tracking-wider transition-colors ${
                lang === 'th'
                  ? 'bg-[#3d2e1b] text-[#f5dfb1]'
                  : 'text-[#bdb09d] hover:text-[#ece3d5]'
              }`}
            >
              TH
            </button>
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
              className={`min-h-[44px] min-w-[44px] px-2.5 text-xs font-semibold tracking-wider transition-colors ${
                lang === 'en'
                  ? 'bg-[#3d2e1b] text-[#f5dfb1]'
                  : 'text-[#bdb09d] hover:text-[#ece3d5]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`mx-auto flex w-full max-w-4xl flex-1 flex-col justify-start overflow-x-clip px-4 pt-5 pb-8 sm:px-6 sm:py-12 ${
          screen === 'quiz' ? '' : 'sm:justify-center'
        }`}
      >
        {/* ================= LANDING SCREEN ================= */}
        {screen === 'landing' && (
          <section
            className={`poe-stage-transition animate-enter mx-auto w-full max-w-3xl text-center ${
              exitState === 'screen' ? 'poe-stage-exiting' : ''
            }`}
          >
            {/* Official Conquerors of Wraeclast Logo (LCP hero image: eager + fetchPriority="high") */}
            <div className="mb-3.5 flex justify-center sm:mb-5">
              <img
                src="/assets/conquerors-logo.png"
                alt="Path of Exile 2: Conquerors of Wraeclast"
                width={760}
                height={270}
                fetchPriority="high"
                className="h-[72px] w-auto max-w-full object-contain sm:h-28 md:h-32"
              />
            </div>

            <h1
              ref={mainHeadingRef}
              className="font-display mx-auto max-w-2xl text-[clamp(1.65rem,6.6vw,3rem)] leading-tight font-bold tracking-wide text-[#f4ead8] sm:leading-[1.16]"
            >
              {UI_COPY.landingTitle[lang]}
            </h1>

            <div className="poe-divider mx-auto my-4 max-w-xs sm:my-5 sm:max-w-md" />

            <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-[#bdb09d] sm:text-lg">
              {UI_COPY.landingSubtitle[lang]}
            </p>

            {/* Three Official Faction Stronghold Cards */}
            <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-2.5 sm:mt-8 sm:gap-5">
              {(['karui', 'ezomyte', 'maraketh'] as const).map((id) => {
                const f = FACTION_PROFILES[id]
                return (
                  <figure
                    key={id}
                    className="relative m-0 min-w-0 transition-transform duration-300 ease-out sm:hover:-translate-y-1"
                  >
                    <FactionCrest
                      faction={id}
                      variant="card"
                      className="aspect-[2/3] w-full"
                      label={`${f.name[lang]} (${f.stronghold[lang]})`}
                    />
                    <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 px-1.5 pb-2 pt-6 text-center sm:px-2 sm:pb-2.5 sm:pt-8">
                      <p className="font-display text-[11px] font-bold tracking-[0.1em] text-[#f4ead8] uppercase sm:text-sm sm:tracking-[0.12em]">
                        {f.name[lang]}
                      </p>
                      <p className="hidden text-[11px] tracking-[0.06em] text-[#d5c5ab] sm:block">
                        {f.stronghold[lang]}
                      </p>
                    </figcaption>
                  </figure>
                )
              })}
            </div>

            {/* Primary CTA (full-width thumb button on phones) */}
            <div className="mt-6 flex justify-center sm:mt-8">
              <button
                type="button"
                onClick={startQuiz}
                className="poe-btn-primary font-display inline-flex min-h-[52px] w-full max-w-xs items-center justify-center px-8 py-3.5 text-base font-semibold tracking-[0.12em] uppercase sm:w-auto sm:max-w-none sm:px-10"
              >
                {UI_COPY.startCta[lang]}
              </button>
            </div>
          </section>
        )}

        {/* ================= QUIZ SCREEN ================= */}
        {screen === 'quiz' && currentQuestion && (
          <section
            className={`poe-stage-transition mx-auto w-full max-w-2xl ${
              exitState === 'screen' ? 'poe-stage-exiting' : ''
            }`}
          >
            {/* Sleek Atlas Progress Bar (persists smoothly across questions) */}
            <div className="mb-5 sm:mb-7">
              <div className="mb-2.5 flex items-center justify-between text-xs tracking-[0.12em] uppercase sm:mb-3">
                <span className="font-display font-medium text-[#d8c4a0]">
                  {UI_COPY.questionCounter[lang]} {currentIndex + 1}{' '}
                  {UI_COPY.of[lang]} {totalQuestions}
                </span>
                <span className="font-display text-[#bdb09d] tabular-nums">
                  {Math.round(((currentIndex + 1) / totalQuestions) * 100)}%
                </span>
              </div>

              <div
                role="progressbar"
                aria-label={
                  lang === 'th' ? 'ความคืบหน้าแบบทดสอบ' : 'Quiz progress'
                }
                aria-valuemin={1}
                aria-valuemax={totalQuestions}
                aria-valuenow={currentIndex + 1}
                className="relative h-1.5 w-full border border-[#52422e] bg-[#0c0a08]"
              >
                <div
                  className="relative h-full bg-gradient-to-r from-[#8c6632] via-[#d4ab60] to-[#fff0c4] transition-[width] duration-500 ease-out"
                  style={{
                    width: `${((currentIndex + 1) / totalQuestions) * 100}%`,
                  }}
                >
                  <span aria-hidden="true" className="poe-progress-spark" />
                </div>
              </div>
            </div>

            {/* Persistent Question Plaque (frame locked in place, only text cross-fades) */}
            <div className="poe-question-frame mb-4 sm:mb-6">
              <div className="poe-question-inner flex min-h-[156px] flex-col justify-center overflow-hidden px-5 py-5 sm:min-h-[196px] sm:px-9 sm:py-8">
                {/* Subtle celestial Atlas compass watermark (decorative) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 180"
                  className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 opacity-[0.12] sm:-right-8 sm:h-48 sm:w-48"
                  fill="none"
                >
                  <circle cx="90" cy="90" r="68" stroke="#e6c88a" strokeWidth="0.8" />
                  <circle cx="90" cy="90" r="46" stroke="#c9a563" strokeWidth="0.6" strokeDasharray="3 4" />
                  <path d="M90 12V168M12 90H168" stroke="#e6c88a" strokeWidth="0.7" />
                  <path d="M90 54L96 84L126 90L96 96L90 126L84 96L54 90L84 84Z" fill="#e6c88a" fillOpacity="0.45" />
                </svg>

                <div className="relative grid">
                  {leavingIndex !== null && QUIZ_QUESTIONS[leavingIndex] && (() => {
                    const leavingQ = QUIZ_QUESTIONS[leavingIndex]
                    return (
                      <div
                        key={`leaving-q-${leavingQ.id}`}
                        aria-hidden="true"
                        className="animate-fade-out pointer-events-none col-start-1 row-start-1"
                      >
                        <div className="mb-3 inline-flex flex-col sm:mb-4">
                          <p className="font-display inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] text-[#d6bc8b] uppercase sm:text-xs sm:tracking-[0.14em]">
                            <span className="inline-block h-1.5 w-1.5 rotate-45 border border-[#e6c88a]" />
                            <span>{leavingQ.tag[lang]}</span>
                          </p>
                          <span className="mt-1.5 h-px w-full bg-gradient-to-r from-[#c9a563]/70 to-transparent" />
                        </div>
                        <p className="font-display text-[clamp(1.18rem,4.6vw,1.625rem)] leading-snug font-semibold text-[#f7eee0]">
                          {leavingQ.prompt[lang]}
                        </p>
                      </div>
                    )
                  })()}

                  <div
                    key={`active-q-${currentQuestion.id}`}
                    className={`col-start-1 row-start-1 ${
                      isStepTransitioning ? 'animate-fade-in' : ''
                    }`}
                  >
                    <div className="mb-3 inline-flex flex-col sm:mb-4">
                      <p className="font-display inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] text-[#d6bc8b] uppercase sm:text-xs sm:tracking-[0.14em]">
                        <span
                          aria-hidden="true"
                          className="inline-block h-1.5 w-1.5 rotate-45 border border-[#e6c88a]"
                        />
                        <span>{currentQuestion.tag[lang]}</span>
                      </p>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-px w-full bg-gradient-to-r from-[#c9a563]/70 to-transparent"
                      />
                    </div>

                    <h1
                      ref={mainHeadingRef}
                      className="font-display text-[clamp(1.18rem,4.6vw,1.625rem)] leading-snug font-semibold text-[#f7eee0]"
                    >
                      {currentQuestion.prompt[lang]}
                    </h1>
                  </div>
                </div>
              </div>
            </div>

            {/* Dual-Layer Cross-Fade Choices Stage */}
            <div className="grid min-h-[268px] sm:min-h-[280px]">
              {leavingIndex !== null && QUIZ_QUESTIONS[leavingIndex] && (() => {
                const leavingQ = QUIZ_QUESTIONS[leavingIndex]
                return (
                  <div
                    key={`leaving-c-${leavingQ.id}`}
                    aria-hidden="true"
                    className="animate-fade-out pointer-events-none col-start-1 row-start-1 flex flex-col gap-3 sm:gap-4"
                  >
                    {(shuffledChoices[leavingQ.id] ?? leavingQ.choices).map(
                      (choice, idx) => {
                        const wasSelected = answers[leavingQ.id] === choice.faction
                        return (
                          <div
                            key={choice.id}
                            data-selected={wasSelected}
                            className="poe-choice-plaque"
                          >
                            <span className="poe-choice-plaque-inner">
                              <span
                                className={`poe-medallion font-display text-xs font-bold tracking-wider sm:text-sm ${
                                  wasSelected ? 'text-[#fff1cc]' : 'text-[#e2c690]'
                                }`}
                              >
                                {ROMAN_NUMERALS[idx]}
                              </span>
                              <span className="min-w-0 flex-1 text-[15px] leading-relaxed text-[#ece3d5] sm:text-base">
                                {choice.text[lang]}
                              </span>
                              <span
                                className={`mt-2 ml-0.5 h-2 w-2 shrink-0 rotate-45 border sm:mt-0 sm:ml-1 ${
                                  wasSelected
                                    ? 'border-[#f5d896] bg-[#e6c072]'
                                    : 'border-[#8f7858]'
                                }`}
                              />
                            </span>
                          </div>
                        )
                      },
                    )}
                  </div>
                )
              })()}

              <div
                key={`active-c-${currentQuestion.id}`}
                className={`col-start-1 row-start-1 flex flex-col gap-3 sm:gap-4 ${
                  isStepTransitioning ? 'animate-fade-in' : 'animate-enter'
                }`}
              >
                {(shuffledChoices[currentQuestion.id] ?? currentQuestion.choices).map(
                  (choice, idx) => {
                    const isSelected =
                      answers[currentQuestion.id] === choice.faction
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        data-selected={isSelected}
                        aria-pressed={isSelected}
                        onClick={() => handleSelectChoice(choice.faction)}
                        className="poe-choice-plaque group"
                      >
                        <span className="poe-choice-plaque-inner">
                          {/* Double-ring compass medallion */}
                          <span
                            aria-hidden="true"
                            className={`poe-medallion font-display text-xs font-bold tracking-wider sm:text-sm ${
                              isSelected
                                ? 'text-[#fff1cc]'
                                : 'text-[#e2c690] group-hover:text-[#fff1cc] group-focus-visible:text-[#fff1cc]'
                            }`}
                          >
                            <span className="absolute -top-1 left-1/2 h-1.5 w-px -translate-x-1/2 bg-[#c9a563]/75" />
                            <span className="absolute -bottom-1 left-1/2 h-1.5 w-px -translate-x-1/2 bg-[#c9a563]/75" />
                            <span className="absolute -left-1 top-1/2 h-px w-1.5 -translate-y-1/2 bg-[#c9a563]/75" />
                            <span className="absolute -right-1 top-1/2 h-px w-1.5 -translate-y-1/2 bg-[#c9a563]/75" />
                            {ROMAN_NUMERALS[idx]}
                          </span>

                          <span className="min-w-0 flex-1 text-[15px] leading-relaxed text-[#ece3d5] sm:text-base">
                            {choice.text[lang]}
                          </span>

                          {/* Subtle right-side diamond rune */}
                          <span
                            aria-hidden="true"
                            className={`mt-2 ml-0.5 h-2 w-2 shrink-0 rotate-45 border transition-colors duration-200 sm:mt-0 sm:ml-1 ${
                              isSelected
                                ? 'border-[#f5d896] bg-[#e6c072]'
                                : 'border-[#8f7858] group-hover:border-[#f5d896] group-hover:bg-[#e6c072] group-focus-visible:border-[#f5d896] group-focus-visible:bg-[#e6c072]'
                            }`}
                          />
                        </span>
                      </button>
                    )
                  },
                )}
              </div>
            </div>

            {/* Floating Circular Back Button */}
            <div className="mt-5 flex items-center sm:mt-7">
              <button
                type="button"
                onClick={handleBack}
                className="group inline-flex min-h-[44px] items-center gap-3 text-xs font-medium tracking-[0.12em] text-[#cbb89a] uppercase transition-colors duration-200 hover:text-[#f8e6bd]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6b573e] bg-[#130f0c] transition-all duration-200 group-hover:-translate-x-0.5 group-hover:border-[#e6c88a]">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{UI_COPY.backBtn[lang]}</span>
              </button>
            </div>
          </section>
        )}

        {/* ================= VERDICT SCREEN ================= */}
        {screen === 'verdict' && verdict && winnerProfile && (
          <section
            className={`poe-stage-transition mx-auto w-full max-w-3xl space-y-6 sm:space-y-8 ${
              exitState === 'screen' ? 'poe-stage-exiting' : ''
            }`}
          >
            {/* Primary Chamfered Verdict Plaque (matches Quiz Plaque craft, no radial blur blob) */}
            <div className="poe-question-frame animate-enter">
              <div className="poe-question-inner overflow-hidden p-5 sm:p-8 md:p-9">
                {/* Subtle Atlas compass watermark */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 220"
                  className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 opacity-[0.09] sm:h-64 sm:w-64"
                  fill="none"
                >
                  <circle cx="110" cy="110" r="88" stroke="#e6c88a" strokeWidth="0.9" />
                  <circle cx="110" cy="110" r="60" stroke="#c9a563" strokeWidth="0.7" strokeDasharray="4 5" />
                  <path d="M110 12V208M12 110H208" stroke="#e6c88a" strokeWidth="0.8" />
                  <path d="M110 66L118 102L154 110L118 118L110 154L102 118L66 110L102 102Z" fill="#e6c88a" fillOpacity="0.4" />
                </svg>

                <div className="relative grid items-center gap-6 md:grid-cols-[196px_1fr] md:gap-9">
                  {/* Left: Official Stronghold Portrait inside chamfered bezel */}
                  <div className="flex justify-center md:justify-start">
                    <FactionCrest
                      faction={winnerProfile.id}
                      variant="portrait"
                      className="h-48 w-32 sm:h-60 sm:w-40 md:h-[294px] md:w-[196px]"
                      label={`${winnerProfile.name[lang]} (${winnerProfile.stronghold[lang]})`}
                    />
                  </div>

                  {/* Right: Verdict Narrative */}
                  <div className="min-w-0 text-center md:text-left">
                    <div className="mb-3 inline-flex flex-col md:items-start">
                      <p className="font-display inline-flex items-center justify-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#d6bc8b] uppercase sm:text-xs md:justify-start">
                        <span
                          aria-hidden="true"
                          className="inline-block h-1.5 w-1.5 rotate-45 border border-[#e6c88a]"
                        />
                        <span>{UI_COPY.verdictEyebrow[lang]}</span>
                      </p>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-px w-full bg-gradient-to-r from-transparent via-[#c9a563]/70 to-transparent md:from-[#c9a563]/75 md:to-transparent"
                      />
                    </div>

                    <h1
                      ref={mainHeadingRef}
                      className="font-display text-[clamp(2.15rem,8.5vw,3.15rem)] leading-none font-bold tracking-[0.08em] text-[#f7eee0] uppercase"
                    >
                      {winnerProfile.name[lang]}
                    </h1>

                    <p className="mt-2 text-[15px] font-medium text-[#e2cfb0] sm:text-lg">
                      {winnerProfile.title[lang]}
                    </p>

                    <p className="mt-1.5 text-xs tracking-[0.1em] text-[#a69884] uppercase">
                      {winnerProfile.stronghold[lang]} · {winnerProfile.homeland[lang]}
                    </p>

                    {/* Carved Motto */}
                    <blockquote className="font-editorial relative mt-4 py-3 text-base italic text-[#f2dba9] sm:mt-5 sm:text-lg">
                      <span
                        aria-hidden="true"
                        className="poe-divider absolute inset-x-0 top-0"
                      />
                      {winnerProfile.motto[lang]}
                      <span
                        aria-hidden="true"
                        className="poe-divider absolute inset-x-0 bottom-0"
                      />
                    </blockquote>

                    {/* Verdict Description */}
                    <p className="mt-4 text-sm leading-relaxed text-[#dfd5c5] sm:text-base sm:leading-relaxed">
                      {winnerProfile.verdict[lang]}
                    </p>

                    {/* Carved Creed Line (no generic UI pill boxes) */}
                    <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium tracking-wide text-[#d9c4a0] md:justify-start">
                      {winnerProfile.traits.map((trait) => (
                        <li key={trait.en} className="inline-flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="inline-block h-1.5 w-1.5 rotate-45 bg-[#c9a563]"
                          />
                          <span>{trait[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Soul Alignment Ledger (no heavy outer SaaS wrapper) */}
            <div
              className="animate-enter space-y-3.5"
              style={{ animationDelay: '110ms' }}
            >
              <div className="flex items-center gap-3">
                <h2 className="font-display inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#d6bc8b] uppercase">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rotate-45 border border-[#e6c88a]"
                  />
                  <span>{UI_COPY.alignmentHeading[lang]}</span>
                </h2>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-[#6b573e]/80 to-transparent"
                />
              </div>

              <div className="poe-plaque-muted">
                <div className="poe-plaque-muted-inner space-y-4 p-5 sm:p-6">
                  {verdict.ranked.map((item) => {
                    const prof = FACTION_PROFILES[item.faction]
                    const isWinner = item.faction === verdict.winner
                    return (
                      <div key={item.faction} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="flex items-center gap-3">
                            <FactionCrest
                              faction={item.faction}
                              variant="badge"
                              className="h-8 w-8"
                              decorative
                            />
                            <span
                              className={`font-display tracking-[0.1em] uppercase ${
                                isWinner
                                  ? 'font-bold text-[#f7eee0]'
                                  : 'font-medium text-[#bdb09d]'
                              }`}
                            >
                              {prof.name[lang]}
                            </span>
                          </span>
                          <span
                            className={`font-display text-sm tabular-nums ${
                              isWinner
                                ? 'font-bold text-[#f2d394]'
                                : 'text-[#bdb09d]'
                            }`}
                          >
                            {item.percentage}%
                          </span>
                        </div>
                        <div className="relative h-2 w-full border border-[#4a3c2d] bg-[#090706]">
                          <div
                            className={`relative h-full bg-gradient-to-r ${prof.barClass} transition-[width] duration-700 ease-out`}
                            style={{
                              width: barsReady
                                ? `${Math.max(item.percentage, 3)}%`
                                : '0%',
                            }}
                          >
                            {isWinner && barsReady && (
                              <span
                                aria-hidden="true"
                                className="poe-progress-spark"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Rival Faction Chatter (standalone chamfered plaques, no box-in-box wrapper) */}
            <div
              className="animate-enter space-y-3.5"
              style={{ animationDelay: '210ms' }}
            >
              <div className="flex items-center gap-3">
                <h2 className="font-display inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#d6bc8b] uppercase">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rotate-45 border border-[#e6c88a]"
                  />
                  <span>{UI_COPY.rivalHeading[lang]}</span>
                </h2>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-[#6b573e]/80 to-transparent"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {winnerProfile.rivalPropaganda.map((item) => {
                  const rival = FACTION_PROFILES[item.from]
                  return (
                    <article
                      key={item.from}
                      className="poe-plaque-muted min-w-0"
                    >
                      <div className="poe-plaque-muted-inner flex flex-col p-4 sm:p-5">
                        <div className="mb-3 flex items-center gap-3 border-b border-[#2e251c] pb-3 sm:mb-3.5">
                          <FactionCrest
                            faction={item.from}
                            variant="badge"
                            className="h-10 w-10"
                            decorative
                          />
                          <div className="min-w-0 flex-1">
                            <h3 className="font-display text-xs font-bold tracking-[0.12em] text-[#f0e5d4] uppercase">
                              {rival.name[lang]}
                            </h3>
                            <p className="text-xs leading-snug text-[#a69884]">
                              {item.speaker[lang]}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm leading-relaxed text-[#e3d9c9]">
                          {item.quote[lang]}
                        </p>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>

            {/* Chamfered Image Share & Actions */}
            <div
              className="animate-enter space-y-3 pt-1 sm:pt-2"
              style={{ animationDelay: '300ms' }}
            >
              <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  disabled={isImageBusy}
                  onClick={handleShareImage}
                  className="poe-action-chamfer w-full bg-gradient-to-br from-[#f6dfa8] via-[#b59254] to-[#634c2b] disabled:opacity-70 sm:w-auto"
                >
                  <span className="poe-action-chamfer-inner bg-gradient-to-b from-[#4b3820] to-[#2e2213] font-display text-xs font-semibold tracking-[0.12em] text-[#f6e7c8] uppercase">
                    {imageActionStatus === 'busy-share' ? (
                      <span>{UI_COPY.generatingImageBtn[lang]}</span>
                    ) : imageActionStatus === 'copied' ? (
                      <>
                        <Check className="h-4 w-4 text-[#68c295]" aria-hidden="true" />
                        <span>{UI_COPY.copiedImageBtn[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4 text-[#e6c88a]" aria-hidden="true" />
                        <span>
                          {canUseNativeFileShare()
                            ? UI_COPY.shareImageBtn[lang]
                            : UI_COPY.copyImageBtn[lang]}
                        </span>
                      </>
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isImageBusy}
                  onClick={handleDownloadImage}
                  className="poe-action-chamfer w-full bg-gradient-to-br from-[#c9a563]/75 via-[#6e593d] to-[#3a2f22] disabled:opacity-70 sm:w-auto"
                >
                  <span className="poe-action-chamfer-inner bg-gradient-to-b from-[#211a13] to-[#14100c] font-display text-xs font-semibold tracking-[0.12em] text-[#f0dfc0] uppercase hover:text-[#fff6e5]">
                    {imageActionStatus === 'busy-save' ? (
                      <span>{UI_COPY.generatingImageBtn[lang]}</span>
                    ) : imageActionStatus === 'saved' ? (
                      <>
                        <Check className="h-4 w-4 text-[#68c295]" aria-hidden="true" />
                        <span>{UI_COPY.savedImageBtn[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4 text-[#c9a563]" aria-hidden="true" />
                        <span>{UI_COPY.saveImageBtn[lang]}</span>
                      </>
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={startQuiz}
                  className="poe-action-chamfer w-full bg-gradient-to-br from-[#9e8662]/70 via-[#5e4d37] to-[#3a2f22] sm:w-auto"
                >
                  <span className="poe-action-chamfer-inner bg-gradient-to-b from-[#1b1611] to-[#110e0b] font-display text-xs font-semibold tracking-[0.12em] text-[#e5d6be] uppercase hover:text-[#fff6e5]">
                    <RotateCcw className="h-4 w-4 text-[#c9a563]" aria-hidden="true" />
                    <span>{UI_COPY.restartBtn[lang]}</span>
                  </span>
                </button>
              </div>

              {imageActionStatus === 'error' && (
                <p role="alert" className="text-center text-xs text-[#f09d91]">
                  {UI_COPY.shareError[lang]}
                </p>
              )}
            </div>

            <div className="sr-only" aria-live="polite">
              {imageActionStatus === 'copied'
                ? UI_COPY.copiedImageBtn[lang]
                : imageActionStatus === 'saved'
                  ? UI_COPY.savedImageBtn[lang]
                  : ''}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2f261c] px-4 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-center">
        <p className="mx-auto max-w-2xl text-xs leading-relaxed tracking-wide text-[#a69884]">
          {UI_COPY.footerNote[lang]}
        </p>
      </footer>
    </div>
  )
}
