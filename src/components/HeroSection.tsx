import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenSchedule: () => void;
}

const HERO_PORTRAIT_URL = '/assets/aistudio/Combine_pose_and_image_features_a403bcc5_2K_c861c794.jpg';

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSchedule }) => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#182B32] pt-8 pb-4 md:py-10 lg:py-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-6 lg:gap-8 items-center">
          {/* Left Column: Dedicated Text Block (Never overlaps portrait across mobile, tablet, or desktop) */}
          <div className="md:col-span-6 lg:col-span-5 space-y-5 sm:space-y-6 lg:space-y-7 text-left relative z-10">
            <Reveal immediate delay={0.02}>
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.12em] leading-relaxed text-[#B4C0C4]">
                WALISSON TAVARES • PSICÓLOGO CLÍNICO • CRP 02/33679
              </p>
            </Reveal>

            <Reveal immediate delay={0.08}>
              <h1 className="font-editorial text-[clamp(2.25rem,4.1vw,4rem)] font-medium leading-[1.06] tracking-[-0.01em] text-[#F3F1ED]">
                Escuta atenta para atravessar o que pesa.
              </h1>
            </Reveal>

            <Reveal immediate delay={0.14}>
              <p className="text-[15px] sm:text-base lg:text-[17px] leading-[1.7] text-[#C7D1D4] max-w-[490px]">
                Atendimento clínico em Ansiedade, Depressão e Traumas com TCC e Terapia Focada na
                Compaixão — presencial em Caruaru-PE e online.
              </p>
            </Reveal>

            <Reveal immediate delay={0.2}>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenSchedule}
                  data-cursor="Agendar"
                  className="group inline-flex items-center justify-center gap-3 rounded-full glass-btn-light text-[15px] font-medium px-7 py-3.5 min-h-[48px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3F1ED]"
                >
                  <span>Agendar consulta</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Enlarged Feathered Studio Portrait (Zero Face Crop & Zero Text Overlap) */}
          <div className="md:col-span-6 lg:col-span-7 relative flex justify-center md:justify-end">
            <Reveal immediate delay={0.12} className="w-full flex justify-center md:justify-end">
              <div
                data-cursor="Ver"
                className="relative w-full max-w-[460px] md:max-w-[460px] lg:max-w-[620px] xl:max-w-[680px] aspect-square"
              >
                {/* Soft ambient studio backlight behind portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 sm:-inset-8"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 45%, rgba(54, 94, 107, 0.46) 0%, rgba(31, 53, 61, 0.24) 40%, rgba(24, 43, 50, 0) 70%)',
                  }}
                />

                <ResilientImage
                  src={HERO_PORTRAIT_URL}
                  alt="Walisson Tavares, psicólogo clínico, de óculos escuros arredondados e suéter off-white em tricô, sorrindo de forma acolhedora em uma poltrona de couro"
                  fallbackTitle="Walisson Tavares · CRP 02/33679"
                  className="relative w-full h-full object-cover object-top hero-portrait-mask brightness-[0.99] contrast-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
