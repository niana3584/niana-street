// Some embedded browsers support animate() but lack Animation.finished.
// Preserve finish/cancel semantics without modifying the native prototype.
function waitForMotion(animation) {
  if (animation.finished) return animation.finished;
  return new Promise((resolve, reject) => {
    function settle(event) {
      animation.removeEventListener('finish', settle);
      animation.removeEventListener('cancel', settle);
      if (event.type === 'finish') resolve(animation);
      else reject(new DOMException('Animation cancelled', 'AbortError'));
    }
    animation.addEventListener('finish', settle);
    animation.addEventListener('cancel', settle);
  });
}
