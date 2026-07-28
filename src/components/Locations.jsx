import { locations } from '../data/restaurant'

export default function Locations() {
  return (
    <section id="locations" className="bg-ink py-24 text-paper md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-xl" data-aos="fade-up">
          <p className="text-sm tracking-[0.2em] text-celadon">매장</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">매장 안내</h2>
          <p className="mt-4 text-mist/80">
            세 도시에서 같은 맛과 환대를 만나보세요.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {locations.map((loc, i) => (
            <article
              key={loc.id}
              className="border-t border-celadon/30 pt-6"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <h3 className="mt-2 font-display text-3xl">
                {loc.city} {loc.name}
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-mist/85">
                {loc.address}
              </p>
              <dl className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between gap-4 border-b border-paper/10 pb-2">
                  <dt className="text-mist/50">전화</dt>
                  <dd>
                    <a href={`tel:${loc.phone}`} className="hover:text-celadon">
                      {loc.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-paper/10 pb-2">
                  <dt className="text-mist/50">영업</dt>
                  <dd>{loc.hours}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs tracking-wide text-brass">{loc.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
