export const PROFESSIONAL_INFO = {
  name: 'Walisson Tavares',
  role: 'Psicólogo Clínico',
  crp: 'CRP 02/33679',
  whatsappNumber: '5581999999999',
  instagramHandle: '@psiwalissontavares_',
  instagramUrl: 'https://www.instagram.com/psiwalissontavares_/',
  officeAddress: 'Empresarial Ethos, 8º andar, Sala 804',
  officeNeighborhood: 'Bairro Universitário, Caruaru - PE',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Empresarial+Ethos+Bairro+Universitario+Caruaru+PE',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Olá, Walisson! Gostaria de conversar sobre disponibilidade para iniciar minha psicoterapia.';
  const text = encodeURIComponent(customMessage ?? defaultMsg);
  return `https://wa.me/${PROFESSIONAL_INFO.whatsappNumber}?text=${text}`;
}
