// Home page: reveals blocks as they scroll into view, tilts hero & overview cards
// with a live specular sheen, mounts the WebGL2 3D Geometry Studio, and asks the
// question engine for the live numbers and hero item so the page never drifts.

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const noHover = matchMedia('(hover: none)');

revealOnScroll(document.querySelectorAll('.reveal'));
tilt(document.querySelector('.tilt'), document.querySelector('.hero-card'), { maxDeg: 8 });
for (const stage of document.querySelectorAll('.card-stage')) {
  const card = stage.querySelector('.card-3d');
  if (card) tilt(stage, card, { maxDeg: 6 });
}

import('../../src/webgl/geometry3d.js')
  .then(({ mountGeometryStudio }) => {
    const studioRoot = document.getElementById('geometry-studio');
    if (studioRoot) studioRoot.__geometryStudio = mountGeometryStudio(studioRoot);
  })
  .catch((error) => console.warn('3D geometry studio unavailable', error));

// A dynamic import keeps a broken engine from taking the reveals down with it;
// the static markup already shows the same item and numbers.
import('../../src/questions/index.js')
  .then((engine) => {
    fillStats(engine);
    renderHero(engine, engine.generate('algebra.linear-one-var', 48213));
  })
  .catch((error) => console.warn('question engine unavailable', error));

function revealOnScroll(blocks) {
  const pending = new Set(blocks);
  const revealBlock = (block, observer) => {
    block.classList.add('is-visible');
    pending.delete(block);
    observer?.unobserve(block);
  };
  const revealAll = () => {
    for (const block of blocks) revealBlock(block, null);
  };
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    revealAll();
    return;
  }

  let observer = null;
  const checkViewport = () => {
    if (!pending.size) return;
    const vh = window.innerHeight || document.documentElement.clientHeight || 0;
    const vw = window.innerWidth || document.documentElement.clientWidth || 0;
    for (const block of [...pending]) {
      const box = block.getBoundingClientRect();
      const area = box.width * box.height;
      if (!area) continue;
      const w = Math.min(box.right, vw) - Math.max(box.left, 0);
      const h = Math.min(box.bottom, vh) - Math.max(box.top, 0);
      if (w > 0 && h > 0 && (w * h) / area >= 0.08) {
        revealBlock(block, observer);
      }
    }
  };

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        revealBlock(entry.target, observer);
      }
    },
    { threshold: 0.08, rootMargin: '48px 0px' },
  );
  for (const block of pending) observer.observe(block);
  checkViewport();
  window.addEventListener('scroll', checkViewport, { passive: true });
  window.addEventListener('resize', checkViewport, { passive: true });
  reduceMotion.addEventListener?.('change', () => {
    if (reduceMotion.matches) {
      observer.disconnect();
      revealAll();
    }
  });
}

