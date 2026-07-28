import { brand } from '../data/restaurant'

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-mist py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
        <div>
          <p className="font-display text-2xl text-ink">{brand.name}</p>
        </div>
        <p className="text-sm text-ink-soft">{brand.tagline}</p>
        <p className="text-xs text-ink/40">
          © {new Date().getFullYear()} 소담. 모든 권리 보유.
        </p>
      </div>
    </footer>
  )
}
