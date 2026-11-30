import { useEffect } from 'react';

const pixelsPerSecond = 28;
const interactionDelay = 1800;

export default function useAppScreenshotGallery(content) {
  useEffect(() => {
    const gallery = content.current?.querySelector('[data-app-gallery]');
    const toggle = content.current?.querySelector('[data-gallery-toggle]');
    if (!gallery || !toggle) return;

    const sourceFrames = Array.from(gallery.children);
    const copies = [];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let paused = motion.matches;
    let visible = !('IntersectionObserver' in window);
    let hovering = false;
    let resumeAfter = 0;
    let frame = 0;
    let previousTime = 0;
    let carry = 0;
    let cycle = 0;

    function sizeTrack() {
      const first = sourceFrames[0];
      const next = sourceFrames[1];
      const stride = next.offsetLeft - first.offsetLeft;
      cycle = stride * sourceFrames.length;
      if (cycle <= 0) return;

      const copyCount = Math.ceil(gallery.clientWidth / cycle);
      while (copies.length < copyCount) {
        const group = sourceFrames.map((source) => {
          const clone = source.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          clone.querySelector('a').tabIndex = -1;
          return clone;
        });
        gallery.append(...group);
        copies.push(group);
      }
      while (copies.length > copyCount) copies.pop().forEach((copy) => copy.remove());
      if (gallery.scrollLeft >= cycle) gallery.scrollLeft %= cycle;
    }

    function tick(now) {
      const elapsed = previousTime ? Math.min(now - previousTime, 70) : 0;
      previousTime = now;
      if (cycle && !hovering && !gallery.matches(':focus-within') && now >= resumeAfter) {
        const distance = elapsed * pixelsPerSecond / 1000 + carry;
        const pixels = Math.floor(distance);
        carry = distance - pixels;
        if (pixels) gallery.scrollLeft = (gallery.scrollLeft + pixels) % cycle;
      }
      frame = requestAnimationFrame(tick);
    }

    function updateAnimation() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      toggle.textContent = paused ? 'Play auto-scroll' : 'Pause auto-scroll';
      if (visible && !paused) frame = requestAnimationFrame(tick);
    }

    function togglePlayback() {
      paused = !paused;
      updateAnimation();
    }

    function updateMotion() {
      paused = motion.matches;
      updateAnimation();
    }

    function pauseAfterInteraction() {
      resumeAfter = performance.now() + interactionDelay;
    }

    function enter(event) {
      hovering = event.pointerType === 'mouse';
    }

    function leave() {
      hovering = false;
    }

    const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    }) : null;
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(sizeTrack) : null;
    const input = new AbortController();

    sizeTrack();
    resize?.observe(gallery);
    observer?.observe(gallery);
    toggle.addEventListener('click', togglePlayback, { signal: input.signal });
    gallery.addEventListener('wheel', pauseAfterInteraction, { passive: true, signal: input.signal });
    gallery.addEventListener('pointerdown', pauseAfterInteraction, { passive: true, signal: input.signal });
    gallery.addEventListener('pointerup', pauseAfterInteraction, { passive: true, signal: input.signal });
    gallery.addEventListener('pointerenter', enter, { signal: input.signal });
    gallery.addEventListener('pointerleave', leave, { signal: input.signal });
    motion.addEventListener?.('change', updateMotion);
    updateAnimation();

    return () => {
      cancelAnimationFrame(frame);
      input.abort();
      observer?.disconnect();
      resize?.disconnect();
      motion.removeEventListener?.('change', updateMotion);
      copies.flat().forEach((copy) => copy.remove());
    };
  }, [content]);
}
