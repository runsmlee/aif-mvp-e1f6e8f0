import { useEffect } from 'react';

function trackEvent(event: string, props?: Record<string, unknown>): void {
  if (typeof window !== 'undefined' && window.aif?.track) {
    window.aif.track(event, props);
  }
}

export function useAnalytics() {
  useEffect(() => {
    trackEvent('page_view', { path: window.location.pathname });
  }, []);

  return { trackEvent };
}
