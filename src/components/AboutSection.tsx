import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ABOUT_CAMPAIGN_IMAGE, ABOUT_PILLARS, TESTIMONIAL } from '../data/agencyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.14);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-[#FCF9FA] py-20 lg:py-28 border-b border-[#EFE3E8]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1200px] px-6 lg:px-8 reveal-base ${
          visible ? 'reveal-visible' : ''
        }`}
      >
        {/* Top Row: Copy + Behind-the-Scenes Editorial Photograph */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#C9A227]" aria-hidden="true" />
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-[#8A6A12]">
                Our House Philosophy
              </p>
            </div>

            <h2
              id="about-heading"
              className="font-display text-[clamp(2rem,3.6vw,2.9rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#1F151E]"
            >
              A boutique agency shaped like a fashion house
            </h2>

            <p className="mt-5 text-[0.98rem] leading-[1.72] text-[#6E5D6B]">
              Vanguard was founded on a simple conviction: the most influential
              voices online deserve the same editorial rigor, commercial counsel,
              and visual taste afforded to global cultural icons.
            </p>

            {/* Attributed Testimonial (no thick left accent bar — uses hairline & whitespace) */}
            <figure className="mt-8 border-t border-[#F8D7E0] pt-6">
              <blockquote className="font-display text-[1.15rem] italic leading-[1.55] text-[#4A1942]">
                &ldquo;{TESTIMONIAL.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-[0.84rem] text-[#6E5D6B]">
                <strong className="font-semibold text-[#1F151E]">
                  {TESTIMONIAL.author}
                </strong>{' '}
                · {TESTIMONIAL.role}
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[20px] border border-[#F8D7E0]/80 bg-[#FDECEF] editorial-shadow">
              {imageError ? (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-gradient-to-br from-[#FDECEF] via-[#FCF9FA] to-[#EBD8E4] p-8 text-center">
                  <Sparkles className="mb-3 h-8 w-8 text-[#C9A227]" aria-hidden="true" />
                  <p className="font-display text-2xl text-[#4A1942]">
                    Editorial Art Direction
                  </p>
                </div>
              ) : (
                <img
                  src={ABOUT_CAMPAIGN_IMAGE}
                  alt="Behind-the-scenes marble styling table with moodboard swatches, cinema lens, and blush linen during a Vanguard campaign shoot"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="aspect-[16/9] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              )}
            </div>
          </div>
        </div>

        {/* Bottom Row: Three Refined Representation Pillars */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#EFE3E8] pt-12 md:grid-cols-3">
          {ABOUT_PILLARS.map((pillar) => (
            <div key={pillar.index} className="flex flex-col">
              <span className="font-display text-[1.1rem] italic text-[#8A6A12]">
                {pillar.index}
              </span>
              <h3 className="mt-2 font-display text-[1.35rem] font-semibold text-[#1F151E]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.68] text-[#6E5D6B]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
