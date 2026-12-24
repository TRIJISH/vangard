import { AGENCY_SERVICES } from '../data/agencyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ServicesSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.14);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-[#FCF9FA] py-20 lg:py-28 border-b border-[#EFE3E8]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1200px] px-6 lg:px-8 reveal-base ${
          visible ? 'reveal-visible' : ''
        }`}
      >
        {/* Editorial Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[580px]">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#C9A227]" aria-hidden="true" />
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-[#8A6A12]">
                Our Capabilities
              </p>
            </div>
            <h2
              id="services-heading"
              className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#1F151E]"
            >
              Representation built for creative longevity
            </h2>
          </div>

          <p className="max-w-[380px] text-[0.98rem] leading-[1.65] text-[#6E5D6B]">
            From high-stakes partnership structuring to full-scale video
            production, we manage the business so talent owns the spotlight.
          </p>
        </div>

        {/* Balanced Editorial Service Grid: 1 full-width marquee + 2 spacious columns */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {AGENCY_SERVICES.map((service) => {
            const isFeatured = Boolean(service.featured);
            return (
              <article
                key={service.id}
                className={`group relative overflow-hidden rounded-[18px] border bg-white p-8 lg:p-10 editorial-shadow editorial-shadow-hover ${
                  isFeatured
                    ? 'lg:col-span-2 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center border-[#F8D7E0] bg-gradient-to-br from-white via-white to-[#FDECEF]/55'
                    : 'flex flex-col justify-between border-[#EFE3E8] hover:border-[#C9A227]/60'
                }`}
              >
                {/* Champagne gold fine top rule */}
                <span
                  aria-hidden="true"
                  className={`absolute left-8 right-8 top-0 h-[2px] rounded-full transition-colors duration-300 ${
                    isFeatured
                      ? 'bg-gradient-to-r from-[#C9A227] via-[#D4AF37] to-transparent'
                      : 'bg-[#F8D7E0] group-hover:bg-[#C9A227]'
                  }`}
                />

                <div className={isFeatured ? 'lg:col-span-7' : ''}>
                  <div className="mb-4 flex items-baseline justify-between gap-4">
                    <span className="font-display text-[1.15rem] italic font-medium text-[#8A6A12]">
                      {service.index}
                    </span>
                    {isFeatured && (
                      <span className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-[#6D214F]">
                        Core Practice
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-[1.65rem] font-semibold leading-[1.2] text-[#1F151E]">
                    {service.title}
                  </h3>

                  <p className="mt-3.5 max-w-[56ch] text-[0.96rem] leading-[1.7] text-[#6E5D6B]">
                    {service.description}
                  </p>

                  {isFeatured && (
                    <p className="mt-6 text-[0.88rem] font-medium leading-[1.5] text-[#4A1942]">
                      {service.outcome}
                    </p>
                  )}
                </div>

                <div
                  className={
                    isFeatured
                      ? 'lg:col-span-5 lg:border-l lg:border-[#F8D7E0] lg:pl-8'
                      : 'flex flex-1 flex-col justify-between'
                  }
                >
                  <ul
                    className={`space-y-3 ${
                      isFeatured ? '' : 'mt-6 border-t border-[#EFE3E8] pt-5'
                    }`}
                  >
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[0.9rem] text-[#1F151E]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A227]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {!isFeatured && (
                    <p className="mt-7 border-t border-[#F8D7E0]/80 pt-4 text-[0.85rem] font-medium leading-[1.5] text-[#4A1942]">
                      {service.outcome}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
