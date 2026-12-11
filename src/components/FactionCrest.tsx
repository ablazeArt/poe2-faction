import type { FactionId } from '../data/quizData'

const FACTION_ART: Record<
  FactionId,
  { src: string; borderColor: string; frameGradient: string }
> = {
  karui: {
    src: '/assets/faction-karui.webp',
    borderColor: 'border-[#c94736]/75',
    frameGradient:
      'linear-gradient(135deg, #f0957f 0%, #c94736 36%, #592018 74%, #c9a563 100%)',
  },
  ezomyte: {
    src: '/assets/faction-ezomyte.webp',
    borderColor: 'border-[#7ea0b3]/75',
    frameGradient:
      'linear-gradient(135deg, #cde2ee 0%, #7ea0b3 36%, #31434d 74%, #c9a563 100%)',
  },
  maraketh: {
    src: '/assets/faction-maraketh.webp',
    borderColor: 'border-[#d49635]/75',
    frameGradient:
      'linear-gradient(135deg, #ffe2a1 0%, #d49635 36%, #613f10 74%, #f2cf88 100%)',
  },
}

interface FactionCrestProps {
  faction: FactionId
  variant?: 'card' | 'portrait' | 'badge'
  className?: string
  decorative?: boolean
  label?: string
}

export function FactionCrest({
  faction,
  variant = 'badge',
  className = '',
  decorative = false,
  label,
}: FactionCrestProps) {
  const art = FACTION_ART[faction]
  const altText = decorative ? '' : (label ?? `${faction} official stronghold art`)

  if (variant === 'card') {
    return (
      <div
        className={`relative overflow-hidden border bg-[#0f0c0a] ${art.borderColor} ${className}`}
      >
        <img
          src={art.src}
          alt={altText}
          width={176}
          height={264}
          className="h-full w-full object-cover object-top"
        />
        {/* Solid-bottom scrim guarantees >= 4.5:1 contrast for faction title text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/45 to-transparent"
        />
      </div>
    )
  }

  if (variant === 'portrait') {
    return (
      <div
        className={`poe-portrait-frame ${className}`}
        style={{ background: art.frameGradient }}
      >
        <div className="poe-portrait-inner">
          <img
            src={art.src}
            alt={altText}
            width={176}
            height={264}
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080706]/65 via-transparent to-transparent"
          />
        </div>
      </div>
    )
  }

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden border bg-[#0f0c0a] ${art.borderColor} ${className}`}
    >
      <img
        src={art.src}
        alt={altText}
        width={176}
        height={264}
        className="h-full w-full object-cover object-top"
      />
    </span>
  )
}
