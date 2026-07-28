import { brand } from '../data/restaurant'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=2400&q=80'

const CHAR_MS = 90
const START_MS = 400

function TypeChars({ text, startMs, className, as: Tag = 'p' }) {
  const chars = [...text]

  return (
    <Tag className={className} aria-label={text}>
      {chars.map((char, i) => (
        <span
          key={`${char}-${i}`}
          className="hero-type-char"
          style={{ animationDelay: `${startMs + i * CHAR_MS}ms` }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </Tag>
  )
}

export default function Hero() {
  const brandStart = START_MS
  const brandEnd = brandStart + brand.name.length * CHAR_MS
  const lineStart = brandEnd + 120
  const taglineStart = lineStart + 200
  const taglineEnd = taglineStart + brand.tagline.length * CHAR_MS
  const subText = '제철 식재료와 정직한 불맛으로, 한국 식탁의 온기를 전합니다.'
  const subStart = taglineEnd + 200
  const subEnd = subStart + subText.length * CHAR_MS
  const ctaStart = subEnd + 150

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <img
        src={HERO_IMAGE}
        alt="소담 한우 구이"
        className="hero-image absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(20,25,20,0.35)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
        <TypeChars
          text={brand.name}
          startMs={brandStart}
          className="mb-2 font-display text-5xl leading-none text-paper md:mb-3 md:text-7xl lg:text-8xl"
        />

        <span
          className="hero-line mb-6 block h-px w-16 bg-celadon-light md:mb-8 md:w-24"
          style={{ animationDelay: `${lineStart}ms` }}
        />

        <TypeChars
          text={brand.tagline}
          startMs={taglineStart}
          as="h1"
          className="max-w-xl font-display text-2xl leading-snug text-paper/95 md:text-3xl"
        />

        <TypeChars
          text={subText}
          startMs={subStart}
          className="mt-4 max-w-md text-sm leading-relaxed text-mist/90 md:mt-5 md:text-base"
        />

        <div
          className="hero-cta mt-8 flex flex-wrap gap-3"
          style={{ animationDelay: `${ctaStart}ms` }}
        >
          <a
            href="#menu"
            className="bg-paper px-6 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-celadon-light"
          >
            메뉴 보기
          </a>
          <a
            href="#signature"
            className="border border-paper/60 px-6 py-3 text-sm tracking-wide text-paper transition hover:bg-paper/10"
          >
            시그니처 맛보기
          </a>
        </div>
      </div>
    </section>
  )
}
