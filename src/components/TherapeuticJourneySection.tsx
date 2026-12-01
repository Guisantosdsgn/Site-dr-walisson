import React from 'react';
import { CalendarCheck, MessageCircleHeart, Route, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';

const STEPS = [
  {
    number: '01',
    icon: CalendarCheck,
    title: 'Primeiro Contato',
    description: 'Agendamento simples pelo WhatsApp para alinhar horários e modalidade.',
  },
  {
    number: '02',
    icon: MessageCircleHeart,
    title: 'Escuta e Acolhimento',
    description:
      'Sessão inicial livre de julgamentos para conhecer sua história e demandas.',
  },
  {
    number: '03',
    icon: Route,
    title: 'Compreensão e Plano',
    description:
      'Construção conjunta de objetivos terapêuticos alinhados à TCC e à Compaixão.',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Acompanhamento Contínuo',
    description:
      'Encontros regulares para fortalecer autonomia emocional e bem-estar.',
  },
] as const;

export const TherapeuticJourneySection: React.FC = () => {
  return (
    <section
      id="percurso"
      className="py-20 sm:py-24 bg-[#122127] border-t border-[rgba(243,241,237,0.12)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-14 sm:mb-16">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.12em] text-[#B4C0C4] mb-3">
              Como funciona a terapia
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.15] text-[#F3F1ED]">
              Percurso — Um processo claro, no seu ritmo.
            </h2>
          </div>
        </Reveal>

        <div className="relative">
          {/* Horizontal connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-7 right-7 h-[1px] bg-[rgba(243,241,237,0.16)]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 sm:gap-10 lg:gap-8 relative">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === STEPS.length - 1;
              return (
                <Reveal key={step.number} delay={index * 0.1}>
                  <div className="relative flex sm:block gap-5 items-stretch">
                    {/* Mobile left track (circle + vertical connector) / Desktop top row */}
                    <div className="flex flex-col items-center sm:flex-row sm:items-center sm:gap-4 sm:mb-5 relative z-10 shrink-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1F353D] border border-[rgba(243,241,237,0.16)] flex items-center justify-center text-[#F3F1ED] shrink-0">
                        <Icon className="w-5 h-5 stroke-[1.5]" />
                      </div>

                      {!isLast && (
                        <div
                          aria-hidden="true"
                          className="sm:hidden w-[1px] flex-1 my-2 bg-[rgba(243,241,237,0.16)]"
                        />
                      )}

                      <span className="hidden sm:inline-block text-xs font-medium tracking-widest text-[#B4C0C4] tabular-nums lg:bg-[#122127] lg:pr-3">
                        Etapa {step.number}
                      </span>
                    </div>

                    {/* Text content: clearly to the right of the line on mobile */}
                    <div className={`flex-1 sm:pb-0 ${isLast ? 'pb-0' : 'pb-9'}`}>
                      <span className="sm:hidden block text-xs font-medium tracking-widest text-[#B4C0C4] tabular-nums mb-1.5 pt-1">
                        Etapa {step.number}
                      </span>

                      <h3 className="font-editorial text-2xl font-medium text-[#F3F1ED] mb-2">
                        {step.title}
                      </h3>

                      <p className="text-[15px] leading-[1.7] text-[#B4C0C4]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
