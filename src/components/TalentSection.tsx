import { useState } from 'react';
import { ArrowUpRight, UserRound } from 'lucide-react';
import { CREATOR_ROSTER, NICHE_FILTERS } from '../data/agencyData';
import { filterCreatorsByNiche, type CreatorProfile } from '../utils/agency';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface TalentSectionProps {
  onSelectCreator: (creator: CreatorProfile) => void;
}

export function TalentSection({ onSelectCreator }: TalentSectionProps) {
  const [activeNiche, setActiveNiche] = useState<string>('All');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.12);

  const visibleCreators = filterCreatorsByNiche(CREATOR_ROSTER, activeNiche);

  const markImageBroken = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="talent"
      aria-labelledby="talent-heading"
      className="scroll-mt-20 bg-white py-20 lg:py-28 border-b border-[#EFE3E8]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1200px] px-6 lg:px-8 reveal-base ${
          visible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header & Interactive Niche Filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[560px]">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#C9A227]" aria-hidden="true" />
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-[#8A6A12]">
                Selected Roster
              </p>
            </div>
            <h2
              id="talent-heading"
              className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#1F151E]"
            >
              Featured creators
            </h2>
            <p className="mt-3 text-[0.98rem] leading-[1.65] text-[#6E5D6B]">
              A curated roster of high-trust voices across tech, lifestyle,
              gaming, and culture—selected for creative craft and audience loyalty.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div
              role="group"
              aria-label="Filter creators by niche"
              className="flex flex-wrap items-center gap-1.5 rounded-full bg-[#FCF9FA] p-1.5 border border-[#EFE3E8]"
            >
              {NICHE_FILTERS.map((niche) => {
                const isActive = activeNiche === niche;
                return (
                  <button
                    key={niche}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveNiche(niche)}
                    className={`rounded-full px-4 py-2 text-[0.82rem] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#4A1942] text-white shadow-[0_6px_16px_-8px_rgba(74,25,66,0.5)]'
                        : 'text-[#6E5D6B] hover:text-[#4A1942] hover:bg-[#FDECEF]/70'
                    }`}
                  >
                    {niche}
                  </button>
                );
              })}
            </div>
            <p
              aria-live="polite"
              data-testid="roster-count"
              className="text-[0.8rem] text-[#6E5D6B] tabular-nums"
            >
              Showing {visibleCreators.length} of {CREATOR_ROSTER.length} featured creators
            </p>
          </div>
        </div>

        {/* Creator Roster Cards */}
        <div
          className={`mt-12 grid gap-8 ${
            visibleCreators.length === 1
              ? 'grid-cols-1 max-w-[420px]'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCreators.map((creator) => {
            const isBroken = Boolean(brokenImages[creator.id]);
            return (
              <article
                key={creator.id}
                data-testid={`creator-card-${creator.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#EFE3E8] bg-white editorial-shadow editorial-shadow-hover hover:border-[#C9A227]/65"
              >
                {/* Aspect-ratio 4/5 portrait container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#FDECEF]">
                  {isBroken ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FDECEF] via-[#FCF9FA] to-[#EBD8E4] p-6 text-center">
                      <UserRound className="mb-3 h-10 w-10 text-[#6D214F]/60" aria-hidden="true" />
                      <span className="font-display text-2xl text-[#4A1942]">
                        {creator.name}
                      </span>
                      <span className="mt-1 text-xs uppercase tracking-[0.14em] text-[#6E5D6B]">
                        {creator.niche}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={creator.imageUrl}
                      alt={creator.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageBroken(creator.id)}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                  )}
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  {/* Stylish niche & follower labels */}
                  <div className="flex flex-wrap items-center gap-2 text-[0.76rem]">
                    <span className="rounded-full bg-[#FDECEF] px-3 py-1 font-semibold text-[#6D214F]">
                      {creator.niche}
                    </span>
                    <span className="rounded-full border border-[#F8D7E0] px-3 py-1 font-medium text-[#4A1942] tabular-nums">
                      {creator.followersLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[1.6rem] font-semibold leading-[1.2] text-[#1F151E]">
                    {creator.name}
                  </h3>

                  <p className="mt-1 text-[0.82rem] text-[#8A6A12] font-medium">
                    {creator.platforms} · {creator.location}
                  </p>

                  <p className="mt-3 flex-1 text-[0.93rem] leading-[1.65] text-[#6E5D6B]">
                    {creator.summary}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EFE3E8] pt-4">
                    <span className="text-[0.82rem] text-[#6E5D6B] tabular-nums">
                      Avg. views{' '}
                      <strong className="font-semibold text-[#1F151E]">
                        {creator.avgCampaignViews}
                      </strong>
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectCreator(creator)}
                      aria-label={`View profile for ${creator.name}`}
                      className="inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-[#4A1942] transition-colors hover:text-[#6D214F] cursor-pointer whitespace-nowrap"
                    >
                      View Profile
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
