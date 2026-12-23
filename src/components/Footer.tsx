import { Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#A5AEC2]/12 bg-[#060812]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-bold text-[#F5F7FF] tracking-tight">
            {PROFILE.name}
          </p>
          <p className="text-sm text-[#A5AEC2] mt-0.5">
            {PROFILE.title}
          </p>
          <p className="text-xs text-[#A5AEC2]/80 mt-2">
            Designed and built with a passion for technology and automation.
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-3">
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A5AEC2] hover:text-[#35C5FF] transition-colors whitespace-nowrap"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href={PROFILE.emailHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A5AEC2] hover:text-[#35C5FF] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              Email
            </a>
          </div>
          <p className="text-xs text-[#A5AEC2]/75 tabular-nums">
            &copy; {currentYear} {PROFILE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
