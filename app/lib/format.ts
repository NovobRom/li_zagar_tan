import { Language } from '@/app/i18n';

/**
 * Formats a EUR price by page language, not browser locale. Intl with the visitor's
 * locale produced different text on the server and in the browser (React error #418).
 */
export function formatPrice(amount: number, language: Language): string {
  return language === 'en' ? `€${amount}` : `${amount}\u00a0€`;
}

/** Stops a line break inside a number range such as "7–10" (browsers may break after the dash). */
export function keepRanges(text: string): string {
  return text.replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2');
}
