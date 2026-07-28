import { useState } from 'react'
import { formatPrice, menuCategories } from '../data/restaurant'

export default function Menu() {
  const [active, setActive] = useState(menuCategories[0].id)
  const current = menuCategories.find((c) => c.id === active)

  return (
    <section id="menu" className="bg-mist py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-xl" data-aos="fade-up">
          <p className="text-sm tracking-[0.2em] text-brass">메뉴</p>
          <h2 className="mt-4 font-display text-4xl text-ink md:text-5xl">
            오늘의 차림
          </h2>
          <p className="mt-4 text-ink-soft">
            구이부터 한정식, 계절 안주까지 — 소담의 대표 메뉴입니다.
          </p>
        </div>

        <div
          className="mt-10 flex gap-2 overflow-x-auto pb-2"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={`shrink-0 border px-4 py-2 text-sm transition ${
                active === cat.id
                  ? 'border-ink bg-ink text-paper'
                  : 'border-ink/20 bg-paper text-ink-soft hover:border-ink/40'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div
          className="mt-10 border-t border-ink/15"
          data-aos="fade-up"
          data-aos-delay="150"
          key={active}
        >
          {current?.items.map((item, i) => (
            <div
              key={item.name}
              className="grid grid-cols-[1fr_auto] gap-4 border-b border-ink/10 py-5 md:grid-cols-[1fr_1.2fr_auto] md:items-baseline"
              data-aos="fade-up"
              data-aos-delay={Math.min(i * 40, 200)}
            >
              <div>
                <p className="font-display text-xl text-ink">{item.name}</p>
              </div>
              <p className="hidden text-sm text-ink-soft md:block">{item.desc}</p>
              <p className="text-right text-sm font-medium tracking-wide text-crimson md:text-base">
                {formatPrice(item.price)}
              </p>
              <p className="col-span-2 text-sm text-ink-soft md:hidden">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
