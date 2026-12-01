import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BotanicalMark } from './BotanicalLogo';

interface NavbarProps {
  onOpenSchedule: (presetModality?: 'Presencial' | 'Online') => void;
}

const NAV_LINKS = [
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Como Funciona', href: '#percurso' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Localização', href: '#localizacao' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ onOpenSchedule }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen ? 'glass-navbar--scrolled' : 'glass-navbar'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-[#F3F1ED] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3F1ED] rounded-sm"
        >
          <BotanicalMark className="w-5 h-5 text-[#DCE2E4] shrink-0" />
          <span className="font-editorial text-xl sm:text-[22px] font-medium tracking-tight">
            Walisson Tavares
            <span className="hidden sm:inline text-[#DCE2E4] font-normal">
              {' '}
              | Psicólogo Clínico
            </span>
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#DCE2E4]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[#DCE2E4] hover:text-[#F3F1ED] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#F3F1ED] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3F1ED]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenSchedule()}
            className="hidden sm:inline-flex items-center justify-center rounded-full glass-btn-light text-xs sm:text-sm font-medium px-5 py-2.5 min-h-[42px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3F1ED]"
          >
            Agendar Consulta
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full glass-btn-dark transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3F1ED]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden glass-drawer px-5 py-6">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 px-2 text-base font-medium text-[#F3F1ED] hover:text-[#DCE2E4] border-b border-[rgba(255,255,255,0.12)] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSchedule();
                }}
                className="w-full inline-flex items-center justify-center rounded-full glass-btn-light text-sm font-medium px-6 py-3.5 min-h-[48px] transition-all duration-200 cursor-pointer"
              >
                Agendar Consulta
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