// The side of the card under the pointer lifts toward the viewer within ±maxDeg,
// while updating CSS custom properties (--mx, --my, --sheen) for specular light.
// Gated strictly behind !reduceMotion && !noHover.
function tilt(wrapper, card, { maxDeg = 8 } = {}) {
  if (!wrapper || !card || noHover.matches) return;

  const EASE = 0.14;
  let rect = null;
  let targetX = 0;
  let targetY = 0;
  let angleX = 0;
  let angleY = 0;
  let hovering = false;
  let frame = 0;

  const clearCard = () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    targetX = 0;
    targetY = 0;
    angleX = 0;
    angleY = 0;
    hovering = false;
    card.style.transform = '';
    card.style.removeProperty('--sheen');
  };

  const measure = () => {
    rect = wrapper.getBoundingClientRect();
  };

  // A reveal can move the card beneath a stationary pointer.
  wrapper.addEventListener('transitionend', (event) => {
    if (event.target === wrapper && event.propertyName === 'transform') rect = null;
  });

  const step = () => {
    if (reduceMotion.matches) {
      clearCard();
      return;
    }
    angleX += (targetX - angleX) * EASE;
    angleY += (targetY - angleY) * EASE;
    const settled = Math.abs(targetX - angleX) < 0.02 && Math.abs(targetY - angleY) < 0.02;
    if (settled) {
      angleX = targetX;
      angleY = targetY;
    }
    card.style.transform =
      angleX === 0 && angleY === 0
        ? ''
        : `rotateX(${angleX.toFixed(2)}deg) rotateY(${angleY.toFixed(2)}deg)`;
    card.style.setProperty('--sheen', hovering ? '0.85' : '0');
    frame = settled ? 0 : requestAnimationFrame(step);
  };

  const run = () => {
    if (reduceMotion.matches) {
      clearCard();
      return;
    }
    if (!frame) frame = requestAnimationFrame(step);
  };

  const clamp = (value) => Math.max(-0.5, Math.min(0.5, value));

  wrapper.addEventListener(
    'pointerenter',
    () => {
      if (reduceMotion.matches) return;
      hovering = true;
      measure();
    },
    { passive: true },
  );
  wrapper.addEventListener(
    'pointermove',
    (event) => {
      if (reduceMotion.matches) return;
      if (!rect) measure();
      if (!rect.width || !rect.height) return;
      const rx = (event.clientX - rect.left) / rect.width;
      const ry = (event.clientY - rect.top) / rect.height;
      const px = clamp(rx - 0.5);
      const py = clamp(ry - 0.5);
      targetX = py * 2 * maxDeg;
      targetY = -px * 2 * maxDeg;
      hovering = true;
      card.style.setProperty('--mx', `${(clamp(rx - 0.5) + 0.5) * 100}%`);
      card.style.setProperty('--my', `${(clamp(ry - 0.5) + 0.5) * 100}%`);
      run();
    },
    { passive: true },
  );
  wrapper.addEventListener(
    'pointerleave',
    () => {
      hovering = false;
      targetX = 0;
      targetY = 0;
      run();
    },
    { passive: true },
  );

  window.addEventListener(
    'resize',
    () => {
      if (rect) measure();
    },
    { passive: true },
  );
  window.addEventListener(
    'scroll',
    () => {
      rect = null;
    },
    { passive: true },
  );
  reduceMotion.addEventListener?.('change', () => {
    if (reduceMotion.matches) clearCard();
  });
}

function fillStats({ listTemplates, totalSpace, DOMAINS }) {
  const count = listTemplates().length;
  setStat('templates', String(count), count === 1 ? 'Question template' : 'Question templates');
  // 31.6M+ fits the tile at every width; the exact lower bound lives on the bank page.
  const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
  setStat('space', compact.format(totalSpace()) + '+');
  setStat('domains', String(DOMAINS.length));
}

function setStat(name, value, label) {
  const number = document.querySelector(`[data-stat="${name}"]`);
  if (number) number.textContent = value;
  const caption = document.querySelector(`[data-stat-label="${name}"]`);
  if (caption && label) caption.textContent = label;
}

// Rewrites the static hero card from the engine's own item, text only.
function renderHero({ DOMAINS }, item) {
  const card = document.querySelector('.hero-card');
  if (!card || item.type !== 'mc') return;

  const domain = DOMAINS.find((d) => d.id === item.domain);
  setField(card, 'domain', domain ? domain.name : item.domain);
  setField(card, 'skill', item.skill);
  setField(card, 'difficulty', `Difficulty ${item.difficulty} of 3`);
  setField(card, 'stem', item.stem);
  setField(card, 'explanation', item.explanation);

  const choices = card.querySelectorAll('.choice');
  item.choices.forEach((choice, i) => {
    const el = choices[i];
    if (!el) return;
    const correct = choice.key === item.answer;
    el.querySelector('.choice-key').textContent = choice.key;
    el.querySelector('.choice-text').textContent = choice.text;
    el.classList.toggle('is-correct', correct);
    const note = el.querySelector('.sr-only');
    if (correct && !note) {
      const span = document.createElement('span');
      span.className = 'sr-only';
      span.textContent = 'Correct answer';
      el.append(span);
    } else if (!correct && note) {
      note.remove();
    }
  });
}

function setField(root, name, text) {
  const el = root.querySelector(`[data-field="${name}"]`);
  if (el) el.textContent = text;
}
