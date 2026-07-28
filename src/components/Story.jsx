const STORY_IMAGE =
  'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1600&q=80'

export default function Story() {
  return (
    <section id="story" className="bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div data-aos="fade-right" data-aos-duration="900">
          <p className="text-sm tracking-[0.2em] text-brass">이야기</p>
          <h2 className="mt-4 font-display text-4xl text-ink md:text-5xl">
            소담하게,
            <br />
            진심을 담다
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-soft">
            ‘소담’은 화려하지 않아도 정성이 가득한 차림을 뜻합니다. 우리는 한우의
            결, 된장의 깊이, 김치의 시간까지 — 한국 식탁이 지켜온 맛을 오늘의
            공간에서 이어갑니다.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            청담, 해운대, 양곤 — 세 도시의 소담은 같은 레시피와 같은 마음으로,
            손님께 따뜻한 한 상을 올립니다.
          </p>
        </div>

        <div
          className="relative"
          data-aos="fade-left"
          data-aos-duration="900"
        >
          <div className="absolute -inset-3 -z-10 bg-mist md:-inset-5" />
          <img
            src={STORY_IMAGE}
            alt="한국 전통 상차림"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
