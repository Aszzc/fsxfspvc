/* Progressive enhancement: no content is hidden when scripts are unavailable. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.site-header');
let frame = 0;
const updateHeader = () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => header?.classList.toggle('xfs-scrolled', scrollY > 12));
};
addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

if (!reduce.matches && 'IntersectionObserver' in window && 'animate' in Element.prototype) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      if (reduce.matches || entry.target.contains(document.activeElement)) continue;
      entry.target.animate([{ opacity: .68, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], {
        duration: 560, easing: 'cubic-bezier(.22,.75,.25,1)'
      });
    }
  }, { threshold: 0.12 });
  // Only animate elements below the initial viewport; no delayed first paint or repeated motion.
  document.querySelectorAll('[data-reveal],.focus-item,.process-phase,.update-card,.other-list li,.requirements,.product-page-grid>article,.capability-card,.guide-block,.contact-card').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.height > 0 && rect.top >= innerHeight) reveal.observe(el);
  });
}
// One frame per pointer update. All offsets are relative to the hovered surface.
const fine = matchMedia('(hover:hover) and (pointer:fine)');
let surface;
let pending;
function resetPointer() {
  cancelAnimationFrame(pending);
  if (!surface) return;
  for (const key of ['--dx', '--dy', '--mx', '--my']) surface.style.removeProperty(key);
  surface = null;
}
document.addEventListener('pointermove', event => {
  if (reduce.matches || !fine.matches || event.pointerType !== 'mouse') return;
  const target = event.target.closest('.film,[data-parallax],.page-header,.update-hero,.focus-item,.other-list li,.workshop,.xfs-photo-button,.contact-card,.update-card');
  if (target !== surface) resetPointer();
  if (!target) return;
  surface = target;
  cancelAnimationFrame(pending);
  pending = requestAnimationFrame(() => {
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    target.style.setProperty('--mx', x * 100 + '%');
    target.style.setProperty('--my', y * 100 + '%');
    target.style.setProperty('--dx', (0.5 - x) * Math.min(32, rect.width * .026) + 'px');
    target.style.setProperty('--dy', (0.5 - y) * Math.min(24, rect.height * .03) + 'px');
  });
}, { passive: true });
document.documentElement.addEventListener('pointerleave', resetPointer);
reduce.addEventListener('change', resetPointer);
fine.addEventListener('change', resetPointer);
