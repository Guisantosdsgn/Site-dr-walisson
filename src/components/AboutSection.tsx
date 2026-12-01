import React from 'react';
import { PROFESSIONAL_INFO } from '../config/contact';
import { Reveal } from './Reveal';
import { ResilientImage } from './ResilientImage';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="sobre"
      className="py-20 sm:py-28 bg-[#182B32] border-t border-[rgba(243,241,237,0.12)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Portrait */}
          <div className="lg:col-span-5">
            <Reveal>
              <div
                data-cursor="Ver"
                className="relative max-w-md mx-auto lg:mx-0 overflow-hidden organic-cutout-portrait bg-[#122127] border border-[rgba(232,230,225,0.14)] aspect-[4/5]"
              >
                <ResilientImage
                  src="/assets/aistudio/Recriar_pose_e_outfit_1cafe277_2K_8398c23e.jpg"
                  alt="Retrato profissional de Walisson Tavares, psicólogo clínico, de óculos escuros arredondados e suéter off-white em tricô"
                  fallbackTitle="Walisson Tavares · CRP 02/33679"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
                />
              </div>
            </Reveal>
          </div>

          {/* Right Column: Biography & Ethical Vision */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal delay={0.05}>
              <p className="text-xs sm:text-[13px] font-medium tracking-[0.12em] text-[#B4C0C4]">
                Sobre o Psicólogo
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-2">
                <h2 className="font-editorial text-[clamp(2rem,3.3vw,2.85rem)] font-medium leading-[1.12] text-[#F3F1ED]">
                  {PROFESSIONAL_INFO.name}
                </h2>
                <p className="text-sm font-medium text-[#C7D1D4]">
                  {PROFESSIONAL_INFO.role} <span aria-hidden="true" className="mx-1.5">·</span>{' '}
                  {PROFESSIONAL_INFO.crp}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#B4C0C4] max-w-2xl">
                <p>
                  Acredito que buscar ajuda psicológica é um gesto de coragem e cuidado consigo
                  mesmo. Minha prática clínica é guiada por uma escuta atenta, ética e livre de
                  julgamentos, com compromisso rigoroso com a ciência psicológica e o respeito à
                  singularidade de cada história.
                </p>
                <p>
                  Atuo a partir da <strong className="font-medium text-[#F3F1ED]">Terapia Cognitivo-Comportamental (TCC)</strong>{' '}
                  integrada à <strong className="font-medium text-[#F3F1ED]">Terapia Focada na Compaixão (TFC)</strong>,
                  oferecendo caminhos baseados em evidências para o manejo da ansiedade, da
                  depressão e de experiências traumáticas — sem promessas milagrosas, mas com
                  direção clara e acolhimento real.
                </p>
                <p>
                  Além do trabalho com pensamentos e emoções, valorizo a construção de uma relação
                  mais gentil consigo mesmo e o cuidado com pilares essenciais da saúde mental,
                  como a qualidade do sono, a rotina e o bem-estar cotidiano.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="pt-6 mt-6 border-t border-[rgba(243,241,237,0.16)] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <dt className="text-xs font-medium tracking-wide text-[#B4C0C4] mb-1">
                    Registro Profissional
                  </dt>
                  <dd className="text-sm font-medium text-[#F3F1ED]">{PROFESSIONAL_INFO.crp}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wide text-[#B4C0C4] mb-1">
                    Abordagens Clínicas
                  </dt>
                  <dd className="text-sm font-medium text-[#F3F1ED]">TCC e Terapia da Compaixão</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wide text-[#B4C0C4] mb-1">
                    Cuidado Integral
                  </dt>
                  <dd className="text-sm font-medium text-[#F3F1ED]">
                    Sono, rotina e autocompaixão
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
