/** Lets iPhones (and other browsers) install OPTIQ to the home screen and open it fast. */
export function initPwa(): void {
  if (!import.meta.env.PROD || !window.isSecureContext || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => undefined);
  });
}
