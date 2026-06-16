// Google Analytics 4 & Google Tag Manager Event Tracking Utility
// Provides helpers for tracking custom events on the client side.

import { SEO_CONFIG } from "./seo-config";

// Type definitions to extend the global Window interface safely
declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

/**
 * Send a custom event to GA4 and push it to GTM dataLayer.
 * Handles server-side rendering (SSR) safely by checking if 'window' is defined.
 */
export function trackEvent(eventName: string, params: Record<string, any> = {}) {
  if (typeof window === 'undefined') return;

  // Ensure dataLayer is initialized
  window.dataLayer = window.dataLayer || [];

  // Log events in development environment
  if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
    console.log(`[Analytics Event]: ${eventName}`, params);
  }

  // 1. Google Tag Manager (DataLayer push)
  window.dataLayer.push({
    event: eventName,
    ...params
  });

  // 2. Google Analytics 4 (gtag tracking)
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

/**
 * Tracks page views.
 * Call this when routes change dynamically on the client side.
 */
export function trackPageView(pagePath: string) {
  trackEvent('page_view', {
    page_path: pagePath,
    page_title: typeof document !== 'undefined' ? document.title : '',
    send_to: SEO_CONFIG.gaMeasurementId
  });
}

/**
 * Tracks scroll depth thresholds (e.g. 25%, 50%, 75%, 90%).
 */
export function trackScrollDepth(percentage: number) {
  trackEvent('scroll_depth', {
    threshold: percentage,
    percentage_str: `${percentage}%`
  });
}

/**
 * Tracks successful reservation form submissions.
 */
export function trackFormSubmission(formName: string, guests: string, time: string, date: string) {
  trackEvent('form_submission', {
    form_name: formName,
    guests_count: guests,
    reservation_time: time,
    reservation_date: date,
    method: 'whatsapp'
  });
}

/**
 * Tracks clicks on reservation CTA buttons.
 */
export function trackReservationClick(location: string) {
  trackEvent('reservation_click', {
    button_location: location
  });
}

/**
 * Tracks clicks on WhatsApp reservation buttons.
 */
export function trackWhatsAppClick(location: string) {
  trackEvent('whatsapp_click', {
    button_location: location
  });
}

/**
 * Tracks phone number clicks (tel: links).
 */
export function trackPhoneCallClick(phoneNumber: string, location: string) {
  trackEvent('phone_call_click', {
    phone_number: phoneNumber,
    link_location: location
  });
}

/**
 * Tracks clicks on menu view tabs, links or external orders.
 */
export function trackMenuViewClick(actionType: 'zomato_order' | 'explore_menu' | 'view_chapter', label: string) {
  trackEvent('menu_view_click', {
    action_type: actionType,
    menu_label: label
  });
}
