/** Confetti burst from the centre of an element. The library loads only when first needed. */
export async function celebrate(el: Element, particleCount: number, spread: number) {
  const rect = el.getBoundingClientRect();
  const { default: confetti } = await import("canvas-confetti");
  confetti({
    particleCount,
    spread,
    origin: {
      x: (rect.left + rect.width / 2) / innerWidth,
      y: (rect.top + rect.height / 2) / innerHeight,
    },
    colors: ["#610B14", "#610B14", "#F7F0E3", "#A68B5B"],
    shapes: ["circle", "square"],
    scalar: 1.2,
    zIndex: 9999,
    disableForReducedMotion: true,
  });
}
