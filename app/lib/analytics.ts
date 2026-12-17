'use client';

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetOrEventName: string | Date,
      params?: Record<string, unknown>
    ) => void;
    fbq?: (
      command: 'track' | 'init',
      eventName: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

function sendGtagEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params);
}

function sendFbqEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }
  window.fbq('track', eventName, params);
}

export function trackBookingClick(location: string, service?: string) {
  sendGtagEvent('booking_click', {
    location,
    ...(service ? { service } : {}),
  });
  sendFbqEvent('InitiateCheckout', {
    content_name: service || 'spray_tan',
    location,
  });
}

export function trackTreatwellClick(location: string) {
  sendGtagEvent('treatwell_click', { location });
  sendFbqEvent('Schedule', { location });
}

export function trackInstagramClick(location: string) {
  sendGtagEvent('instagram_click', { location });
  sendFbqEvent('Contact', { method: 'instagram', location });
}

export function trackMapsClick(location: string) {
  sendGtagEvent('maps_click', { location });
}

export function trackBookingWidgetView() {
  sendGtagEvent('booking_widget_view');
}

export function trackFaqOpen(question: string) {
  sendGtagEvent('faq_open', { question });
}
