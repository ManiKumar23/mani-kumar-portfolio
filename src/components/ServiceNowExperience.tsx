import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Info,
  Laptop,
  Layers,
  Users,
  Workflow,
} from 'lucide-react';
import { SERVICENOW_EXPERIENCE } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

const teamIcons = [Users, Laptop, Building2];

export function ServiceNowExperience() {
  const { ref, isVisible } = useReveal();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="servicenow-experience"
      className="py-20 sm:py-24 border-t border-[#A5AEC2]/10 relative overflow-x-clip"
    >
      {/* Subtle ServiceNow-aligned teal/emerald ambient glow paired with existing navy palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-0 w-[460px] h-[460px] rounded-full bg-[#35C5FF]/8 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 w-[420px] h-[420px] rounded-full bg-[#10B981]/8 blur-[130px]"
      />

      <div
        ref={ref}
        className={`relative max-w-[1200px] mx-auto px-5 sm:px-8 reveal-block ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
            <Layers className="w-4 h-4 shrink-0" />
            <span>Hands-on ServiceNow ITSM Development</span>
            <span className="text-[#A5AEC2]/45" aria-hidden="true">
              ·
            </span>
            <span className="text-[#A5AEC2]">Personal Developer Instance</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] mb-2">
            {SERVICENOW_EXPERIENCE.heading}
          </h2>

          <p className="font-display text-lg sm:text-xl font-semibold text-[#35C5FF] mb-4">
            {SERVICENOW_EXPERIENCE.subtitle}
          </p>

          <p className="text-[15px] sm:text-base leading-[1.72] text-[#A5AEC2] max-w-[68ch]">
            {SERVICENOW_EXPERIENCE.description}
          </p>
        </div>

        {/* Main ServiceNow-themed showcase card */}
        <div className="rounded-3xl overflow-hidden border border-[#34D399]/22 bg-[#0D1526]/90 backdrop-blur-md shadow-[0_26px_70px_-34px_rgba(16,185,129,0.28)]">
          {/* Distinction Banner */}
          <div className="px-6 sm:px-8 py-3.5 bg-[#0A2224]/75 border-b border-[#34D399]/18 flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-[#D1FAE5]">
            <Info className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              Hands-on ServiceNow ITSM development experience in a Personal Developer Instance — separate from employment at GlobalLogic.
            </span>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 space-y-10">
            {/* Employee Onboarding Spotlight */}
            <div className="relative rounded-2xl overflow-hidden border border-[#35C5FF]/22 bg-[#09101E]">
              {!imgFailed ? (
                <img
                  src={SERVICENOW_EXPERIENCE.backdropSrc}
                  alt={SERVICENOW_EXPERIENCE.backdropAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover opacity-32"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(16,185,129,0.2),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(53,197,255,0.16),transparent_60%),#09101E]"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#08121B]/88 via-[#0B1525]/86 to-[#08121B]/95"
              />

              <div className="relative z-10 p-6 sm:p-7">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="font-mono text-xs text-[#6EE7B7] tracking-wide mb-1.5">
                      Featured Implementation
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FF] tracking-tight mb-2">
                      {SERVICENOW_EXPERIENCE.onboardingHighlight.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-[1.65] text-[#A5AEC2] max-w-[66ch]">
                      {SERVICENOW_EXPERIENCE.onboardingHighlight.summary}
                    </p>
                  </div>
                </div>

                {/* Catalog -> Flow Designer -> Automated Team Tasks */}
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102032] border border-[#35C5FF]/30 text-[#F5F7FF]">
                    <ClipboardList className="w-3.5 h-3.5 text-[#35C5FF]" />
                    Catalog Submission
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 text-[#6EE7B7]/80 shrink-0"
                  />
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D2524] border border-[#34D399]/35 text-[#F5F7FF]">
                    <Workflow className="w-3.5 h-3.5 text-[#34D399]" />
                    Flow Designer Automation
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 text-[#6EE7B7]/80 shrink-0"
                  />
                  <span className="text-[#6EE7B7]">
                    Automated Onboarding Tasks
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SERVICENOW_EXPERIENCE.onboardingHighlight.teams.map(
                    (team, index) => {
                      const Icon = teamIcons[index] ?? Users;
                      return (
                        <div
                          key={team.name}
                          className="rounded-xl p-4 bg-[#0C1628]/88 border border-[#A5AEC2]/16"
                        >
                          <div className="w-9 h-9 rounded-lg bg-[#10B981]/14 border border-[#34D399]/30 flex items-center justify-center text-[#6EE7B7] mb-3">
                            <Icon className="w-4 h-4" />
                          </div>
                          <h4 className="font-display text-sm font-semibold text-[#F5F7FF] mb-1">
                            {team.name}
                          </h4>
                          <p className="text-xs leading-[1.6] text-[#A5AEC2]">
                            {team.task}
                          </p>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            </div>

            {/* Technical Experience Grid */}
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F5F7FF] mb-5">
                Technical Experience &amp; Platform Capabilities
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3.5">
                {SERVICENOW_EXPERIENCE.technicalExperience.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-[1.6] text-[#F5F7FF]/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#34D399] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
