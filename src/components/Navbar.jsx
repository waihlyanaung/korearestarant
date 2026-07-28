import { useEffect, useState } from 'react'
import { brand } from '../data/restaurant'

const links = [
  { href: '#story', label: '이야기' },
  { href: '#menu', label: '메뉴' },
  { href: '#locations', label: '매장' },
  { href: '#signature', label: '시그니처' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-paper/95 shadow-[0_1px_0_rgba(20,25,20,0.08)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-baseline gap-2">
          <span
            className={`font-display text-2xl tracking-tight transition-colors ${
              scrolled ? 'text-ink' : 'text-paper'
            }`}
          >
            {brand.name}
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm tracking-wide transition-colors hover:text-crimson ${
                  scrolled ? 'text-ink-soft' : 'text-paper/90'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#signature"
              className={`border px-4 py-2 text-sm tracking-wide transition-colors ${
                scrolled
                  ? 'border-ink text-ink hover:bg-ink hover:text-paper'
                  : 'border-paper/70 text-paper hover:bg-paper hover:text-ink'
              }`}
            >
              시그니처 보기
            </a>
          </li>
        </ul>

        <button
          type="button"
          aria-label="메뉴 열기"
          className={`md:hidden ${scrolled ? 'text-ink' : 'text-paper'}`}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-current" />
          <span className="mt-1.5 block h-0.5 w-6 bg-current" />
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-paper px-5 py-6 md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-ink-soft"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
