// Share one deferred animation engine. Content and navigation render first.
let motionEngine;
export function loadMotionEngine() {
  motionEngine ||= import("gsap")
    .then((module) => module.gsap || module.default)
    .catch(() => null);
  return motionEngine;
}
