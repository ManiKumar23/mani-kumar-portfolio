import { BookOpen, Code2, Layers, Webhook, Workflow } from 'lucide-react';
import { CURRENTLY_LEARNING, SKILL_CATEGORIES } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

const iconMap = {
  workflow: Workflow,
  webhook: Webhook,
  layers: Layers,
  code: Code2,
};

export function Skills() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="skills" className="py-20 sm:py-24 border-t border-[#A5AEC2]/10">
      <div
        ref={ref}
        className={`max-w-[1200px] mx-auto px-5 sm:px-8 reveal-block ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] mb-3">
            Technical Skills
          </h2>
          <p className="text-base leading-[1.65] text-[#A5AEC2]">
            Tools and concepts I have genuinely practiced across workflow automation, API integration, and ServiceNow ITSM learning projects.
          </p>
        </div>

        {/* Categorized Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <div
                key={category.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7957FF]/22 to-[#318BFF]/16 border border-[#7957FF]/30 flex items-center justify-center text-[#35C5FF] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#F5F7FF] mb-1">
                      {category.title}
                    </h3>
                    <p className="text-sm leading-[1.55] text-[#A5AEC2]">
                      {category.summary}
                    </p>
                  </div>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-4 border-t border-[#A5AEC2]/12">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm font-medium text-[#F5F7FF]/92 flex items-center gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 rounded-full bg-[#35C5FF] shrink-0"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Separate Currently Learning section */}
        <div className="mt-8 glass-panel rounded-2xl p-6 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5 max-w-md">
              <div className="w-10 h-10 rounded-xl bg-[#318BFF]/14 border border-[#318BFF]/28 flex items-center justify-center text-[#35C5FF] shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F5F7FF]">
                  Currently Learning
                </h3>
                <p className="text-sm text-[#A5AEC2] mt-0.5">
                  Active exploration areas — not presented as completed production expertise.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:max-w-xl w-full">
              {CURRENTLY_LEARNING.map((item) => (
                <div
                  key={item.name}
                  className="pt-3 sm:pt-0 sm:pl-5 border-t sm:border-t-0 sm:border-l border-[#A5AEC2]/14"
                >
                  <p className="font-display text-sm font-semibold text-[#F5F7FF] mb-1">
                    {item.name}
                  </p>
                  <p className="text-xs leading-[1.6] text-[#A5AEC2]">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
