const cord = document.querySelector('.cord');
const panel = document.querySelector('.panel');
const hint = document.querySelector('.hint');
const form = document.querySelector('form');
const password = document.querySelector('#password');
const show = document.querySelector('.show');
const status = document.querySelector('.status');
let startY = null;

cord.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  startY = event.clientY;
  cord.setPointerCapture(event.pointerId);
});

cord.addEventListener('pointermove', (event) => {
  if (!event.isPrimary || startY === null) return;
  const distance = Math.max(0, Math.min(38, event.clientY - startY));
  cord.style.setProperty('--pull', distance + 'px');
});

function releaseCord() {
  startY = null;
  cord.style.removeProperty('--pull');
}

cord.addEventListener('pointerup', releaseCord);
cord.addEventListener('lostpointercapture', releaseCord);
cord.addEventListener('click', () => {
  const lit = document.body.classList.toggle('on');
  panel.inert = !lit;
  cord.setAttribute('aria-pressed', String(lit));
  cord.setAttribute('aria-label', lit ? 'Turn lamp off' : 'Turn lamp on');
  hint.textContent = lit ? 'Pull again to dim' : 'Pull to turn on';
  cord.getAnimations().forEach((animation) => animation.cancel());
  cord.classList.remove('swing');
  void cord.offsetWidth;
  cord.classList.add('swing');
});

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
