const cord = document.querySelector('.cord');
const panel = document.querySelector('.panel');
const hint = document.querySelector('.hint');
const form = document.querySelector('form');
const password = document.querySelector('#password');
const show = document.querySelector('.show');
const status = document.querySelector('.status');
const pullThreshold = 18;
let activePull = null;
let lastPointerType = '';

cord.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  lastPointerType = event.pointerType;
  activePull = { id: event.pointerId, startY: event.clientY };
  cord.setPointerCapture(event.pointerId);
});

cord.addEventListener('pointermove', (event) => {
  if (activePull?.id !== event.pointerId) return;
  const distance = Math.max(0, Math.min(38, event.clientY - activePull.startY));
  cord.style.setProperty('--pull', distance + 'px');
});

function releaseCord(event) {
  if (activePull?.id !== event.pointerId) return;
  const pulled = event.type === 'pointerup' &&
    event.clientY - activePull.startY >= pullThreshold;
  activePull = null;
  cord.style.removeProperty('--pull');

  if (pulled && event.pointerType === 'touch') toggleLamp();
}

cord.addEventListener('pointerup', releaseCord);
cord.addEventListener('pointercancel', releaseCord);
cord.addEventListener('lostpointercapture', releaseCord);
cord.addEventListener('click', (event) => {
  // Touch gestures are handled on release. Keyboard activation has no click count.
  if (event.pointerType === 'touch' ||
      (event.detail > 0 && !event.pointerType && lastPointerType === 'touch')) return;
  toggleLamp();
});

function toggleLamp() {
  const lit = document.body.classList.toggle('on');
  panel.inert = !lit;
  cord.setAttribute('aria-pressed', String(lit));
  cord.setAttribute('aria-label', lit ? 'Turn lamp off' : 'Turn lamp on');
  hint.textContent = lit ? 'Pull again to dim' : 'Pull to turn on';
  cord.getAnimations().forEach((animation) => animation.cancel());
  cord.classList.remove('swing');
  void cord.offsetWidth;
  cord.classList.add('swing');
}

show.addEventListener('click', () => {
  const visible = password.type === 'password';
  password.type = visible ? 'text' : 'password';
  show.textContent = visible ? 'Hide' : 'Show';
  show.setAttribute('aria-pressed', String(visible));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = 'Demo complete. No credentials were sent.';
  form.reset();
  password.type = 'password';
  show.textContent = 'Show';
  show.setAttribute('aria-pressed', 'false');
});
