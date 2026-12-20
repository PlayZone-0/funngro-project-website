import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from './SeoManager';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isCompany = currentPage === 'company';

  const navLinks = isCompany
    ? [
        { label: 'Why Funngro', targetPage: 'company' as PageRoute, hash: '#why-funngro' },
        { label: 'How It Works', targetPage: 'company' as PageRoute, hash: '#how-it-works' },
        { label: 'Services', targetPage: 'company' as PageRoute, hash: '#services' },
        { label: 'For Teens', targetPage: 'teen' as PageRoute, hash: undefined },
        { label: 'FAQ', targetPage: 'company' as PageRoute, hash: '#faq' },
      ]
    : [
        { label: 'Opportunities', targetPage: 'teen' as PageRoute, hash: '#opportunities' },
        { label: 'How It Works', targetPage: 'teen' as PageRoute, hash: '#how-it-works' },
        { label: 'Skills', targetPage: 'teen' as PageRoute, hash: '#skills' },
        { label: 'For Companies', targetPage: 'company' as PageRoute, hash: undefined },
        { label: 'FAQ', targetPage: 'teen' as PageRoute, hash: '#faq' },
      ];

  const handleLinkClick = (targetPage: PageRoute, hash?: string) => {
    setMobileOpen(false);
    onNavigate(targetPage, hash);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8FAF9]/95 backdrop-blur-md border-b border-[#0B1215]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href={isCompany ? '/company' : '/teen'}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick(currentPage, '#top');
          }}
          className="inline-flex items-center gap-2.5 text-xl font-display font-bold tracking-tight text-[#0B1215] whitespace-nowrap shrink-0"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="28" height="28" rx="7" fill="#0B1215" />
            <path
              d="M8.5 19.5V8.5H19.5V11.8H12.1V13.6H17.8V16.7H12.1V19.5H8.5Z"
              fill="#10B981"
            />
          </svg>
          <span>Funngro</span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => {
            const isCrossPage = item.targetPage !== currentPage;
            return (
              <a
                key={item.label}
                href={item.targetPage === 'teen' ? `/teen${item.hash || ''}` : `/company${item.hash || ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.targetPage, item.hash);
                }}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isCrossPage
                    ? 'text-[#047857] hover:text-[#065F46] underline decoration-[#047857]/40 underline-offset-4'
                    : 'text-[#334155] hover:text-[#0B1215] hover:underline decoration-[#0B1215]/30 underline-offset-4'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              handleLinkClick(currentPage, isCompany ? '#company-inquiry' : '#getting-started')
            }
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isCompany ? 'Hire Teenlancers' : 'Start Earning'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#0B1215]/15 text-[#0B1215] hover:bg-[#0B1215]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#0B1215]/10 bg-[#F8FAF9] px-4 py-4 space-y-1">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.targetPage === 'teen' ? `/teen${item.hash || ''}` : `/company${item.hash || ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.targetPage, item.hash);
              }}
              className="flex items-center min-h-[44px] px-3 text-base font-medium text-[#0B1215] rounded-lg hover:bg-[#0B1215]/5"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() =>
                handleLinkClick(currentPage, isCompany ? '#company-inquiry' : '#getting-started')
              }
              className="w-full min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors cursor-pointer"
            >
              {isCompany ? 'Hire Teenlancers' : 'Start Earning'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
