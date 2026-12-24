import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { AGENCY_METRICS, HERO_STUDIO_IMAGE } from '../data/agencyData';
import { formatMetricAtProgress, parseMetricValue } from '../utils/agency';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const [displayValues, setDisplayValues] = useState<string[]>(() =>
    AGENCY_METRICS.map((m) => m.value)
  );
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = metricsRef.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const parsedList = AGENCY_METRICS.map((m) => parseMetricValue(m.value));
    let rafId = 0;

    const startAnimation = () => {
      const duration = 1200;
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        setDisplayValues(
          parsedList.map((parsed, idx) =>
            parsed ? formatMetricAtProgress(parsed, progress) : AGENCY_METRICS[idx].value
          )
        );
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative bg-white overflow-x-clip"
    >
      {/* Subtle blush atmospheric wash at top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[520px] w-[55%] bg-[radial-gradient(ellipse_at_top_right,_rgba(253,236,239,0.85)_0%,_rgba(255,255,255,0)_70%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 pt-12 pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Split Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C9A227]" aria-hidden="true" />
              <p className="text-[0.74rem] sm:text-[0.78rem] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#8A6A12]">
                Talent Management &amp; Brand Partnerships
              </p>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.5rem,4.8vw,4.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#1F151E]"
            >
              We turn creators into{' '}
              <span className="italic font-normal text-[#4A1942]">lasting</span>{' '}
              editorial brands.
            </h1>

            <p className="mt-6 max-w-[52ch] text-[1.05rem] leading-[1.7] text-[#6E5D6B]">
              Full-service representation, high-value brand sponsorships, and
              cinema-grade production for category-defining YouTube, Instagram,
              and TikTok talent.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#work-with-us"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4A1942] px-7 py-3.5 text-[0.95rem] font-medium text-white whitespace-nowrap transition-all duration-200 hover:bg-[#6D214F] hover:-translate-y-px shadow-[0_14px_28px_-12px_rgba(74,25,66,0.55)]"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#talent"
                className="inline-flex items-center justify-center border-b border-[#C9A227] pb-1 text-[0.95rem] font-medium text-[#4A1942] whitespace-nowrap transition-colors duration-200 hover:border-[#4A1942] hover:text-[#6D214F]"
              >
                Explore the Roster
              </a>
            </div>
          </div>

          {/* Right Editorial Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-[20px] border border-[#F8D7E0]/80 bg-[#FDECEF] editorial-shadow">
              {imageError ? (
                <div className="flex aspect-[4/3] h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FDECEF] via-[#FCF9FA] to-[#F3E4EC] p-8 text-center">
                  <Sparkles className="mb-3 h-8 w-8 text-[#C9A227]" aria-hidden="true" />
                  <p className="font-display text-2xl text-[#4A1942]">Vanguard Salon</p>
                  <p className="mt-1 text-sm text-[#6E5D6B]">
                    London · Mumbai · Paris
                  </p>
                </div>
              ) : (
                <img
                  src={HERO_STUDIO_IMAGE}
                  alt="Sunlit Vanguard creative talent studio salon with blush floral arrangement and cinema camera"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="aspect-[4/3] h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/40"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Agency Metrics Strip */}
        <div
          ref={metricsRef}
          aria-label="Agency Metrics"
          className="mt-16 border-t border-b border-[#EFE3E8] py-10 lg:mt-20"
        >
          <ul className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
            {AGENCY_METRICS.map((metric, idx) => (
              <li
                key={metric.id}
                className={`text-left lg:text-center ${
                  idx > 0 ? 'lg:border-l lg:border-[#EFE3E8] lg:pl-6' : ''
                }`}
              >
                <strong
                  data-testid={`metric-${metric.id}`}
                  className="block font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-none tracking-[-0.02em] text-[#4A1942] tabular-nums"
                >
                  {displayValues[idx]}
                </strong>
                <span className="mt-2.5 block text-[0.92rem] font-semibold text-[#1F151E]">
                  {metric.label}
                </span>
                <span className="mt-1 block text-[0.82rem] text-[#6E5D6B]">
                  {metric.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
