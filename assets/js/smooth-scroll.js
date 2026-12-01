// Inertial wheel scrolling (Lenis). The page still scrolls natively, so sticky
// headings and the scroll-driven animations in main.css keep working; Lenis only
// eases the wheel towards its target. Touch scrolling is left to the browser,
// and Lenis itself stands down under prefers-reduced-motion.
(function () {
  if (typeof Lenis !== 'function') return;
  new Lenis({
    autoRaf: true,
    lerp: 0.11,                  // lower = longer glide
    allowNestedScroll: true,     // scrollable boxes inside the page scroll normally
    stopInertiaOnNavigate: true  // a link click cancels any glide in progress
  });
})();
