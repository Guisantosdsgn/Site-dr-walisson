import React from 'react';
import { ArrowRight, ArrowUpRight, Globe, MapPin } from 'lucide-react';
import { PROFESSIONAL_INFO } from '../config/contact';
import { Reveal } from './Reveal';

interface LocationModalitySectionProps {
  onOpenSchedule: (presetModality?: 'Presencial' | 'Online') => void;
}

export const LocationModalitySection: React.FC<LocationModalitySectionProps> = ({
  onOpenSchedule,
}) => {
  return (
    <section
      id="localizacao"
      className="py-20 sm:py-24 bg-[#122127] border-t border-[rgba(243,241,237,0.12)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12 sm:mb-14">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.12em] text-[#B4C0C4] mb-3">
              Localização e Praticidade
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.15] text-[#F3F1ED]">
              Atendimento Presencial & Online
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Card Presencial: Translucent Dark Surface */}
          <Reveal delay={0.05} className="h-full">
            <div className="h-full flex flex-col justify-between rounded-[16px] bg-[#1F353D] border border-[rgba(232,230,225,0.14)] p-8 sm:p-10">
              <div className="space-y-5">
                <div className="w-12 h-12 rounded-full bg-[#182B32] border border-[rgba(243,241,237,0.16)] flex items-center justify-center text-[#F3F1ED]">
                  <MapPin className="w-5 h-5 stroke-[1.6]" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-editorial text-[28px] font-medium text-[#F3F1ED]">
                    Consultório Presencial
                  </h3>
                  <p className="text-sm font-medium text-[#B4C0C4]">Caruaru - Pernambuco</p>
                </div>

                <div className="pt-2 space-y-2 text-[15px] leading-[1.7] text-[#B4C0C4]">
                  <p className="font-medium text-[#F3F1ED]">
                    {PROFESSIONAL_INFO.officeAddress}
                    <br />
                    {PROFESSIONAL_INFO.officeNeighborhood}
                  </p>
                  <p>
                    Espaço reservado, silencioso e confortável, preparado para garantir total
                    privacidade e acolhimento durante as sessões presenciais.
                  </p>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-[rgba(243,241,237,0.16)] flex flex-wrap items-center gap-4">
                <a
                  href={PROFESSIONAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Mapa"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full glass-btn-light text-sm font-medium px-6 py-3 min-h-[48px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3F1ED]"
                >
                  <span>Abrir no Google Maps</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenSchedule('Presencial')}
                  className="inline-flex items-center justify-center rounded-full glass-btn-dark text-sm font-medium px-6 py-3 min-h-[48px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3F1ED]"
                >
                  Agendar presencial
                </button>
              </div>
            </div>
          </Reveal>

          {/* Card Online: Soft Cream Contrast Surface */}
          <Reveal delay={0.14} className="h-full">
            <div className="h-full flex flex-col justify-between rounded-[16px] bg-[#F2F0EC] border border-[#E8E6E1] p-8 sm:p-10">
              <div className="space-y-5">
                <div className="w-12 h-12 rounded-full bg-[#182B32]/8 border border-[#182B32]/15 flex items-center justify-center text-[#182B32]">
                  <Globe className="w-5 h-5 stroke-[1.6]" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-editorial text-[28px] font-medium text-[#182B32]">
                    Psicoterapia Online
                  </h3>
                  <p className="text-sm font-medium text-[#3B4E55]">
                    Todo o Brasil e brasileiros no exterior
                  </p>
                </div>

                <div className="pt-2 space-y-2 text-[15px] leading-[1.7] text-[#3B4E55]">
                  <p className="font-medium text-[#182B32]">
                    Sessões por videochamada segura e criptografada
                  </p>
                  <p>
                    Mesmo rigor ético, sigilo profissional e proximidade clínica do consultório
                    presencial, com flexibilidade para quem busca atendimento no conforto de casa
                    ou fora do país.
                  </p>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-[#182B32]/14 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenSchedule('Online')}
                  data-cursor="Agendar"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full glass-btn-petrol text-sm font-medium px-6 py-3 min-h-[48px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182B32]"
                >
                  <span>Agendar sessão online</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
