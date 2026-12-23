import { Layers, Workflow, Wrench } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

const iconMap = {
  workflow: Workflow,
  layers: Layers,
  wrench: Wrench,
};

export function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-t border-[#A5AEC2]/10 bg-[#10172A]/45"
    >
      <div
        ref={ref}
        className={`max-w-[1200px] mx-auto px-5 sm:px-8 reveal-block ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Section heading and editorial copy */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] mb-6">
              About Me
            </h2>

            <div className="space-y-4 text-[16px] leading-[1.72] text-[#A5AEC2] max-w-[65ch]">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Clear Scope Note separating employment from practice */}
          <div className="lg:col-span-5 lg:pt-14">
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="font-display text-base font-semibold text-[#F5F7FF] mb-2">
                Clear Experience Distinction
              </h3>
              <p className="text-sm leading-[1.68] text-[#A5AEC2]">
                My formal employment is as an Associate Analyst at GlobalLogic (April 2024 – December 2025). My ServiceNow ITSM development and AI workflow automation experience comes from hands-on Personal Developer Instance work and completed projects.
              </p>
            </div>
          </div>
        </div>

        {/* Three Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {ABOUT_HIGHLIGHTS.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col items-start"
              >
                <div className="w-11 h-11 rounded-xl bg-[#7957FF]/14 border border-[#7957FF]/28 flex items-center justify-center text-[#35C5FF] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#F5F7FF] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.65] text-[#A5AEC2]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
