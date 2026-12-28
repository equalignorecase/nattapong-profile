const REST = 600;
const LIGHT = 140;

/** Thai vowels and tone marks must stay with their consonant, so split by grapheme. */
export function splitClusters(text: string): string[] {
  return [...new Intl.Segmenter('th', { granularity: 'grapheme' }).segment(text)].map((part) => part.segment);
}

/** Letters under the pointer turn light and ease back to the resting weight at the radius. */
export function weightAt(distance: number, radius: number): number {
  const near = Math.max(0, 1 - Math.abs(distance) / radius);
  return REST - (REST - LIGHT) * near * near * (3 - 2 * near);
}

export async function initNameWave(heading: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  await document.fonts.ready;

  const text = heading.textContent!.trim();
  const size = parseFloat(getComputedStyle(heading).fontSize);
  const line = document.createElement('span');
  line.setAttribute('aria-hidden', 'true');
  const letters = splitClusters(text).map((cluster) => {
    const letter = document.createElement('span');
    letter.textContent = cluster === ' ' ? '\u00a0' : cluster;
    line.append(letter);
    return letter;
  });
  const label = document.createElement('span');
  label.className = 'sr-only';
  label.textContent = text;
  heading.replaceChildren(label, line);
  // Each letter keeps its resting width, so the name never shifts while weights change.
  const widths = letters.map((letter) => letter.getBoundingClientRect().width / size);
  letters.forEach((letter, index) => {
    letter.style.display = 'inline-block';
    letter.style.width = `${widths[index]}em`;
  });

  const weights = letters.map(() => REST);
  let pointer: number | undefined;
  let waveStart: number | undefined;
  let running = false;

  const frame = (now: number) => {
    const box = heading.getBoundingClientRect();
    const radius = parseFloat(getComputedStyle(heading).fontSize) * 1.9;
    let at = pointer;
    if (at === undefined && waveStart !== undefined) {
      const progress = (now - waveStart) / 1500;
      if (progress < 1) at = box.left - radius + (box.width + radius * 2) * progress;
      else waveStart = undefined;
    }
    let moving = at !== undefined;
    letters.forEach((letter, index) => {
      const rect = letter.getBoundingClientRect();
      const target = at === undefined ? REST : weightAt(rect.left + rect.width / 2 - at, radius);
      weights[index] += (target - weights[index]) * 0.16;
      if (Math.abs(target - weights[index]) > 1) moving = true;
      else weights[index] = target;
      letter.style.fontWeight = String(Math.round(weights[index]));
    });
    running = moving;
    if (moving) requestAnimationFrame(frame);
  };
  const run = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  };
  const wave = () => {
    waveStart = performance.now();
    run();
  };

  heading.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    pointer = event.clientX;
    waveStart = undefined;
    run();
  });
  heading.addEventListener('pointerleave', () => { pointer = undefined; });
  heading.addEventListener('click', () => {
    pointer = undefined;
    wave();
  });
  wave();
}
