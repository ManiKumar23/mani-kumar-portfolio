import { CheckCircle2, Info } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { ProjectWorkflowDiagram } from './ProjectWorkflowDiagram';

export function Projects() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-[#A5AEC2]/10">
      <div
        ref={ref}
        className={`max-w-[1200px] mx-auto px-5 sm:px-8 reveal-block ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] mb-3">
            Selected Projects
          </h2>
          <p className="text-base leading-[1.65] text-[#A5AEC2]">
            Two focused projects showcasing real AI automation workflow development and hands-on ServiceNow ITSM practice.
          </p>
        </div>

        <div className="space-y-10">
          {PROJECTS.map((project, index) => {
            const isCompleted = project.status === 'Completed';
            return (
              <article
                key={project.id}
                className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10"
              >
                {/* Project Header Meta */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium mb-3">
                  <span className="font-mono text-[#A5AEC2] tabular-nums">
                    0{index + 1}
                  </span>
                  <span className="text-[#A5AEC2]/40" aria-hidden="true">
                    ·
                  </span>
                  <span
                    className={
                      isCompleted ? 'text-[#35C5FF]' : 'text-[#B8A5FF]'
                    }
                  >
                    {project.status}
                  </span>
                  <span className="text-[#A5AEC2]/40" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#A5AEC2]">{project.category}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F7FF] mb-4">
                  {project.title}
                </h3>

                <p className="text-[15px] sm:text-base leading-[1.7] text-[#A5AEC2] max-w-[72ch] mb-6">
                  {project.description}
                </p>

                {project.scopeNote && (
                  <div className="mb-6 flex items-start gap-2.5 rounded-xl bg-[#7957FF]/10 border border-[#7957FF]/28 px-4 py-3 text-sm text-[#F5F7FF]/90">
                    <Info className="w-4 h-4 text-[#B8A5FF] shrink-0 mt-0.5" />
                    <span>{project.scopeNote}</span>
                  </div>
                )}

                {/* Visual Workflow Illustration */}
                <div className="mb-8">
                  <ProjectWorkflowDiagram
                    projectId={project.id}
                    backdropSrc={project.backdropSrc}
                    backdropAlt={project.backdropAlt}
                  />
                </div>

                {/* Key Features + Tech Stack */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#A5AEC2]/12">
                  <div className="lg:col-span-8">
                    <h4 className="font-display text-sm font-semibold text-[#F5F7FF] mb-3.5">
                      Key Features
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-[1.55] text-[#A5AEC2]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#35C5FF] mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4">
                    <h4 className="font-display text-sm font-semibold text-[#F5F7FF] mb-3.5">
                      Technology Stack
                    </h4>
                    <p className="text-sm leading-[1.9] text-[#A5AEC2]">
                      {project.stack.map((tech, techIndex) => (
                        <span key={tech}>
                          <span className="text-[#F5F7FF]/92 font-medium">
                            {tech}
                          </span>
                          {techIndex < project.stack.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="mx-2 text-[#A5AEC2]/45"
                            >
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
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
