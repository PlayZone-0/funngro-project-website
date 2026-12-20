import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { FUNNGRO_VERIFIED_FACTS } from '../data/funngroData';
import type { PageRoute } from './SeoManager';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function Footer({ currentPage, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B1215] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <a
              href={currentPage === 'teen' ? '/teen' : '/company'}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(currentPage, '#top');
              }}
              className="inline-flex items-center gap-2.5 text-xl font-display font-bold tracking-tight text-white"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="28" height="28" rx="7" fill="#10B981" />
                <path
                  d="M8.5 19.5V8.5H19.5V11.8H12.1V13.6H17.8V16.7H12.1V19.5H8.5Z"
                  fill="#0B1215"
                />
              </svg>
              <span>Funngro</span>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Built by {FUNNGRO_VERIFIED_FACTS.legalEntity}. Connecting India&apos;s digital-native
              Teenlancers (ages 14–25) with progressive companies for verified, remote project
              execution across 12+ categories.
            </p>
            <div className="flex items-start gap-2.5 text-xs text-slate-400 max-w-md pt-1">
              <MapPin className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{FUNNGRO_VERIFIED_FACTS.registeredOffice}</span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Platform</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href="/company"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('company', '#top');
                  }}
                  className="hover:text-[#10B981] transition-colors"
                >
                  For Companies
                </a>
              </li>
              <li>
                <a
                  href="/teen"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('teen', '#top');
                  }}
                  className="hover:text-[#10B981] transition-colors"
                >
                  For Teens
                </a>
              </li>
              <li>
                <a
                  href="/company#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('company', '#services');
                  }}
                  className="hover:text-[#10B981] transition-colors"
                >
                  12+ Categories
                </a>
              </li>
              <li>
                <a
                  href="/teen#getting-started"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('teen', '#getting-started');
                  }}
                  className="hover:text-[#10B981] transition-colors"
                >
                  Getting Started
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href={`mailto:${FUNNGRO_VERIFIED_FACTS.emails.company}`}
                  className="inline-flex items-center gap-2 hover:text-[#10B981] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                  <span>{FUNNGRO_VERIFIED_FACTS.emails.company}</span>
                </a>
                <p className="text-xs text-slate-400 pl-6">Brands, Partnerships & Press</p>
              </li>
              <li>
                <a
                  href={`mailto:${FUNNGRO_VERIFIED_FACTS.emails.teen}`}
                  className="inline-flex items-center gap-2 hover:text-[#10B981] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                  <span>{FUNNGRO_VERIFIED_FACTS.emails.teen}</span>
                </a>
                <p className="text-xs text-slate-400 pl-6">Teenlancer Support & Safety</p>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Connect</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href={FUNNGRO_VERIFIED_FACTS.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#10B981] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={FUNNGRO_VERIFIED_FACTS.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#10B981] transition-colors"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={FUNNGRO_VERIFIED_FACTS.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#10B981] transition-colors"
                >
                  <span>YouTube</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={FUNNGRO_VERIFIED_FACTS.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#10B981] transition-colors"
                >
                  <span>X (Twitter)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {FUNNGRO_VERIFIED_FACTS.legalEntity}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={FUNNGRO_VERIFIED_FACTS.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Official Portal (funngro.com)
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/sitemap.xml"
              className="hover:text-white transition-colors"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
