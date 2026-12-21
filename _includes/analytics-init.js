// Give reading, navigation and search the first turn on the main thread.
// Schedule analytics for every visit, including visits with no input.
(() => {
  const template = document.getElementById('publication-analytics');
  const firstInput = ['pointerdown', 'keydown', 'scroll', 'pagehide'];
  // A browser can report idle between layout and the next font or image
  // paint. Reserve the initial reading window before starting vendor SDKs.
  const readingWindowMs = 2500;
  let started = false;
  function start() {
    if (started) return;
    started = true;
    for (const event of firstInput) window.removeEventListener(event, start);
    const script = document.createElement('script');
    for (const attr of template.content.querySelector('script').attributes) {
      script.setAttribute(attr.name, attr.value);
    }
    template.replaceWith(script);
  }
  for (const event of firstInput) window.addEventListener(event, start, { passive: true });
  window.addEventListener('load', () => {
    if (started) return;
    window.setTimeout(() => {
      if (started) return;
      if (window.requestIdleCallback) window.requestIdleCallback(start, { timeout: 1500 });
      else start();
    }, readingWindowMs);
  }, { once: true });
})();
