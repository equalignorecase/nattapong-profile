/** A small screenshot follows the mouse while it is over a closed project row. */
export function initProjectPreview(preview: HTMLElement) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const strip = preview.querySelector<HTMLElement>('.preview-strip')!;
  const rows = [...document.querySelectorAll<HTMLDetailsElement>('.project')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;
  let running = false;

  const frame = () => {
    const ease = still ? 1 : 0.14;
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    preview.style.translate = `${x}px ${y}px`;
    running = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5;
    if (running) requestAnimationFrame(frame);
  };
  const place = (event: PointerEvent, row: HTMLElement) => {
    const { offsetWidth: width, offsetHeight: height } = preview;
    const column = row.getBoundingClientRect();
    const limit = innerHeight - height - 12;
    if (innerWidth - column.right >= width + 32) {
      // Wide screens: stay in the empty margin, so the preview never covers text.
      targetX = column.right + 20 + (event.clientX - column.left) * 0.015;
      targetY = Math.min(Math.max(12, event.clientY - height / 2), limit);
    } else {
      const below = event.clientY + 36;
      targetX = Math.min(event.clientX + 16, innerWidth - width - 12);
      targetY = below <= limit ? below : event.clientY - height - 36;
    }
  };
  const hide = () => preview.classList.remove('is-on');

  rows.forEach((row, index) => {
    const summary = row.querySelector('summary')!;
    summary.addEventListener('pointermove', (event) => {
      if (row.open) return hide();
      place(event, row);
      if (!preview.classList.contains('is-on')) {
        x = targetX;
        y = targetY;
        strip.style.transition = 'none';
        strip.style.transform = `translateY(${-100 * index}%)`;
        void strip.offsetHeight;
        strip.style.transition = '';
        preview.classList.add('is-on');
      }
      strip.style.transform = `translateY(${-100 * index}%)`;
      if (!running) {
        running = true;
        requestAnimationFrame(frame);
      }
    });
    summary.addEventListener('pointerleave', (event) => {
      if (!(event.relatedTarget as Element | null)?.closest?.('.project summary')) hide();
    });
    summary.addEventListener('click', hide);
  });
  addEventListener('scroll', hide, { passive: true });
}
