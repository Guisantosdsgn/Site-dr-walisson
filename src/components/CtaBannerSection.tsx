import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { ResilientImage } from './ResilientImage';

interface CtaBannerSectionProps {
  onOpenSchedule: () => void;
}

export const CtaBannerSection: React.FC<CtaBannerSectionProps> = ({ onOpenSchedule }) => {
  return (
    <section className="relative overflow-hidden bg-[#182B32] py-20 sm:py-28 border-t border-[rgba(243,241,237,0.12)]">
      {/* Background atmospheric photograph */}
      <div className="absolute inset-0">
        <ResilientImage
          src="/src/assets/images/cta_fundo_organico_1796042016699.jpg"
          alt="Luz suave da manhã sobre folhagens de eucalipto e parede texturizada em tom natural"
          fallbackTitle=""
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#182B32]/92 via-[#182B32]/84 to-[#122127]/90"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <p className="text-xs sm:text-[13px] font-medium tracking-[0.12em] text-[#B4C0C4] mb-4">
            Primeiro Passo
          </p>

          <h2 className="font-editorial text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.15] text-[#F3F1ED] mb-8">
            Agende sua consulta — Escolha o momento mais adequado para iniciar seu cuidado.
          </h2>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={onOpenSchedule}
              data-cursor="Agendar"
              className="group inline-flex items-center justify-center gap-3 rounded-full glass-btn-light text-[15px] font-medium px-8 py-4 min-h-[48px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3F1ED]"
            >
              <span>Agendar primeira conversa</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
