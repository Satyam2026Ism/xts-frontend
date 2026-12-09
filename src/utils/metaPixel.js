/**
 * Fires a Meta Pixel PageView event safely on client-side route navigation.
 */
export function trackMetaPageView() {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'PageView')
  }
}

/**
 * Fires a Meta Pixel Lead conversion event safely when a prospect submits or opens an intake form.
 */
export function trackMetaLead(source) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', source ? { content_name: source } : undefined)
  }
}
