import { ArrowDownRight, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG, PROFILE } from '../data/portfolio';
import { MkHeroIllustration } from './MkHeroIllustration';

export function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-x-clip"
    >
      {/* Subtle top ambient gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#7957FF]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 w-[440px] h-[440px] rounded-full bg-[#318BFF]/10 blur-[120px]"
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="text-sm font-medium text-[#35C5FF] tracking-[0.02em] mb-4">
              {PROFILE.availability}
              <span className="mx-2 text-[#A5AEC2]/50" aria-hidden="true">
                ·
              </span>
              <span className="text-[#A5AEC2]">{PROFILE.location}</span>
            </p>

            <p className="font-display text-lg sm:text-xl font-semibold text-[#F5F7FF] tracking-tight mb-1.5">
              {PROFILE.name}
            </p>

            <p className="text-sm sm:text-base font-medium text-[#A5AEC2] mb-6">
              {PROFILE.title}
            </p>

            <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.65rem)] font-extrabold leading-[1.09] tracking-[-0.025em] gradient-text-accent max-w-[18ch] mb-6">
              {PROFILE.headline}
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.7] text-[#A5AEC2] max-w-[58ch] mb-8">
              {PROFILE.supportingText}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-[15px] font-semibold text-[#F5F7FF] bg-gradient-to-r from-[#7957FF] to-[#318BFF] shadow-[0_14px_34px_-12px_rgba(121,87,255,0.58)] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
              >
                View My Projects
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-[15px] font-semibold text-[#F5F7FF] bg-[#131C32] border border-[#A5AEC2]/22 hover:border-[#35C5FF]/60 hover:bg-[#18233E] transition-colors whitespace-nowrap shrink-0"
              >
                Contact Me
              </a>
            </div>

            {/* Direct Profile Links */}
            <div className="flex items-center gap-4 pt-2 border-t border-[#A5AEC2]/12 w-full max-w-[360px]">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Thiyyala Mani Kumar's LinkedIn profile"
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#A5AEC2] hover:text-[#35C5FF] transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-[18px] h-[18px]" />
                LinkedIn
              </a>

              <span className="text-[#A5AEC2]/30" aria-hidden="true">
                ·
              </span>

              <a
                href={PROFILE.emailHref}
                aria-label="Send an email to Thiyyala Mani Kumar"
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#A5AEC2] hover:text-[#35C5FF] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-[18px] h-[18px]" />
                Email
              </a>

              {PORTFOLIO_CONFIG.GITHUB_URL && (
                <>
                  <span className="text-[#A5AEC2]/30" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={PORTFOLIO_CONFIG.GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Thiyyala Mani Kumar's GitHub profile"
                    className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#A5AEC2] hover:text-[#35C5FF] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="w-[18px] h-[18px]" />
                    GitHub
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Right MK Illustration Column */}
          <div className="lg:col-span-5">
            <MkHeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
