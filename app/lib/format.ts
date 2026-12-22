import { Language } from '@/app/i18n';

/**
 * Formats a EUR price by page language, not browser locale. Intl with the visitor's
 * locale produced different text on the server and in the browser (React error #418).
 */
export function formatPrice(amount: number, language: Language): string {
  return language === 'en' ? `€${amount}` : `${amount}\u00a0€`;
}
