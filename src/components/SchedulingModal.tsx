import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, X } from 'lucide-react';
import { buildWhatsAppUrl, PROFESSIONAL_INFO } from '../config/contact';

interface SchedulingModalProps {
  isOpen: boolean;
  initialModality?: 'Presencial' | 'Online';
  initialTopic?: string;
  onClose: () => void;
}

const MODALITIES = ['Presencial (Caruaru - PE)', 'Online (Videochamada)'] as const;
const SHIFTS = ['Manhã', 'Tarde', 'Noite', 'Flexível'] as const;
const TOPICS = [
  'Ansiedade',
  'Depressão',
  'Traumas',
  'Autocrítica / Autocompaixão',
  'Outro momento de vida',
] as const;

export const SchedulingModal: React.FC<SchedulingModalProps> = ({
  isOpen,
  initialModality,
  initialTopic,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [modality, setModality] = useState<string>(
    initialModality === 'Online'
      ? 'Online (Videochamada)'
      : 'Presencial (Caruaru - PE)'
  );
  const [shift, setShift] = useState<string>('Flexível');
  const [topic, setTopic] = useState<string>(initialTopic || 'Ansiedade');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialModality === 'Online') {
      setModality('Online (Videochamada)');
    } else if (initialModality === 'Presencial') {
      setModality('Presencial (Caruaru - PE)');
    }
  }, [initialModality]);

  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
    }
  }, [initialTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedName = name.trim();
  const greeting = trimmedName
    ? `Olá, Walisson! Me chamo ${trimmedName}.`
    : 'Olá, Walisson!';

  const message = `${greeting} Gostaria de saber sobre horários disponíveis para iniciar a psicoterapia.\n\n• Modalidade: ${modality}\n• Turno de preferência: ${shift}\n• Demanda principal: ${topic}`;
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#122127]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[20px] bg-[#182B32] border border-[rgba(232,230,225,0.16)] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto text-[#F3F1ED]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[rgba(243,241,237,0.12)]">
          <div>
            <p className="text-xs font-medium tracking-[0.1em] text-[#B4C0C4] mb-1">
              {PROFESSIONAL_INFO.name} · {PROFESSIONAL_INFO.crp}
            </p>
            <h2
              id="schedule-modal-title"
              className="font-editorial text-2xl sm:text-[28px] font-medium text-[#F3F1ED]"
            >
              Agendar primeira conversa
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de agendamento"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#B4C0C4] hover:text-[#F3F1ED] hover:bg-[#1F353D] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-5">
          <div>
            <label
              htmlFor="patient-name"
              className="block text-xs font-medium text-[#C7D1D4] mb-2"
            >
              Seu primeiro nome (opcional)
            </label>
            <input
              id="patient-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Como gostaria de ser chamado(a)?"
              className="w-full rounded-xl bg-[#122127] border border-[rgba(243,241,237,0.16)] px-4 py-3 text-sm text-[#F3F1ED] placeholder:text-[#B4C0C4]/55 focus:outline-none focus:border-[#F3F1ED]/60 transition-colors"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-[#C7D1D4] mb-2">
              Modalidade de atendimento
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MODALITIES.map((option) => {
                const active = modality === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setModality(option)}
                    className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-left border transition-colors cursor-pointer min-h-[44px] ${
                      active
                        ? 'bg-[#F3F1ED] text-[#182B32] border-[#F3F1ED]'
                        : 'bg-[#122127] text-[#F3F1ED] border-[rgba(243,241,237,0.16)] hover:border-[rgba(243,241,237,0.4)]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#C7D1D4] mb-2">
              Turno de preferência
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SHIFTS.map((item) => {
                const active = shift === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setShift(item)}
                    className={`rounded-xl px-3 py-2.5 text-xs font-medium border transition-colors cursor-pointer min-h-[40px] ${
                      active
                        ? 'bg-[#F3F1ED] text-[#182B32] border-[#F3F1ED]'
                        : 'bg-[#122127] text-[#F3F1ED] border-[rgba(243,241,237,0.16)] hover:border-[rgba(243,241,237,0.4)]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="patient-topic"
              className="block text-xs font-medium text-[#C7D1D4] mb-2"
            >
              O que te traz à terapia neste momento?
            </label>
            <select
              id="patient-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-xl bg-[#122127] border border-[rgba(243,241,237,0.16)] px-4 py-3 text-sm text-[#F3F1ED] focus:outline-none focus:border-[#F3F1ED]/60 transition-colors"
            >
              {TOPICS.map((t) => (
                <option key={t} value={t} className="bg-[#182B32] text-[#F3F1ED]">
                  {t}
                </option>
              ))}
              {!TOPICS.includes(topic as (typeof TOPICS)[number]) && (
                <option value={topic} className="bg-[#182B32] text-[#F3F1ED]">
                  {topic}
                </option>
              )}
            </select>
          </div>

          <div className="rounded-xl bg-[#1F353D] border border-[rgba(232,230,225,0.14)] p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#B4C0C4]">
                Prévia da mensagem
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F3F1ED] hover:text-[#B4C0C4] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs leading-relaxed text-[#C7D1D4] whitespace-pre-line">
              {message}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[rgba(243,241,237,0.12)] flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex-1 inline-flex items-center justify-center gap-2.5 rounded-full glass-btn-light text-sm font-medium px-6 py-3.5 min-h-[48px] transition-all duration-200"
          >
            <span>Enviar pelo WhatsApp</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full glass-btn-dark text-sm font-medium px-5 py-3.5 min-h-[48px] transition-all duration-200 cursor-pointer"
          >
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
};
