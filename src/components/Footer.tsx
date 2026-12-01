import React from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { PROFESSIONAL_INFO } from '../config/contact';
import { BotanicalMark } from './BotanicalLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#122127] border-t border-[rgba(243,241,237,0.14)] pt-14 pb-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[rgba(243,241,237,0.12)]">
          {/* Brand & Credentials */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5 text-[#F3F1ED]">
              <BotanicalMark className="w-5 h-5 text-[#B4C0C4] shrink-0" />
              <span className="font-editorial text-xl font-medium">
                {PROFESSIONAL_INFO.name} — {PROFESSIONAL_INFO.role}
              </span>
            </div>
            <p className="text-sm font-medium text-[#C7D1D4]">{PROFESSIONAL_INFO.crp}</p>
            <p className="text-sm text-[#B4C0C4] leading-relaxed max-w-sm">
              {PROFESSIONAL_INFO.officeAddress}
              <br />
              {PROFESSIONAL_INFO.officeNeighborhood}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.1em] uppercase text-[#B4C0C4]">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm text-[#F3F1ED]">
              <li>
                <a href="#atendimento" className="text-[#C7D1D4] hover:text-[#F3F1ED] transition-colors">
                  Áreas de Atuação
                </a>
              </li>
              <li>
                <a href="#percurso" className="text-[#C7D1D4] hover:text-[#F3F1ED] transition-colors">
                  Percurso Terapêutico
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-[#C7D1D4] hover:text-[#F3F1ED] transition-colors">
                  Sobre o Psicólogo
                </a>
              </li>
              <li>
                <a href="#localizacao" className="text-[#C7D1D4] hover:text-[#F3F1ED] transition-colors">
                  Atendimento Presencial e Online
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Direct Contact */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.1em] uppercase text-[#B4C0C4]">
              Canais
            </h3>
            <a
              href={PROFESSIONAL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-[#F3F1ED] hover:text-[#B4C0C4] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#B4C0C4]" />
              <span>{PROFESSIONAL_INFO.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>

        {/* Ethical Note & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs leading-relaxed text-[#B4C0C4]">
          <p className="max-w-2xl">
            Atendimento psicológico pautado no Código de Ética Profissional do Psicólogo (CFP),
            assegurando sigilo absoluto e respeito à privacidade. Este site não oferece atendimento
            de emergência ou urgência; em situações de crise aguda, ligue gratuitamente para o CVV
            (188) ou procure o pronto-atendimento mais próximo.
          </p>
          <p className="whitespace-nowrap shrink-0 text-[#C7D1D4]">
            © {new Date().getFullYear()} {PROFESSIONAL_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  );
};
