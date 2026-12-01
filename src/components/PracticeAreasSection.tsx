import React from 'react';
import { ArrowRight, Compass, HeartHandshake, MapPin } from 'lucide-react';
import { Reveal } from './Reveal';

interface PracticeAreasSectionProps {
  onOpenSchedule: (presetModality?: 'Presencial' | 'Online', presetTopic?: string) => void;
}

export const PracticeAreasSection: React.FC<PracticeAreasSectionProps> = ({ onOpenSchedule }) => {
  const cards = [
    {
      id: 'demandas',
      icon: HeartHandshake,
      title: 'Ansiedade, Depressão e Traumas',
      description:
        'Acolhimento especializado para compreender padrões emocionais, aliviar o sofrimento psíquico e construir recursos práticos para o dia a dia.',
      actionLabel: 'Conversar sobre demandas',
      onClick: () => onOpenSchedule(undefined, 'Ansiedade / Depressão / Traumas'),
    },
    {
      id: 'abordagem',
      icon: Compass,
      title: 'TCC & Terapia Focada na Compaixão',
      description:
        'Uma abordagem que integra estratégias cognitivas e comportamentais ao cultivo da autocompaixão, reduzindo a autocrítica severa.',
      actionLabel: 'Entender a abordagem',
      href: '#percurso',
    },
    {
      id: 'modalidades',
      icon: MapPin,
      title: 'Atendimento Presencial e Online',
      description:
        'Sessões presenciais em Caruaru-PE ou atendimento online com o mesmo sigilo, proximidade e rigor ético onde você estiver.',
      actionLabel: 'Ver localização e horários',
      href: '#localizacao',
    },
  ];

  return (
    <section
      id="atendimento"
      className="py-20 sm:py-24 bg-[#182B32]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12 sm:mb-14">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.12em] text-[#B4C0C4] mb-3">
              Como posso te ajudar
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.15] text-[#F3F1ED]">
              Cuidado clínico estruturado, humano e baseado em ciência.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const innerContent = (
              <>
                <div className="space-y-5">
                  <div className="w-12 h-12 rounded-full bg-[#182B32]/8 border border-[#182B32]/15 flex items-center justify-center text-[#182B32] transition-colors duration-200 group-hover:bg-[#182B32] group-hover:text-[#F3F1ED]">
                    <Icon className="w-5 h-5 stroke-[1.6]" />
                  </div>

                  <h3 className="font-editorial text-[26px] font-medium leading-[1.2] text-[#182B32]">
                    {card.title}
                  </h3>

                  <p className="text-[15px] leading-[1.7] text-[#3B4E55]">
                    {card.description}
                  </p>
                </div>

                <div className="pt-7 mt-7 border-t border-[#182B32]/12 flex items-center justify-between text-sm font-medium text-[#182B32] transition-colors">
                  <span>{card.actionLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </>
            );

            return (
              <Reveal key={card.id} delay={index * 0.1} className="h-full">
                {card.href ? (
                  <a
                    href={card.href}
                    data-cursor="Ver"
                    className="group h-full flex flex-col justify-between rounded-[16px] bg-[#F2F0EC] border border-[#E8E6E1] hover:bg-[#F3F1ED] p-7 sm:p-8 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3F1ED]"
                  >
                    {innerContent}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={card.onClick}
                    data-cursor="Agendar"
                    className="group w-full h-full text-left flex flex-col justify-between rounded-[16px] bg-[#F2F0EC] border border-[#E8E6E1] hover:bg-[#F3F1ED] p-7 sm:p-8 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3F1ED]"
                  >
                    {innerContent}
                  </button>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
