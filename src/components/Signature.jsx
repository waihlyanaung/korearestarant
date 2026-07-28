import { signatures } from '../data/signatures'

export default function Signature() {
  return (
    <section id="signature" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-xl" data-aos="fade-up">
          <p className="text-sm tracking-[0.2em] text-brass">시그니처</p>
          <h2 className="mt-4 font-display text-4xl text-ink md:text-5xl">
            소담이 자랑하는
            <br />
            세 가지 맛
          </h2>
          <p className="mt-4 text-ink-soft">
            매일 같은 불로, 같은 마음으로 올리는 대표 요리입니다.
          </p>
        </div>
      </div>

      <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
        {signatures.map((item, i) => {
          const reverse = i % 2 === 1
          return (
            <article
              key={item.id}
              className={`mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-2 md:gap-14 md:px-8 ${
                reverse ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div
                className="overflow-hidden"
                data-aos={reverse ? 'fade-left' : 'fade-right'}
                data-aos-duration="900"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="aspect-[5/4] w-full object-cover transition duration-700 hover:scale-[1.03]"
                />
              </div>
              <div
                data-aos={reverse ? 'fade-right' : 'fade-left'}
                data-aos-duration="900"
                data-aos-delay="100"
              >
                <p className="text-sm text-brass">{item.subtitle}</p>
                <h3 className="mt-3 font-display text-3xl text-ink md:text-4xl">
                  {item.name}
                </h3>
                <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
                  {item.desc}
                </p>
                <a
                  href="#menu"
                  className="mt-8 inline-block border-b border-ink pb-1 text-sm text-ink transition hover:border-crimson hover:text-crimson"
                >
                  메뉴에서 보기
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
