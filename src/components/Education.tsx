import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Education() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="education"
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
            Education
          </h2>
          <p className="text-base leading-[1.65] text-[#A5AEC2]">
            Academic background forming the engineering foundation for analytical problem solving.
          </p>
        </div>

        <article className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7957FF]/22 to-[#318BFF]/16 border border-[#7957FF]/30 flex items-center justify-center text-[#35C5FF] shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FF] tracking-tight mb-1">
                {EDUCATION.degree}
              </h3>
              <p className="text-base font-medium text-[#35C5FF] mb-1.5">
                {EDUCATION.branch}
              </p>
              <p className="text-sm sm:text-[15px] text-[#A5AEC2]">
                {EDUCATION.institution}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F7FF] tabular-nums sm:text-right shrink-0 pl-16 sm:pl-0">
            <Calendar className="w-4 h-4 text-[#A5AEC2]" />
            <span>Graduated {EDUCATION.graduationYear}</span>
          </div>
        </article>
      </div>
    </section>
  );
}
