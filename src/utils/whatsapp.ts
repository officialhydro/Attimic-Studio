export const DEFAULT_WHATSAPP_NUMBER = '919876543210'; // Replace with real Attimic Web WhatsApp number

export function createWhatsAppUrl(customMessage?: string, phoneNumber: string = DEFAULT_WHATSAPP_NUMBER): string {
  const defaultText = "Hi Attimic Web, I'd like to get a free website demo for my business.";
  const text = encodeURIComponent(customMessage?.trim() || defaultText);
  return `https://wa.me/${phoneNumber}?text=${text}`;
}

export function openWhatsApp(customMessage?: string, phoneNumber?: string): void {
  const url = createWhatsAppUrl(customMessage, phoneNumber);
  window.open(url, '_blank', 'noopener,noreferrer');
}
