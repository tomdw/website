import { PROFILE } from '../data/content'

export function Hero() {
  return (
    <section id="intro" className="scroll-mt-20 pt-10 sm:pt-16 lg:pt-20">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-10">
        <div className="grid grid-cols-1 items-end gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Editorial column: monumental name, thesis, concise bio */}
          <div className="pb-6 lg:col-span-7 lg:pb-14">
            <h1 className="hero-stage font-serif text-[3.1rem] leading-[1.02] font-light tracking-[-0.03em] text-ink sm:text-[4.4rem] lg:text-[5.25rem]">
              {PROFILE.name}
            </h1>

            <p className="hero-stage hero-stage-delay-1 mt-7 max-w-[34ch] font-serif text-[1.4rem] leading-[1.35] font-normal tracking-[-0.015em] text-ink sm:text-[1.68rem]">
              {PROFILE.headline}
            </p>

            <div className="hero-stage hero-stage-delay-2 mt-7 max-w-[60ch] space-y-4 font-sans text-[16.5px] leading-[1.68] text-ink-muted">
              {PROFILE.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Portrait plate: crisp exhibition print whose midnight-navy sweater lands directly on the navy band below */}
          <div className="hero-stage hero-stage-delay-1 flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="relative w-full max-w-[330px] overflow-hidden border border-rule border-b-0 bg-[#f7f7f5] sm:max-w-[360px] lg:max-w-[390px]">
              <picture>
                <source srcSet={`${import.meta.env.BASE_URL}tom-de-wolf.webp`} type="image/webp" />
                <img
                  src={`${import.meta.env.BASE_URL}tom-de-wolf.png`}
                  alt="Portrait of Tom De Wolf"
                  width={1000}
                  height={1339}
                  fetchPriority="high"
                  decoding="async"
                  className="block aspect-[4/5] w-full select-none object-cover object-top"
                />
              </picture>
            </figure>
          </div>
        </div>
      </div>

      {/* Full-bleed midnight-navy stewardship band sampled from Tom's sweater */}
      <div className="bg-navy text-white">
        <div className="mx-auto max-w-[1120px] px-6 py-9 sm:px-10 sm:py-11">
          <dl className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {PROFILE.stewardship.map((item) => (
              <div key={item.role} className="border-l border-navy-rule pl-4">
                <dt className="font-sans text-[14px] font-medium leading-[1.35] text-white">
                  {item.role}
                </dt>
                <dd className="mt-1 font-sans text-[13px] text-navy-muted">
                  {item.organization}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
