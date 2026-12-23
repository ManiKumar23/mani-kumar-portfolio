import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Experience() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-t border-[#A5AEC2]/10 bg-[#10172A]/45"
    >
      <div
        ref={ref}
        className={`max-w-[1200px] mx-auto px-5 sm:px-8 reveal-block ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] mb-3">
            Professional Experience
          </h2>
          <p className="text-base leading-[1.65] text-[#A5AEC2]">
            Employment history presented concisely and factually.
          </p>
        </div>

        {/* Clean Timeline Entry */}
        <div className="relative pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-[#7957FF] via-[#318BFF]/60 to-transparent"
          />

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -left-[27px] sm:-left-[35px] top-1.5 w-4 h-4 rounded-full bg-[#080B16] border-2 border-[#7957FF] shadow-[0_0_14px_rgba(121,87,255,0.65)]"
            />

            <article className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#35C5FF] mb-1.5">
                  <Briefcase className="w-4 h-4" />
                  <span>{EXPERIENCE.company}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#F5F7FF] tracking-tight">
                  {EXPERIENCE.position}
                </h3>
              </div>

              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#A5AEC2] tabular-nums shrink-0">
                <Calendar className="w-4 h-4 text-[#A5AEC2]/80" />
                <span>{EXPERIENCE.duration}</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
