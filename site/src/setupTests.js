import '@testing-library/jest-dom/vitest';

// jsdom lacks these browser APIs used by the motion layer.
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}

class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.IntersectionObserver = window.IntersectionObserver || IO;
window.ResizeObserver = window.ResizeObserver || IO;
window.scrollTo = () => {};
